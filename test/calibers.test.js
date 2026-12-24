import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { groupCalibers } from '../src/lib/calibers.js';

test('every caliber of the search stands in exactly one group', () => {
  const { calibers } = JSON.parse(readFileSync('src/data/stats.json', 'utf8'));
  const [top, ...groups] = groupCalibers(calibers);
  assert.deepEqual(top, ['calTop', calibers.slice(0, 5)]);
  assert.deepEqual(groups.flatMap(([, all]) => all).sort(), [...calibers].sort());
  assert.equal(groups.some(([key]) => key === 'calOther'), false);
});
