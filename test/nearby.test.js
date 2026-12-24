import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { findTowns, fold, km, readTowns } from '../src/lib/nearby.js';

const towns = readTowns(JSON.parse(readFileSync('public/daten/orte.json', 'utf8')));
const best = (text) => findTowns(towns, text).list[0]?.name;

test('a town is found in every spelling and language', () => {
  for (const text of ['Zurich', 'ZÜRICH', 'zuerich', 'Zurigo']) assert.equal(best(text), 'Zürich', text);
  for (const text of ['Genf', 'geneva', 'Genève']) assert.equal(best(text), 'Genève', text);
  for (const text of ['Sankt Gallen', 'st.gallen', 'Saint-Gall', 'San Gallo']) assert.equal(best(text), 'St. Gallen', text);
  assert.equal(best('Bienne'), 'Biel/Bienne');
  assert.equal(best('winterth'), 'Winterthur');
});

test('postcodes and towns of the same name', () => {
  assert.equal(best('8957'), '8957 Spreitenbach');
  assert.equal(best('8957 Spreitenbach'), '8957 Spreitenbach');
  assert.deepEqual(findTowns(towns, 'Buchs').list.map((t) => t.name).sort(), ['Buchs AG', 'Buchs LU', 'Buchs SG', 'Buchs ZH']);
  assert.equal(findTowns(towns, 'Waffenhaus').list.length, 0);
});

test('distances', () => {
  const at = (name) => findTowns(towns, name).list[0].at;
  assert.ok(Math.abs(km(at('Zürich'), at('Bern')) - 95) < 4);
  assert.equal(fold('Zürich'), fold('Zuerich'));
});
