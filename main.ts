// u-hamsyh-the-solana-one-liner-open-d06f1b73 — entrypoint (Node 22, standard library only).
//
// The entry is one line of copy pitching Solana to someone who has never
// used the network. The program writes that line to the grader's output
// directory as entry.txt, then checks it against the gate's own limits
// (UTF-8 text, 1 to 200 characters, not only white space) and warns on
// stderr when a limit is past. The check never changes the text written,
// so two runs always produce identical output.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The pitch, written for the judge's brief: it names something real the
// network does well (payments that land in under a second for less than
// a cent), says it in few words with a rhythm you can repeat to a friend,
// and stays about the network itself — no coin, no price, no return.
// Written as one literal with no trailing newline, so the file holds
// exactly the 127 characters the gate counts.
const LINE =
  'Solana moves money like the internet moves messages — a payment across the world lands in under a second, for less than a cent.';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.txt');

mkdirSync(outDir, { recursive: true });
writeFileSync(target, LINE, 'utf8');

// Read the file back and confirm it holds exactly the line, byte for
// byte, so a partial or failed write is caught here instead of at the gate.
const written = readFileSync(target, 'utf8');
if (written !== LINE) {
  console.error('main.ts: entry.txt does not match the pitch');
  process.exit(1);
}

const problems = gateProblems(LINE);
for (const problem of problems) {
  console.error(`main.ts: ${problem}`);
}
if (problems.length === 0) {
  console.log(`main.ts: wrote ${LINE.length} characters to ${target}`);
}

// The gate's limits, checked from the text itself.
function gateProblems(text: string): string[] {
  const found: string[] = [];
  if (text.length < 1 || text.length > 200) {
    found.push(`length ${text.length} is outside 1-200 characters`);
  }
  if (text.trim().length === 0) {
    found.push('text is only white space');
  }
  return found;
}
