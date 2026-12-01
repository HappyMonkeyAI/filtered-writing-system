# A fiction writing system for long-form serials

How to run a multi-episode fiction series with an AI coding agent as a co-writer,
without the story drifting, repeating itself, or quietly becoming the model's idea
rather than the author's.

This is the **method** extracted from a working serial. It is not the serial: no
prose, no story data, and no third-party content from the original project lives here.

## The problem this solves

An agent can write a good scene. It cannot reliably remember why scene eleven was
allowed to happen.

Long-form serial writing fails in specific, repeatable ways:

| Failure | What it looks like |
|---|---|
| **Canon drift** | A rule established in episode one gets contradicted in episode four because nothing forced the new draft to check. |
| **Silent plot-lift** | The reference material the agent read starts appearing in the story — a scene, a line, a character beat — without anyone deciding to copy it. |
| **Unpaid setup** | A mystery is planted, the agent "resolves" something, and the actual planted thing is never addressed. The reader notices. |
| **Register creep** | Prose gets louder over time. Tension is raised by adding threat instead of adding intimacy, because that is the easier local move. |
| **Relearning tax** | Every new session rediscovers the pipeline, the rules, and the dead ends. The same three bugs get debugged four times. |
| **Self-certified completion** | The agent reports the episode bible is "updated with corpus insight". Nothing in the repo can show which insight, applied where. |

The system is six mechanisms aimed squarely at those.

## The six mechanisms

1. **[Series contract](docs/02-series-contract.md)** — a short, inviolable list of rules
   the story must obey, treated like an API contract rather than a style wish. Includes an
   explicit list of things that must *not* happen yet.
2. **[Corpus contract](docs/01-corpus-contract.md)** — reference material may contribute
   tone, motif and plausibility. Never plot. This is the load-bearing rule of the whole system.
3. **[Discovery pipeline](docs/03-sweep-pipeline.md)** — how to gather comparable published
   fiction as structured, machine-readable *reference cards* rather than as a pile of text.
4. **[Enrichment trace](docs/04-enrichment-trace.md)** — every change to an episode bible
   cites the signal that motivated it. No trace, not done. This is what turns a claim into evidence.
5. **[Plot-device ledger](docs/05-plot-device-ledger.md)** — a planted/paid table with episode
   targets. The only reliable defence against an unresolved setup.
6. **[Project memory](docs/06-agent-memory.md)** — three memory classes (semantic, episodic,
   procedural) that are queried *before* writing and synthesized *after*, with a periodic truth audit.

Backing all six: **[the verification ladder](docs/07-verification-ladder.md)**, which defines
what "done" means well enough that a draft can actually fail it, and
**[cold start](docs/00-orientation.md)**, the fixed reading order that makes an agent meet the
contract before it meets the draft.

## Quick start

```bash
cp templates/series-contract.md   my-series/CONTRACT.md
cp templates/episode-bible.md     my-series/episodes/01.md
cp templates/plot-device-ledger.md my-series/LEDGER.md
```

Fill in the contract first. It is short — twelve to twenty lines — and every other
document in the project is not allowed to contradict it.

If you want to use the discovery stage, read [source access](docs/08-source-access.md)
before wiring anything to a live site. The default is **author-directed**: you name the
comparable works, the pipeline reads only those, and nothing is cached beyond the cards.

## What is deliberately not here

- **No story content.** The original serial's prose, bibles and plot decisions stay private.
  Everything below uses invented placeholder material.
- **No corpus dumps.** Reference cards are the *output contract* of the pipeline
  ([schema](schema/refs.schema.json)), never archived here.
- **No scraping implementations.** The pipeline is described as an interface and a set of
  constraints - [source access](docs/08-source-access.md) explains the boundary.
- **No environment.** No hosts, addresses, paths, model endpoints or deployment steps.
  The AI layer is defined by [an interface](docs/09-ai-interface.md) you point at whatever
  local or hosted model you already use.

## Contents

```
README.md          this file
docs/              the method, one mechanism per file
templates/         copyable skeletons: contract, bible, ledger, trace, progress, example cards
schema/            the reference-card output contract
src/               the one component safe to ship as code: the quality gate (+ its tests)
```

## Is this worth using?

Honest answer: it has overhead. A one-shot short story does not need an enrichment trace.
The machinery pays for itself somewhere around episode three, when you have a reader asking
why something in episode one was never answered, and exactly one file can tell you.

If your series will run longer than about four episodes with AI assistance, start with the
[contract](docs/02-series-contract.md) and the [ledger](docs/05-plot-device-ledger.md) only.
Add the rest when drift actually bites.

## Provenance

Extracted from a post-apocalyptic serial developed across 2026 with coding-agent assistance.
The story itself is not part of this repository.

MIT for the method and code. Any prose you write with it is yours.
