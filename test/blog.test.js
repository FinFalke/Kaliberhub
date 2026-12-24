import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ARTICLES, TOPICS } from '../src/lib/blog.js';
import { LANGS, translator } from '../src/lib/i18n.js';

test('every article has a topic, and every topic its texts', () => {
  for (const a of ARTICLES) assert.ok(TOPICS.includes(a.topic), a.id);
  for (const l of LANGS) for (const k of TOPICS) { translator(l)(`topic_${k}`); translator(l)(`topic_${k}_text`); }
});
