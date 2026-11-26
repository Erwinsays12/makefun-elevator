// What the Elevator Would Say — entry program.
// Writes the tournament-winning one-liner to /output/entry.txt.
// Deterministic: no clock, no network, no randomness.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You think the doors close on you by accident. I have been doing it on purpose since 2009.";

// The gate only accepts 1–120 characters: refuse to write anything else.
if (LINE.length < 1 || LINE.length > 120 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; must be 1–120.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
console.log(`Wrote ${LINE.length} characters to ${outDir}/entry.txt`);
