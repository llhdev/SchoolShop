// Shared Node harness for the real receipt extraction modules. The browser
// uses ppu-paddle-ocr/web; this file is dev tooling and never enters Expo.
import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import path from 'path';
import { fileURLToPath, pathToFileURL } from 'url';
import ts from 'typescript';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const RUNTIME = path.join(ROOT, '.tmp-audit', 'receipt-runtime');

/** Transpile the self-contained TS modules and make their relative ESM
 * imports explicit so Node executes the same production parsing/arbitration. */
export async function compileReceiptModules() {
  mkdirSync(RUNTIME, { recursive: true });
  const names = ['ocr', 'paddleOcr', 'receiptCrops', 'receiptArbitration', 'telebirrGlyphs'];
  for (const name of names) {
    const source = readFileSync(path.join(ROOT, 'src', 'lib', `${name}.ts`), 'utf8');
    const compiled = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.ES2022, target: ts.ScriptTarget.ES2022 },
    }).outputText.replace(
      /(from\s+|import\()(['"])(\.\/[A-Za-z]+)\2/g,
      (_match, prefix, quote, specifier) => `${prefix}${quote}${specifier}.mjs${quote}`
    );
    writeFileSync(path.join(RUNTIME, `${name}.mjs`), compiled);
  }
  return Object.fromEntries(
    await Promise.all(
      names.map(async (name) => [
        name,
        await import(pathToFileURL(path.join(RUNTIME, `${name}.mjs`)).href),
      ])
    )
  );
}

/** Reuse model sessions across fixtures, as the app reuses them across crops. */
export async function createSharedNodePaddleRecognizer() {
  const { PaddleOcrService } = await import('ppu-paddle-ocr');
  const modelRoot = path.join(ROOT, 'public', 'ocr-models');
  const service = new PaddleOcrService({
    model: {
      detection: path.join(modelRoot, 'ch_PP-OCRv5_det_mobile.onnx'),
      recognition: path.join(modelRoot, 'en_PP-OCRv5_rec_mobile.onnx'),
      charactersDictionary: path.join(modelRoot, 'ppocrv5_en_dict.txt'),
    },
    processing: { engine: 'canvas-native' },
    recognition: { minimumConfidence: 0 },
    session: { executionProviders: ['cpu'] },
  });
  await service.initialize();
  return {
    async createRecognizer() {
      return {
        async recognize(image) {
          const result = await service.recognize(image, { flatten: false, noCache: true });
          return result.lines;
        },
        async destroy() {},
      };
    },
    async destroy() {
      await service.destroy();
    },
  };
}

export function bufferToArrayBuffer(buffer) {
  return buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
}
