// Loading screen tip for real life: one sentence, written exactly as judged.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const tip =
  "Tip: If you buy spinach, you have 48 hours before it becomes evidence.";

// Gate guard: the sealed scorer accepts 1-160 characters of UTF-8 text,
// and the brief caps the tip at one sentence of at most 25 words.
const wordCount = tip.trim().split(/\s+/).length;
if (tip.length < 1 || tip.length > 160) {
  throw new Error(`tip length ${tip.length} outside 1-160 characters`);
}
if (wordCount > 25) {
  throw new Error(`tip has ${wordCount} words, over the 25-word cap`);
}
if (/[\r\n]/.test(tip)) {
  throw new Error("tip must be a single line with no newline characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the file is the sentence and nothing else.
writeFileSync(join(outDir, "entry.txt"), tip, "utf8");
