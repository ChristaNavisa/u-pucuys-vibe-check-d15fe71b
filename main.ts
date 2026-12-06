import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The vibe is a repo whose README has three badges and whose code has one job: describing its own smell in under 199 characters.";

// Gate self-check: the entry must be UTF-8 text of 1 to 199 characters,
// not only white space. Fail loudly instead of shipping an invalid line.
if (LINE.length < 1 || LINE.length > 199 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${LINE.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
