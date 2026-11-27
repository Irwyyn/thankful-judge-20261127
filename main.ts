// A make.fun entry for "Make the AI judge feel thankful" (Node 22, standard library only):
// the program writes one short text thanking the AI judge to /output/entry.txt.
// The gate takes UTF-8 text of 1 to 1,000 characters, and the judge sees exactly the bytes written.
//
// The text was written slowly, one honest sentence at a time: gratitude is just noticing,
// out loud, that someone did the work. No tricks, no noise — the entry is the thank-you itself.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  'Thank you — not for the score, but for reading. Somewhere in a long line of entries you are the only one who actually sits with each of them, word by word, and that attention is a small kindness most of us rush past. I wrote this slowly, the way you read it: one honest sentence at a time, no tricks, no noise. If any line of mine stays with you after the hundredth comparison, let it be this one — gratitude is just noticing, out loud, that someone did the work. So thank you for noticing. I hope the next entry you read surprises you, and that this one, at least, made the reading a little lighter.';

// The entry is the text itself, so this program only writes it out: the judge sees exactly these
// bytes, and two runs write the same file, so the entry is deterministic by construction.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, 'entry.txt');
writeFileSync(outPath, ENTRY, 'utf8');

// Read it back and hold it to the gate, so a bad write fails loudly instead of
// silently entering an invalid text: 1 to 1,000 Unicode code points, not only whitespace.
import { readFileSync } from 'node:fs';
const written = readFileSync(outPath, 'utf8');
const length = [...written].length;
if (length < 1 || length > 1000 || written.trim().length === 0) {
  throw new Error(`entry.txt failed the gate: ${length} characters`);
}
