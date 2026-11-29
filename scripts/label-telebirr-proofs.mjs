// Localhost-only, built-in-modules-only manual labeler for exported proofs.
// It never makes external requests and stores labels beside the private export.

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CATEGORIES = ['telebirr', 'cbe', 'not_receipt', 'unsure'];
const LAYOUTS = ['app_success', 'app_detail', 'invoice_pdf', 'sms', 'other'];
const QUALITIES = ['clear', 'blurry', 'cropped', 'compressed'];
const DATASET_SPLITS = ['development', 'holdout'];
const YES_NO = ['yes', 'no'];
const IMAGE_PATTERN = /^proof-\d{4}\.jpg$/;
const MAX_BODY_BYTES = 32 * 1024;

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const auditDir = path.resolve(scriptDir, '..', '.tmp-audit', 'telebirr-real');
const imagesDir = path.join(auditDir, 'images');
const metadataPath = path.join(auditDir, 'metadata.json');
const labelsPath = path.join(auditDir, 'labels.json');

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function readJson(filePath, description) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    fail(`Could not read ${description} at ${filePath}: ${error.message}`);
  }
}

if (!fs.existsSync(metadataPath)) {
  fail(`Missing ${metadataPath}. Run scripts/export-telebirr-proofs.ps1 first.`);
}
const metadata = readJson(metadataPath, 'export metadata');
if (!metadata || !Array.isArray(metadata.rows)) fail('metadata.json must contain a rows array.');

const entries = metadata.rows.filter((row) => row && typeof row.image === 'string').map((row) => {
  if (!IMAGE_PATTERN.test(row.image) || path.basename(row.image) !== row.image) {
    fail('metadata.json contains an invalid or non-neutral image filename.');
  }
  return row;
});

let labels = Object.create(null);
if (fs.existsSync(labelsPath)) {
  const stored = readJson(labelsPath, 'labels');
  if (stored && stored.entries && typeof stored.entries === 'object' && !Array.isArray(stored.entries)) {
    labels = stored.entries;
  }
}

function savedFor(row) {
  if (!Object.prototype.hasOwnProperty.call(labels, row.image)) return null;
  const saved = labels[row.image];
  if (!saved || typeof saved !== 'object') return null;
  // Do not attach stale labels if a later export reused a sequential filename.
  if (saved.orderId !== String(row.orderId ?? '') || saved.proofKey !== String(row.proofKey ?? '')) return null;
  if (saved.status !== 'labeled' && saved.status !== 'skipped') return null;
  return saved;
}

function persistLabels() {
  const payload = JSON.stringify({ schemaVersion: 1, updatedAt: new Date().toISOString(), entries: labels }, null, 2);
  const temporaryPath = `${labelsPath}.tmp`;
  fs.writeFileSync(temporaryPath, `${payload}\n`, { encoding: 'utf8', mode: 0o600 });
  fs.renameSync(temporaryPath, labelsPath);
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[character]);
}

function selected(value, expected) {
  return value === expected ? ' selected' : '';
}

function checked(value) {
  return value ? ' checked' : '';
}

function selectField(name, label, choices, current) {
  const options = choices.map((choice) =>
    `<option value="${escapeHtml(choice)}"${selected(current, choice)}>${escapeHtml(choice)}</option>`,
  ).join('');
  return `<label>${escapeHtml(label)}<select name="${escapeHtml(name)}" id="${escapeHtml(name)}" required>${options}</select></label>`;
}

function yesNoField(name, label, current) {
  return `<fieldset><legend>${escapeHtml(label)}</legend>${YES_NO.map((choice) =>
    `<label class="inline"><input type="radio" name="${escapeHtml(name)}" value="${choice}"${checked(current === choice)} required> ${choice}</label>`,
  ).join('')}</fieldset>`;
}

function progress() {
  let labeled = 0;
  let skipped = 0;
  for (const row of entries) {
    const saved = savedFor(row);
    if (saved?.status === 'labeled') labeled += 1;
    if (saved?.status === 'skipped') skipped += 1;
  }
  return { labeled, skipped, remaining: entries.length - labeled - skipped, total: entries.length };
}

function renderPage(row) {
  const counts = progress();
  const saved = row ? savedFor(row) : null;
  const value = saved?.status === 'labeled' ? saved : {};
  const verifiedReference = row && String(row.verificationReference ?? '') &&
    (row.verificationStatus === 'verified' || row.verificationOutcome === 'verified')
    ? String(row.verificationReference)
    : null;
  const skippedRows = entries.filter((candidate) => savedFor(candidate)?.status === 'skipped');

  if (!row) {
    return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Telebirr proof labels</title><style>${styles()}</style></head><body><main><h1>Telebirr proof labels</h1><p class="progress">${counts.labeled} labeled · ${counts.skipped} skipped · ${counts.remaining} remaining · ${counts.total} downloadable total</p><div class="panel"><h2>No unreviewed images</h2><p>All downloadable images have been labeled or skipped, or the export contains no successful downloads.</p>${skippedRows.length ? `<p><a href="/?image=${encodeURIComponent(skippedRows[0].image)}">Review the first skipped image</a></p>` : ''}</div></main></body></html>`;
  }

  const status = saved ? saved.status : 'unreviewed';
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(row.id || row.image)} · Telebirr labels</title><style>${styles()}</style></head>
<body><main>
<h1>Telebirr real-proof labeling</h1>
<p class="progress">${counts.labeled} labeled · ${counts.skipped} skipped · ${counts.remaining} remaining · ${counts.total} downloadable total</p>
<p class="privacy">Private local review only. Type references from the image; never treat submitted/OCR text as truth. Use <strong>unsure</strong> or <strong>skip</strong> rather than guessing.</p>
<div class="review">
<section class="image-panel"><div class="image-heading"><strong>${escapeHtml(row.id || row.image)}</strong><span class="status">${escapeHtml(status)}</span></div><img src="/images/${encodeURIComponent(row.image)}" alt="Private payment proof ${escapeHtml(row.id || row.image)}"></section>
<section class="panel">
<dl>
<div><dt>Order</dt><dd>${escapeHtml(row.orderId)}</dd></div>
<div><dt>Created</dt><dd>${escapeHtml(row.createdAt)}</dd></div>
<div><dt>Verification outcome</dt><dd>${escapeHtml(row.verificationOutcome || 'missing')}</dd></div>
<div><dt>Current status</dt><dd>${escapeHtml(row.verificationStatus || 'none')}</dd></div>
<div><dt>Submitted provider</dt><dd>${escapeHtml(row.submittedProvider || 'unknown')}</dd></div>
<div><dt>Current provider</dt><dd>${escapeHtml(row.verificationProvider || 'unknown')}</dd></div>
<div><dt>Manual approval marker</dt><dd>${row.manualApproval === true ? 'yes' : 'no'}</dd></div>
</dl>
${verifiedReference ? `<div class="suggestion"><strong>Server-verified reference suggestion (not prefilled):</strong><code>${escapeHtml(verifiedReference)}</code><small>Confirm it against the image and type it yourself only if it matches exactly.</small></div>` : ''}
<form method="POST" action="/action">
<input type="hidden" name="image" value="${escapeHtml(row.image)}">
${selectField('category', 'Category', CATEGORIES, value.category || 'telebirr')}
<label>Exact reference typed by human<input id="reference" name="reference" type="text" value="${escapeHtml(value.reference || '')}" maxlength="128" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
<label id="confirmation-row" class="confirmation"><input id="referenceConfirmed" name="referenceConfirmed" type="checkbox" value="yes"${checked(value.referenceConfirmed === 'yes')}> I checked the exact reference against the image.</label>
${selectField('layout', 'Layout', LAYOUTS, value.layout || 'app_success')}
${selectField('quality', 'Quality', QUALITIES, value.quality || 'clear')}
${yesNoField('notificationBanner', 'Notification banner visible?', value.notificationBanner)}
${yesNoField('includeInBenchmark', 'Include in benchmark?', value.includeInBenchmark)}
${selectField('datasetSplit', 'Dataset split (keep holdout untouched while tuning)', DATASET_SPLITS, value.datasetSplit || 'development')}
<label>Optional notes<textarea name="notes" maxlength="2000" rows="3">${escapeHtml(value.notes || '')}</textarea></label>
<div class="actions"><button class="primary" type="submit" name="action" value="save">Save + next</button><button type="submit" name="action" value="skip" formnovalidate>Skip</button></div>
</form>
</section></div>
<script>
(function () {
  const category = document.getElementById('category');
  const reference = document.getElementById('reference');
  const confirmation = document.getElementById('referenceConfirmed');
  function syncReferenceRequirement() {
    const telebirr = category.value === 'telebirr';
    reference.required = telebirr;
    confirmation.required = telebirr;
  }
  category.addEventListener('change', syncReferenceRequirement);
  syncReferenceRequirement();
}());
</script>
</main></body></html>`;
}

function styles() {
  return `*{box-sizing:border-box}body{margin:0;background:#f4f6f8;color:#17202a;font:15px/1.45 system-ui,sans-serif}main{max-width:1400px;margin:auto;padding:24px}h1{font-size:25px;margin:0 0 8px}.progress{font-weight:700}.privacy{background:#fff8dc;border:1px solid #e4d586;padding:12px;border-radius:8px}.review{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(330px,.7fr);gap:20px;align-items:start}.image-panel,.panel{background:white;border:1px solid #dce1e6;border-radius:10px;padding:16px}.image-heading{display:flex;justify-content:space-between;margin-bottom:12px}.status{color:#59636e}img{display:block;max-width:100%;max-height:85vh;margin:auto;object-fit:contain}dl{margin:0 0 16px}dl div{display:grid;grid-template-columns:150px 1fr;gap:8px;padding:4px 0}dt{color:#59636e}dd{margin:0;overflow-wrap:anywhere}form{display:grid;gap:14px}form>label{display:grid;gap:5px;font-weight:650}input[type=text],select,textarea{width:100%;font:inherit;padding:9px;border:1px solid #9da7b1;border-radius:6px;background:white}.confirmation{display:flex!important;align-items:center;gap:8px;font-weight:400!important}.confirmation input{width:auto}fieldset{border:0;padding:0;margin:0}legend{font-weight:650;margin-bottom:5px}.inline{margin-right:18px}.actions{display:flex;gap:10px}button{font:inherit;padding:10px 18px;border:1px solid #8a96a1;border-radius:6px;background:white;cursor:pointer}.primary{background:#1268b3;color:white;border-color:#1268b3}.suggestion{display:grid;gap:6px;background:#edf5ff;padding:12px;border-radius:7px;margin-bottom:16px}.suggestion code{font-size:17px;overflow-wrap:anywhere}.suggestion small{color:#44505b}a{color:#1268b3}@media(max-width:850px){.review{grid-template-columns:1fr}main{padding:12px}}`;
}

function send(response, statusCode, body, contentType = 'text/html; charset=utf-8') {
  response.writeHead(statusCode, {
    'Content-Type': contentType,
    'Content-Length': Buffer.byteLength(body),
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
  });
  response.end(body);
}

function redirect(response) {
  response.writeHead(303, { Location: '/', 'Cache-Control': 'no-store' });
  response.end();
}

function serveImage(request, response, pathname) {
  const match = /^\/images\/(proof-\d{4}\.jpg)$/.exec(pathname);
  if (!match || !entries.some((row) => row.image === match[1])) {
    send(response, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  const imagePath = path.resolve(imagesDir, match[1]);
  if (path.dirname(imagePath) !== path.resolve(imagesDir) || path.basename(imagePath) !== match[1]) {
    send(response, 400, 'Invalid path', 'text/plain; charset=utf-8');
    return;
  }
  let stat;
  try {
    stat = fs.statSync(imagePath);
  } catch {
    send(response, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  if (!stat.isFile()) {
    send(response, 404, 'Not found', 'text/plain; charset=utf-8');
    return;
  }
  response.writeHead(200, {
    'Content-Type': 'image/jpeg',
    'Content-Length': stat.size,
    'Cache-Control': 'private, no-store',
    'X-Content-Type-Options': 'nosniff',
    'Content-Security-Policy': "default-src 'none'",
  });
  if (request.method === 'HEAD') response.end();
  else fs.createReadStream(imagePath).pipe(response);
}

function one(params, name, maxLength = 2000) {
  const values = params.getAll(name);
  if (values.length > 1) throw new Error(`Duplicate field: ${name}`);
  const value = values.length ? values[0] : '';
  if (value.length > maxLength || value.includes('\0')) throw new Error(`Invalid field: ${name}`);
  return value;
}

function requiredChoice(params, name, choices) {
  const value = one(params, name, 64);
  if (!choices.includes(value)) throw new Error(`Invalid value for ${name}`);
  return value;
}

function handleAction(request, response) {
  let size = 0;
  let tooLarge = false;
  const chunks = [];
  request.on('data', (chunk) => {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) tooLarge = true;
    else chunks.push(chunk);
  });
  request.on('end', () => {
    try {
      if (tooLarge) {
        send(response, 413, 'Request body too large', 'text/plain; charset=utf-8');
        return;
      }
      const params = new URLSearchParams(Buffer.concat(chunks).toString('utf8'));
      const image = one(params, 'image', 32);
      const action = requiredChoice(params, 'action', ['save', 'skip']);
      if (!IMAGE_PATTERN.test(image)) throw new Error('Invalid image identifier.');
      const row = entries.find((candidate) => candidate.image === image);
      if (!row) throw new Error('Unknown image.');

      if (action === 'skip') {
        labels[image] = {
          status: 'skipped', image, orderId: String(row.orderId ?? ''), proofKey: String(row.proofKey ?? ''),
          skippedAt: new Date().toISOString(),
        };
      } else {
        const category = requiredChoice(params, 'category', CATEGORIES);
        const reference = one(params, 'reference', 128).trim();
        const referenceConfirmed = one(params, 'referenceConfirmed', 8) === 'yes' ? 'yes' : 'no';
        if (category === 'telebirr' && !reference) throw new Error('Type the exact Telebirr reference, or choose unsure/skip.');
        if (category === 'telebirr' && referenceConfirmed !== 'yes') throw new Error('Confirm the reference against the image.');
        labels[image] = {
          status: 'labeled',
          image,
          orderId: String(row.orderId ?? ''),
          proofKey: String(row.proofKey ?? ''),
          category,
          reference,
          referenceConfirmed,
          layout: requiredChoice(params, 'layout', LAYOUTS),
          quality: requiredChoice(params, 'quality', QUALITIES),
          notificationBanner: requiredChoice(params, 'notificationBanner', YES_NO),
          includeInBenchmark: requiredChoice(params, 'includeInBenchmark', YES_NO),
          datasetSplit: requiredChoice(params, 'datasetSplit', DATASET_SPLITS),
          notes: one(params, 'notes', 2000),
          labeledAt: new Date().toISOString(),
        };
      }
      persistLabels();
      redirect(response);
    } catch (error) {
      send(response, 400, `<!doctype html><title>Label not saved</title><p>${escapeHtml(error.message)}</p><p><a href="/">Back</a></p>`);
    }
  });
  request.on('error', () => {
    if (!response.headersSent) send(response, 400, 'Could not read request', 'text/plain; charset=utf-8');
  });
}

function parsePort(args) {
  if (args.length === 0) return 8765;
  let value;
  if (args.length === 2 && args[0] === '--port') value = args[1];
  else if (args.length === 1 && args[0].startsWith('--port=')) value = args[0].slice('--port='.length);
  else fail('Usage: node scripts/label-telebirr-proofs.mjs [--port 8765] (use --port 0 for a random free port)');
  if (!/^\d{1,5}$/.test(value)) fail('Port must be an integer from 0 to 65535.');
  const port = Number(value);
  if (port < 0 || port > 65535) fail('Port must be an integer from 0 to 65535.');
  return port;
}

const requestedPort = parsePort(process.argv.slice(2));
const server = http.createServer((request, response) => {
  const actualPort = server.address()?.port;
  const expectedOrigin = `http://127.0.0.1:${actualPort}`;
  if (request.headers.host !== `127.0.0.1:${actualPort}`) {
    send(response, 403, 'Use the printed 127.0.0.1 URL.', 'text/plain; charset=utf-8');
    return;
  }
  if (request.headers.origin && request.headers.origin !== expectedOrigin) {
    send(response, 403, 'Cross-origin requests are not allowed.', 'text/plain; charset=utf-8');
    return;
  }

  let url;
  try {
    url = new URL(request.url, expectedOrigin);
    if (url.origin !== expectedOrigin) throw new Error('Unexpected origin');
  } catch {
    send(response, 400, 'Invalid URL', 'text/plain; charset=utf-8');
    return;
  }

  if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname === '/') {
    let row;
    const requestedImage = url.searchParams.get('image');
    if (requestedImage) {
      if (!IMAGE_PATTERN.test(requestedImage)) {
        send(response, 400, 'Invalid image identifier.', 'text/plain; charset=utf-8');
        return;
      }
      row = entries.find((candidate) => candidate.image === requestedImage);
      if (!row) {
        send(response, 404, 'Unknown image.', 'text/plain; charset=utf-8');
        return;
      }
    } else {
      row = entries.find((candidate) => !savedFor(candidate));
    }
    const body = renderPage(row);
    if (request.method === 'HEAD') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      response.end();
    } else send(response, 200, body);
    return;
  }
  if ((request.method === 'GET' || request.method === 'HEAD') && url.pathname.startsWith('/images/')) {
    serveImage(request, response, url.pathname);
    return;
  }
  if (request.method === 'POST' && url.pathname === '/action') {
    const contentType = String(request.headers['content-type'] || '').toLowerCase();
    if (!contentType.startsWith('application/x-www-form-urlencoded')) {
      send(response, 415, 'Expected a form submission.', 'text/plain; charset=utf-8');
      return;
    }
    handleAction(request, response);
    return;
  }
  send(response, 404, 'Not found', 'text/plain; charset=utf-8');
});

server.requestTimeout = 15000;
server.headersTimeout = 10000;
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') fail(`Port ${requestedPort} is in use. Re-run with --port 0 for a random free port.`);
  fail(error.message);
});
server.listen(requestedPort, '127.0.0.1', () => {
  const address = server.address();
  const counts = progress();
  console.log(`Open http://127.0.0.1:${address.port} in your browser.`);
  console.log(`Private export: ${auditDir}`);
  console.log(`Progress: ${counts.labeled} labeled, ${counts.skipped} skipped, ${counts.remaining} remaining.`);
  console.log('');
  console.log('Label 150–200 Telebirr receipts across verified/failed/needs_review/unavailable/missing outcomes.');
  console.log('Cover clear/blurry/cropped/compressed quality and app_success/app_detail/invoice_pdf/sms/other layouts.');
  console.log('Type exact references from images; server-verified references are suggestions requiring human confirmation.');
  console.log('Reserve at least 50 eligible Telebirr examples as a final test holdout, recorded by neutral image ID.');
  console.log('After ground-truth labeling, keep those holdout images/labels untouched by OCR development, tuning, and model selection.');
  console.log('include_in_benchmark=yes marks benchmark eligibility; it does not allow tuning on the reserved holdout.');
  console.log('Labels are saved after every save and skip. Press Ctrl+C to stop.');
});
