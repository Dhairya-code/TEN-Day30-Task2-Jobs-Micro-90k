import test from 'node:test';
import assert from 'node:assert/strict';
import { generateRecords, filterRecords } from '../src/logic.js';

test('generates and filters 90,000 records', () => {
  const s = performance.now();
  const data = generateRecords(90000);
  const res = filterRecords(data, { query: 'JOB-90050', pageSize: 24 });
  assert.equal(data.length, 90000);
  assert.equal(res.totalMatched, 1);
  assert.ok(performance.now() - s < 2500);
});

test('security and edge cases: XSS, empty, wrong-type', () => {
  assert.match(filterRecords([], { query: '<script>' }).error, /Unsafe characters/);
  assert.equal(generateRecords(0).length, 0);
  assert.match(filterRecords(null).error, /must be an array/);
});
