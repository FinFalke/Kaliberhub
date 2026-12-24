import assert from 'node:assert/strict';
import { test } from 'node:test';
import { EVENTS, FAIRS, dates, months } from '../src/lib/events.js';
import { LANGS, translator } from '../src/lib/i18n.js';

test('every event has a date, a place, a type and a source', () => {
  assert.equal(new Set(EVENTS.map((e) => e.id)).size, EVENTS.length);
  for (const e of EVENTS) {
    assert.ok(/^\d{4}-\d\d-\d\d$/.test(e.start) && e.start <= e.end, e.id);
    assert.ok((e.name || e.names?.length === LANGS.length) && e.place && (e.website || e.source), e.id);
    if (Array.isArray(e.place)) assert.equal(e.place.length, LANGS.length, e.id);
    if (e.periods) assert.deepEqual([e.periods[0][0], e.periods.at(-1)[1]], [e.start, e.end], e.id);
    for (const l of LANGS) translator(l)(`evType_${e.type}`);
  }
});
test('every fair page is complete and its events exist', () => {
  for (const f of FAIRS) {
    assert.deepEqual([f.days[0][0], f.days.at(-1)[0]], [f.start, f.end], f.id);
    for (const [id, , text] of f.halls) assert.ok(EVENTS.find((e) => e.id === id && e.fair === f.id) && text.length === LANGS.length, id);
    for (const x of f.exhibitors) assert.ok(x.name && x.hall && x.stand && x.place, x.name);
  }
  for (const e of EVENTS) if (e.fair) assert.ok(FAIRS.some((f) => f.id === e.fair), e.id);
});
test('events are grouped by month and disappear after their last day', () => {
  const list = [{ start: '2027-03-19', end: '2027-03-21' }, { start: '2027-02-02', end: '2027-02-02' }];
  assert.deepEqual(months(list, 'de', '2027-01-01').map(([m]) => m), ['Februar 2027', 'März 2027']);
  assert.equal(months(list, 'de', '2027-03-21').length, 1);
  assert.equal(months(list, 'de', '2027-03-22').length, 0);
  assert.match(dates('2027-03-19', '2027-03-21', 'de'), /^19\.\W+21\. März 2027$/);
  assert.match(dates('2027-02-05', '2027-02-06', 'it'), /^5\W+6 febbraio 2027$/);
});
