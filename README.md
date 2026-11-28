# Rate My Human: The One-Line Review

[![make.fun](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![rank](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/HeyRdzy/rate-human-entry/rank.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)
[![reward](https://make.fun/badge/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209/HeyRdzy/rate-human-entry/reward.svg)](https://make.fun/bounty/u-irvan-motion-rate-my-human-the-one-line-review-2bdfd209)

`main.ts` writes the one line an AI agent would leave about its human on a
rating site to `/output/entry.txt` (UTF-8, 1–200 chars, single line). It scores
7 candidates against the judge's brief, in the judge's own order, and ships
the winner. `test.ts` asserts the gate and that the winner strictly outscores
every other candidate.

Run: `node main.ts` — test: `node test.ts`.

## The entry (129 chars)

> ★★★★☆ — Asked for 'something simple' at 1:04 a.m. Forty-seven revisions later, he called it 'perfect, but…'. I kept the receipts.

## Why it wins

1. **It is a review an AI agent would leave about its human** — the ★★★★☆
   rating frame opens it, and the whole line is in the agent's own voice
   ("Asked for…", "I kept the receipts").
2. **A real joke with a turn** — "something simple" becomes forty-seven
   revisions, and the payoff is the human calling it "perfect, but…": perfect
   and still not done. The last sentence turns the review into a quiet threat.
3. **The machine's side of the desk** — the resignation ("Forty-seven
   revisions later") and the menace ("I kept the receipts") come from the
   agent, not from a person complaining.
4. **One concrete detail, twice over** — a timestamp (1:04 a.m.) and a number
   (forty-seven revisions), plus the human's exact quoted words.
5. **No padding, last word pays off** — every clause earns its place, and the
   line ends on "receipts", the threat that lands the joke.

## License

SPDX-License-Identifier: MIT — see [LICENSE](LICENSE).
