import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { test } from 'node:test';
import { CATEGORIES, PRODUCTS, SHOPS, SYMBOL, productId, productsOf, shopLink } from '../src/lib/accessories.js';
import { LANGS, translator } from '../src/lib/i18n.js';

test('every product is complete and has a symbol', () => {
  for (const p of PRODUCTS) {
    assert.ok(SHOPS[p.shop] && CATEGORIES.includes(p.cat), p.name);
    assert.ok(p.price === null || p.price > 0, p.name);
    assert.equal(p.fact.filter(Boolean).length, LANGS.length, p.name);
    assert.ok(existsSync(`public/zubehoer/${p.symbol}.svg`), p.symbol);
  }
  assert.equal(new Set(PRODUCTS.map((p) => p.shop + p.path)).size, PRODUCTS.length);
  assert.equal(new Set(PRODUCTS.map(productId)).size, PRODUCTS.length);
});
test('every category has products, a symbol and its texts', () => {
  for (const c of CATEGORIES) {
    assert.ok(productsOf(c).length && existsSync(`public/zubehoer/${SYMBOL[c]}.svg`), c);
    for (const l of LANGS) { translator(l)(`acc_${c}`); translator(l)(`accText_${c}`); }
  }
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
