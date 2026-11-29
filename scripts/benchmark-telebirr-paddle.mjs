// Offline PP-OCR-only baseline for the redacted Telebirr fixture corpus.
// The production pipeline adds QR, layout crops and Tesseract arbitration;
// this script isolates whether the stock PP-OCR model is useful before tuning.
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import jpeg from 'jpeg-js';
import {
  bufferToArrayBuffer,
  compileReceiptModules,
  createSharedNodePaddleRecognizer,
} from './receipt-ocr-runtime.mjs';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const FIXTURES = path.join(ROOT, 'scripts', 'receipt-fixtures');
const OUT = path.join(ROOT, '.tmp-audit');
mkdirSync(OUT, { recursive: true });

const { ocr, paddleOcr: paddle } = await compileReceiptModules();
const manifest = JSON.parse(readFileSync(path.join(FIXTURES, 'manifest.json'), 'utf8'));
const entries = manifest.filter((entry) => entry.provider === 'telebirr');
const service = await createSharedNodePaddleRecognizer();
const recognizer = await service.createRecognizer();

let exact = 0;
const results = [];
try {
  for (const entry of entries) {
    const file = path.join(FIXTURES, entry.file);
    const started = performance.now();
    const bytes = readFileSync(file);
    const recognized = await recognizer.recognize(bufferToArrayBuffer(bytes));
    const raw = jpeg.decode(bytes, { maxMemoryUsageInMB: 512 });
    const doc = paddle.paddleLinesToDocument(recognized, raw.width, raw.height);
    const parsed = ocr.parseReceiptDocument(doc, 'telebirr');
    const got = parsed.reference ?? '';
    const ok = parsed.provider === 'telebirr' && got.toUpperCase() === entry.reference.toUpperCase();
    if (ok) exact++;
    const elapsedMs = Math.round(performance.now() - started);
    results.push({ file: entry.file, expected: entry.reference, got, exact: ok, elapsedMs });
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${entry.file} expected=${entry.reference} got=${got || '?'} ${elapsedMs}ms`);
  }
} finally {
  await service.destroy();
}

writeFileSync(path.join(OUT, 'telebirr-paddle-baseline.json'), JSON.stringify(results, null, 2));
console.log(`\nPP-OCR-only exact: ${exact}/${entries.length} (${((100 * exact) / entries.length).toFixed(1)}%)`);
