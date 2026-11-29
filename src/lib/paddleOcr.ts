/**
 * PP-OCR plumbing shared by the web extractor and the Node receipt benchmark.
 * This module has no static runtime dependency on ppu-paddle-ocr: the web SDK
 * is loaded only when a receipt actually needs the second engine.
 */
import type { OcrLine, ReceiptDocument } from './ocr';

export interface PaddleRecognitionItem {
  text: string;
  box: { x: number; y: number; width: number; height: number };
  confidence: number;
}

export interface PaddleRecognizer {
  recognize(image: ArrayBuffer): Promise<PaddleRecognitionItem[][]>;
  destroy(): Promise<void>;
}

/** Convert PP-OCR's grouped lines to the document shape used by the existing
 * provider/reference parser. A detected line can contain several words, so
 * split it into tokens while retaining the source box and confidence. */
export function paddleLinesToDocument(
  paddleLines: PaddleRecognitionItem[][],
  width: number,
  height: number
): ReceiptDocument {
  const lines: OcrLine[] = [];
  const textLines: string[] = [];
  for (const paddleLine of paddleLines) {
    const words = paddleLine.flatMap((item) =>
      item.text
        .split(/\s+/)
        .filter(Boolean)
        .map((text) => ({
          text,
          bbox: {
            x0: item.box.x,
            y0: item.box.y,
            x1: item.box.x + item.box.width,
            y1: item.box.y + item.box.height,
          },
          confidence: item.confidence * 100,
        }))
    );
    if (words.length === 0) continue;
    const boxes = paddleLine.map((item) => item.box);
    const line: OcrLine = {
      words,
      bbox: {
        x0: Math.min(...boxes.map((box) => box.x)),
        y0: Math.min(...boxes.map((box) => box.y)),
        x1: Math.max(...boxes.map((box) => box.x + box.width)),
        y1: Math.max(...boxes.map((box) => box.y + box.height)),
      },
    };
    lines.push(line);
    textLines.push(paddleLine.map((item) => item.text).join(' '));
  }
  return { text: textLines.join('\n'), lines, width, height };
}

type WebPaddleService = import('ppu-paddle-ocr/web').PaddleOcrService;

let webServicePromise: Promise<WebPaddleService> | undefined;

async function initializeWebService(): Promise<WebPaddleService> {
  // Metro cannot parse onnxruntime-web's variable worker import. Load the
  // pinned, same-origin esbuild artifact instead; no remote code is executed.
  const load = new Function('url', 'return import(url)') as (
    url: string
  ) => Promise<typeof import('ppu-paddle-ocr/web')>;
  const { PaddleOcrService } = await load('/ocr-models/ppu-paddle-ocr.js');
  const service = new PaddleOcrService({
    model: {
      detection: '/ocr-models/ch_PP-OCRv5_det_mobile.onnx',
      recognition: '/ocr-models/en_PP-OCRv5_rec_mobile.onnx',
      charactersDictionary: '/ocr-models/ppocrv5_en_dict.txt',
    },
    processing: { engine: 'canvas-native' },
    recognition: { minimumConfidence: 0, charactersDictionary: [] },
  });
  await service.initialize();
  return service;
}

function getWebService(): Promise<WebPaddleService> {
  if (!webServicePromise) {
    webServicePromise = initializeWebService().catch((error) => {
      webServicePromise = undefined;
      throw error;
    });
  }
  return webServicePromise;
}

/** Initialize the singleton while the shopper is still in the file picker. */
export async function prewarmWebPaddleRecognizer(): Promise<void> {
  await getWebService();
}

/** Web-only factory. Models are same-origin, pinned PP-OCRv5 English mobile
 * assets; receipt pixels are processed locally and never sent to an OCR API.
 * The service is shared and intentionally not destroyed per receipt. Web
 * extraction is serialized in ocr.ts, so concurrent recognizes cannot race. */
export async function createWebPaddleRecognizer(): Promise<PaddleRecognizer> {
  const service = await getWebService();
  return {
    async recognize(image) {
      const result = await service.recognize(image, { flatten: false, noCache: true });
      return result.lines;
    },
    async destroy() {},
  };
}
