// The Cold-Email Subject Line Formula — v2 guardrail hybrid.
// Evidence-first formula plus one filled example, under 40 words:
// length cap, verified-today rule, and no-leak-don't-send rescue.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Formula (≤75 chars): [Name], [number] [leak] on [page] (~$[loss]/mo) — screenshot+fix? Only if verified today; no leak, don't send; swap bracketed slots only. Example: Maya, 3 broken checkout links on pricing (~$4,800/mo) — screenshot+fix?";

// Gate guard counts code points, so ≤ and — each count once.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 280 || !ENTRY.trim()) {
  throw new Error(`entry is ${chars} chars, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
