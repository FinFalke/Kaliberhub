import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { isHidden, sitemapText } from '../scripts/sitemap.js';
import { LANGS } from '../src/lib/i18n.js';
import { LIVE, ownerKnown } from '../src/lib/launch.js';
import { IMPRINT, PRIVACY } from '../src/lib/legal.js';

test('the site is live only with an owner', () => assert.ok(!LIVE || ownerKnown));
test('every legal section has all languages and the same number of paragraphs', () => {
  for (const s of [...IMPRINT, ...PRIVACY]) {
    assert.equal(s.head.length, LANGS.length);
    assert.equal(s.text.length, LANGS.length);
    assert.equal(new Set(s.text.map((x) => x.split('|').length)).size, 1, s.head[0]);
    assert.equal(new Set(s.text.map((x) => x.split('{email}').length)).size, 1, s.head[0]);
  }
});
test('the sitemap lists addresses and refuses too many', () => {
  assert.match(sitemapText(['https://kaliberhub.ch/']), /<loc>https:\/\/kaliberhub\.ch\/<\/loc>/);
  assert.throws(() => sitemapText(Array(50001).fill('x')));
  assert.ok(isHidden('<meta name="robots" content="noindex">') && !isHidden('<p>noindex</p>'));
});
test('only the test address is always hidden from search engines', () => {
  const [rule] = JSON.parse(readFileSync('vercel.json', 'utf8')).headers;
  const host = new RegExp(`^${rule.has[0].value}$`);
  assert.ok(host.test('kaliberhub.vercel.app') && !host.test('kaliberhub.ch') && !host.test('www.kaliberhub.ch'));
});
