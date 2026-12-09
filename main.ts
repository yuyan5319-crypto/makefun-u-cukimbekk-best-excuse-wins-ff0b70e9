// Best Excuse Wins — make.fun bounty entry.
//
// Writes one killer excuse for missing a deadline — a single sentence,
// 1–140 characters — to /output/entry.txt.
//
// The line: one scene, one cat, one keyboard. Specific (six hours, every
// reminder), sayable out loud, and it lands on a sharp turn: the narrator
// treats waking the cat as the ruder act, not missing the deadline.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const EXCUSE =
  "My cat slept on my keyboard for six hours, purring through every reminder, and waking him felt ruder than missing the deadline.";

const OUT_DIR = process.env.OUTPUT_DIR ?? "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

function main(): void {
  // The gate is strict: UTF-8, 1–140 characters, one sentence.
  const chars = [...EXCUSE].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`excuse is ${chars} characters, must be 1-140`);
  }
  const sentences = EXCUSE.match(/[.!?](?:\s|$)/g) ?? [];
  if (sentences.length !== 1) {
    throw new Error(`excuse has ${sentences.length} sentences, must be 1`);
  }
  if (EXCUSE !== EXCUSE.trim()) {
    throw new Error("excuse has leading or trailing whitespace");
  }

  mkdirSync(dirname(OUT_FILE), { recursive: true });
  // No trailing newline: the file is the line, byte for byte.
  writeFileSync(OUT_FILE, EXCUSE, "utf8");
  console.log(`wrote ${chars} characters to ${OUT_FILE}`);
}

main();
