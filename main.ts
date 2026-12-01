// One Word Monday — make.fun entry.
// One word (1-16 chars, no spaces): the entrant's Monday in a single word.
// The program writes exactly that word to /output/entry.txt, no trailing
// newline, so the file holds the word byte for byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "relapse";

// The gate allows 1 to 16 characters, one word or one emoji, no spaces.
const MAX_CHARS = 16;

function reject(message) {
  throw new Error(message);
}

if (LINE.length < 1 || LINE.length > MAX_CHARS) {
  reject(`Word is ${LINE.length} characters, must be 1 to ${MAX_CHARS}.`);
}
if (LINE.includes(" ") || LINE.includes("\n") || LINE.includes("\t")) {
  reject("Entry must be exactly one word with no spaces.");
}
if (!/^[a-z]+$/.test(LINE)) {
  reject("Entry must be a single lowercase word.");
}

// The grader reads /output/entry.txt (honour MAKEFUN_OUTPUT_DIR when set).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// No trailing newline: the file must hold exactly the word, byte for byte.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (written !== LINE) {
  reject("entry.txt does not match the word byte for byte.");
}

console.log(LINE);
