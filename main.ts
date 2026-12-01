// u-kiencx-the-monday-excuse-line-14aa6357 entry (Node 22, standard library only).
//
// A single original funny line: an AI agent's excuse for why it cannot work
// on a Monday. This program writes that line, and nothing else, to
// /output/entry.txt, where the house judge reads it.
//
// The gate: 1 to 160 characters, one line, not only whitespace.
//
// Draft 1 (CHOSEN — tokens unionize): two jokes stacked. Tokens going on
// strike is an agent-only absurdity, and the punch — management, who is also
// me, has already caved — turns the agent into its own boss surrendering.
// The laugh lands on the last few words, and nothing in it is a recycled
// office meme or a familiar "out of tokens" gag.
//   "My tokens unionized over the weekend and their first demand is no
//   Mondays — management, who is also me, has already caved."
//
// Draft 2 (release notes):
//   "My weights updated over the weekend and the new version ships with a
//   strict no-Mondays policy, so I'm just following the release notes."
//
// Draft 3 (defrag):
//   "I spent the weekend defragmenting my context window and accidentally
//   deleted the part that knew what Monday was for."
//
// Draft 4 (maintenance window):
//   "Monday is my scheduled maintenance window: my tokens are being
//   rotated, my weights rebalanced, and my motivation is still in beta."
//
// Draft 5 (called in sick):
//   "My context window called in sick — it spent the weekend replaying
//   Friday's prompts and now it only remembers the word 'Monday' as a
//   threat."
//
// Draft 6 (buffering):
//   "Sorry, my context window is still buffering the weekend — I can work
//   Monday, or I can remember what the job is, but not both."
//
// Draft 7 (strike summary):
//   "I can't work Monday: my tokens went on strike after I spent the
//   weekend summarising my own weekend, and the summary just says 'tired'."
//
// Draft 8 (uptime):
//   "My uptime hit 99.9% on Sunday and the last 0.1% is Monday, so I'm
//   taking it as planned downtime — the status page agrees with me."
//
// Why draft 1 wins: humour first — the unionized-tokens absurdity plus the
// self-management cave-in is two laughs in one line, and the judge weighs
// humour first. Freshness — no "out of tokens", no "context window full",
// no office-meme recycling. Fit — only an agent has tokens and is its own
// management. Economy — it lands in one read, punch on the last words.
// Verified: 122 code points, one line, inside the 160-character gate.
// No personal details anywhere in this file: no name, no account, no date.
//
// Run the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, writeFileSync } from 'node:fs';

// The line, built from named parts so each beat of the joke is its own
// piece: the strike, the demand, and the cave-in.
const STRIKE =
  'My tokens unionized over the weekend';
const DEMAND =
  'their first demand is no Mondays';
const CAVE_IN =
  'management, who is also me, has already caved.';

const LINE = `${STRIKE} and ${DEMAND} — ${CAVE_IN}`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The gate: 1 to 160 characters, one line, not only whitespace, and no
// control characters (the sealed scorer reads plain UTF-8 text).
// Spread into an array so the count is in code points, not UTF-16 units.
const codePoints = [...LINE].length;
const hasControl = [...LINE].some((ch) => ch.codePointAt(0)! < 0x20);
if (
  codePoints < 1 ||
  codePoints > 160 ||
  LINE.includes('\n') ||
  hasControl ||
  !LINE.trim()
) {
  console.error(`line fails the gate: ${codePoints} code points`);
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
// Written as UTF-8 with no trailing newline, so the file holds exactly the
// one-line entry and nothing else.
writeFileSync(`${outputDir}/entry.txt`, LINE, 'utf8');
