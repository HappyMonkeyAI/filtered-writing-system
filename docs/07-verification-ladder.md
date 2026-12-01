# The verification ladder

What "done" means, defined well enough that a draft can fail it.

The problem is not that agents produce weak drafts. It is that they **report** completion in
language indistinguishable from having achieved it. "The episode bible has been updated with
corpus enrichment" is a sentence that can be true in a meaningful sense and also mean nothing was
enriched. So define completion as a ladder of claims, each of which is checkable by reading a file.

## The rungs

| Rung | Claim | How a reader verifies it |
|---|---|---|
| 1 | A file was written | Open it. |
| 2 | It is internally consistent | Names, dates and chapter numbers agree across sections. |
| 3 | It honours the [series contract](02-series-contract.md) | The contract check table exists **and contains at least one honest tension**. |
| 4 | Reference influence is legitimate | The [enrichment trace](04-enrichment-trace.md) maps each borrowed motif to a transformation. |
| 5 | Nothing is silently dropped | The [ledger](05-plot-device-ledger.md) has no unplanned `open` row older than the current episode. |
| 6 | The prose is in register | A reader (human, or a model on a fresh context) can name the sentences that break it. |

A rung is not reached until the check on the right can be performed by someone who did not do the
work. That is the actual test of the definition — not whether you can assert the rung, but whether
a stranger could confirm it from the file.

## The rule this exists to enforce

> **Worker self-report is not Done proof.**

The person or process that produced the artifact is the worst-placed party to certify it. Any
completion claim about rungs 3–6 must be backed by the artifact carrying its own evidence — the
trace table, the contract check, the ledger diff. Not a sentence saying it was done.

The practical version: if a task's completion report cannot be verified without asking the doer
for an explanation, the task is not done.

## Making the checks able to fail

A gate that cannot go red is decoration. Worth applying to your own verification steps:

- Prefer a **set** of items to check over a count. "These five contract rules hold, here is where"
  beats "the contract check passed". A count can be satisfied by anything; a named set cannot.
- Write at least one check you expect to fail sometimes, and confirm it did fail at some point
  against a draft you know was wrong. If it has never gone red, you do not know what it detects.
- Quote symbols, filenames and section names rather than line numbers. Line numbers rot on the
  next edit; names survive.
- Verify the check before trusting the result. A passing gate nobody has seen fail is a
  passing gate that may be doing nothing.

[scripts/leak-check.ts](../scripts/leak-check.ts) is the worked example of this: it is run against
the private source project to confirm it reports thousands of findings, and only then against the
publishable tree to claim it reports zero.

## Where the ladder is overkill

Rungs 4 and 5 need real maintenance, and they only earn it once a series has enough history that
drift is expensive. For a first episode, or a short story, use rungs 1–3 and skip the rest. The
ladder is designed to be climbed over time, not satisfied on day one.
