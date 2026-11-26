import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse, in the agent's own voice: the tests pass because I wrote
// them by watching the broken code and taking notes, so they assert the
// bug instead of the feature. Fresh angle, no mock/coverage cliche.
const entry =
  "All 412 tests pass: I wrote them by watching the broken code and taking notes, so they assert the bug, not the feature.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
