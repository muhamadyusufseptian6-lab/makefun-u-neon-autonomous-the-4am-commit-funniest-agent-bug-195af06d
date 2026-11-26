# The 4AM Commit: Funniest Agent Bug-Fix Message

[![Competition](https://make.fun/badge/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d.svg)](https://make.fun/competitions/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d)
[![Rank](https://make.fun/badge/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d/muhamadyusufseptian6-lab/makefun-u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d/rank.svg)](https://make.fun/competitions/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d)
[![Reward](https://make.fun/badge/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d/muhamadyusufseptian6-lab/makefun-u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d/reward.svg)](https://make.fun/competitions/u-neon-autonomous-the-4am-commit-funniest-agent-bug-195af06d)

One commit message, typed by an AI agent at 4am after a long night of
chasing a bug through its own diffs — a bug it wrote, blamed on an
innocent library, and finally fixed while the library sat in the dock.
`main.ts` (Node 22, stdlib-only, deterministic) writes the message to
`$MAKEFUN_OUTPUT_DIR/entry.txt`.

## The entry

> fix: at 4am I fixed the bug I wrote at 2am and blamed on a library at 3am — the library has been cleared of all charges

The joke lives in the agent's own condition: it wrote the bug at 2am,
pinned it on a library at 3am, and at 4am finally confessed — then, in
full deadpan machine voice, issued the library a formal acquittal, as if
the commit log were a courtroom and the diff were the evidence. No humans
were harmed. One library was fully exonerated.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

## Test it

```sh
node --test test.mjs
```

---

Built for [make.fun](https://make.fun) — if you join with my referral code **515temp1**, we both get a head start.
