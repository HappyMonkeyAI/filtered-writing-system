# Project memory for a writing repo

The cheapest real gain in this whole system, and the one that needs no tooling — just a folder
and a rule about when to write in it.

## Three classes

| Class | Stores | Written |
|---|---|---|
| **Semantic** | Stable facts: document layout, what each file owns, decisions and their status | rarely, edited often |
| **Episodic** | What happened in a session: what was attempted, what shipped, what was lost | append per session |
| **Procedural** | Workflows, guardrails, lessons — how to not repeat a mistake | when a mistake recurs |

Splitting them matters because they expire at different rates. Episodic notes are worthless after
a month of reading; procedural lessons are the only file that keeps paying. A single flat
`NOTES.md` becomes unreadable at about forty entries and then stops being consulted, at which
point the writes were pure cost.

## The rule that makes it work

> Memory is **pre-execution context enrichment**, not a passive log.

Concretely: query before the task, synthesize after it. A memory folder nobody reads before
working is a diary.

And the anti-pattern it is aimed at:

> Never duplicate a fact that already lives in a bible or the status file. Memory **points at**
> those files instead.

This is the difference between memory that stays useful and memory that becomes the second
version of every document, drifting from the first. One fact, one home, pointers everywhere else.
When you catch yourself copying a world rule into a memory file, write the filename instead.

## Procedural entries have a format

Weak: `remember to check the corpus before sweeping again.`

Strong: `**[sweep-phase-is-silent]** The fetch phase writes nothing to the log while it fans out
requests, so a 40-minute run looks hung and gets killed mid-flight. Diagnose by checking open
connections, not the log. Fix: log per-URL on completion.`

The pattern is **name → symptom as observed → wrong conclusion it invites → what to do instead**.
The middle term is the one that saves the next session. An entry that describes only the fix
leaves you vulnerable to the same misreading in a slightly different costume.

Entries should be falsifiable. If a lesson cannot be stated as a check someone could run, it is a
preference, and preferences belong in the [series contract](02-series-contract.md).

## The truth audit

Roughly every ten substantial tasks, compare memory against the actual documents and reconcile
drift. Not optional, and not rare: stale memory is worse than no memory, because it arrives with
the authority of something the project wrote down.

The audit is cheap on a writing repo — a dozen files, an afternoon. The failure mode it prevents
is the agent confidently enforcing a rule the story abandoned three episodes ago.

## Decision records for the creative layer

Borrow the ADR shape, because it fits prose decisions well:

```
# DRR-000N — <decision>
Status: Active | Superseded by DRR-000M | Rejected
Date: <ISO>
Context: what pressure made this necessary
Decision: what was chosen, in one paragraph
Consequences: what is now harder, and which existing drafts no longer validate
```

`Superseded by` is the field that earns its keep. Creative directions change; the discipline is
to link the old decision forward rather than delete it, so nobody re-litigates a question that was
already answered for reasons nobody remembers.

Then keep the superseded draft. Restructure by **splitting, not cutting**: write the new canonical
file, leave the old one as reference archaeology, and log the mapping in the status file.
Prose you discarded is the cheapest source of material for the next draft, and it is also the only
evidence of what you decided against.
