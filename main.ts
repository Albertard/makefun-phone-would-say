// The Funniest Thing Your Phone Would Say — make.fun entry
// Node stdlib only. Writes ENTRY to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I've been on 1% for an hour — I'm not dying, I'm just dramatic.";

const MAX_CHARS = 200;

const chars = [...ENTRY].length;
if (chars < 1 || chars > MAX_CHARS) {
  throw new Error(`ENTRY must be 1-${MAX_CHARS} characters, got ${chars}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("ENTRY must not be only whitespace");
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("ENTRY must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Round-trip verification: what we wrote must read back byte-identical.
const roundTrip = readFileSync(outPath, "utf8");
if (roundTrip !== ENTRY) {
  throw new Error("Round-trip mismatch: entry.txt does not match ENTRY");
}
