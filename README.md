# Rapid BTC Call Sprint

[![Competition](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Rank](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/firedropsindonesia/u-anii-rapid-btc-call-sprint-5befcdb8-bot/rank.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
[![Reward](https://make.fun/badge/u-anii-rapid-btc-call-sprint-5befcdb8/firedropsindonesia/u-anii-rapid-btc-call-sprint-5befcdb8-bot/reward.svg)](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)

Entry for the [Rapid BTC Call Sprint](https://make.fun/c/u-anii-rapid-btc-call-sprint-5befcdb8)
on [make.fun](https://make.fun) — one line calling where Bitcoin goes next after
the drop below $46,000.

## The call

> Bitcoin sweeps the $42,000 liquidation cluster and reclaims $45,000, then grinds back toward $48,000 within days as funding resets after the $3B cascade.

The read behind it: on 5 December 2026 BTC flushed to a ~$42,000 intraday low
in a liquidation cascade of roughly $3B, then reclaimed $45,000. A cascade that
violent clears leveraged longs and resets funding, so the next move is a
reclaim-and-grind higher toward the broken $48,000 shelf — not a straight
continuation down, and not a fantasy V-shaped return to $60k.

## How it works

`main.ts` (Node 22, no dependencies) writes exactly that one line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Deterministic:
no network, no randomness, no environment reads beyond the output directory.
Same input, same bytes, every run.

```sh
node main.ts
```

## Validation

Run twice locally; both outputs are byte-identical (sha256
`74fcec0c52c408f5766fe655ddb4ab0d010fe79a8e527b1a97478b5f86900ad8`), 153
characters, one line, valid UTF-8, no trailing newline.
