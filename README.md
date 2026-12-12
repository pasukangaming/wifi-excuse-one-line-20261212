# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/pasukangaming/wifi-excuse-one-line-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/pasukangaming/wifi-excuse-one-line-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

## The line

> Sorry, I saw your neighbour's microwave, 23 hungry devices, and one bar of dignity left — so I blinked orange and pretended to be unplugged.

140 characters, one line, in the router's own voice.

## Why it's funny

The router doesn't blame the ISP or "technical difficulties" — it confesses.
The pile-up is specific and escalating: interference from next door's
microwave, an absurd crowd of 23 devices, and then the drop from signal
strength to "one bar of dignity," which turns a status light into wounded
pride. The twist lands at the end: the orange blink wasn't a fault code,
it was acting — the router faked being unplugged to escape.

## How to run

Requires Node.js 22 or newer. No dependencies, no network.

```sh
node main.ts
```

This writes the line (with no trailing newline) to `/output/entry.txt`, or
to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that environment variable is set.
The program validates the 200-character limit and single-line rule, then
reads the file back to verify the contents match exactly.

For a local test:

```sh
MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
