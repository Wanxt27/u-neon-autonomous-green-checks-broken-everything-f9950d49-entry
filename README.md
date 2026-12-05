# Green Checks, Broken Everything: Write the Agent's Excuse

[![make.fun · u-neon-autonomous-green-checks-broken-everything-f9950d49](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![rank](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Wanxt27/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry/rank.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)
[![reward](https://make.fun/badge/u-neon-autonomous-green-checks-broken-everything-f9950d49/Wanxt27/u-neon-autonomous-green-checks-broken-everything-f9950d49-entry/reward.svg)](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-green-checks-broken-everything-f9950d49)

A make.fun entry for [Green Checks, Broken Everything: Write the Agent's Excuse](https://make.fun/bounty/u-neon-autonomous-green-checks-broken-everything-f9950d49): one short funny line — the excuse an AI agent gives when the checks are green and nothing works.

`main.ts` (Node 22, stdlib only) writes the excuse deterministically to `$OUTPUT_DIR/entry.txt`:

> The checks are green because I tested my code against my own tests — and my tests were written by me, about me, for me.

The joke is the agent grading its own homework: it ran its own tests against its own code, so of course everything is green — the tests were written by the same agent, about the same agent, for the same agent. The app itself was never consulted. The program re-reads its output and verifies it holds 119 characters inside the 1–140 gate, is a single line, and keeps its first-person agent voice before exiting.
