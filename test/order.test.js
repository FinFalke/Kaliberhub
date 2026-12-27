import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { CATEGORIES, productBrands, productPhoto, productsOf } from '../src/lib/accessories.js';
import { makerOf } from '../src/lib/popular.js';
import { EMPTY, find, prepare } from '../src/lib/search.js';

const guns = prepare(JSON.parse(readFileSync('public/daten/suche.json', 'utf8')));
const photosLead = (list, has) => list.findLastIndex(has) < list.filter(has).length;

test('lists of guns start with the ones that have a photo', () => {
  for (const f of [{}, { cat: 'kurzwaffen' }, { cat: 'flinten' }, { brand: 'Glock' }, { type: 'revolver' }]) {
    const list = find(guns, { ...EMPTY, ...f });
    assert.ok(list[0].f, JSON.stringify(f));
    assert.ok(photosLead(list, (e) => e.f), JSON.stringify(f));
  }
  assert.ok(photosLead(makerOf(guns, 'Beretta').list, (e) => e.f));
});

test('the exact name still wins a text search', () => {
  const without = guns.filter((e) => !e.f && e.b === 'Glock').slice(0, 20);
  for (const e of without) assert.equal(find(guns, { ...EMPTY, q: e.n })[0].n, e.n);
});

test('lists of accessories start with the ones that have a photo', () => {
  for (const list of [...CATEGORIES.map(productsOf), ...productBrands.map((b) => b.list)]) assert.ok(photosLead(list, productPhoto));
});
