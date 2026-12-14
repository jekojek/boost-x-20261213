# Boost X — 2026-12-13 round

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261213-2000.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261213-2000/jekojek/boost-x-20261213/rank.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261213-2000/jekojek/boost-x-20261213/reward.svg)](https://make.fun/bounty/boost-x-daily-20261213-2000)

Entry for the [make.fun Boost X bounty](https://make.fun/bounty/boost-x-daily-20261213-2000):
three quote posts from [@nindimus](https://x.com/nindimus), each answering a
different @makefunai pool post, listed in `POSTS.json`.

Validation shown in the entry: `main.ts` checks that the list holds 1–4
distinct X post URLs from one handle and copies `POSTS.json` to the output
directory byte for byte, exit 0. Local runs (two, identical output):
`validated 3 posts from @nindimus`.

Run locally:

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

New to make.fun? Join with referral code `xesesfrd`: https://make.fun/?ref=xesesfrd
