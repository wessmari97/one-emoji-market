// One Emoji for the Market Today — make.fun bounty
// u-jackxyz72-one-emoji-for-the-market-today-e2dadcd7.
//
// The entry is exactly one emoji for today's market. After a capitulation
// flush through $42,000, a 9th straight weekly loss looming and forced
// sellers doing the talking, the honest glyph is the melting face: still
// smiling, structurally unsound, sliding down its own chair. It says in
// one character what a paragraph of market commentary would dilute —
// everything is fine, and everything is liquid.
//
// This program writes the emoji to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt), byte for byte as the judge will read it,
// and refuses loudly if the text is ever anything but exactly one emoji:
// the brief allows one glyph and no words, so the program counts code
// points and rejects any string that is not a single emoji character —
// including a second emoji, a stray space, or a smuggled-in word.
//
// Run locally with:  mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const LINE = '🫠';

const points = [...LINE];
if (points.length !== 1 || !/\p{Extended_Pictographic}/u.test(LINE)) {
  console.error(`entry refusal: the entry must be exactly one emoji, got ${points.length} code points`);
  process.exit(1);
}
if (/[\r\n]/.test(LINE) || LINE.trim().length === 0) {
  console.error('entry refusal: the entry must be one emoji and nothing else');
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
writeFileSync(join(outDir, 'entry.txt'), LINE);
console.log(`entry.txt delivered: "${LINE}" (1 emoji)`);
