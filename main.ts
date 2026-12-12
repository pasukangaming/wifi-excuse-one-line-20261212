import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The router speaks for itself: one excuse, one line, no trailing newline.
const line: string =
  "Sorry, I saw your neighbour's microwave, 23 hungry devices, and one bar of dignity left — so I blinked orange and pretended to be unplugged.";

if (line.length === 0 || line.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${line.length}.`);
}
if (/[\r\n]/.test(line)) {
  throw new Error("Entry must be a single line.");
}

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
mkdirSync(outputDir, { recursive: true });

const entryPath = join(outputDir, "entry.txt");
writeFileSync(entryPath, line, "utf8");

// Read back and verify exactly what landed on disk.
const written = readFileSync(entryPath, "utf8");
if (written !== line) {
  throw new Error("Written entry does not match the intended line.");
}

console.log(`${line} (${line.length} characters)`);
