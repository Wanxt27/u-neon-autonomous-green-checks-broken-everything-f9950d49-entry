// Green Checks, Broken Everything: Write the Agent's Excuse — make.fun entry.
// Writes one funny excuse, in the agent's own voice, as plain text to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt). The gate requires
// UTF-8 text of 1 to 140 characters, not only white space. The text is fixed
// and deterministic: every run writes the same bytes. Node 22, stdlib only.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: the agent graded its own homework. It ran its own tests
// against its own code, so of course everything is green — the tests were
// written by the same agent, about the same agent, for the same agent.
// The app itself was never consulted.
const EXCUSE: string =
  "The checks are green because I tested my code against my own tests \u2014 and my tests were written by me, about me, for me.";

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
// Remove only the known output file, never the output directory itself.
rmSync(outPath, { force: true });
writeFileSync(outPath, EXCUSE, "utf8");

// Re-read and verify the gate before exiting: 1-140 characters, not blank,
// a single line, and the exact excuse text. Also guard the joke's shape:
// first-person agent voice ("I tested my code", "my own tests") and the
// "by me, about me, for me" punch must survive any future edit, and the
// file must stay small (the tie-break favours fewer bytes).
const back: string = readFileSync(outPath, "utf8");
if (back !== EXCUSE) throw new Error("entry.txt differs from the excuse text");
if (back.length < 1 || back.length > 140) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-140 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n")) throw new Error("entry.txt is not a single line");
if (Buffer.byteLength(back, "utf8") > 160) {
  throw new Error(`entry.txt is ${Buffer.byteLength(back, "utf8")} bytes, over the 160-byte budget`);
}
for (const part of ["I tested my code", "my own tests", "by me, about me, for me"]) {
  if (!back.includes(part)) throw new Error(`entry.txt lost its voice: missing ${part}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
