import assert from 'node:assert/strict';
import { test } from 'node:test';
import { tracePaths } from './app.mjs';

test('four arcs make a closed central loop in a 2×2 checker', () => {
  const result = tracePaths(2, [1, 0, 0, 1]);
  assert.deepEqual(result.paths.filter(path => path.ends === 0).map(path => path.arcs), [4]);
  assert.equal(result.paths.filter(path => path.ends === 2).length, 4);
});

test('rotating a corner of the pattern opens its closed loop', () => {
  const result = tracePaths(2, [0, 0, 0, 1]);
  assert.equal(result.paths.length, 4);
  assert.ok(result.paths.every(path => path.ends === 2));
});

test('every arc belongs to one component and every boundary end is counted', () => {
  const result = tracePaths(3, [0, 1, 1, 1, 0, 1, 1, 1, 0]);
  assert.equal(result.arcs.length, 18);
  assert.equal(result.paths.reduce((sum, path) => sum + path.arcs, 0), 18);
  assert.equal(result.paths.reduce((sum, path) => sum + path.ends, 0), 12);
  assert.throws(() => tracePaths(2, [0, 1, 1, 2]), RangeError);
});
