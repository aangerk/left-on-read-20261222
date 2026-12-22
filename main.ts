// Left on Read, One Sentence: Your Funniest Excuse — one sentence
// excusing leaving someone on read without replying.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt
// when set, for local checks).
// Deterministic: no network, no randomness, no clock. Node stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Sorry, I opened it at 8:03, spent 47 minutes drafting 'sounds good,' then 'sounds great,' then 'sounds good!' and 3 days later I still can't tell which is the normal amount of enthusiasm.";

function selfCheck(text: string): void {
  const chars = [...text].length;
  // Gate: 1-240 characters; the trailing newline written below counts too.
  if (chars < 1 || chars + 1 > 240) throw new Error(`gate: ${chars} chars, need 1-239`);
  if (!text.trim()) throw new Error("gate: whitespace only");
  if (text.includes("\n")) throw new Error("gate: must be one line");
  // Concrete specifics the joke is built on.
  for (const term of ["8:03", "47 minutes", "sounds good", "sounds great", "sounds good!", "3 days", "normal amount of enthusiasm"]) {
    if (!text.includes(term)) throw new Error(`missing specific detail: ${term}`);
  }
}

selfCheck(ENTRY);
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
console.log(`wrote ${[...ENTRY].length} chars to ${join(outDir, "entry.txt")}`);
