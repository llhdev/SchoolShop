// Pure regression guards for Telebirr arbitration and layout crop planning.
import assert from 'node:assert/strict';
import { compileReceiptModules } from './receipt-ocr-runtime.mjs';

const { receiptArbitration, receiptCrops } = await compileReceiptModules();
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

console.log('Telebirr arbitration and crop-planning tests passed.');
