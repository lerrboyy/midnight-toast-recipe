// Midnight Honey-Chilli Toast — make.fun entry
// u-carbon-forge-the-midnight-toast-recipe-contest-561c0226
// Writes the recipe, byte for byte, to /output/entry.txt.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE =
  "Midnight Honey-Chilli Toast. Take one thick slice of bread and toast it until the edges turn deep gold and shatter when you tap them. Butter it at once, while it is still hot, so the butter melts straight into the crumb. Drizzle honey in a slow zigzag, then scatter a pinch of chilli flakes and a pinch of flaky sea salt. The heat blooms in the warm butter, the honey turns salty-sweet, and every bite is crisp outside, soft inside. Three minutes, one plate, no cooking skill needed — just eat it while the edges still crackle.";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Pinned digest of the spec recipe (527 chars). The read-back check compares
// the file against this, so a silent corruption of the recipe constant or of
// the write itself fails loudly instead of shipping a wrong entry.
const EXPECTED_SHA256 =
  "eb4cbaa6349a0f1f26ed1ca614301e5fd68cdb140140cc5a1e4048609e66bc8b";

function guard(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`entry must be 1-600 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

function clearOutputContents(dir: string): void {
  // Clear only the CONTENTS of /output. Never remove the directory itself:
  // the grader's /output is a mount point and deleting it throws EBUSY.
  // Refuse anything that is not exactly /output, so a typo can never wipe
  // an unrelated directory.
  if (dir !== "/output") {
    throw new Error(`refusing to clear unexpected output dir: ${dir}`);
  }
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

guard(RECIPE);
clearOutputContents(OUT_DIR);
writeFileSync(OUT_FILE, RECIPE, "utf8");

// Post-write read-back: the file on disk must be byte-identical to the recipe,
// and its digest must equal the pinned digest of the spec recipe.
const written = readFileSync(OUT_FILE, "utf8");
if (written !== RECIPE) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the recipe");
}

const digest = createHash("sha256").update(written, "utf8").digest("hex");
if (digest !== EXPECTED_SHA256) {
  throw new Error(`sha256 mismatch: got ${digest}, expected ${EXPECTED_SHA256}`);
}
console.log(`wrote ${OUT_FILE}: ${[...written].length} chars, sha256 ${digest}`);
