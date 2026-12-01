import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assessStoryQuality, filterListing } from './quality-gate.ts'

test('keeps a normal card', () => {
  const v = assessStoryQuality({ title: 'The Long Quiet', summary: 'Six years after the closures, an engineer walks the reservoir belt.' })
  assert.equal(v.ok, true)
})

test('rejects missing title or summary', () => {
  assert.equal(assessStoryQuality({ title: '', summary: 'x'.repeat(50) }).ok, false)
  assert.equal(assessStoryQuality({ title: 'Real Title', summary: '' }).ok, false)
  assert.equal(assessStoryQuality({}).ok, false)
})

test('rejects long numeric titles but keeps real numeral titles', () => {
  assert.equal(assessStoryQuality({ title: '1234567890', summary: 'x'.repeat(50) }).ok, false)
  assert.equal(assessStoryQuality({ title: '1984', summary: 'x'.repeat(50) }).ok, true)
  assert.equal(assessStoryQuality({ title: '10,009', summary: 'x'.repeat(50) }).ok, true)
})

test('rejects consonant-only titles', () => {
  assert.equal(assessStoryQuality({ title: 'Vwxtr', summary: 'x'.repeat(50) }).ok, false)
})

test('rejects identifier-shaped titles', () => {
  assert.equal(assessStoryQuality({ title: 'AB12CD34EF', summary: 'x'.repeat(50) }).ok, false)
})

test('rejects stub title paired with sparse summary', () => {
  assert.equal(assessStoryQuality({ title: 'Axe', summary: 'too short' }).ok, false)
  assert.equal(assessStoryQuality({ title: 'Axe', summary: 'x'.repeat(45) }).ok, true)
})

test('language gate is opt-in', () => {
  const row = { title: 'La Rive', summary: 'x'.repeat(50), language: 'French' }
  assert.equal(assessStoryQuality(row).ok, true)
  assert.equal(assessStoryQuality(row, { onlyEnglish: true }).ok, false)
  assert.equal(assessStoryQuality({ title: 'The Shore', summary: 'x'.repeat(50), language: 'English' }, { onlyEnglish: true }).ok, true)
})

test('a missing language never trips the English gate', () => {
  assert.equal(assessStoryQuality({ title: 'Unlabeled', summary: 'x'.repeat(50) }, { onlyEnglish: true }).ok, true)
})

test('filterListing preserves reasons for every drop', () => {
  const rows = [
    { title: 'The Long Quiet', summary: 'x'.repeat(60) },
    { title: '1234567890', summary: 'x'.repeat(60) },
    { title: 'Vwxtr', summary: 'x'.repeat(60) },
  ]
  const { kept, dropped } = filterListing(rows)
  assert.equal(kept.length, 1)
  assert.equal(dropped.length, 2)
  for (const d of dropped) assert.ok(d.reason && d.reason.length > 0, 'every drop carries a reason')
})

test('gate is not trivially always-passing', () => {
  // Sanity: at least one reject and one accept must come from the same input shape family.
  const accepted = assessStoryQuality({ title: 'Hollow Season', summary: 'x'.repeat(60) }).ok
  const rejected = assessStoryQuality({ title: 'Hollow Season', summary: '' }).ok
  assert.notEqual(accepted, rejected)
})
