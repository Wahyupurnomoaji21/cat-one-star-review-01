import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// One-Star Review, Written by the Cat — make.fun entry.
// A single short review, in the voice of a house cat, of its owner's
// work-from-home setup. Grievance: the human bought a fancy chair and
// still steals the cat's spot. Punchline: the cat now charges rent in
// kibble, and retaliates by sitting on the keyboard.
const REVIEW =
  "One star. He bought a $400 ergonomic chair and still sits on MY spot. I now charge rent in kibble and sit on his keyboard.";

// Self-validate the competition gate before writing anything:
// roughly 20 words (accept 10-25) and 1-130 UTF-8 characters.
const words = REVIEW.trim().split(/\s+/);
if (words.length < 10 || words.length > 25) {
  throw new Error(
    `review is ${words.length} words, expected roughly 20 (10-25)`,
  );
}
const charCount = [...REVIEW].length;
if (charCount < 1 || charCount > 130) {
  throw new Error(`review is ${charCount} characters, gate allows 1-130`);
}

// Output directory comes from the harness, never a bare relative path:
// an env value that is relative is resolved against this file's own
// directory, derived from import.meta.url; otherwise it is /output.
const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(repoRoot, process.env.MAKEFUN_OUTPUT_DIR)
  : "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outPath, REVIEW, "utf8");

console.log(`wrote ${outPath} (${words.length} words, ${charCount} chars)`);
