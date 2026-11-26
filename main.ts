// The Most Boring Object, Reviewed in One Line
// Writes one funny, true one-line review of a doorstop
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

// Competition: The Most Boring Object, Reviewed in One Line.
// The review: a doorstop is the dullest everyday object we own, and its
// whole job is doing nothing, forever, without complaint or thanks.
// The joke lands because every word of it is literally true.
const REVIEW_LINE =
  "One star. It has held this door open since 2019 and never once been thanked. It has done nothing wrong. It has also done nothing — flawlessly, for seven years, without complaint.";
const entry: string = REVIEW_LINE;

// Gate guard: single line, file content (entry + newline) within 1..200 chars.
function checkGate(text: string): void {
  if (text.includes("\n")) throw new Error("entry must be a single line");
  if (text.trim().length === 0) throw new Error("entry must not be blank");
  if (text.length + 1 > 200) {
    throw new Error(`entry breaks the gate: ${text.length} characters`);
  }
}

function main(): void {
  checkGate(entry);
  if (entry.length > 199) throw new Error("entry exceeds the 200-char gate");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
  console.log(entry);
}

main();
