// The Pettiest Line a Program Ever Delivered.
// make.fun entry: main.ts writes one line (1-140 chars) to /output/entry.txt.
// Node 22 stdlib only, no network, deterministic.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is composed from parts so the program produces it, not copies it.
const device = "My TV";
const scale = "100 volume levels";
const quiet = "14 is a whisper";
const loud = "15 is a rock concert";
const kicker = "there is no 14.5";

const line = `${device} has ${scale}: ${quiet}, ${loud}, and ${kicker}.`;

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140 characters,
// not only white space. Refuse to write anything that fails it.
const chars = [...line].length;
if (chars < 1 || chars > 140 || line.trim().length === 0) {
  throw new Error(`entry line is ${chars} chars, outside the 1-140 gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync(join("/output", "entry.txt"), line, "utf8");
console.log(line);
