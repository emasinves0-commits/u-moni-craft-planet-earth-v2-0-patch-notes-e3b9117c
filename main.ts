// Planet Earth v2.0 Patch Notes — revision entry program.
// Writes one patch note to entry.txt: names expire seconds after an
// introduction while faces stay cached for life, with the
// avoidance-flagged ones pinned against eviction.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Regression: names expire in 8 seconds; faces are cached for life, with the avoidance-flagged ones pinned.";

// The bounty gate accepts one line of 1-180 characters; refuse anything
// else here so a bad line fails locally instead of at the server.
const length = [...note].length;
if (length === 0 || length > 180 || note.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), note, "utf8");
