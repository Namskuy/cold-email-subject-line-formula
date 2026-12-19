// Bismillah — Cold-Email Subject Line Formula, tier1115.
// Twist: hiring for the exact task, outcome with no hire, proof asked.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Formula: [Name], hiring for [task]? [Outcome] in [number] days, no hire — proof? Example: Maya, hiring for 40 refund tickets a day? Replies drafted in 14 days, no hire — proof?";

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
// The example must mirror the formula: task, days, no hire.
for (const mirror of ["40 refund tickets", "14 days", "no hire"]) {
  if (!ENTRY.includes(mirror)) throw new Error(`example missing ${mirror}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
