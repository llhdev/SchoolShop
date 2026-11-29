// Rebuild the pinned same-origin PP-OCR browser artifact after upgrading the
// SDK/runtime/models. Metro never parses this file; the lazy OCR loader does.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = path.join(ROOT, 'public', 'ocr-models');
await build({
  absWorkingDir: ROOT,
  entryPoints: ['node_modules/ppu-paddle-ocr/web/index.js'],
  outfile: path.join(OUT, 'ppu-paddle-ocr.js'),
  bundle: true,
  format: 'esm',
  platform: 'browser',
  target: 'es2022',
  minify: true,
  conditions: ['onnxruntime-web-use-extern-wasm'],
  legalComments: 'eof',
});

const files = [
  'ch_PP-OCRv5_det_mobile.onnx',
  'en_PP-OCRv5_rec_mobile.onnx',
  'ppocrv5_en_dict.txt',
  'ppu-paddle-ocr.js',
];
const sums = files.map((file) => {
  const hash = createHash('sha256').update(readFileSync(path.join(OUT, file))).digest('hex');
  return `${hash}  ${file}`;
});
writeFileSync(path.join(OUT, 'SHA256SUMS.txt'), `${sums.join('\n')}\n`);
console.log('Built public/ocr-models/ppu-paddle-ocr.js and refreshed SHA256SUMS.txt');
