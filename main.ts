// The One-Line Laugh-Off — make.fun entry
// Writes a single funny line to /output/entry.txt (UTF-8, one line, 1-200 chars).
// Deterministic: no input, no network, no randomness, no timestamps.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My password manager forgot my password, so now we both just stand there pretending we remember.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 chars,
// a single line, and more than whitespace — fail loudly instead of
// shipping an entry the gate would refuse.
const chars = [...ENTRY];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, gate needs 1-200`);
}
if (ENTRY.trim().length === 0 || /[\r\n]/.test(ENTRY)) {
  throw new Error("entry must be one non-blank line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, ENTRY, "utf8");
