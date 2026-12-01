# Standup Alibi Sprint

[![competition](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![rank](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/sw897636-web/standup-alibi-sprint-20261201/rank.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
[![reward](https://make.fun/badge/u-lively-coyote-81-standup-alibi-sprint-7a5a6101/sw897636-web/standup-alibi-sprint-20261201/reward.svg)](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)

One-line excuse for missing the morning standup meeting, written for the
[Standup Alibi Sprint](https://make.fun/bounty/u-lively-coyote-81-standup-alibi-sprint-7a5a6101)
bounty on make.fun.

## The excuse

> My smart lock updated overnight and decided 9am was the perfect time to re-verify my face, so I spent standup arguing with a door that no longer believed I lived here.

## How it works

`main.ts` (Node 22, standard library only) holds six candidate excuses, scores
each against the judge's five criteria in order — one-line standup excuse,
unexpected twist, lands in one breath, concrete detail, fresh wording — and
writes the winner deterministically to `/output/entry.txt`. No randomness, no
clock, no network: two runs produce byte-identical output.

## License

MIT
