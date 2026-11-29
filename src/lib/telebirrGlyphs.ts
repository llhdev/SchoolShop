import type { OcrLine, OcrWord } from './ocr';

export interface TelebirrGlyphCorrection {
  /** Tesseract's original word, including its per-symbol boxes. */
  word: OcrWord;
  rawReference: string;
  reference: string;
}

// Telebirr's current app font draws capital O visibly wider than zero.
// Normalize the symbol's ink-box width by height so scaling does not matter.
// The wide gap is deliberate: older receipt fixtures include O at 0.61–0.65,
// so uncertain geometry must retain shopper confirmation rather than be
// flipped to zero. Boxes wider than a normal O also invalidate the word.
const ZERO_MAX_ASPECT = 0.6;
const CAPITAL_O_MIN_ASPECT = 0.73;
const CAPITAL_O_MAX_ASPECT = 0.96;
const MIN_SYMBOL_HEIGHT = 14;

function cleanToken(text: string): string {
  return text.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
}

/** Correct/confirm every 0/O in a candidate using the symbol boxes of the
 * Tesseract word at the same location. A candidate may differ from the raw
 * word only at 0/O positions; other OCR disagreements are left to arbitration.
 * Undefined means the geometry is missing, ambiguous, or implausible. */
export function resolveTelebirrZeroO(word: OcrWord, candidate?: string): string | undefined {
  const symbols = word.symbols ?? [];
  if (symbols.length !== 10) return undefined;
  const rawReference = symbols.map((symbol) => cleanToken(symbol.text)).join('');
  if (!/^D[A-Z0-9]{9}$/.test(rawReference) || symbols.some((symbol) => cleanToken(symbol.text).length !== 1)) {
    return undefined;
  }

  const requested = cleanToken(candidate ?? word.text);
  if (requested.length !== rawReference.length) return undefined;
  for (let i = 0; i < rawReference.length; i++) {
    if (rawReference[i] === requested[i]) continue;
    if (!/[0O]/.test(rawReference[i]) || !/[0O]/.test(requested[i])) return undefined;
  }

  const resolved = [...rawReference];
  let hasAmbiguity = false;
  for (let i = 0; i < symbols.length; i++) {
    if (!/[0O]/.test(rawReference[i])) continue;
    hasAmbiguity = true;
    const { bbox } = symbols[i];
    const width = bbox.x1 - bbox.x0;
    const height = bbox.y1 - bbox.y0;
    if (width <= 0 || height < MIN_SYMBOL_HEIGHT) return undefined;
    const aspect = width / height;
    if (aspect <= ZERO_MAX_ASPECT) resolved[i] = '0';
    else if (aspect >= CAPITAL_O_MIN_ASPECT && aspect <= CAPITAL_O_MAX_ASPECT) resolved[i] = 'O';
    else return undefined;
  }
  if (!hasAmbiguity) return undefined;
  const reference = resolved.join('');
  // Keep the existing strong-shape guard: an all-letter word needs a real
  // digit elsewhere (or a measured zero) before it can be a transaction ID.
  return /^D(?=[A-Z0-9]*[0-9])[A-Z0-9]{9}$/.test(reference) ? reference : undefined;
}

/** Resolve Tesseract's reference words before scoring and crop refinement.
 * The original symbols stay intact so subsequent crop reads can be mapped
 * back to this same geometric decision. */
export function refineTesseractTelebirrGlyphs(lines: OcrLine[]): {
  lines: OcrLine[];
  corrections: TelebirrGlyphCorrection[];
} {
  const corrections: TelebirrGlyphCorrection[] = [];
  const refinedLines = lines.map((line) => ({
    ...line,
    words: line.words.map((word) => {
      const rawReference = cleanToken(word.text);
      const reference = resolveTelebirrZeroO(word, rawReference);
      if (!reference) return word;
      corrections.push({ word, rawReference, reference });
      return reference === word.text ? word : { ...word, text: reference };
    }),
  }));
  return { lines: refinedLines, corrections };
}

function overlaps(a: OcrWord['bbox'], b: OcrWord['bbox']): boolean {
  const x = Math.min(a.x1, b.x1) - Math.max(a.x0, b.x0);
  const y = Math.min(a.y1, b.y1) - Math.max(a.y0, b.y0);
  const minHeight = Math.min(a.y1 - a.y0, b.y1 - b.y0);
  return x > 0 && minHeight > 0 && y >= minHeight * 0.5;
}

/** PP-OCR exposes line boxes rather than symbol boxes. Reuse a Tesseract
 * glyph decision only for a spatially matching PP-OCR word, never for an
 * identical-looking token elsewhere (for example, a notification banner). */
export function refinePaddleTelebirrGlyphs(
  lines: OcrLine[],
  corrections: TelebirrGlyphCorrection[]
): OcrLine[] {
  if (corrections.length === 0) return lines;
  return lines.map((line) => ({
    ...line,
    words: line.words.map((word) => {
      const matches = corrections
        .filter((correction) => overlaps(correction.word.bbox, word.bbox))
        .map((correction) => resolveTelebirrZeroO(correction.word, word.text))
        .filter((reference): reference is string => Boolean(reference));
      const unique = [...new Set(matches)];
      return unique.length === 1 ? { ...word, text: unique[0] } : word;
    }),
  }));
}
