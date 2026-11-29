// Pure regression guards for Telebirr arbitration, glyph geometry and crops.
import assert from 'node:assert/strict';
import { compileReceiptModules } from './receipt-ocr-runtime.mjs';

const { receiptArbitration, receiptCrops, telebirrGlyphs } = await compileReceiptModules();
const { arbitrateTelebirr } = receiptArbitration;
const { offsetDocument, planTelebirrReferenceCrops } = receiptCrops;

const candidate = (reference, score = 50) => ({ provider: 'telebirr', reference, score });
const engine = (reference, ranked = []) => ({
  result: reference ? { provider: 'telebirr', reference } : {},
  ranked,
});

let outcome = arbitrateTelebirr(engine('DK44P11T94'), engine('DK44P11T94'));
assert.equal(outcome.reference, 'DK44P11T94');
assert.equal(outcome.source, 'consensus');
assert.equal(outcome.requiresConfirmation, false);

outcome = arbitrateTelebirr(engine('DKQ5P9VO6Z'), engine('DKQ5P9VO6Z'));
assert.equal(outcome.requiresConfirmation, true, 'matching 0/O reads still need shopper confirmation');

outcome = arbitrateTelebirr(engine('DKQ5P9V06Z'), engine('DKQ5P9VO6Z'));
assert.equal(outcome.reference, undefined, '0/O conflicts must not prefill a guessed ID');
assert.equal(outcome.source, 'none');

outcome = arbitrateTelebirr(engine('DK44P11794'), engine('DK44P11T94'));
assert.equal(outcome.reference, undefined, 'conflicting engines must not prefill a guessed ID');
assert.equal(outcome.source, 'none');

outcome = arbitrateTelebirr(engine('DK44P11T94'), engine(undefined));
assert.equal(outcome.reference, 'DK44P11T94');
assert.equal(outcome.requiresConfirmation, true, 'one reader alone needs shopper confirmation');

outcome = arbitrateTelebirr(
  engine(undefined, [candidate('DKL3GEO8CT')]),
  engine('DKL3GEO8CT', [candidate('DKL3GEO8CT')])
);
assert.equal(outcome.reference, 'DKL3GEO8CT');
assert.equal(outcome.source, 'consensus', 'a shared strong candidate can rescue an abstention');

outcome = arbitrateTelebirr(engine(undefined), engine(undefined));
assert.equal(outcome.source, 'none');
assert.equal(outcome.reference, undefined);

outcome = arbitrateTelebirr(
  engine('DKP8MZ3B8O'),
  engine('DKP8MZ3B8O'),
  new Set(['DKP8MZ3B8O'])
);
assert.equal(outcome.requiresConfirmation, false, 'measured 0/O glyphs do not need a shopper glance');

const geometricWord = (text, aspects = {}, height = 20) => {
  let x = 100;
  const symbols = [...text].map((symbol, index) => {
    const width = aspects[index] === undefined ? 14 : aspects[index] * height;
    const glyph = {
      text: symbol,
      confidence: 95,
      bbox: { x0: x, y0: 100, x1: x + width, y1: 100 + height },
    };
    x += width + 3;
    return glyph;
  });
  return { text, confidence: 90, bbox: { x0: 100, y0: 100, x1: x, y1: 100 + height }, symbols };
};

let glyphWord = geometricWord('DKP8MZ3B80', { 9: 0.82 });
assert.equal(telebirrGlyphs.resolveTelebirrZeroO(glyphWord), 'DKP8MZ3B8O', 'wide final glyph is O');
assert.equal(
  telebirrGlyphs.resolveTelebirrZeroO(glyphWord, 'DKP8MZ3B8O'),
  'DKP8MZ3B8O',
  'the second engine may disagree only at measured 0/O positions'
);
assert.equal(
  telebirrGlyphs.resolveTelebirrZeroO(glyphWord, 'DKP8MZ3B8A'),
  undefined,
  'geometry must not hide a non-0/O engine disagreement'
);

glyphWord = geometricWord('DKPONCGYJ6', { 3: 0.6 });
assert.equal(telebirrGlyphs.resolveTelebirrZeroO(glyphWord), 'DKP0NCGYJ6', 'narrow glyph is zero');
glyphWord = geometricWord('DKN6JZ5K0M', { 8: 0.8 });
assert.equal(telebirrGlyphs.resolveTelebirrZeroO(glyphWord), 'DKN6JZ5KOM', 'a wide raw zero becomes O');
glyphWord = geometricWord('DKQ8ORBK06', { 4: 0.86, 8: 0.6 });
assert.equal(telebirrGlyphs.resolveTelebirrZeroO(glyphWord), 'DKQ8ORBK06', 'mixed O and zero stay distinct');

for (const [text, index, aspect] of [
  ['DKJ9EJGOHD', 7, 14 / 23],
  ['DKK9GOHMQN', 5, 11 / 17],
  ['DKKOG8HPM2', 3, 12 / 19],
]) {
  assert.equal(
    telebirrGlyphs.resolveTelebirrZeroO(geometricWord(text, { [index]: aspect })),
    undefined,
    `known narrow-O layout must abstain at ${aspect}`
  );
}
assert.equal(
  telebirrGlyphs.resolveTelebirrZeroO(geometricWord('DKP8MZ3B80', { 9: 0.71 })),
  undefined,
  'the uncertainty band abstains'
);
assert.equal(
  telebirrGlyphs.resolveTelebirrZeroO(geometricWord('DKP8MZ3B80', { 9: 0.82 }, 12)),
  undefined,
  'tiny glyphs abstain'
);
assert.equal(
  telebirrGlyphs.resolveTelebirrZeroO(geometricWord('DKPOMWO4YO', { 3: 1.08, 6: 0.85, 9: 0.85 })),
  undefined,
  'implausible boxes invalidate the whole word'
);

glyphWord = geometricWord('DKP8MZ3B80', { 9: 0.82 });
const glyphLine = { words: [glyphWord], bbox: glyphWord.bbox };
const tesseractGlyphs = telebirrGlyphs.refineTesseractTelebirrGlyphs([glyphLine]);
assert.equal(tesseractGlyphs.lines[0].words[0].text, 'DKP8MZ3B8O');
assert.equal(tesseractGlyphs.corrections.length, 1);
const paddleLine = { words: [{ ...glyphWord, text: 'DKP8MZ3B80', symbols: undefined }], bbox: glyphWord.bbox };
assert.equal(
  telebirrGlyphs.refinePaddleTelebirrGlyphs([paddleLine], tesseractGlyphs.corrections)[0].words[0].text,
  'DKP8MZ3B8O'
);
const distantPaddleWord = {
  ...paddleLine.words[0],
  bbox: { x0: 100, y0: 500, x1: 300, y1: 520 },
};
assert.equal(
  telebirrGlyphs.refinePaddleTelebirrGlyphs(
    [{ words: [distantPaddleWord], bbox: distantPaddleWord.bbox }],
    tesseractGlyphs.corrections
  )[0].words[0].text,
  'DKP8MZ3B80',
  'a matching token elsewhere must not borrow this word’s geometry'
);

const word = (text, y0) => ({
  text,
  confidence: 90,
  bbox: { x0: 550, y0, x1: 720, y1: y0 + 30 },
});
const line = (text, y0) => {
  const words = [word(text, y0)];
  return { words, bbox: { x0: 550, y0, x1: 720, y1: y0 + 30 } };
};
const doc = {
  text: 'notification DKL5GEMMSN\nbody DKL3GEO8CT',
  width: 800,
  height: 1600,
  lines: [line('DKL5GEMMSN', 40), line('DKL3GEO8CT', 900)],
};
const crops = planTelebirrReferenceCrops(doc);
assert(crops.some((crop) => crop.kind === 'candidate' && crop.box.y0 >= 890));
assert(!crops.some((crop) => crop.kind === 'candidate' && crop.box.y0 < 100));
assert(crops.some((crop) => crop.kind === 'telebirr-app'));

const shifted = offsetDocument(
  { text: 'DKL3GEO8CT', width: 100, height: 50, lines: [line('DKL3GEO8CT', 10)] },
  { x: 20, y: 30 },
  800,
  1600
);
assert.equal(shifted.lines[0].words[0].bbox.x0, 570);
assert.equal(shifted.lines[0].words[0].bbox.y0, 40);
assert.equal(shifted.width, 800);

console.log('Telebirr arbitration, glyph-geometry and crop-planning tests passed.');
