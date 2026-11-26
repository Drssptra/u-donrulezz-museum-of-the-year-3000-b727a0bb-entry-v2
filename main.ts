// SPDX-License-Identifier: MIT
// Museum of the Year 3000 — exhibit label entry (v2 revision).
//
// Writes the approved 114-character label to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt) with no
// trailing newline. The label text itself is frozen; this revision only
// restructures how it is assembled and adds a length guard.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The label is assembled from its two clauses so each stays
// reviewable on its own; the joined result is the entry, unchanged.
const LABEL_PARTS = [
  "Parking meter, c. 2025. Alms box for the god of leaving,",
  "fed coins by drivers begging to stay five minutes longer.",
] as const;

const ENTRY = LABEL_PARTS.join(" ");

// Guard: the entry must be exactly the approved 114-character label,
// with no trailing newline or extra whitespace.
if (ENTRY.length !== 114 || ENTRY !== ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error(
    `Entry validation failed: expected 114 chars, got ${ENTRY.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
