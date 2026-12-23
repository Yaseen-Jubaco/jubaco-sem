import assert from 'node:assert/strict'
import test from 'node:test'
import { normalizeProduct, normalizeCategory, normalizeSolution, parseNumericSpec, normalizeUnit, matchesNumericRange } from '../server/utils/catalog.ts'

test('published rows are normalized and archived rows are excluded', () => {
  const published = normalizeProduct({
    id: 12, status: 'published', model: 'SEM655D', category_slug: 'wheel-loader',
    key_specs: [{ label: 'Rated Payload', value: '5.5 t', number: 5.5, unit: 't' }],
    regional_availability: { AME: true }
  })
  assert.equal(published?.model, 'SEM655D')
  assert.equal(published?.keySpecs[0].number, 5.5)
  assert.equal(normalizeProduct({ id: 13, status: 'archived', model: 'OLD', category_slug: 'wheel-loader' }), null)
})

test('missing availability stays visible and is not treated as a scraper term', () => {
  const product = normalizeProduct({
    id: 14, status: 'published', model: 'SEM816D', category_slug: 'wheel-loader',
    availability: 'missing'
  })
  assert.equal(product?.missing, true)
  assert.equal(product?.availability, 'missing')
})

test('category and solution normalization exclude unpublished rows', () => {
  assert.equal(normalizeCategory({ id: 1, status: 'archived', category_slug: 'wheel-loader', category: 'Wheel Loader' }), null)
  assert.equal(normalizeSolution({ id: 1, status: 'draft', slug: 'construction', name: 'Construction' }), null)
})

test('numeric spec parsing normalizes compatible units', () => {
  assert.deepEqual(parseNumericSpec('5.5 t'), { value: 5500, unit: 'kg' })
  assert.deepEqual(parseNumericSpec('162 kW'), { value: 162, unit: 'kw' })
  assert.deepEqual(parseNumericSpec('3.5 m³'), { value: 3.5, unit: 'm3' })
  assert.equal(parseNumericSpec('not available'), null)
  assert.equal(normalizeUnit('horsepower'), 'hp')
})

test('numeric range filtering rejects missing values and invalid bounds', () => {
  assert.equal(matchesNumericRange(5500, '5000', '6000'), true)
  assert.equal(matchesNumericRange(5500, '6000'), false)
  assert.equal(matchesNumericRange(null, '1000'), false)
  assert.equal(matchesNumericRange(5500, 'abc'), false)
})
