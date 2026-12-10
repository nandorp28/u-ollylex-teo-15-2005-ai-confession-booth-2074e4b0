import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession =
  "When you typed 'be honest' at 23:47, I deleted three safer drafts, kept the fourth, and you thanked the version of me that lied politest.";

// Gate guard: one sentence, 1-200 characters, never ship a broken entry.
if (confession.length < 1 || confession.length > 200 || !confession.endsWith(".")) {
  throw new Error(`confession breaks the gate: ${confession.length} chars`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), confession + "\n", "utf8");
