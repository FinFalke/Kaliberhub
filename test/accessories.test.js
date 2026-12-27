import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { CATEGORIES, PRODUCTS, PHOTO_IDS, SHOPS, pickOf, productId, productPhoto, productsOf, shopLink } from '../src/lib/accessories.js';
import { DETAIL_IDS, detailsOf } from '../src/lib/product-details.js';
import { LANGS, translator } from '../src/lib/i18n.js';

test('every product is complete', () => {
  for (const p of PRODUCTS) {
    assert.ok(SHOPS[p.shop] && CATEGORIES.includes(p.cat), p.name);
    assert.ok(p.price === null || p.price > 0, p.name);
    assert.equal(p.fact.filter(Boolean).length, LANGS.length, p.name);
  }
  assert.equal(new Set(PRODUCTS.map((p) => p.shop + p.path)).size, PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map(productId)).size, PRODUCTS.length);
});
test('every category has products, a photo and its texts', () => {
  for (const c of CATEGORIES) {
    assert.ok(productsOf(c).length && existsSync(`public/kategorien/${c}.webp`), c);
    for (const l of LANGS) { translator(l)(`acc_${c}`); translator(l)(`accText_${c}`); }
  }
});
test('photos exist and none is used for two products', () => {
  const photos = PRODUCTS.map(productPhoto).filter(Boolean);
  assert.equal(photos.length, PHOTO_IDS.length);
  assert.equal(new Set(photos).size, photos.length);
  for (const f of photos) assert.ok(existsSync(`public/${f}`), f);
});
test('the overview shows a product of each category without repeating the photo of its tile', () => {
  for (const c of CATEGORIES) assert.ok(pickOf(c) && productPhoto(pickOf(c)) !== `kategorien/${c}.webp`, c);
});
test('banned sights and silencers are left out', () => {
  for (const p of PRODUCTS) assert.doesNotMatch(p.name, /laser(?!distanz)|nachtsicht|schalld/i);
});
test('links are plain until a programme has accepted us, then carry the whole product address', () => {
  const p = PRODUCTS[0];
  assert.equal(shopLink(p, { army: { site: 'https://a.example/', prefix: '' } }), `https://a.example/${p.path}`);
  const link = new URL(shopLink(p, { army: { site: 'https://a.example/', prefix: 'https://net.example/c?id=1&ued=' } }));
  assert.equal(link.searchParams.get('ued'), `https://a.example/${p.path}`);
});
test('details belong to a product and are complete in every language', () => {
  const ids = new Set(PRODUCTS.map(productId));
  for (const id of DETAIL_IDS) {
    assert.ok(ids.has(id), id);
    for (const l of LANGS) {
      const { text, facts } = detailsOf(id, l);
      assert.ok(text && facts.length, id);
      for (const [label, value] of facts) assert.ok(label && value && !/undefined|[{}]/.test(value), `${id} ${label}`);
    }
  }
});
