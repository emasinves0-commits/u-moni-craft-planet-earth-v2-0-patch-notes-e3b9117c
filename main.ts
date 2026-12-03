// Planet Earth v2.0 Patch Notes — entry program.
// Writes one patch note to entry.txt: wisdom teeth filed as deprecated
// hardware that still ships in most new humans, removal billed separately.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Deprecated: wisdom teeth. Still shipping in 65% of new humans; removal sold separately.";

// The bounty gate accepts one line of 1-180 characters; refuse anything
// else here so a bad line fails locally instead of at the server.
const length = [...note].length;
if (length === 0 || length > 180 || note.includes("\n")) {
  throw new Error(`invalid entry: ${length} chars`);
}

const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), note, "utf8");
