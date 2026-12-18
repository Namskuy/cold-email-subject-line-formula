// The Cold-Email Subject Line Formula — tier-check v3
// Their own promise, contradicted by their own flow, is the hook:
// no invented loss figure, nothing that fits another company.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Formula: [Name], your [page] promises '[exact promise]' but [step] [does opposite] — intentional? Example: Maya, your pricing page promises 'no card required' but signup asks for one — intentional?";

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

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
