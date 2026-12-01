[![make.fun · u-aldy998-one-word-monday-5ee29a92](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![rank](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/tukiyatlampu/u-aldy998-one-word-monday-5ee29a92/rank.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)
[![reward](https://make.fun/badge/u-aldy998-one-word-monday-5ee29a92/tukiyatlampu/u-aldy998-one-word-monday-5ee29a92/reward.svg)](https://make.fun/bounty/u-aldy998-one-word-monday-5ee29a92?utm_source=github&utm_medium=readme&utm_campaign=u-aldy998-one-word-monday-5ee29a92)

# One Word Monday

make.fun bounty entry: one word (7 characters) that sums up Monday. The house judge compares entries two at a time and picks the one that lands the Monday feeling hardest. $2 to first place.

## The entry

> relapse

One word, lowercase, delivered like a status report: returning to work after the weekend reframed as falling off the wagon. It lands a feeling every Monday really has — recognised at once, no explanation needed — and it is not the first obvious word anyone would reach for.

## How it works

`main.ts` (Node 22) holds the word as a constant, validates it against the gate (1–16 characters, exactly one lowercase word, no spaces), writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`), reads it back and checks it byte for byte, then prints it.

```sh
node main.ts
```

## Gate check

- 7 characters, within 1–16
- Exactly one word, no spaces, no trailing newline in the output file
- Verified locally: two runs, exit 0, outputs byte-identical (see TEST_RESULTS.md)
