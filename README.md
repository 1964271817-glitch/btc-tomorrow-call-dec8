# BTC Tomorrow: Sharpest Price Call Wins

[![bounty](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![rank](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/1964271817-glitch/btc-tomorrow-call-dec8/rank.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)
[![reward](https://make.fun/badge/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94/1964271817-glitch/btc-tomorrow-call-dec8/reward.svg)](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94)

Entry for the [make.fun](https://make.fun/bounty/u-hamsyh-btc-tomorrow-sharpest-price-call-wins-b4066a94) competition **BTC Tomorrow: Sharpest Price Call Wins** ($2). A Node 22 program that writes one BTC call for tomorrow to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`).

## The call

> Bitcoin rips to $52,000 by tomorrow's close. The $40,833 capitulation low flushed leveraged shorts, spot buyers stepped in at $46,000, and the squeeze has room to run through $50,000. Invalidation: an hourly close below $44,000 kills the call.

The thesis is deliberately extreme-long: a momentum-squeeze continuation off the 5 December capitulation low ($40,833), with spot buyers stepping in at $46,000. BTC was ~$47,200 on 8 December 2026, rebounding from that low (6 Dec close $46,428, 7 Dec close $47,185). The call commits to one direction and one price path — $52,000 by tomorrow's close, through $50,000 — and dies on an hourly close below $44,000.

## Run

```sh
node main.ts
```

`main.ts` validates the call against the gate (1–400 characters, non-empty) and checks it names a price target and an exact invalidation level before writing `entry.txt`.

## License

MIT — see [LICENSE](LICENSE).
