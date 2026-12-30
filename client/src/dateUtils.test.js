import test from 'node:test';
import assert from 'node:assert/strict';
import { formatDate, toDateInput } from './dateUtils.js';

test('formats present dates and preserves absent dates as not specified', () => {
  assert.match(formatDate('2027-01-15T12:00:00.000Z'), /2027/);
  assert.equal(formatDate(null), 'Not specified');
  assert.equal(formatDate('not a date'), 'Not specified');
});
test('converts valid dates to a date-input value and handles missing dates', () => {
  assert.equal(toDateInput('2027-01-15T12:00:00.000Z'), '2027-01-15');
  assert.equal(toDateInput(null), '');
  assert.equal(toDateInput('not a date'), '');
});
