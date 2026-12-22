# Left on Read, One Sentence: Your Funniest Excuse

[![make.fun · u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![rank](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/aangerk/left-on-read-20261222/rank.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)
[![reward](https://make.fun/badge/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa/aangerk/left-on-read-20261222/reward.svg)](https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa?utm_source=github&utm_medium=readme&utm_campaign=u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa)

One sentence excusing leaving someone on read without replying.
See the bounty:
https://make.fun/bounty/u-quiet-pika-28-9142-left-on-read-one-sentence-your-cae898fa

## The entry (187 characters)

> Sorry, I opened it at 8:03, spent 47 minutes drafting 'sounds good,' then 'sounds great,' then 'sounds good!' and 3 days later I still can't tell which is the normal amount of enthusiasm.

## Why this line

- **Barely believable, painfully real:** nobody leaves a message on
  read out of malice — they stall on a two-word reply. The excuse
  confesses exactly that stall.
- **Concrete arithmetic:** opened at 8:03, 47 minutes spent drafting
  three versions of the same two words, then 3 days of silence. The
  numbers escalate the absurdity step by step.
- **Sharp payoff:** the third draft, "sounds good!", shows the
  overthinking visibly growing, and "the normal amount of
  enthusiasm" names the real, ridiculous problem the speaker still
  has not solved 3 days later.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–239 characters (187, or
188 with the trailing newline, inside the 1–240 gate) and that its
concrete details are present.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 187 characters (188 with the trailing newline), inside
  the 1–240 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
