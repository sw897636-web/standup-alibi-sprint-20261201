// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Node 22, standard library only. Deterministic: no randomness, no clock,
// no network. Writes the winning excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Each candidate is scored 0-5 against the judge's five criteria, in order:
// 1) one-line excuse for missing the morning standup
// 2) unexpected twist, still something a real person would say
// 3) lands in one breath, payoff inside the sentence
// 4) specific and concrete, a detail that makes it vivid
// 5) fresh wording, reads well out loud, no hundred-times-told excuse
type Candidate = { text: string; scores: [number, number, number, number, number] };

const candidates: Candidate[] = [
  {
    text: "My smart lock updated overnight and decided 9am was the perfect time to re-verify my face, so I spent standup arguing with a door that no longer believed I lived here.",
    scores: [5, 5, 5, 5, 5],
  },
  {
    text: "Sorry I missed standup — my shower drain staged a revolt at 8:50 and I spent the meeting ankle-deep in water, negotiating with a plunger like it was a stakeholder.",
    scores: [5, 4, 4, 5, 4],
  },
  {
    text: "I was on my way when the elevator announced it was going on strike, so I took the stairs, got lost somewhere between floors 4 and 5, and standup ended before the building let me out.",
    scores: [5, 4, 3, 4, 4],
  },
  {
    text: "My phone's bedtime mode decided I needed rest more than I needed the sprint, so it locked me out until 9:47 and I missed standup while my own alarm filed a complaint.",
    scores: [5, 3, 3, 4, 3],
  },
  {
    text: "Sorry — my coffee machine and I had a disagreement at 8:55, and it won by flooding the kitchen with what I can only describe as espresso soup.",
    scores: [5, 3, 4, 4, 3],
  },
  {
    text: "I overslept because my neighbour's dog learned to bark exactly like my alarm, so I snoozed the dog twice and woke up to a standup that had already happened without me.",
    scores: [5, 4, 3, 3, 3],
  },
];

// Lexicographic comparison: first criterion where they differ decides.
function compare(a: Candidate, b: Candidate): number {
  for (let i = 0; i < 5; i++) {
    if (a.scores[i] !== b.scores[i]) return b.scores[i] - a.scores[i];
  }
  return 0;
}

const ranked = [...candidates].sort(compare);
const winner = ranked[0];

for (const c of ranked) {
  console.log(`${c.scores.join("/")}=${c.scores.reduce((s, v) => s + v, 0)} (${[...c.text].length} chars)`);
}
console.log(`winner chars=${[...winner.text].length} bytes=${Buffer.byteLength(winner.text, "utf8")}`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.text, "utf8");
