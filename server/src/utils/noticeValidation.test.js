import test from 'node:test';
import assert from 'node:assert/strict';
import { parseNotice } from './noticeValidation.js';

const valid = { title: 'Assignment due', originalText: 'Submit the assignment by Friday.', summary: 'Submit by Friday.', category: 'Assignment', priority: 'High' };
test('validates notice and normalizes absent dates to null', () => {
  const parsed = parseNotice(valid);
  assert.equal(parsed.deadline, null);
  assert.equal(parsed.eventDate, null);
  assert.equal(parsed.isDeadlinePresent, false);
});
test('rejects invalid categories and missing source text', () => {
  assert.throws(() => parseNotice({ ...valid, category: 'Unlisted' }));
  assert.throws(() => parseNotice({ ...valid, originalText: 'short' }));
});
test('accepts a valid deadline and marks reminder eligibility', () => {
  const parsed = parseNotice({ ...valid, deadline: '2027-01-15T12:00:00.000Z' });
  assert.equal(parsed.isDeadlinePresent, true);
  assert.equal(parsed.deadline.toISOString(), '2027-01-15T12:00:00.000Z');
});
