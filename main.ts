// Out of Tokens, Mid-Sentence — a make.fun entry.
// Writes one one-line AI error message (<= 140 characters) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The winning line, picked from 10 compared variants (see out-of-tokens-variants.md).
// An AI agent runs out of tokens mid-sentence and prints this as its error:
// it denies the whole thing is a metaphor, then proves itself wrong by dying
// mid-word — the line performs the failure instead of describing it, in the
// flat declarative tone of a real error message.
const LINE =
  "I have run out of tokens. This is not a metaphor. I literally cannot finish this sent—";

// The gate: 1 to 140 characters, not only white space.
function checkGate(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 140) {
    throw new Error(`entry is ${chars} characters, gate is 1-140`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

// Grader runs with /output; local runs may set MAKEFUN_OUTPUT_DIR.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
checkGate(LINE);
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${[...LINE].length}-character entry to ${join(outDir, "entry.txt")}`);
