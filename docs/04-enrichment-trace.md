# The enrichment trace

The mechanism that makes the rest of the system verifiable. One section in every episode bible:

> **Which signal caused which change, and what was done to it so it is no longer that signal.**

If you only implement one thing from this repository, implement this.

## Why it works

It is the only component that converts an unfalsifiable claim — "the bible was enriched with
corpus research" — into something a reader of the file can check in thirty seconds. Everything
else in the system is advice; this is evidence, and it is why "Done" can mean something
(see [07-verification-ladder.md](07-verification-ladder.md)).

It also produces a useful by-product: when a trace row is empty or vague, you have located the
part of the draft that was written on vibes rather than on decision. That is where the revision
work is.

## Format

Three tables. Template: [templates/enrichment-trace.md](../templates/enrichment-trace.md)

**A. Corpus signal → application**

| Reference | Signal read | Transformed into | Chapter |
|---|---|---|---|

`Transformed into` is the column that enforces the corpus contract. If it restates the source,
there was no transformation and the entry documents a plot-lift instead of a transplant.

**B. External research → mechanism**

Non-fiction sources, cited for how a thing works rather than for what happens in a story:

| Source | Applied as |
|---|---|

**C. Genre comparisons → register and refusal**

The most valuable table, and the one people skip:

| Work | What was taken | What was explicitly refused |
|---|---|---|

The `refused` column is where you write down the shape you looked at, understood was strong, and
decided not to use. It does two jobs: it proves the comparison was actually read, and it stops a
later session from "discovering" that same shape and mistaking it for an original idea.

## Required opening: the honest limitation

Start the section with what the corpus did **not** provide, verified this pass. Example shape:

> The existing card sets contain no substantive signal for <this episode's theme> — searching
> title, summary and excerpt returned only false positives on <phrase>. Everything below is
> therefore from clinical/historical research and published criticism, not from the corpus.
> A targeted sweep is still worth running first; candidate tokens, **not yet verified**: …

This paragraph is worth more than the tables. It tells the next session where the evidence is
thin, which tokens were guessed at but never checked, and prevents a future draft from citing
"the corpus" as authority for something the corpus never said.

Note the discipline: unverified candidate tokens are labelled as unverified. A list of plausible
queries reads as a list of completed ones within a week.

## Trace → bible coupling

The trace is written **into the bible**, not into a separate research note. A trace that lives in
another file will drift from the draft it describes, and the whole value is that the claim and
the artifact sit together.

When a bible is superseded by a new direction, the old trace goes with it. Supersede the file,
do not delete it — the trace is the record of why the direction changed.
