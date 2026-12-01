# Cold start: the orientation order

A writing agent that starts a session by writing is an agent that will contradict something.
Mandate a fixed reading order before any task, and make it part of the project instructions.

## The order

1. **`PROGRESS.md`** — current status, locked decisions, open blockers. The only file allowed to
   be authoritative about *now*.
2. **`BRIEF.md`** — what the series is, one page, stable.
3. **`CONTRACT.md`** — the [series contract](02-series-contract.md). What cannot be violated.
4. **`AGENTS.md`** — how to work here, including what *not* to do and which files are read-only.
5. **Memory** — [project memory](06-agent-memory.md), procedural entries first.
6. **The current episode bible and the most recent prose** — the actual material.

Roughly two thousand words if these files are disciplined, which is why they must be short.

## Why order matters more than content

Reading the bible before the status file gives the agent the *old* version of the plan, because
bibles lag decisions. Reading status first means every subsequent file is interpreted against the
current position rather than the position it was written under.

The same reasoning puts prohibitions in the agent file rather than the brief: "do not resolve this
thread before episode four" has to be in front of the agent at the moment it is choosing what to
write, not filed somewhere it assumed it had already read.

## The four-line status file pattern

`PROGRESS.md` fails when it becomes a log. Keep the top of it to:

```
## Now          one paragraph: what is in flight and what is blocked
## Locked        bullets: decisions not to be reopened, each with a file pointer
## Superseded    old direction -> new direction, with the reason
## Open questions where the next episode's planning should start
```

Everything else belongs elsewhere. A status file with a section called "History" is a status file
that is slowly becoming the wrong document.

## What to do when orientation and reality disagree

Say so, in the response, before proceeding. The system's whole defence against drift is that
contradictions are *visible*; a session that quietly works around an inconsistency has removed the
only signal that anything is wrong.

This is worth writing literally into the project instructions: **surface conflicts, do not paper
over them.**

## Failure modes to expect

- **The agent skips orientation because the task looks small.** Small tasks are where canon breaks;
  a single thrown-away line is enough to contradict an episode's premise.
- **Orientation files contradict each other.** This is a maintenance bug, not an agent bug. Fix the
  documents; do not add a fifth instruction telling the agent which to trust.
- **The rule rots.** If nobody complains about the orientation order, nobody is following it. Spot
  check by asking a fresh session what the current locked decisions are.
