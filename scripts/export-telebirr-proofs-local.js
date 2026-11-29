// Read-only real-proof export using this project's existing local service/R2
// credentials. No browser access token, production writes, verify.et calls, or
// external OCR. Raw images and metadata stay in gitignored .tmp-audit/.
const fs = require('fs');
const path = require('path');
const net = require('net');
const crypto = require('crypto');
const { createClient } = require('@supabase/supabase-js');

function loadEnv() {
  const envPath = path.resolve(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  for (const line of fs.readFileSync(envPath, 'utf8').split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const index = trimmed.indexOf('=');
    if (index === -1) continue;
    const key = trimmed.slice(0, index).trim();
    if (!(key in process.env)) process.env[key] = trimmed.slice(index + 1).trim();
  }
}
loadEnv();

const ROOT = path.resolve(__dirname, '..');
const OUTPUT = path.join(ROOT, '.tmp-audit', 'telebirr-real');
const IMAGES = path.join(OUTPUT, 'images');
const PROOF_KEY = /^[a-z0-9][a-z0-9-]*\.jpg$/;
const OUTCOME_CAP = 50;
const TOTAL_CAP = 300;

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;
const R2_ACCOUNT_ID = process.env.R2_ACCOUNT_ID;
const R2_ACCESS_KEY_ID = process.env.R2_ACCESS_KEY_ID;
const R2_SECRET_ACCESS_KEY = process.env.R2_SECRET_ACCESS_KEY;
const R2_BUCKET = process.env.R2_PROOFS_BUCKET || 'timor-shop-proofs';
for (const [name, value] of Object.entries({
  EXPO_PUBLIC_SUPABASE_URL: SUPABASE_URL,
  SUPABASE_SERVICE_ROLE_KEY: SERVICE_KEY,
  R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY,
})) {
  if (!value) throw new Error(`Missing local credential: ${name}`);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY, {
  auth: { persistSession: false, autoRefreshToken: false },
});

async function setupProxy() {
  const reachable = await new Promise((resolve) => {
    const socket = net.connect({ host: '127.0.0.1', port: 7890, timeout: 1000 });
    socket.once('connect', () => { socket.destroy(); resolve(true); });
    socket.once('error', () => resolve(false));
    socket.once('timeout', () => { socket.destroy(); resolve(false); });
  });
  if (reachable) {
    const { ProxyAgent, setGlobalDispatcher } = require('undici');
    setGlobalDispatcher(new ProxyAgent('http://127.0.0.1:7890'));
    console.log('Using local proxy 127.0.0.1:7890');
  }
}

async function withRetry(fn, attempts = 4) {
  let lastError;
  for (let attempt = 0; attempt < attempts; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 1000 * (attempt + 1)));
    }
  }
  throw lastError;
}

const R2_HOST = `${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`;
function hmac(key, data) {
  return crypto.createHmac('sha256', key).update(data).digest();
}
function signingKey(dateStamp) {
  return hmac(hmac(hmac(hmac(`AWS4${R2_SECRET_ACCESS_KEY}`, dateStamp), 'auto'), 's3'), 'aws4_request');
}

/** Header-authenticated GET keeps credentials and signed URLs out of logs. */
async function downloadFromR2(key) {
  const objectPath = `/${R2_BUCKET}/${key}`;
  const amzDate = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const dateStamp = amzDate.slice(0, 8);
  const scope = `${dateStamp}/auto/s3/aws4_request`;
  const payloadHash = crypto.createHash('sha256').update('').digest('hex');
  const canonicalHeaders = `host:${R2_HOST}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`;
  const signedHeaders = 'host;x-amz-content-sha256;x-amz-date';
  const canonicalRequest = ['GET', objectPath, '', canonicalHeaders, signedHeaders, payloadHash].join('\n');
  const stringToSign = [
    'AWS4-HMAC-SHA256',
    amzDate,
    scope,
    crypto.createHash('sha256').update(canonicalRequest).digest('hex'),
  ].join('\n');
  const signature = crypto.createHmac('sha256', signingKey(dateStamp)).update(stringToSign).digest('hex');
  const response = await withRetry(() => fetch(`https://${R2_HOST}${objectPath}`, {
    headers: {
      'x-amz-date': amzDate,
      'x-amz-content-sha256': payloadHash,
      Authorization: `AWS4-HMAC-SHA256 Credential=${R2_ACCESS_KEY_ID}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
    },
  }));
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`R2 download failed with HTTP ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}

async function selectRows() {
  const { data: orders, error } = await supabase
    .from('orders')
    .select('id,created_at,payment_proofs,payment_references,payment_warnings')
    .not('payment_proofs', 'is', null)
    .order('created_at', { ascending: false })
    .limit(1500);
  if (error) throw new Error(`Order metadata query failed: ${error.message}`);
  const orderIds = (orders ?? []).map((order) => order.id);
  const verifications = [];
  for (let offset = 0; offset < orderIds.length; offset += 100) {
    const ids = orderIds.slice(offset, offset + 100);
    const { data, error: verificationError } = await supabase
      .from('payment_verifications')
      .select('order_id,tenant_id,provider,reference,status,is_current,checks')
      .eq('is_current', true)
      .in('order_id', ids);
    if (verificationError) throw new Error(`Verification metadata query failed: ${verificationError.message}`);
    verifications.push(...(data ?? []));
  }
  const verificationByOrderTenant = new Map(
    verifications.map((row) => [`${row.order_id}:${row.tenant_id}`, row])
  );

  const rows = [];
  for (const order of orders ?? []) {
    const proofs = order.payment_proofs;
    if (!proofs || typeof proofs !== 'object' || Array.isArray(proofs)) continue;
    for (const [tenantId, proofValue] of Object.entries(proofs)) {
      const proofKey = typeof proofValue === 'string' ? proofValue : '';
      if (!PROOF_KEY.test(proofKey)) continue;
      const verification = verificationByOrderTenant.get(`${order.id}:${tenantId}`);
      const submitted = order.payment_references?.[tenantId] ?? {};
      rows.push({
        orderId: order.id,
        createdAt: order.created_at,
        tenantId,
        proofKey,
        submittedProvider: submitted.provider ?? null,
        submittedReference: submitted.reference ?? null,
        verificationProvider: verification?.provider ?? null,
        verificationReference: verification?.reference ?? null,
        verificationStatus: verification?.status ?? null,
        verificationOutcome: order.payment_warnings?.[tenantId]?.reason ?? verification?.status ?? 'missing',
        manualApproval: Boolean(verification?.checks && typeof verification.checks === 'object' && 'manualApproval' in verification.checks),
      });
    }
  }
  const counts = new Map();
  return rows.filter((row) => {
    const count = counts.get(row.verificationOutcome) ?? 0;
    if (count >= OUTCOME_CAP) return false;
    counts.set(row.verificationOutcome, count + 1);
    return true;
  }).slice(0, TOTAL_CAP);
}

async function main() {
  await setupProxy();
  const rows = await selectRows();
  if (rows.length === 0) throw new Error('No downloadable proof rows found.');
  fs.mkdirSync(IMAGES, { recursive: true });
  const items = [];
  let sequence = 0;
  for (const row of rows) {
    sequence += 1;
    const id = `proof-${String(sequence).padStart(4, '0')}`;
    const image = `${id}.jpg`;
    const item = { id, ...row, image: null, downloadError: null };
    try {
      let bytes = await downloadFromR2(row.proofKey);
      if (!bytes) {
        // Legacy proofs can still live in the original private Supabase bucket.
        const { data, error } = await supabase.storage.from('payment-proofs-private').download(row.proofKey);
        if (error) throw new Error(`Legacy private-storage download failed: ${error.message}`);
        bytes = Buffer.from(await data.arrayBuffer());
      }
      if (bytes.length === 0 || (bytes[0] === 0x3c && bytes.toString('utf8', 0, Math.min(100, bytes.length)).includes('<Error'))) {
        throw new Error('Downloaded object is not an image');
      }
      fs.writeFileSync(path.join(IMAGES, image), bytes, { mode: 0o600 });
      item.image = image;
      console.log(`Downloaded ${id} (${bytes.length} bytes)`);
    } catch (error) {
      item.downloadError = error instanceof Error ? error.message : String(error);
      console.warn(`${id}: download failed: ${item.downloadError}`);
    }
    items.push(item);
  }
  const metadata = {
    schemaVersion: 1,
    exportedAt: new Date().toISOString(),
    sourceProject: new URL(SUPABASE_URL).hostname.split('.')[0],
    selection: 'up to 50 newest proofs per verification outcome, capped at 300; all providers and mixed outcomes',
    rows: items,
  };
  fs.writeFileSync(path.join(OUTPUT, 'metadata.json'), JSON.stringify(metadata, null, 2), { mode: 0o600 });
  const downloaded = items.filter((item) => item.image).length;
  const outcomes = {};
  for (const item of items) outcomes[item.verificationOutcome] = (outcomes[item.verificationOutcome] ?? 0) + 1;
  console.log(`\nExport complete: ${downloaded} downloaded, ${items.length - downloaded} failed.`);
  console.log('Outcome counts:', outcomes);
  console.log(`Images: ${IMAGES}`);
  console.log('Next: node scripts/label-telebirr-proofs.mjs');
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exit(1);
});
