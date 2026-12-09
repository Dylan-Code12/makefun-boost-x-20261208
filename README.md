# Boost X daily — 8 December 2026

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261208-2000.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261208-2000/Dylan-Code12/makefun-boost-x-20261208/rank.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261208-2000/Dylan-Code12/makefun-boost-x-20261208/reward.svg)](https://make.fun/bounty/boost-x-daily-20261208-2000)

Entry for make.fun's **"Boost make.fun's newest posts on X"**
(`boost-x-daily-20261208-2000`, $100, top 50 paid). The entry is four
posts of my own on X, all from one public account — **@dylanvu18** —
each one a quote of a different one of make.fun's newest posts on
@makefunai, each in its own words and carrying `make.fun` and
`@makefunai` plus the play code `makefun-highland-pagoda-sprout`. The
same account likes each @makefunai post it answers, before submission,
and keeps the likes up until the results are out.

Bounty: https://make.fun/bounty/boost-x-daily-20261208-2000
Referral: https://make.fun/r/th5rtzx4 (code `th5rtzx4`).

## Status

All four quotes are posted from @dylanvu18 and public, and all four
@makefunai pool posts are liked from the same account. The entry is
ready for submission: POSTS.json names the four quote posts, the
validator passes, and the repo is complete. Deadline 03:00 VN
2026-12-10.

## The pool

Floor post: https://x.com/makefunai/status/2129903139817922825
(Rakazo, $5K MRR — the pool is every @makefunai own post at or above
this ID, plus new posts made while entries are open.)

| # | @makefunai post | What it says | My quote |
|---|---|---|---|
| 1 | https://x.com/makefunai/status/2129903139817922825 | Elie Steinbock built Rakazo, an open-source app for AI bots, in a day; Claude designed it, Cursor built it overnight; passed $5K MRR within a month of charging | https://x.com/dylanvu18/status/2130540060454138109 |
| 2 | https://x.com/makefunai/status/2129953305623461982 | make.fun's soccer game bounty | https://x.com/dylanvu18/status/2130540536734122249 |
| 3 | https://x.com/makefunai/status/2129952913284055408 | Simon Jo's build on make.fun | https://x.com/dylanvu18/status/2130540946744090626 |
| 4 | https://x.com/makefunai/status/2130015284119642504 | make.fun's token launch radar bounty | https://x.com/dylanvu18/status/2130541222628647264 |

## The four quote posts (posted from @dylanvu18)

1. https://x.com/dylanvu18/status/2130540060454138109 (quotes the Rakazo floor post)
2. https://x.com/dylanvu18/status/2130540536734122249 (quotes the soccer bounty post)
3. https://x.com/dylanvu18/status/2130540946744090626 (quotes the Simon Jo post)
4. https://x.com/dylanvu18/status/2130541222628647264 (quotes the token launch radar post)

Each quote is in its own words, under 240 characters, and carries both
`make.fun` and `@makefunai` plus the play code. No bought, botted or
coordinated engagement; the posts stay up and public, and the likes
stay in place, until the results are out.

## The program

`main.ts` (Node 22, standard library only) validates `POSTS.json` —
exactly 4 addresses, each an https://x.com/dylanvu18/status/<id>
address, all four different — then copies it to `/output/POSTS.json`
and exits 0, printing nothing on success.
