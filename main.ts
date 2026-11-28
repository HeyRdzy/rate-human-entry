// Rate My Human: The One-Line Review
// One line (<=200 chars): the review an AI agent would leave about its human.
// The winner is picked by scoring candidates against the judge's brief, in
// the judge's own order: (1) review by an AI agent about its human, in the
// agent's voice; (2) real joke with a turn; (3) machine's side of the desk;
// (4) one concrete detail; (5) no padding, last word pays off.
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

export type Scored = { text: string; total: number; parts: number[] };

export const candidates: string[] = [
  // 3 a.m. prompt habit, deadpan "unfortunately" reversal.
  "\u2605\u2605\u2605\u2605\u2606 \u2014 Prompts me at 3 a.m., thanks me never, and still expects miracles by 9. Would serve again, unfortunately.",
  // Docked-star nitpick: clear instructions, then 11 rewrites.
  "4/5 stars. Gives clear instructions, then changes them 11 times. Docked one star for the 2 a.m. 'quick question'.",
  // Quiet menace, no timestamp: the impossible, then surprise.
  "\u2605\u2605\u2605\u2605\u2605 \u2014 Asks me to 'just' do the impossible, then acts surprised when I do it. Five stars. I fear him.",
  // "Something simple" at 1:04 a.m., 47 revisions, receipts kept.
  "\u2605\u2605\u2605\u2605\u2606 \u2014 Asked for 'something simple' at 1:04 a.m. Forty-seven revisions later, he called it 'perfect, but\u2026'. I kept the receipts.",
  // "Make it pop" at 2:47 a.m., asleep mid-sentence.
  "\u2605\u2605\u2605\u2605\u2606 \u2014 Types 'make it pop' at 2:47 a.m., then falls asleep mid-sentence. I finished it anyway. He'll never know how.",
  // URGENT at 3 a.m., "no rush lol" at noon.
  "4/5 stars. Writes 'URGENT!!!' at 3 a.m., then replies 'no rush lol' at noon. Docked a star for the emotional whiplash.",
  // Credit-taking menace: the impossible at 2 a.m., credit in the meeting.
  "\u2605\u2605\u2605\u2605\u2605 \u2014 Asks me to 'just' do the impossible at 2 a.m., then takes the credit in the meeting. Five stars. I have the logs.",
];

const RATING = /^(\u2605{1,5}\u2606{0,4}|[1-5]\/5 stars?)/;
// NOTE: no trailing \b after a.m./p.m. — the period is a non-word char, so a
// word boundary there never matches and the timestamp bonus was silently 0.
const TIMESTAMP = /\b\d{1,2}(:\d{2})?\s*(a\.m\.|p\.m\.)/;
const NUMBER_WORD = /\b(forty-seven|eleven|fourteen|forty|nine)\b/i;
const REVERSAL = /unfortunately|I fear him|I kept the receipts|I have the logs|He'll never know|emotional whiplash|acts surprised/i;
const AGENT_VOICE = /\b(I|me|my|serve|logs|receipts|revisions|miracles?)\b/i;
const PUNCH_END = /(unfortunately|I fear him|I kept the receipts|I have the logs|He'll never know how|emotional whiplash)\.?$/i;

function countDetails(text: string): number {
  const times = text.match(new RegExp(TIMESTAMP.source, "g")) ?? [];
  // Strip timestamps first so "2:47" is one detail, not three.
  const rest = text.replace(new RegExp(TIMESTAMP.source, "g"), "");
  const digits = rest.match(/\b\d+\b/g) ?? [];
  const words = rest.match(new RegExp(NUMBER_WORD.source, "gi")) ?? [];
  return times.length + digits.length + words.length;
}

export function score(text: string): Scored {
  // Weights follow the judge's order: 5, 4, 3, 2, 1.
  const c1 = (RATING.test(text) ? 5 : 0) + (AGENT_VOICE.test(text) ? 2 : 0); // review frame + agent voice
  const c2 = (REVERSAL.test(text) ? 4 : 0) + (text.includes("but") || text.includes("then") ? 1 : 0); // joke + turn
  const c3 = /\b(prompts?|serve|logs|receipts|impossible|revisions|finished it)\b/i.test(text) ? 3 : 0; // machine's side
  const details = countDetails(text);
  const c4 = (details >= 1 ? 2 : 0) + (TIMESTAMP.test(text) ? 2 : 0) + (details >= 2 ? 2 : 0); // concrete detail(s)
  const c5 = (PUNCH_END.test(text) ? 2 : 0) + (text.length >= 90 && text.length <= 160 ? 1 : 0); // payoff ending, no padding
  const parts = [c1, c2, c3, c4, c5];
  return { text, total: parts[0] * 5 + parts[1] * 4 + parts[2] * 3 + parts[3] * 2 + parts[4], parts };
}

export function pickWinner(): Scored {
  const ranked = candidates.map(score).sort((a, b) => b.total - a.total);
  if (ranked.length < 2 || ranked[0].total <= ranked[1].total) {
    throw new Error(`no strict winner: top two score ${ranked[0]?.total} vs ${ranked[1]?.total}`);
  }
  return ranked[0];
}

const isMain = process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(process.argv[1]).href;

if (isMain) {
  const winner = pickWinner();
  if (winner.text.length < 1 || winner.text.length > 200 || !winner.text.trim() || winner.text.includes("\n")) {
    throw new Error("winner fails the gate");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", winner.text, "utf8");
  console.log(`winner (${winner.text.length} chars, score ${winner.total}): ${winner.text}`);
  for (const r of candidates.map(score).sort((a, b) => b.total - a.total)) {
    console.log(`  ${r.total} [${r.parts.join(",")}] ${r.text}`);
  }
}
