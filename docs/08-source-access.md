# Source access: the boundary

**Prefer author-directed input.** The cleanest version of this system, and the one that needs no
justification: the author names the comparable works they have permission to use as source material, 
and the pipeline reads only those specific pages, politely, one request at a time. 
This produces the best card set than discovery-by-ranking anyway — an author's five references are 
more useful than a site's top eighty by popularity, because popularity selects for what is already 
conventional.

If you do need breadth, in rough order of preference:

1. **Official APIs**, where they exist. Some platforms have them; several are rate-limited to the
   point of being useless for bulk discovery, which is a signal worth respecting rather than
   routing around.
2. **Public metadata** — index and listing pages, which are what search engines are allowed to see.
3. **The author's own library** — local files, purchases, a reading list. Frequently the best corpus
   and the one nobody thinks to structure.
4. Bulk crawling, which is where the terms, the ethics and the maintenance burden all get real.

## The two rules that are not negotiable

**Reference cards stay out of the repository.** A card carries someone's title, identity, link and
writing. Committed cards are the reason a project like this cannot be published — and once
committed they live in git history, so deleting the file later is not enough; you would need a fresh
history. This repo keeps a `.gitignore` entry for them as a standing reminder.

**Proper names are other people's.** Where the method mentions authors, works or accounts, this
repository uses invented placeholders. 

## Attribution

Motif transplant means you are drawing on identifiable craft even when you are not copying a
plot. The [enrichment trace](04-enrichment-trace.md) is where that gets recorded, and it is a
private working document — but if you publish the method or the story, consider whether your
acknowledgements section should name the works that shaped the *tone*. The trace makes that list
cheap to produce, which is a good reason to keep it honest.
