'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const { makeRaw, DEFAULT_PROFILE_TAGS } = require('./helpers.js');

function fixture() {
  const raw = makeRaw();
  return { raw, content: Core.flattenContent(raw) };
}

test('date helpers add and diff across month and year boundaries', () => {
  assert.equal(Core.dayKey(new Date(2026, 11, 19, 23, 59, 59)), '2026-12-19');
  assert.equal(Core.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(Core.addDays('2027-02-28', 1), '2027-03-01');
  assert.equal(Core.addDays('2026-12-19', -6), '2026-12-13');
  assert.equal(Core.diffDays('2026-12-19', '2027-03-01'), 72);
  assert.equal(Core.diffDays('2027-03-01', '2026-12-19'), -72);
});

test('createInitialState uses defaults and copies profile tags', () => {
  const raw = makeRaw();
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  assert.deepEqual(state, {
    version: 3,
    settings: {
      examDate: '2027-03-01',
      normalCapacity: 3,
      bufferDays: 12,
      profileTags: ['english-grammar', 'math', 'mental'],
      displayLanguage: 'en'
    },
    progress: {},
    history: [],
    examAttempts: [],
    recall: { items: {} },
    bookmarks: { cards: {}, questions: {}, facts: {} },
    notes: {}
  });
  state.settings.profileTags.push('ict');
  assert.deepEqual(raw.meta.defaultProfileTags, DEFAULT_PROFILE_TAGS);
  assert.equal(raw.meta.defaultProfileTags.length, 3);
});

test('completeCard solid and shaky transition dates exactly', () => {
  const { raw, content } = fixture();
  const original = Core.createInitialState(raw.meta, '2026-12-19');
  const snapshot = structuredClone(original);

  let s = Core.completeCard(original, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  assert.deepEqual(original, snapshot, 'input state must not be mutated');
  assert.deepEqual(s.progress['bangla-card-1'], {
    status: 'done-needs-pass',
    completedAt: '2026-12-19T10:00:00',
    lastReviewedAt: null,
    nextReviewAt: '2026-12-21',
    reviewStep: 1
  });
  assert.deepEqual(s.history, [
    { at: '2026-12-19T10:00:00', day: '2026-12-19', kind: 'card', cardId: 'bangla-card-1', result: 'shaky' }
  ]);

  s = Core.recordReview(s, content, 'bangla-card-1', 'shaky', '2026-12-21T10:00:00');
  assert.equal(s.progress['bangla-card-1'].nextReviewAt, '2026-12-28');
  assert.equal(s.progress['bangla-card-1'].reviewStep, 2);
  assert.equal(s.progress['bangla-card-1'].lastReviewedAt, '2026-12-21T10:00:00');

  s = Core.recordReview(s, content, 'bangla-card-1', 'shaky', '2026-12-28T10:00:00');
  assert.equal(s.progress['bangla-card-1'].nextReviewAt, '2027-01-04');
  assert.equal(s.progress['bangla-card-1'].reviewStep, 3);

  s = Core.recordReview(s, content, 'bangla-card-1', 'solid', '2027-01-04T10:00:00');
  assert.equal(s.progress['bangla-card-1'].status, 'done-solid');
  assert.equal(s.progress['bangla-card-1'].nextReviewAt, null);
  assert.equal(s.progress['bangla-card-1'].reviewStep, 0);
  assert.equal(s.history.length, 4);
  assert.deepEqual(
    s.history.slice(1).map((e) => [e.kind, e.day, e.result]),
    [
      ['review', '2026-12-21', 'shaky'],
      ['review', '2026-12-28', 'shaky'],
      ['review', '2027-01-04', 'solid']
    ]
  );
});

test('marking a previously solid card shaky returns after 2 days with step 1', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00');
  assert.equal(s.progress['bangla-card-1'].status, 'done-solid');
  assert.equal(s.progress['bangla-card-1'].completedAt, '2026-12-19T10:00:00');
  assert.equal(s.progress['bangla-card-1'].nextReviewAt, null);
  assert.equal(s.progress['bangla-card-1'].reviewStep, 0);

  s = Core.recordReview(s, content, 'bangla-card-1', 'shaky', '2027-02-20T10:00:00');
  assert.equal(s.progress['bangla-card-1'].status, 'done-needs-pass');
  assert.equal(s.progress['bangla-card-1'].nextReviewAt, '2027-02-22');
  assert.equal(s.progress['bangla-card-1'].reviewStep, 1);
});

test('completeCard rejects unknown or unwritten cards and is idempotent after progress exists', () => {
  const { raw, content } = fixture();
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  const snapshot = structuredClone(state);

  assert.throws(() => Core.completeCard(state, content, 'nope', 'solid', '2026-12-19T10:00:00'), /Unknown/);
  assert.deepEqual(state, snapshot);

  const rawUnwritten = makeRaw();
  const bangla = rawUnwritten.subjects[0].chapters[0].topics[0];
  delete bangla.cards[0].learn;
  bangla.cards[0].ready = false;
  rawUnwritten.patterns[0].ready = false;
  const contentUnwritten = Core.flattenContent(rawUnwritten);
  assert.throws(
    () => Core.completeCard(state, contentUnwritten, 'bangla-card-1', 'solid', '2026-12-19T10:00:00'),
    /not ready/
  );
  assert.deepEqual(state, snapshot);

  const once = Core.completeCard(state, content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00');
  const twice = Core.completeCard(once, content, 'bangla-card-1', 'shaky', '2026-12-20T10:00:00');
  assert.equal(twice, once, 'already-started card returns the same state reference');
});

test('recordReview rejects missing progress and unready cards', () => {
  const { raw, content } = fixture();
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  assert.throws(() => Core.recordReview(state, content, 'bangla-card-1', 'solid', '2026-12-20T10:00:00'));
  assert.throws(() => Core.recordReview(state, content, 'nope', 'solid', '2026-12-20T10:00:00'));
});

test('recordDrill updates lastReviewedAt, flags missed cards, deduplicates keeping first', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00');
  s = Core.completeCard(s, content, 'english-card-1', 'solid', '2026-12-19T10:05:00');
  const before = structuredClone(s);

  s = Core.recordDrill(
    s,
    content,
    [
      { cardId: 'bangla-card-1', correct: false },
      { cardId: 'english-card-1', correct: true },
      { cardId: 'bangla-card-1', correct: true }
    ],
    '2026-12-20T09:00:00'
  );

  assert.deepEqual(before.progress, structuredClone({
    'bangla-card-1': {
      status: 'done-solid',
      completedAt: '2026-12-19T10:00:00',
      lastReviewedAt: null,
      nextReviewAt: null,
      reviewStep: 0
    },
    'english-card-1': {
      status: 'done-solid',
      completedAt: '2026-12-19T10:05:00',
      lastReviewedAt: null,
      nextReviewAt: null,
      reviewStep: 0
    }
  }), 'input state must not be mutated');

  assert.deepEqual(s.progress['bangla-card-1'], {
    status: 'done-needs-pass',
    completedAt: '2026-12-19T10:00:00',
    lastReviewedAt: '2026-12-20T09:00:00',
    nextReviewAt: '2026-12-22',
    reviewStep: 1
  });
  assert.deepEqual(s.progress['english-card-1'], {
    status: 'done-solid',
    completedAt: '2026-12-19T10:05:00',
    lastReviewedAt: '2026-12-20T09:00:00',
    nextReviewAt: null,
    reviewStep: 0
  });
  assert.deepEqual(s.history.at(-1), {
    at: '2026-12-20T09:00:00',
    day: '2026-12-20',
    kind: 'drill',
    cardIds: ['bangla-card-1', 'english-card-1'],
    missedCardIds: ['bangla-card-1'],
    correctCount: 1,
    total: 2
  });
});

test('recordDrill rejects empty results, unready/unknown cards and uncompleted cards', () => {
  const { raw, content } = fixture();
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  assert.throws(() => Core.recordDrill(state, content, [], '2026-12-20T09:00:00'));
  assert.throws(() => Core.recordDrill(state, content, [{ cardId: 'bangla-card-1', correct: true }], '2026-12-20T09:00:00'));
  assert.throws(() => Core.recordDrill(state, content, [{ cardId: 'nope', correct: true }], '2026-12-20T09:00:00'));
});

test('re-entry is active for six active study days and inactive on the seventh', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  const ids = content.cards.slice(0, 7).map((c) => c.id);
  for (let i = 0; i < 6; i++) {
    s = Core.completeCard(s, content, ids[i], 'solid', `${Core.addDays('2026-12-19', i)}T10:00:00`);
  }
  assert.equal(Core.getActiveStudyDayCount(s), 6);
  assert.equal(Core.isReentryActive(raw.meta, s), true);
  s = Core.completeCard(s, content, ids[6], 'solid', '2026-12-25T10:00:00');
  assert.equal(Core.getActiveStudyDayCount(s), 7);
  assert.equal(Core.isReentryActive(raw.meta, s), false);
});

test('review events do not add active study days', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  assert.equal(Core.getActiveStudyDayCount(s), 1);
  s = Core.recordReview(s, content, 'bangla-card-1', 'shaky', '2026-12-21T10:00:00');
  s = Core.recordReview(s, content, 'bangla-card-1', 'solid', '2026-12-28T10:00:00');
  assert.equal(Core.getActiveStudyDayCount(s), 1);
});

test('due reviews appear exactly on their due day, sorted by date then band then rank', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  s = Core.completeCard(s, content, 'english-card-1', 'shaky', '2026-12-19T10:00:00');
  s = Core.completeCard(s, content, 'math-card-1', 'shaky', '2026-12-20T10:00:00');

  content.cardsById['bangla-card-1'].band = 'P1';
  content.cardsById['english-card-1'].band = 'P3';

  assert.deepEqual(Core.getDueReviewCardIds(content, s, '2026-12-20'), []);
  assert.deepEqual(Core.getDueReviewCardIds(content, s, '2026-12-21'), ['bangla-card-1', 'english-card-1']);
  assert.deepEqual(Core.getDueReviewCardIds(content, s, '2026-12-22'), ['bangla-card-1', 'english-card-1', 'math-card-1']);
});

test('final-sprint boundary is exactly the buffer-start day', () => {
  const { raw } = fixture();
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  assert.equal(Core.isFinalSprint(raw.meta, state, '2027-02-16'), false);
  assert.equal(Core.isFinalSprint(raw.meta, state, '2027-02-17'), true);
  assert.equal(Core.isFinalSprint(raw.meta, state, '2027-03-02'), true);
});

test('getCompletionCounts counts events in today and the trailing seven-day window', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  const ids = content.cards.slice(0, 5).map((c) => c.id);
  s = Core.completeCard(s, content, ids[0], 'solid', '2026-12-12T10:00:00');
  s = Core.completeCard(s, content, ids[1], 'solid', '2026-12-13T10:00:00');
  s = Core.completeCard(s, content, ids[2], 'shaky', '2026-12-18T10:00:00');
  s = Core.completeCard(s, content, ids[3], 'solid', '2026-12-19T09:00:00');
  s = Core.recordReview(s, content, ids[2], 'solid', '2026-12-19T11:00:00');
  s = Core.recordDrill(s, content, [{ cardId: ids[1], correct: true }], '2026-12-19T12:00:00');

  assert.deepEqual(Core.getCompletionCounts(s, '2026-12-19'), { doneToday: 3, last7Days: 5 });
  assert.deepEqual(Core.getCompletionCounts(s, '2026-12-20'), { doneToday: 0, last7Days: 4 });
  assert.deepEqual(Core.getCompletionCounts(Core.createInitialState(raw.meta), '2026-12-19'), { doneToday: 0, last7Days: 0 });
});

test('sanitizeState clamps settings, drops junk, falls back on invalid date and handles non-objects', () => {
  const { raw, content } = fixture();
  const fresh = Core.createInitialState(raw.meta, '2026-12-19');
  const good = Core.completeCard(fresh, content, 'bangla-card-1', 'solid', '2026-12-19T10:00:00');

  const clamped = Core.sanitizeState(raw.meta, {
    version: 1,
    settings: {
      examDate: '2027-02-30',
      normalCapacity: 0,
      bufferDays: 99,
      profileTags: ['bogus', 'ict']
    },
    progress: {
      ...good.progress,
      'bad-progress': { status: 'nope' },
      'bad-date': { status: 'done-solid', completedAt: 'x', lastReviewedAt: null, nextReviewAt: 'not-a-day', reviewStep: 0 }
    },
    history: [
      { at: '2026-12-19T10:00:00', day: '2026-12-19', kind: 'card', cardId: 'bangla-card-1', result: 'solid' },
      { at: 'x', day: 'bad', kind: 'card', cardId: 'bangla-card-1', result: 'solid' },
      { at: 'x', day: '2026-12-19', kind: 'drill', cardIds: 'nope' }
    ]
  });

  assert.equal(clamped.settings.examDate, '2027-03-01');
  assert.equal(clamped.settings.normalCapacity, 1);
  assert.equal(clamped.settings.bufferDays, 30);
  assert.deepEqual(clamped.settings.profileTags, ['ict']);
  assert.deepEqual(Object.keys(clamped.progress), ['bangla-card-1']);
  assert.equal(clamped.history.length, 1);

  const high = Core.sanitizeState(raw.meta, {
    ...fresh,
    settings: { ...fresh.settings, normalCapacity: 9 }
  });
  assert.equal(high.settings.normalCapacity, 5);

  const bogusOnly = Core.sanitizeState(raw.meta, {
    ...fresh,
    settings: { ...fresh.settings, profileTags: ['bogus'] }
  });
  assert.deepEqual(bogusOnly.settings.profileTags, ['english-grammar', 'math', 'mental']);

  assert.deepEqual(Core.sanitizeState(raw.meta, null), fresh);
  assert.deepEqual(Core.sanitizeState(raw.meta, 'junk'), fresh);
  assert.deepEqual(Core.sanitizeState(raw.meta, []), fresh);
  assert.deepEqual(Core.sanitizeState(raw.meta, { ...fresh, version: 99, progress: good.progress }), fresh);
  const fromV3 = Core.sanitizeState(raw.meta, { ...fresh, version: 3, progress: good.progress });
  assert.equal(fromV3.version, 3);
  assert.deepEqual(Object.keys(fromV3.progress), ['bangla-card-1']);
  const migrated = Core.sanitizeState(raw.meta, { ...good, version: 1, examAttempts: undefined });
  assert.equal(migrated.version, 3);
  assert.deepEqual(migrated.examAttempts, []);
  assert.deepEqual(migrated.progress, good.progress);
  assert.deepEqual(migrated.recall, { items: {} });
  assert.deepEqual(migrated.bookmarks, { cards: {}, questions: {}, facts: {} });
  assert.deepEqual(migrated.notes, {});
  const v2State = { ...fresh, version: 2, progress: good.progress };
  delete v2State.recall;
  delete v2State.bookmarks;
  delete v2State.notes;
  const fromV2 = Core.sanitizeState(raw.meta, v2State);
  assert.equal(fromV2.version, 3);
  assert.deepEqual(fromV2.recall, { items: {} });
});

test('importState rejects structurally malformed backups', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  const valid = JSON.parse(Core.exportState(s));
  assert.equal(Core.importState(raw.meta, JSON.stringify(valid)).ok, true, 'valid export must still import');

  const v1 = { version: 1, settings: valid.settings, progress: valid.progress, history: valid.history };
  const v1Imported = Core.importState(raw.meta, JSON.stringify(v1));
  assert.equal(v1Imported.ok, true);
  assert.equal(v1Imported.state.version, 3);
  assert.deepEqual(v1Imported.state.examAttempts, []);
  assert.deepEqual(v1Imported.state.recall, { items: {} });
  assert.deepEqual(v1Imported.state.bookmarks, { cards: {}, questions: {}, facts: {} });
  assert.deepEqual(v1Imported.state.notes, {});
  const v2 = { ...valid, version: 2 };
  delete v2.recall;
  delete v2.bookmarks;
  delete v2.notes;
  const v2Imported = Core.importState(raw.meta, JSON.stringify(v2));
  assert.equal(v2Imported.ok, true);
  assert.equal(v2Imported.state.version, 3);
  assert.deepEqual(v2Imported.state.examAttempts, []);
  assert.deepEqual(v2Imported.state.progress, valid.progress);

  const malformed = [
    ['missing settings', { ...valid, settings: undefined }],
    ['missing exam attempts in v2', { ...valid, examAttempts: undefined }],
    ['bad exam attempts block', { ...valid, examAttempts: {} }],
    ['malformed exam attempt', { ...valid, examAttempts: [{ id: 'x' }] }],
    ['null settings', { ...valid, settings: null }],
    ['bad exam date', { ...valid, settings: { ...valid.settings, examDate: 'garbage' } }],
    ['capacity out of range', { ...valid, settings: { ...valid.settings, normalCapacity: 99 } }],
    ['capacity non-integer', { ...valid, settings: { ...valid.settings, normalCapacity: 2.5 } }],
    ['buffer out of range', { ...valid, settings: { ...valid.settings, bufferDays: -1 } }],
    ['unknown profile tag', { ...valid, settings: { ...valid.settings, profileTags: ['english-grammar', 'nope'] } }],
    ['empty profile tags', { ...valid, settings: { ...valid.settings, profileTags: [] } }],
    ['progress not object', { ...valid, progress: null }],
    ['history not array', { ...valid, history: {} }],
    ['malformed progress entry', { ...valid, progress: { ...valid.progress, bogus: { status: 'nope' } } }],
    ['malformed progress date', {
      ...valid,
      progress: Object.fromEntries(Object.entries(valid.progress).map(([key, value]) => [key, { ...value, nextReviewAt: 'garbage' }]))
    }],
    ['malformed history entry', { ...valid, history: [...valid.history, { at: 'x', day: 'bad', kind: 'card' }] }]
  ];

  for (const [label, bad] of malformed) {
    const text = JSON.stringify(bad);
    const result = Core.importState(raw.meta, text);
    assert.equal(result.ok, false, `${label} should be rejected`);
    assert.equal(typeof result.error, 'string', `${label} should explain the rejection`);
  }
});

test('exportState and importState round-trip and reject invalid input', () => {
  const { raw, content } = fixture();
  let s = Core.createInitialState(raw.meta, '2026-12-19');
  s = Core.completeCard(s, content, 'bangla-card-1', 'shaky', '2026-12-19T10:00:00');
  s = Core.recordReview(s, content, 'bangla-card-1', 'solid', '2026-12-21T10:00:00');
  s.settings.normalCapacity = 4;
  s.settings.profileTags = ['math', 'ict'];

  const exported = Core.exportState(s);
  assert.equal(typeof exported, 'string');
  const imported = Core.importState(raw.meta, exported);
  assert.equal(imported.ok, true);
  assert.deepEqual(imported.state, s);

  assert.equal(Core.importState(raw.meta, '{not json').ok, false);
  assert.equal(Core.importState(raw.meta, 'null').ok, false);
  assert.equal(Core.importState(raw.meta, '[]').ok, false);
  assert.equal(Core.importState(raw.meta, '{"version":99}').ok, false);
  assert.equal(Core.importState(raw.meta, 123).ok, false);
});
