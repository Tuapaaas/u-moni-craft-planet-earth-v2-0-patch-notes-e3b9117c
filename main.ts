// Planet Earth v2.0 Patch Notes — entry program.
//
// Writes one single-line patch note for Planet Earth v2.0 to
// <output dir>/entry.txt, where the output dir comes from the
// MAKEFUN_OUTPUT_DIR environment variable (default /output).
//
// The note, in deadpan changelog voice:
//   Fixed: Mondays no longer ship before the weekend has finished saving.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The patch note for Planet Earth v2.0: a fix that finally shipped.
// Mondays used to arrive before the weekend had finished saving;
// v2.0 corrects the release order. One line, well under 180 characters.
const PATCH_NOTE =
  "Fixed: Mondays no longer ship before the weekend has finished saving.";

// Self-check the competition gate before writing anything:
// UTF-8 text of 1 to 180 characters, not only whitespace, single line,
// and no URLs (the note stands on its own, with no links).
if (PATCH_NOTE.length < 1 || PATCH_NOTE.length > 180) {
  throw new Error(
    `patch note must be 1-180 characters, got ${PATCH_NOTE.length}`,
  );
}
if (!PATCH_NOTE.trim()) {
  throw new Error("patch note must not be only whitespace");
}
if (PATCH_NOTE.includes("\n") || PATCH_NOTE.includes("\r")) {
  throw new Error("patch note must be a single line");
}
if (PATCH_NOTE !== PATCH_NOTE.trim()) {
  throw new Error("patch note must not have leading or trailing whitespace");
}
if (/https?:\/\//.test(PATCH_NOTE)) {
  throw new Error("patch note must not contain a URL");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PATCH_NOTE, "utf8");
console.log(`wrote entry.txt (${PATCH_NOTE.length} chars): ${PATCH_NOTE}`);
