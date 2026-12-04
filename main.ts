// Planet Earth v2.0 Patch Notes — revision entry program.
// Writes one patch note to entry.txt: name memory expires seconds after
// an introduction while face memory is retained indefinitely, including
// the faces flagged for avoidance.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Regression: names now expire within 8 seconds of introduction, while faces remain cached indefinitely, including the ones flagged for avoidance.";

// The bounty gate accepts one line of 1-180 characters; refuse anything
// else here so a bad line fails locally instead of at the server.
const length = [...note].length;
if (length === 0 || length > 180 || note.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), note, "utf8");
