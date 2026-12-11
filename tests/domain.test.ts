import { test } from 'node:test'
import assert from 'node:assert/strict'
import { counts, csv, seed } from '../src/lib/model'

test('complaint metrics are derived from current complaint data', () => {
  const result = counts(seed.complaints)
  assert.equal(result.total, seed.complaints.length)
  assert.equal(result.resolved, seed.complaints.filter((item) => item.status === 'Resolved').length)
  assert.equal(result.critical, seed.complaints.filter((item) => item.priority === 'Critical').length)
  assert.equal(result.pending, seed.complaints.filter((item) => item.status === 'Submitted' || item.status === 'Under Review').length)
})

test('CSV serialization quotes fields and escapes embedded quotes', () => {
  assert.equal(csv([{ title: 'Room "204", lights', status: 'In Progress' }]), 'title,status\n"Room ""204"", lights","In Progress"')
  assert.equal(csv([]), '')
})
