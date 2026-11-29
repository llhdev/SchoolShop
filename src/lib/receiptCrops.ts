import type { OcrLine, ReceiptDocument } from './ocr';

export interface ReferenceCropRegion {
  box: { x0: number; y0: number; x1: number; y1: number };
  kind: 'label' | 'candidate' | 'telebirr-app';
}

const TELEBIRR_LABEL = /transaction\s*(?:number|no\.?|code)|invoice\s*no\.?/i;
const TELEBIRR_NEAR_REFERENCE = /^D[A-Z0-9]{7,13}$/i;

function clampBox(
  box: { x0: number; y0: number; x1: number; y1: number },
  width: number,
  height: number
): ReferenceCropRegion['box'] {
  return {
    x0: Math.max(0, Math.floor(box.x0)),
    y0: Math.max(0, Math.floor(box.y0)),
    x1: Math.min(width, Math.ceil(box.x1)),
    y1: Math.min(height, Math.ceil(box.y1)),
  };
}

function lineText(line: OcrLine): string {
  return line.words.map((word) => word.text).join(' ');
}

/**
 * Plan a small number of reference-bearing regions for Telebirr. The app puts
 * values in a right-hand column (including its Amharic UI), while invoices and
 * SMS receipts are handled by their labels/URLs. Candidate crops use the whole
 * horizontal band so a split or badly read token still gets a second chance.
 */
export function planTelebirrReferenceCrops(doc: ReceiptDocument): ReferenceCropRegion[] {
  const { width, height, lines } = doc;
  if (width <= 0 || height <= 0 || lines.length === 0) return [];
  const regions: ReferenceCropRegion[] = [];
  const candidateLines = lines.filter((line) =>
    line.words.some((word) => TELEBIRR_NEAR_REFERENCE.test(word.text.replace(/[^A-Za-z0-9]/g, '')))
  );
  const hasBodyCandidate = candidateLines.some(
    (line) => (line.bbox.y0 + line.bbox.y1) / 2 >= height * 0.18
  );

  for (let i = 0; i < lines.length && regions.length < 2; i++) {
    const line = lines[i];
    if (!TELEBIRR_LABEL.test(lineText(line))) continue;
    const next = lines[i + 1];
    regions.push({
      kind: 'label',
      box: clampBox(
        {
          x0: 0,
          y0: line.bbox.y0 - 10,
          x1: width,
          y1: Math.max(line.bbox.y1, next?.bbox.y1 ?? line.bbox.y1) + 10,
        },
        width,
        height
      ),
    });
  }

  const orderedCandidates = [...candidateLines].sort((a, b) => {
    const aBanner = (a.bbox.y0 + a.bbox.y1) / 2 < height * 0.18 ? 1 : 0;
    const bBanner = (b.bbox.y0 + b.bbox.y1) / 2 < height * 0.18 ? 1 : 0;
    return aBanner - bBanner || a.bbox.y0 - b.bbox.y0;
  });
  for (const line of orderedCandidates) {
    if (regions.length >= 3) break;
    const yCenter = (line.bbox.y0 + line.bbox.y1) / 2;
    if (hasBodyCandidate && yCenter < height * 0.18) continue;
    // A full-width band also catches values that Tesseract placed in a
    // separate block on the other side of the label column.
    regions.push({
      kind: 'candidate',
      box: clampBox(
        { x0: 0, y0: line.bbox.y0 - 10, x1: width, y1: line.bbox.y1 + 10 },
        width,
        height
      ),
    });
  }

  const fullText = doc.text;
  const looksLikeInvoice = /invoice\s*(?:details|no\.?)/i.test(fullText);
  const looksLikeSms = /transactioninfo\.ethiotelecom|dear\s+/i.test(fullText);
  if (!looksLikeInvoice && !looksLikeSms && height > width * 1.2) {
    regions.push({
      kind: 'telebirr-app',
      box: clampBox(
        { x0: width * 0.42, y0: height * 0.3, x1: width * 0.99, y1: height * 0.72 },
        width,
        height
      ),
    });
  }

  // Skip exact duplicate boxes while retaining the highest-priority kind.
  const seen = new Set<string>();
  return regions.filter((region) => {
    const key = [region.box.x0, region.box.y0, region.box.x1, region.box.y1].join(':');
    if (seen.has(key)) return false;
    seen.add(key);
    return region.box.x1 > region.box.x0 && region.box.y1 > region.box.y0;
  });
}

export function offsetDocument(
  doc: ReceiptDocument,
  offset: { x: number; y: number },
  width: number,
  height: number
): ReceiptDocument {
  return {
    text: doc.text,
    width,
    height,
    lines: doc.lines.map((line) => ({
      bbox: {
        x0: line.bbox.x0 + offset.x,
        y0: line.bbox.y0 + offset.y,
        x1: line.bbox.x1 + offset.x,
        y1: line.bbox.y1 + offset.y,
      },
      words: line.words.map((word) => ({
        ...word,
        bbox: {
          x0: word.bbox.x0 + offset.x,
          y0: word.bbox.y0 + offset.y,
          x1: word.bbox.x1 + offset.x,
          y1: word.bbox.y1 + offset.y,
        },
      })),
    })),
  };
}
