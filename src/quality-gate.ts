/**
 * Listing-level quality gate.
 *
 * Drops machine-feed junk before the expensive phases of a discovery run: if a stub card reaches
 * the summarizer you pay for a description of nothing, and the resulting card looks plausible
 * enough to cite in a bible.
 *
 * Runs on metadata already present at listing time (title, blurb, language) so nothing has to be
 * fetched to be rejected. Pure functions, no I/O — that is the property that keeps it testable.
 *
 * Signatures here are illustrative patterns, not a record of anything observed in a real corpus.
 */

export interface QualityOptions {
  /**
   * Drop non-English works. Off by default: other languages are a genuine source of motif
   * material, and filtering them silently shrinks the pool in a way that reads as
   * "the corpus had nothing".
   */
  onlyEnglish?: boolean
}

export interface QualityVerdict {
  ok: boolean
  reason?: string
}

export interface QualityInput {
  title?: string
  summary?: string
  language?: string
}

const VOWELS = /[aeiou]/i

export function assessStoryQuality(
  s: QualityInput,
  opts: QualityOptions = {},
): QualityVerdict {
  const title = (s.title ?? '').trim()
  const summary = (s.summary ?? '').trim()
  const lang = (s.language ?? '').trim()

  if (!title) return reject('no title')
  if (!summary) return reject('no summary')

  // Long unbroken numerals are feed artefacts. Short or punctuated numeral titles are real
  // ("1984", "10,009") and must survive, so the threshold is length, not the presence of digits.
  if (/^\d{5,}$/.test(title)) return reject(`numeric title: "${title}"`)

  // Consonant-only runs are keyboard noise, not words.
  const letters = title.replace(/[^a-z]/gi, '')
  if (letters.length >= 3 && !VOWELS.test(letters)) {
    return reject(`title has no vowels: "${title}"`)
  }

  // Machine identifiers: single token, mixed case, contains digits, long enough to be a code.
  if (
    /^[A-Za-z0-9]+$/.test(title) &&
    /[A-Z]/.test(title) &&
    /\d/.test(title) &&
    title.length >= 8
  ) {
    return reject(`title looks like an identifier: "${title}"`)
  }

  // A very short title paired with a near-empty blurb is the dominant stub shape.
  if (title.length < 5 && summary.length < 40) {
    return reject(`stub title and summary: "${title}"`)
  }

  if (opts.onlyEnglish && lang && !/english/i.test(lang)) {
    return reject(`non-English: ${lang}`)
  }

  return { ok: true }
}

/** Partition a listing, keeping the verdicts so the drop reasons stay visible in a run log. */
export function filterListing<T extends QualityInput>(
  rows: T[],
  opts: QualityOptions = {},
): { kept: T[]; dropped: Array<{ row: T; reason: string }> } {
  const kept: T[] = []
  const dropped: Array<{ row: T; reason: string }> = []
  for (const row of rows) {
    const v = assessStoryQuality(row, opts)
    if (v.ok) kept.push(row)
    else dropped.push({ row, reason: v.reason ?? 'rejected' })
  }
  return { kept, dropped }
}

function reject(reason: string): QualityVerdict {
  return { ok: false, reason }
}
