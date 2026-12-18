'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const { makeRaw, makeCard, SUBJECT_IDS } = require('./helpers.js');

function makeQueueRaw(specs = [], { replaceBase = false } = {}) {
  const raw = makeRaw();
  if (replaceBase) {
    for (const subject of raw.subjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) topic.cards = [];
      }
    }
    for (const line of raw.sourceLines) line.cardIds = [];
  }
  for (const spec of specs) {
    const subjectId = spec.subjectId || 'bangla';
    const overrides = {
      id: spec.id,
      band: spec.band,
      priorityRank: spec.priorityRank
    };
    if ('minutes' in spec) overrides.minutes = spec.minutes;
    if ('strengthTags' in spec) overrides.strengthTags = spec.strengthTags;
    const card = makeCard(subjectId, spec.priorityRank, overrides);
    raw.subjects.find((s) => s.id === subjectId).chapters[0].topics[0].cards.push(card);
    raw.sourceLines.find((line) => line.subjectId === subjectId).cardIds.push(card.id);
  }
  return raw;
}

function addDummyActiveDays(state, count = 7) {
  const next = structuredClone(state);
  for (let i = 0; i < count; i++) {
    next.history.push({
      at: `2026-11-${String(i + 1).padStart(2, '0')}T10:00:00`,
      day: `2026-11-${String(i + 1).padStart(2, '0')}`,
      kind: 'card',
      cardId: `dummy-${i}`,
      result: 'solid'
    });
  }
  return next;
}

function specsFor(count, band, rankStart, prefix) {
  return Array.from({ length: count }, (_, i) => ({
    id: `${prefix}-${i + 1}`,
    band,
    priorityRank: rankStart + i
  }));
}

test('deferral trims P3 then P2 before touching P1/P0 and exposes the summary shape', () => {
  const raw = makeQueueRaw(
    [
      ...specsFor(4, 'P0', 201, 'p0'),
      ...specsFor(4, 'P1', 211, 'p1'),
      ...specsFor(3, 'P2', 221, 'p2'),
      ...specsFor(3, 'P3', 231, 'p3')
    ],
    { replaceBase: true }
  );
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  state.settings.normalCapacity = 2;
  state.settings.examDate = '2027-01-05';
  const summary = Core.getPlanSummary(content, state, '2026-12-19');

  assert.deepEqual(Object.keys(summary).sort(), [
    'activeCardIds', 'activeDays', 'activeRemaining', 'bufferDays', 'bufferStart',
    'capacity', 'cardsDone', 'cardsInWriting', 'cardsReadyTotal', 'cardsRemaining',
    'daysToExam', 'deferredByBand', 'deferredTotal', 'examDate', 'fits', 'phase',
    'reentryActiveDaysLeft', 'requiredPerDay', 'studyDaysLeft', 'today'
  ].sort());
  assert.equal(summary.phase, 'reentry');
  assert.equal(summary.examDate, '2027-01-05');
  assert.equal(summary.today, '2026-12-19');
  assert.equal(summary.daysToExam, 17);
  assert.equal(summary.bufferDays, 12);
  assert.equal(summary.bufferStart, '2026-12-24');
  assert.equal(summary.studyDaysLeft, 5);
  assert.equal(summary.capacity, 2);
  assert.equal(summary.activeDays, 0);
  assert.equal(summary.reentryActiveDaysLeft, 7);
  assert.equal(summary.cardsReadyTotal, 14);
  assert.equal(summary.cardsDone, 0);
  assert.equal(summary.cardsRemaining, 14);
  assert.equal(summary.cardsInWriting, 0);
  assert.deepEqual(summary.deferredByBand, { P0: 0, P1: 0, P2: 3, P3: 3 });
  assert.equal(summary.deferredTotal, 6);
  assert.equal(summary.activeRemaining, 8);
  assert.equal(summary.activeCardIds.length, 8);
  assert.ok(summary.activeCardIds.every((id) => !id.startsWith('p2-') && !id.startsWith('p3-')));
  assert.equal(summary.requiredPerDay, 2);
  assert.equal(summary.fits, true);

  const base = Core.getPlanSummary(Core.flattenContent(makeRaw()), state, '2026-12-19');
  assert.equal(base.phase, 'reentry');
  state.settings.examDate = '2027-02-17';
  assert.equal(Core.getPlanSummary(Core.flattenContent(makeRaw()), state, '2027-02-17').phase, 'final-sprint');
});

test('fits is false when P0 alone exceeds capacity and no P0 is deferred', () => {
  const raw = makeQueueRaw(specsFor(3, 'P0', 301, 'only-p0'), { replaceBase: true });
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  state.settings.normalCapacity = 2;
  state.settings.examDate = '2027-01-01'; // buffer starts 2026-12-20 => 1 study day
  const summary = Core.getPlanSummary(content, state, '2026-12-19');

  assert.equal(summary.daysToExam, 13);
  assert.equal(summary.studyDaysLeft, 1);
  assert.equal(summary.activeRemaining, 3);
  assert.deepEqual(summary.deferredByBand, { P0: 0, P1: 0, P2: 0, P3: 0 });
  assert.equal(summary.requiredPerDay, 3);
  assert.equal(summary.fits, false);
});

test('capacity 3 re-entry gives strength, strength, non-strength and respects the daily ceiling', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-19');

  let queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.equal(queue.phase, 'reentry');
  assert.deepEqual(queue.items, [
    { kind: 'new', cardId: 'english-card-1' },
    { kind: 'new', cardId: 'math-card-1' },
    { kind: 'new', cardId: 'bangla-card-1' }
  ]);

  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2026-12-19T10:00:00');
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, [
    { kind: 'new', cardId: 'math-card-1' },
    { kind: 'new', cardId: 'bangla-card-1' }
  ]);

  state = Core.completeCard(state, content, 'math-card-1', 'solid', '2026-12-19T10:30:00');
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, [{ kind: 'new', cardId: 'bangla-card-1' }]);

  state = Core.completeCard(state, content, 'bangla-card-1', 'solid', '2026-12-19T11:00:00');
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, []);

  queue = Core.buildTodayQueue(content, state, '2026-12-20');
  assert.equal(queue.phase, 'reentry');
  assert.ok(queue.items.length > 0);
  assert.equal(queue.items[0].kind, 'new');
});

test('capacity 2 and capacity 1 re-entry queues shrink cleanly', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);

  let state = Core.createInitialState(raw.meta, '2026-12-19');
  state.settings.normalCapacity = 2;
  let queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, [
    { kind: 'new', cardId: 'english-card-1' },
    { kind: 'new', cardId: 'bangla-card-1' }
  ]);
  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2026-12-19T10:00:00');
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, [{ kind: 'new', cardId: 'bangla-card-1' }]);

  state = Core.createInitialState(raw.meta, '2026-12-19');
  state.settings.normalCapacity = 1;
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, [{ kind: 'new', cardId: 'english-card-1' }]);
  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2026-12-19T10:00:00');
  queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.deepEqual(queue.items, []);
});

test('a due review comes before re-entry new cards and shrinks their remaining slots', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-21');
  state.settings.normalCapacity = 3;
  state = Core.completeCard(state, content, 'english-card-1', 'shaky', '2026-12-19T10:00:00');

  const queue = Core.buildTodayQueue(content, state, '2026-12-21');
  assert.equal(queue.phase, 'reentry');
  assert.deepEqual(queue.items, [
    { kind: 'review', cardId: 'english-card-1' },
    { kind: 'new', cardId: 'math-card-1' },
    { kind: 'new', cardId: 'bangla-card-1' }
  ]);
});

test('after seven active days the queue is normal priority order without re-entry composition', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-19');

  // Complete ranks 4..10 on seven different days, leaving ranks 1..3 unstarted.
  const toComplete = content.cards.slice().sort((a, b) => a.priorityRank - b.priorityRank).slice(3);
  toComplete.forEach((card, i) => {
    const day = Core.addDays('2026-12-19', i);
    state = Core.completeCard(state, content, card.id, 'solid', `${day}T10:00:00`);
  });
  assert.equal(Core.getActiveStudyDayCount(state), 7);

  const queue = Core.buildTodayQueue(content, state, '2026-12-26');
  assert.equal(queue.phase, 'normal');
  assert.deepEqual(queue.items, [
    { kind: 'new', cardId: 'bangla-card-1' },
    { kind: 'new', cardId: 'english-card-1' },
    { kind: 'new', cardId: 'bangladesh-card-1' }
  ]);
});

test('normal fill avoids three consecutive cards from one subject when another subject exists', () => {
  const raw = makeQueueRaw(
    [
      { id: 'b1', subjectId: 'bangla', band: 'P0', priorityRank: 1 },
      { id: 'b2', subjectId: 'bangla', band: 'P0', priorityRank: 2 },
      { id: 'b3', subjectId: 'bangla', band: 'P0', priorityRank: 3 },
      { id: 'e1', subjectId: 'english', band: 'P0', priorityRank: 4 }
    ],
    { replaceBase: true }
  );
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-19');
  state = addDummyActiveDays(state, 7);
  state.settings.normalCapacity = 3;

  const queue = Core.buildTodayQueue(content, state, '2026-12-19');
  assert.equal(queue.phase, 'normal');
  assert.deepEqual(queue.items.map((item) => item.cardId), ['b1', 'b2', 'e1']);
});

test('due reviews are capped at two and never exceed remaining slots', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-21');
  state = addDummyActiveDays(state, 7);
  state.settings.normalCapacity = 3;
  state = Core.completeCard(state, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  state = Core.completeCard(state, content, 'english-card-1', 'shaky', '2026-12-19T10:01:00');
  state = Core.completeCard(state, content, 'math-card-1', 'shaky', '2026-12-19T10:02:00');

  const queue = Core.buildTodayQueue(content, state, '2026-12-21');
  assert.equal(queue.phase, 'normal');
  assert.deepEqual(queue.items, [
    { kind: 'review', cardId: 'bangla-card-1' },
    { kind: 'review', cardId: 'english-card-1' },
    { kind: 'new', cardId: 'bangladesh-card-1' }
  ]);

  state.settings.normalCapacity = 1;
  const small = Core.buildTodayQueue(content, state, '2026-12-21');
  assert.deepEqual(small.items, [{ kind: 'review', cardId: 'bangla-card-1' }]);
});

test('final-sprint boundary and empty queue with no completed cards', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');

  const dayBeforeBuffer = Core.buildTodayQueue(content, state, '2027-02-16');
  assert.equal(dayBeforeBuffer.phase, 'reentry');
  assert.ok(dayBeforeBuffer.items.length > 0);
  assert.equal(dayBeforeBuffer.items[0].kind, 'new');
  assert.equal(Core.buildTodayQueue(content, state, '2027-02-17').phase, 'final-sprint');
  assert.deepEqual(Core.buildTodayQueue(content, state, '2027-02-17').items, []);

  const summary = Core.getPlanSummary(content, state, '2027-02-17');
  assert.equal(summary.phase, 'final-sprint');
  assert.equal(summary.daysToExam, 12);
  assert.equal(summary.bufferStart, '2027-02-17');
  assert.equal(summary.studyDaysLeft, 0);
  assert.equal(summary.activeRemaining, 0);
  assert.deepEqual(summary.activeCardIds, []);
  assert.equal(summary.requiredPerDay, 0);
  assert.equal(summary.fits, true);
  assert.equal(summary.deferredTotal, 10);
  assert.deepEqual(summary.deferredByBand, { P0: 10, P1: 0, P2: 0, P3: 0 });
});

test('final sprint yields review then drill, excludes cards touched today, and empties at the ceiling', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2027-02-17');
  state.settings.normalCapacity = 3;
  state = Core.completeCard(state, content, 'bangla-card-1', 'solid', '2027-02-10T10:00:00');
  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2027-02-10T10:05:00');
  state = Core.completeCard(state, content, 'math-card-1', 'solid', '2027-02-10T10:10:00');

  let queue = Core.buildTodayQueue(content, state, '2027-02-17');
  assert.deepEqual(queue.items, [
    { kind: 'review', cardId: 'bangla-card-1' },
    { kind: 'drill', cardIds: ['bangla-card-1', 'english-card-1', 'math-card-1'] },
    { kind: 'review', cardId: 'english-card-1' }
  ]);

  state = Core.recordReview(state, content, 'bangla-card-1', 'solid', '2027-02-17T10:00:00');
  queue = Core.buildTodayQueue(content, state, '2027-02-17');
  assert.deepEqual(queue.items, [
    { kind: 'review', cardId: 'english-card-1' },
    { kind: 'drill', cardIds: ['english-card-1', 'math-card-1'] }
  ]);

  state = Core.recordDrill(
    state,
    content,
    [
      { cardId: 'english-card-1', correct: true },
      { cardId: 'math-card-1', correct: true }
    ],
    '2027-02-17T10:30:00'
  );
  queue = Core.buildTodayQueue(content, state, '2027-02-17');
  assert.deepEqual(queue.items, []);
  assert.deepEqual(Core.getPlanSummary(content, state, '2027-02-17').activeCardIds, []);

  const nextDay = Core.buildTodayQueue(content, state, '2027-02-18');
  assert.equal(nextDay.phase, 'final-sprint');
  assert.equal(nextDay.items[0].kind, 'review');
});

test('Final Sprint does not repeat a due card in the same queue or its drill', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2027-02-17');
  state.settings.normalCapacity = 3;
  state = Core.completeCard(state, content, 'bangla-card-1', 'shaky', '2027-02-10T10:00:00');
  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2027-02-10T10:05:00');

  const queue = Core.buildTodayQueue(content, state, '2027-02-17');
  assert.deepEqual(queue.items, [
    { kind: 'review', cardId: 'bangla-card-1' },
    { kind: 'review', cardId: 'english-card-1' }
  ]);

  state = Core.completeCard(state, content, 'math-card-1', 'solid', '2027-02-10T10:10:00');
  const withDrill = Core.buildTodayQueue(content, state, '2027-02-17');
  assert.deepEqual(withDrill.items[0], { kind: 'review', cardId: 'bangla-card-1' });
  const drill = withDrill.items.find((item) => item.kind === 'drill');
  assert.ok(drill, 'two non-due candidates should still produce a drill');
  assert.equal(drill.cardIds.includes('bangla-card-1'), false, 'due card must not reappear inside the drill');
  assert.equal(withDrill.items.filter((item) => item.cardId === 'bangla-card-1').length, 1, 'due card appears once as a review');
});

test('selectDrillCardIds orders due cards first, then others, respects limit and excludes today', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-22');
  state = Core.completeCard(state, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  state = Core.completeCard(state, content, 'english-card-1', 'solid', '2026-12-20T10:00:00');
  state = Core.completeCard(state, content, 'math-card-1', 'shaky', '2026-12-20T10:05:00');

  assert.deepEqual(
    Core.selectDrillCardIds(content, state, '2026-12-22', 2),
    ['bangla-card-1', 'math-card-1']
  );
  assert.deepEqual(
    Core.selectDrillCardIds(content, state, '2026-12-22', 8),
    ['bangla-card-1', 'math-card-1', 'english-card-1']
  );
  state = Core.recordReview(state, content, 'bangla-card-1', 'solid', '2026-12-22T09:00:00');
  assert.deepEqual(
    Core.selectDrillCardIds(content, state, '2026-12-22', 8),
    ['math-card-1', 'english-card-1']
  );
});

test('listNextUnready skips ready cards and sorts by band then rank', () => {
  const raw = makeRaw();
  raw.subjects[0].chapters[0].topics[0].cards[0].ready = false;
  raw.subjects[1].chapters[0].topics[0].cards[0].ready = false;
  const addUnready = (subjectId, spec) => {
    const card = makeCard(subjectId, spec.priorityRank, {
      id: spec.id, band: spec.band, ready: false
    });
    raw.subjects.find((s) => s.id === subjectId).chapters[0].topics[0].cards.push(card);
    raw.sourceLines.find((line) => line.subjectId === subjectId).cardIds.push(card.id);
  };
  addUnready('bangla', { id: 'z-p3', band: 'P3', priorityRank: 50 });
  addUnready('english', { id: 'a-p1', band: 'P1', priorityRank: 60 });

  const content = Core.flattenContent(raw);
  const all = Core.listNextUnready(content, 21);
  assert.deepEqual(all.map((c) => c.id), ['bangla-card-1', 'english-card-1', 'a-p1', 'z-p3']);
  assert.deepEqual(Core.listNextUnready(content, 2).map((c) => c.id), ['bangla-card-1', 'english-card-1']);
  assert.ok(all.every((c) => c.ready === false));
});

test('getSubjectRows reports counts and stays in priority order', () => {
  const raw = makeRaw();
  raw.subjects.find((s) => s.id === 'geography').chapters[0].topics[0].cards[0].ready = false;
  const content = Core.flattenContent(raw);
  let state = Core.createInitialState(raw.meta, '2026-12-19');
  state = Core.completeCard(state, content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00');
  state = Core.completeCard(state, content, 'math-card-1', 'solid', '2026-12-19T10:05:00');

  const rows = Core.getSubjectRows(content, state);
  assert.deepEqual(rows.map((row) => row.subjectId), SUBJECT_IDS);
  assert.deepEqual(rows[0], {
    subjectId: 'bangla',
    title: 'Bangla Language and Literature',
    titleBn: 'বাংলা ভাষা ও সাহিত্য',
    marks: 30,
    readyTotal: 1,
    done: 1,
    inWriting: 0,
    firstRank: 1
  });
  assert.equal(rows.find((row) => row.subjectId === 'math').done, 1);
  assert.equal(rows.find((row) => row.subjectId === 'english').done, 0);

  const geo = rows.find((row) => row.subjectId === 'geography');
  assert.equal(geo.readyTotal, 0);
  assert.equal(geo.done, 0);
  assert.equal(geo.inWriting, 1);
  assert.equal(geo.firstRank, 5);
});

test('getSubjectRows orders by weighted card priority, not by first rank', () => {
  const raw = makeRaw();
  const math = raw.subjects.find((s) => s.id === 'math');
  math.chapters[0].topics[0].cards.push(makeCard('math', 50, {
    id: 'math-card-2', band: 'P1', priorityRank: 50
  }));
  const rows = Core.getSubjectRows(Core.flattenContent(raw), Core.createInitialState(raw.meta));
  assert.equal(rows[0].subjectId, 'math');
  assert.equal(rows[0].readyTotal, 2);
  assert.equal(rows[1].subjectId, 'bangla');
  assert.equal(rows[1].firstRank, 1);
  assert.equal(rows[0].firstRank, 8);
});

test('searchCards finds English case-insensitively, Bangla by substring, and handles blanks', () => {
  const content = Core.flattenContent(makeRaw());
  assert.deepEqual(Core.searchCards(content, 'ENGLISH LANGUAGE').map((c) => c.id), ['english-card-1']);
  assert.deepEqual(Core.searchCards(content, 'বাংলা ভাষা').map((c) => c.id), ['bangla-card-1']);
  assert.deepEqual(Core.searchCards(content, '  english language  ').map((c) => c.id), ['english-card-1']);
  assert.ok(Core.searchCards(content, 'CARD 1').some((c) => c.id === 'bangla-card-1'));
  assert.deepEqual(Core.searchCards(content, 'no-such-thing-xyz'), []);
  for (const blank of ['', '   ', null, undefined, 42, /english/]) {
    assert.deepEqual(Core.searchCards(content, blank), []);
  }
  assert.deepEqual(Core.searchCards(content, '[unclosed'), []);
  assert.ok(Core.searchCards(content, 'ইংরেজি ভাষা').some((c) => c.id === 'english-card-1'));
});

test('escapeHtml escapes all five special characters', () => {
  assert.equal(
    Core.escapeHtml('<b>"x" & y</b>'),
    '&lt;b&gt;&quot;x&quot; &amp; y&lt;/b&gt;'
  );
  assert.equal(Core.escapeHtml("it's <ok> & \"fine\""), 'it&#39;s &lt;ok&gt; &amp; &quot;fine&quot;');
  assert.equal(Core.escapeHtml(null), '');
  assert.equal(Core.escapeHtml(undefined), '');
  assert.equal(Core.escapeHtml(7), '7');
});
