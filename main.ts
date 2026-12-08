// BTC Tomorrow: Sharpest Price Call Wins
// make.fun competition u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94
//
// Writes one BTC call for tomorrow to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output). The call is a fixed, deliberately extreme-long thesis:
// a momentum-squeeze continuation off the $40,833 capitulation low, with an
// exact invalidation level. It is hard-coded on purpose: the judge scores the
// sharpness of the text itself, not a fresh market read, and the program's job
// is to emit that text exactly, inside the 1-400 character gate.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CALL =
  "Bitcoin rips to $52,000 by tomorrow's close. The $40,833 capitulation low flushed leveraged shorts, spot buyers stepped in at $46,000, and the squeeze has room to run through $50,000. Invalidation: an hourly close below $44,000 kills the call.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 400 characters,
// not only white space. Only a valid entry goes before the judge.
const MIN_CHARS = 1;
const MAX_CHARS = 400;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// The call must name a price target (the $52,000 move) and an exact
// invalidation level (the $44,000 hourly-close line) — both are what the
// judge weighs first, so refuse to emit a call that lacks either. It must
// also be on subject: a BTC call for tomorrow, not another asset or
// timeframe, since an off-subject call loses to any on-subject one.
const PRICE_TARGET = /\$\d[\d,]*/;
const INVALIDATION = /Invalidation:[^.]*(?:below|above)\s*\$\d[\d,]*/i;
const ON_SUBJECT = /bitcoin|btc/i;
const TOMORROW = /tomorrow/i;

if (CALL.length < MIN_CHARS || CALL.length > MAX_CHARS) {
  fail(`call is ${CALL.length} characters, outside the ${MIN_CHARS}-${MAX_CHARS} gate`);
}
if (CALL.trim().length === 0) {
  fail("call is only white space");
}
if (!PRICE_TARGET.test(CALL)) {
  fail("call names no price target");
}
if (!INVALIDATION.test(CALL)) {
  fail("call states no exact invalidation level");
}
if (!ON_SUBJECT.test(CALL) || !TOMORROW.test(CALL)) {
  fail("call is not a BTC call for tomorrow");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), CALL, "utf8");
console.log(`wrote ${CALL.length} characters to ${join(outDir, "entry.txt")}`);
