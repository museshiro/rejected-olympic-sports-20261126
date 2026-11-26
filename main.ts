// Rejected Olympic Sports — make.fun entry
// Writes exactly one line to /output/entry.txt and nothing else.
// No relative writes: the grader sandbox may be read-only, so the only
// filesystem write is the absolute /output path below.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Speed flat-pack assembly: athletes build a bookshelf in under an hour, judged on wobble, tears, and whether it survives the medal ceremony.";

// Gate: the entry must be 1-200 characters, a single line, no trailing newline.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-200 chars on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
