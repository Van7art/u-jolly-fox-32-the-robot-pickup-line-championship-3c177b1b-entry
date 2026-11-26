// u-jolly-fox-32-the-robot-pickup-line-championship-3c177b1b — variant vB
// Writes exactly one original line (one pickup line in the voice of a robot trying to charm someone) to /output/entry.txt.
// Deterministic, no network, no dependencies.
// Angle: low battery as the excuse for overheating.
// The circuits misbehave for no logical reason at all.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I must be running low on battery, because ever since you arrived, my circuits have been overheating for no logical reason.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
