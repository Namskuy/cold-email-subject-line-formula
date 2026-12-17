// The Cold-Email Subject Line Formula
// Evidence-first formula plus one filled example, under 40 words total.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Formula: [Name], spotted [number] [leak] on [company]'s [page/process] — send the screenshot? Example: Maya, spotted 3 broken checkout links on Acme's pricing page — send the screenshot?";

const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
