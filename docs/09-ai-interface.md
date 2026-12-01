# The AI layer as an interface

Every stage of this system that wants a model — card summarization, register analysis, cold reads
— should talk to one narrow interface, never to an endpoint directly.

## Shape

```ts
type Complete = (prompt: string, opts?: { maxTokens?: number }) => Promise<string>
```

That is the whole contract. Configure it from the environment; never hardcode a host, a model name
or a key into a pipeline file.

Two settings are enough in practice:

| Setting | Meaning |
|---|---|
| `AI_FORMAT` | Wire protocol: an OpenAI-compatible server, a local runtime's native API, or `none` |
| `AI_MODEL_FAST` | The cheap model used for bulk passes (summarization, labelling) |

Plus the base URL and, if remote, the credential. Keep the expensive/long-context model on a
separate variable from the bulk one; conflating them means a card-labelling run quietly spends your
good-token budget.

## Four gotchas worth pre-paying for

**1. Configuration precedence is a silent failure source.** A committed `.env` value can outrank
the flag you passed on the command line, so a run uses a model you never selected and still
reports success. Make the effective model *print at startup*. This one line has saved more
debugging than any other feature in this system.

**2. Small local models are the real limit, and tooling will not fix it.** If your only available
model is a sub-3B instruct quant, the ceiling on prose quality is that model — not the prompt, not
the pipeline, not the retrieval. The correct response is to use the small model for the stages
where being wrong is cheap (labelling, extraction, ranking) and keep every prose-generating call on
the strongest model you can reach. Buying a nicer outline tool does not raise that ceiling.

**3. Verify a model actually loads before building on it.** Some quantizations fail with a memory
allocation error rather than a clean refusal, which looks like a hang in the pipeline. Smoke-test
each candidate once, directly, and record which ones work. A dead endpoint in a config file gets
blamed on the caller for weeks.

**4. A stale credential fails as an authentication error you will misread as a code bug.**
Test the credential independently of the pipeline. And never commit one — including in a comment
about where the stale one lives.

## Cold reads

The single most useful AI call in this system is not generation. It is **reading**:

> Give a model the draft with no other context — no bible, no contract, no history — and ask:
> where does this drag, what is confusing, what did you expect that the text did not deliver, and
> which sentences are doing less work than their length.

Because the model has no memory of the decisions, it reports what the page actually says rather
than what the draft intended. That gap is precisely the drift the other six mechanisms exist to
close, and it is the one check a fresh context can do better than the author.

Run a cold read before every prose pass. Record the findings in the bible as a short notes file;
act on the ones that are true, and log the ones you disagree with so the next draft does not
receive the same complaint again.

## Vision and image stages

Cover art and storyboard frames are a separate concern from prose and should not share a
configuration path. If you route images through a model, keep the prompts in the repo and the
outputs out of it, and note that a style reference pulled from a named living artist is a different
kind of borrowing from the textual one — the [corpus contract](01-corpus-contract.md) applies in
spirit, and there is no enrichment trace for an image unless you write one.
