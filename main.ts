// Name the Final Boss — make.fun
// Program (harness program/v1): writes the entry — one original final-boss
// name, and nothing else — to /output/entry.txt.
//
// Champion pick: "Grave of Tomorrows" — a grave for every tomorrow: the boss
// that ends the future itself. Three words, 18 characters, spoken aloud it
// lands like a last-encounter title: short, paradoxical, impossible to forget.
// No trailing newline: the file is exactly the name, 18 bytes. A tie on
// Judge win rate goes to the smaller text, so every byte counts.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = "Grave of Tomorrows";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-60 characters, not
// only whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 60 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-60`);
}

const outDir = "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars, no trailing newline)`);
