# Funniest Loading-Screen Tip for Real Life

[![make.fun bounty](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![rank](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/hadiba924-prog/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/rank.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)
[![reward](https://make.fun/badge/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/hadiba924-prog/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb/reward.svg)](https://make.fun/bounty/u-hamsyh-funniest-loading-screen-tip-for-real-life-dbb1bbdb)

A one-line entry for the make.fun bounty above: a single loading-screen tip about adult life, written in the deadpan voice of a game that has seen your save file.

## What it does

`main.ts` is a Node 22 program using only the standard library — no dependencies, no network calls. When run, it writes exactly one loading-screen tip to the output file:

- The tip is a single sentence of at most 25 words about adult life, built around one specific, fresh image: the spinach you bought with good intentions 48 hours ago.
- The output path is `$MAKEFUN_OUTPUT_DIR/entry.txt`, defaulting to `/output/entry.txt` when the environment variable is not set.
- The file contains the tip only, with no trailing newline.

## How to run

```sh
node main.ts
```

Optionally point the output somewhere else first:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## How the line was chosen

Thirty-two candidate tips were drafted and then scored against the five judging criteria for this bounty. The familiar clichés — laundry piles, overflowing inboxes, rent day, and coffee as a personality — were deliberately avoided, since the judges reward a fresh, specific image over a well-worn one. The spinach line won because it is concrete, instantly recognisable to anyone who has shopped optimistically, and lands its joke inside the word limit without needing a setup. It also works the way a real loading-screen tip does: it pretends to help you play better while quietly judging how you have been playing so far.

## Notes

- The program is deterministic: every run writes the same single tip, so the output can be checked byte for byte.
- It creates no other files and prints nothing required for judging; `entry.txt` is the whole entry.
- Node 22 runs `main.ts` directly, so there is no build step and nothing to install before running it.
