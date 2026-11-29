// Offline benchmark for privately exported, HUMAN-LABELED Telebirr proofs.
// No verify.et calls, external OCR, metadata writes, or production changes.
import { createWorker, OEM } from 'tesseract.js';
import { existsSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import jpeg from 'jpeg-js';
import { PNG } from 'pngjs';
import jsQR from 'jsqr';
import { createHash } from 'crypto';
import {
  bufferToArrayBuffer,
  compileReceiptModules,
  createSharedNodePaddleRecognizer,
} from './receipt-ocr-runtime.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(ROOT, '.tmp-audit', 'telebirr-real');
const split = process.argv.find((arg) => arg.startsWith('--split='))?.slice('--split='.length) ?? 'all';
if (!['all', 'development', 'holdout'].includes(split)) {
  throw new Error('Usage: node scripts/benchmark-telebirr-real.mjs [--split=all|development|holdout]');
}

// Prefer the manually arranged split folders. Evaluate one representative per
// transaction reference so duplicate uploads cannot inflate the accuracy.
const sourceSplits = split === 'all' ? ['development', 'holdout'] : [split];
const hasTextLabels = sourceSplits.every((name) =>
  existsSync(path.join(DATA, 'images', name, 'id.txt'))
);
let entries;
let dataset;
let duplicates = [];
if (hasTextLabels) {
  const byReference = new Map();
  const byImageHash = new Map();
  let labeledImages = 0;
  let duplicateImagesRemoved = 0;
  let exactDuplicateImages = 0;
  for (const datasetSplit of sourceSplits) {
    const dir = path.join(DATA, 'images', datasetSplit);
    const lines = readFileSync(path.join(dir, 'id.txt'), 'utf8')
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);
    for (const line of lines) {
      const match = /^(proof-\d{4}):\s*(\S+)$/.exec(line);
      if (!match) throw new Error(`Malformed ${datasetSplit} label: ${line}`);
      const reference = match[2].toUpperCase();
      if (!/^D[A-Z0-9]{9}$/.test(reference)) continue; // QRCODE, CBE, and dashed markers.
      const image = `${datasetSplit}/${match[1]}.jpg`;
      const imagePath = path.join(DATA, 'images', image);
      if (!existsSync(imagePath)) throw new Error(`Missing labeled image: ${image}`);
      labeledImages += 1;

      const hash = createHash('sha256').update(readFileSync(imagePath)).digest('hex');
      const imageKey = `${datasetSplit}:${hash}`;
      const identical = byImageHash.get(imageKey);
      if (identical) {
        if (identical.reference !== reference) {
          throw new Error(`Identical images have conflicting references: ${identical.image} and ${image}`);
        }
        exactDuplicateImages += 1;
      } else {
        byImageHash.set(imageKey, { image, reference });
      }

      const referenceKey = `${datasetSplit}:${reference}`;
      if (byReference.has(referenceKey)) {
        duplicateImagesRemoved += 1;
        duplicates.push({ kept: byReference.get(referenceKey).image, removed: image });
        continue;
      }
      byReference.set(referenceKey, {
        image,
        reference,
        datasetSplit,
        layout: 'unlabeled',
        quality: 'unlabeled',
        notificationBanner: 'unknown',
      });
    }
  }
  entries = [...byReference.values()];
  dataset = { labeledImages, uniqueReferences: entries.length, duplicateImagesRemoved, exactDuplicateImages };
} else {
  if (!existsSync(path.join(DATA, 'labels.json'))) {
    throw new Error('No human labels found. Add images/<split>/id.txt or run scripts/label-telebirr-proofs.mjs.');
  }
  const labels = JSON.parse(readFileSync(path.join(DATA, 'labels.json'), 'utf8'));
  entries = Object.values(labels.entries ?? {}).filter(
    (entry) =>
      entry.status === 'labeled' &&
      entry.category === 'telebirr' &&
      entry.referenceConfirmed === 'yes' &&
      entry.includeInBenchmark === 'yes' &&
      (split === 'all' || (entry.datasetSplit ?? 'development') === split) &&
      /^D[A-Z0-9]{9}$/i.test(entry.reference.trim()) &&
      existsSync(path.join(DATA, 'images', entry.image))
  );
  dataset = { labeledImages: entries.length, uniqueReferences: entries.length, duplicateImagesRemoved: 0, exactDuplicateImages: 0 };
}
if (entries.length === 0) throw new Error(`No usable Telebirr labels found for split=${split}.`);
console.log(`Dataset: ${JSON.stringify(dataset)}`);

const { ocr } = await compileReceiptModules();
const worker = await createWorker('eng', OEM.LSTM_ONLY, {
  langPath: path.join(ROOT, '.tmp-audit', 'lang'),
  cacheMethod: 'none',
  gzip: true,
});
const paddle = await createSharedNodePaddleRecognizer();
const encodeImage = (px) => {
  const png = new PNG({ width: px.width, height: px.height });
  png.data = Buffer.from(px.data.buffer, px.data.byteOffset, px.data.byteLength);
  return PNG.sync.write(png);
};

const results = [];
try {
  for (const entry of entries) {
    const bytes = readFileSync(path.join(DATA, 'images', entry.image));
    const raw = jpeg.decode(bytes, { maxMemoryUsageInMB: 512 });
    const pixels = {
      data: new Uint8ClampedArray(raw.data.buffer, raw.data.byteOffset, raw.data.byteLength),
      width: raw.width,
      height: raw.height,
    };
    const started = performance.now();
    let result;
    try {
      result = await ocr.extractReceiptReferenceFromPixels(pixels, 'telebirr', {
        jsQR,
        // The production pipeline disposes per-request browser workers. Hide
        // terminate here so the Node harness can reuse its worker safely.
        createWorker: () => Promise.resolve({
          recognize: (...args) => worker.recognize(...args),
          setParameters: (params) => worker.setParameters(params),
        }),
        encodeImage,
        createPaddleRecognizer: paddle.createRecognizer,
        encodePaddleImage: async (px) => bufferToArrayBuffer(encodeImage(px)),
      });
    } catch (error) {
      result = { source: 'none', requiresConfirmation: false, error: String(error) };
    }
    const expected = entry.reference.trim().toUpperCase();
    const got = result.reference?.toUpperCase() ?? '';
    const exact = result.provider === 'telebirr' && got === expected;
    const outcome = !got
      ? 'missing'
      : exact
        ? result.requiresConfirmation
          ? 'confirmation_exact'
          : 'auto_exact'
        : result.requiresConfirmation
          ? 'confirmation_wrong'
          : 'auto_wrong';
    const elapsedMs = Math.round(performance.now() - started);
    results.push({
      image: entry.image,
      layout: entry.layout,
      quality: entry.quality,
      notificationBanner: entry.notificationBanner,
      datasetSplit: entry.datasetSplit ?? 'development',
      expected,
      got: got || null,
      source: result.source,
      requiresConfirmation: result.requiresConfirmation,
      outcome,
      elapsedMs,
    });
    console.log(`${outcome.padEnd(20)} ${entry.image} ${entry.layout}/${entry.quality} ${result.source} ${elapsedMs}ms`);
  }
} finally {
  await worker.terminate();
  await paddle.destroy();
}

const counts = {};
for (const result of results) counts[result.outcome] = (counts[result.outcome] ?? 0) + 1;
const summarize = (rows) => ({
  count: rows.length,
  autoExact: rows.filter((row) => row.outcome === 'auto_exact').length,
  autoWrong: rows.filter((row) => row.outcome === 'auto_wrong').length,
  confirmationExact: rows.filter((row) => row.outcome === 'confirmation_exact').length,
  confirmationWrong: rows.filter((row) => row.outcome === 'confirmation_wrong').length,
  missing: rows.filter((row) => row.outcome === 'missing').length,
});
const by = (field) => Object.fromEntries(
  [...new Set(results.map((row) => row[field]))].map((value) => [
    value,
    summarize(results.filter((row) => row[field] === value)),
  ])
);
const report = {
  createdAt: new Date().toISOString(),
  split,
  dataset,
  duplicates,
  overall: summarize(results),
  byLayout: by('layout'),
  byQuality: by('quality'),
  byBanner: by('notificationBanner'),
  results,
};
writeFileSync(path.join(DATA, `benchmark-${split}.json`), JSON.stringify(report, null, 2));
console.log(`\n${split}: ${JSON.stringify(report.overall, null, 2)}`);
console.log(`Private detailed report: ${path.join(DATA, `benchmark-${split}.json`)}`);
