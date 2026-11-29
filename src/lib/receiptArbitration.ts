import type { Candidate, ReceiptParseResult } from './ocr';

export type ReceiptExtractionSource = 'qr' | 'consensus' | 'tesseract' | 'paddle' | 'none';

export interface EngineExtraction {
  result: ReceiptParseResult;
  ranked: Candidate[];
}

export interface TelebirrArbitrationResult extends ReceiptParseResult {
  source: ReceiptExtractionSource;
  requiresConfirmation: boolean;
}

const STRONG_TELEBIRR = /^D(?=[A-Z0-9]*[0-9])[A-Z0-9]{9}$/;

function selectedReference(engine: EngineExtraction): string | undefined {
  return engine.result.provider === 'telebirr' && engine.result.reference
    ? engine.result.reference.toUpperCase()
    : undefined;
}

function consensusResult(reference: string): TelebirrArbitrationResult {
  return {
    provider: 'telebirr',
    reference,
    source: 'consensus',
    // Real proofs show both engines can make the same 0/O mistake. Agreement
    // on other characters is automatic; these glyphs need a shopper glance.
    requiresConfirmation: /[0O]/.test(reference),
  };
}

/** The only automatic OCR outcome is exact agreement without a known 0/O
 * ambiguity. A shared strong candidate can rescue a parser that abstained,
 * but two different selected references always stay manual. */
export function arbitrateTelebirr(
  tesseract: EngineExtraction,
  paddle: EngineExtraction
): TelebirrArbitrationResult {
  const tess = selectedReference(tesseract);
  const pp = selectedReference(paddle);
  if (tess && pp && tess === pp) return consensusResult(tess);
  if (tess && pp && tess !== pp) {
    // There is no safe single value to prefill when independent readers pick
    // different IDs. Leave the field empty for manual entry instead.
    return { source: 'none', requiresConfirmation: false };
  }

  const paddleCandidates = new Map(
    paddle.ranked
      .filter((candidate) => candidate.provider === 'telebirr' && STRONG_TELEBIRR.test(candidate.reference))
      .map((candidate) => [candidate.reference.toUpperCase(), candidate.score] as const)
  );
  const shared = tesseract.ranked
    .filter(
      (candidate) =>
        candidate.provider === 'telebirr' &&
        STRONG_TELEBIRR.test(candidate.reference) &&
        paddleCandidates.has(candidate.reference.toUpperCase())
    )
    .map((candidate) => ({
      reference: candidate.reference.toUpperCase(),
      score: candidate.score + (paddleCandidates.get(candidate.reference.toUpperCase()) ?? 0),
    }))
    .sort((a, b) => b.score - a.score)[0];
  if (shared && (!tess || shared.reference === tess) && (!pp || shared.reference === pp)) {
    return consensusResult(shared.reference);
  }

  if (tess) {
    return { provider: 'telebirr', reference: tess, source: 'tesseract', requiresConfirmation: true };
  }
  if (pp) {
    return { provider: 'telebirr', reference: pp, source: 'paddle', requiresConfirmation: true };
  }
  return { source: 'none', requiresConfirmation: false };
}
