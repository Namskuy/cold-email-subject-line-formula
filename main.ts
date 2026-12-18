// The Cold-Email Subject Line Formula — tier-check v4
// Two-sided proof: their exact promise quoted against their exact
// opposite, so the subject proves itself before it is opened.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Formula: [Name], your [page] promises '[exact promise]' but [step] says '[exact opposite]' — intentional? Example: Maya, your pricing page promises 'no card required' but signup step 2 says 'card required to continue' — intentional?";

// Brief: one reusable formula plus one filled example, under 40 words.
const words = ENTRY.split(/\s+/).filter(Boolean).length;
if (words >= 40) {
  throw new Error(`entry is ${words} words, brief asks under 40`);
}
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
}
if (!ENTRY.includes("Example:") || ENTRY.includes("\n")) {
  throw new Error("entry needs its filled example on one line");
}
// The example must mirror the formula: promise quote, step, opposite quote.
for (const mirror of ["'no card required'", "step 2", "'card required to continue'"]) {
  if (!ENTRY.includes(mirror)) throw new Error(`example missing ${mirror}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
