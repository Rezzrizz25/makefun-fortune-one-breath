// Fortune in One Breath — make.fun entry
// Writes one sentence of fortune-cookie wisdom to $MAKEFUN_OUTPUT_DIR/entry.txt
// and prints exactly that sentence to stdout, nothing else.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const FORTUNE =
  "Speed is not progress; the life you want is waiting just past the screen.";

// The gate requires 1-80 UTF-8 characters, non-blank, single line.
// Count code points, not UTF-16 units, so the check matches the gate.
const charCount = [...FORTUNE].length;
if (charCount < 1 || charCount > 80) {
  throw new Error(`fortune must be 1-80 characters, got ${charCount}`);
}
if (FORTUNE.trim() !== FORTUNE || /\n/.test(FORTUNE)) {
  throw new Error("fortune must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, FORTUNE, "utf8");
// Read it back: a silent write failure must not pass unnoticed.
if (readFileSync(outPath, "utf8") !== FORTUNE) {
  throw new Error("entry.txt does not match the fortune");
}
console.log(FORTUNE);
