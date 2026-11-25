// One-Liner Laugh Lab — make.fun bounty u-suroso-69-one-liner-laugh-lab-6ccf3aae
// The program writes a single short funny line to /output/entry.txt:
// the excuse a robot vacuum gives after eating a sock.
// Gate: UTF-8 text, 1–200 characters, not only whitespace.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

// The entry: a deadpan bureaucratic incident report. The joke lands on
// three beats — "single" (an unpaired sock), "unsupervised", and
// "dressed as dust" — then closes the case, so the vacuum is not guilty,
// the sock is.
const ENTRY =
  "Per my incident report, the sock entered my mouth voluntarily — it was single, unsupervised, and dressed as dust. Case closed.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`Entry must be 1-200 characters, got ${ENTRY.length}`);
}
if (!ENTRY.trim()) {
  throw new Error("Entry must not be only whitespace");
}

// Primary target is /output/entry.txt (the sealed scorer reads it there).
// Only if /output cannot be created (e.g. a local dry run without root)
// fall back to ./output/entry.txt so the line can still be inspected.
let targetDir = outDir;
let targetFile = outFile;
try {
  mkdirSync(targetDir, { recursive: true });
} catch {
  targetDir = join(process.cwd(), "output");
  targetFile = join(targetDir, "entry.txt");
  mkdirSync(targetDir, { recursive: true });
}
writeFileSync(targetFile, ENTRY, "utf8");
// The grader collects outputs as another user: leave the file world-readable.
chmodSync(targetFile, 0o644);

console.log(`Wrote ${ENTRY.length} characters to ${targetFile}`);
console.log(ENTRY);
