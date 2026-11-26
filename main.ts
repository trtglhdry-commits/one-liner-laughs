import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Liner Laughs — a single funny line, at most 200 characters.
// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1-200 chars,
// not only whitespace, a single line, no trailing newline.
// The line below is 118 characters — comfortably inside the 200-char gate.
const LINE =
  "I asked my AI to summarise my life, and it refused — citing 47 open tabs, 0 finished tasks, and 1 human past deadline.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

// Enforce the gate in code before writing.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line is ${LINE.length} chars, must be 1-200`);
}
if (LINE.trim().length === 0) {
  throw new Error("line must not be only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (LINE.endsWith("\n")) {
  throw new Error("line must not end with a newline");
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
