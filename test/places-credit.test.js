import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { CREDITS } from '../src/lib/places.js';

test('every dealer and range has a source that its page can name', () => {
  for (const file of ['haendler', 'schiessstaende']) {
    for (const p of JSON.parse(readFileSync(`public/daten/${file}.json`))) assert.ok(p.source?.includes('own website') || CREDITS.some((c) => p.source?.includes(c.match)), p.id);
  }
});
