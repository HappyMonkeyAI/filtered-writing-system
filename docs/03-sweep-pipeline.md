# The discovery pipeline

What it is: a stage that turns *comparable published fiction* into a small set of structured
reference cards, which an episode bible then cites. Not a downloader, not a corpus archive, and
not a text file the writer has to read.

## Output contract

One JSON array of cards. Full definition: [schema/refs.schema.json](../schema/refs.schema.json)

```json
{
  "id": "src-a:1234",
  "title": "string",
  "author": "string",
  "url": "https://…",
  "summary": "the work's own blurb",
  "excerpt": "a short representative passage",
  "trope": "model-written label",
  "lesson": "model-written label"
}
```

Cards are **discovery artifacts, not content**. Keep them in a working directory, never in the
repository. They contain other people's titles, identities and writing; the moment they are
committed, the project is unpublishable.

The `id` field is namespaced per source (`src-a:`, `src-b:`, `src-c:`) because numeric work ids
collide across sites. Fix this early; retrofitting it breaks every existing citation.

## Pipeline shape

```
targets → fetch → parse → quality gate → summarize → cards
```

- **targets** — a list of source tokens: a tag, a category, or an explicit work.
- **fetch** — retrieve listing pages, then optionally the work's opening.
- **parse** — extract title, blurb, word count, engagement counts, excerpt.
- **quality gate** — drop junk *before* the expensive phases. See
  [src/quality-gate.ts](../src/quality-gate.ts); it is the one component shipped as real code here.
- **summarize** — an LLM pass labelling trope and lesson.

## Two lessons that cost real time

### 1. Model-written label fields are circular as evidence

The summarizer prompt says something like *"find the trope about <theme>"*. Every card comes back
describing `<theme>`, because that is what it was asked to find — including on cards whose source
material has nothing to do with it.

Consequence, and this is the part that matters for the rest of the system:

> **Do not build analysis on `trope` or `lesson`.** Grep `title`, `summary` and `excerpt` for
> signal. A thematic claim supported only by label fields is a claim about your own prompt.

A related trap: a theme string left in the prompt from an earlier run silently re-themes every
subsequent pass. A sweep for one kind of story returns cards about a completely different story,
and nothing errors. **Make the theme an explicit required argument.** A default that preserves
someone else's old question is worse than no default.

### 2. Word-count and engagement fields are not comparable across sources

"Favourites", "kudos" and "followers" are three different quantities that a single `--sort` flag
will happily conflate. Either map them explicitly per source, or sort within one source at a time.
Similarly, estimates derived from page counts drift badly by site.

## Quality gating

Archive listings contain machine-feed junk: single-token titles, numeric strings, empty blurbs.
If they reach the summarize stage you pay an LLM call to describe nothing, and the cards look
plausible enough to cite.

Gate at *listing* level, on metadata you already have. The shipped gate
([src/quality-gate.ts](../src/quality-gate.ts)) is pure functions with no network access, which
is the property that makes it testable — keep that property if you rewrite it.

One caution: language filtering is off by default, and should stay opt-in. Non-English works are
a real source of good motif material and dropping them silently narrows the pool in a way that
looks like "the corpus had nothing".

## Scale

A useful sweep is small. Six to eighty cards, ranked, one theme. A pipeline that returns a
thousand references produces no bible enrichment — it produces a file nobody reads, and then a
trace section citing it as if it had been read.

**Anti-drag rule:** before running a new sweep, check whether an existing card set already covers
the register you need. Re-sweeping material you already have is the most common way this stage
wastes an afternoon.
