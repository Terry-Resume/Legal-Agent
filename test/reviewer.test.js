import { test } from 'node:test'
import assert from 'node:assert/strict'
import { reviewDocument } from '../src/reviewer.js'

const text = r => (typeof r === 'string' ? r : JSON.stringify(r))

test('reports clauses that are missing', () => {
  assert.match(text(reviewDocument('The artist will draw ten characters.')), /IP assignment/)
})
test('flags a non-compete, which is void in California', () => {
  assert.match(text(reviewDocument('The contractor agrees to a non-compete for two years.')), /Non-compete wording/)
})
test('asks for a definition only when there is a revenue share', () => {
  assert.doesNotMatch(text(reviewDocument('The fee is $500.')), /HIGH: Definition of revenue/)
  assert.match(text(reviewDocument('The artist receives a 2% revenue share.')), /Definition of revenue/)
})
