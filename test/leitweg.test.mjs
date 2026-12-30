import test from 'node:test';
import assert from 'node:assert/strict';
import {
  GERMAN_LEITWEG_PREFIXES,
  calculateCheckDigits,
  validateLeitwegId
} from '../src/index.mjs';

test('includes all 16 federal states plus federal prefixes', () => {
  assert.equal(GERMAN_LEITWEG_PREFIXES.length, 19);
  assert.ok(GERMAN_LEITWEG_PREFIXES.some((r) => r.prefix === '991'));
  assert.ok(GERMAN_LEITWEG_PREFIXES.some((r) => r.prefix === '09'));
});

test('validates real ISO 7064 Mod 97-10 Leitweg-IDs', () => {
  const validIds = [
    ['991-1234512345-98', '991'],
    ['05515-0-33', '05'],
    ['09162000-0001-54', '09'],
    ['02-00001001-04', '02']
  ];
  for (const [id, expectedPrefix] of validIds) {
    const res = validateLeitwegId(id);
    assert.equal(res.valid, true, `Expected ${id} to be valid`);
    assert.equal(res.region?.prefix, expectedPrefix);
  }
});

test('detects transposed check digits and invalid format', () => {
  const bad = validateLeitwegId('991-1234512345-06');
  assert.equal(bad.valid, false);
  assert.equal(bad.error, 'CHECK_DIGIT_MISMATCH');
  assert.equal(bad.expectedCheckDigits, '98');

  const malformed = validateLeitwegId('not-a-leitweg');
  assert.equal(malformed.valid, false);
  assert.equal(malformed.error, 'INVALID_FORMAT');
  assert.equal(calculateCheckDigits('9911234512345'), '98');
});
