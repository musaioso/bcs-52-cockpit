'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const Recall = require('../src/recall.js');
const Sync = require('../src/sync.js');
const { makeRaw, loadRealRaw, SUBJECT_IDS } = require('./helpers.js');

function fixture() {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-26');
  return { raw, content, state };
}

function realFixture() {
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  return { raw, content, state };
}

function loadViews() {
  const win = {
    BCSCore: Core,
    BCSExamCore: Exam,
    BCSReadiness: Core.Readiness,
    BCSRecall: Recall,
    BCSViews: {}
  };
  for (const name of ['readiness', 'recall', 'today', 'subjects', 'exam', 'plan']) {
    const file = path.join(__dirname, '..', 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

test('recall catalog is built from every clustered card quick check and final recall', () => {
  const { content } = realFixture();
  const catalog = Recall.buildCatalog(content);
  const checks = catalog.filter((item) => item.kind === 'check');
  const recalls = catalog.filter((item) => item.kind === 'recall');
  assert.equal(catalog.length, 1659, '237 cards × (4 checks + 3 recalls)');
  assert.equal(checks.length, 948);
  assert.equal(recalls.length, 711);
  assert.equal(new Set(catalog.map((item) => item.id)).size, catalog.length, 'item ids are unique');
  for (const item of catalog) {
    assert.ok(Recall.ITEM_ID_RE.test(item.id), `item id format: ${item.id}`);
    assert.ok(typeof item.prompt === 'string' && item.prompt.length > 4, `prompt for ${item.id}`);
    assert.ok(typeof item.answer === 'string' && item.answer.length > 2, `answer for ${item.id}`);
    assert.ok(SUBJECT_IDS.includes(item.subjectId), `subject for ${item.id}`);
    assert.ok(content.cardsById[item.cardId], `card link for ${item.id}`);
  }
  const subjects = new Set(catalog.map((item) => item.subjectId));
  assert.equal(subjects.size, 10);
});

test('spaced repetition schedules again, good and easy with capped intervals and lapse counts', () => {
  const schedule = Recall.scheduleFor;
  assert.deepEqual(schedule(null, 'again', '2026-12-26', '2026-12-26T10:00:00.000Z'), {
    box: 0, reps: 1, lapses: 1, due: '2026-12-26', lastReviewedAt: '2026-12-26T10:00:00.000Z'
  });
  assert.deepEqual(schedule(null, 'good', '2026-12-26', '2026-12-26T10:00:00.000Z'), {
    box: 1, reps: 1, lapses: 0, due: '2026-12-27', lastReviewedAt: '2026-12-26T10:00:00.000Z'
  });
  assert.deepEqual(schedule(null, 'easy', '2026-12-26', '2026-12-26T10:00:00.000Z'), {
    box: 2, reps: 1, lapses: 0, due: '2026-12-29', lastReviewedAt: '2026-12-26T10:00:00.000Z'
  });
  const step = (box, grade, dueDay = '2026-12-26') =>
    schedule({ box, reps: 3, lapses: 1, due: '2026-12-20', lastReviewedAt: 'x' }, grade, dueDay, '2026-12-26T10:00:00.000Z');
  assert.equal(step(0, 'good').due, '2026-12-27');
  assert.equal(step(1, 'good').due, '2026-12-29');
  assert.equal(step(2, 'good').due, '2027-01-02');
  assert.equal(step(3, 'good').due, '2027-01-11');
  assert.equal(step(4, 'good').due, '2027-01-30');
  assert.equal(step(5, 'good').box, 5, 'box caps at 5');
  assert.equal(step(5, 'good').due, '2027-01-30', '35-day interval repeats at cap');
  assert.equal(step(2, 'easy').box, 4);
  assert.equal(step(2, 'easy').due, '2027-01-11');
  const lapse = step(4, 'again');
  assert.equal(lapse.box, 0);
  assert.equal(lapse.lapses, 2);
  assert.equal(lapse.reps, 4);
  assert.equal(lapse.due, '2026-12-26');
  assert.deepEqual(Recall.previewIntervals(null), {
    again: { days: 0, label: 'today' },
    good: { days: 1, label: '1 day' },
    easy: { days: 3, label: '3 days' }
  });
  assert.throws(() => schedule(null, 'bad', '2026-12-26', '2026-12-26T10:00:00.000Z'));
});

test('recordRecall updates recall state immutably and validates input', () => {
  const fx = realFixture();
  const original = structuredClone(fx.state);
  const itemId = 'check:bn-bakaran-prayog-01:0';
  const next = Recall.recordRecall(fx.state, itemId, 'good', '2026-12-26T10:00:00.000Z');
  assert.deepEqual(fx.state, original, 'input state is not mutated');
  assert.equal(next.version, 3);
  assert.deepEqual(next.recall.items[itemId], {
    box: 1, reps: 1, lapses: 0, due: '2026-12-27', lastReviewedAt: '2026-12-26T10:00:00.000Z'
  });
  assert.equal(Recall.isDue(next.recall.items[itemId], '2026-12-26'), false);
  assert.equal(Recall.isDue(next.recall.items[itemId], '2026-12-27'), true);
  const again = Recall.recordRecall(next, itemId, 'again', '2026-12-27T09:00:00.000Z');
  assert.equal(again.recall.items[itemId].box, 0);
  assert.equal(again.recall.items[itemId].lapses, 1);
  assert.equal(again.recall.items[itemId].due, '2026-12-27');
  assert.throws(() => Recall.recordRecall(fx.state, 'bad-id', 'good', '2026-12-26T10:00:00.000Z'));
  assert.throws(() => Recall.recordRecall(fx.state, itemId, 'meh', '2026-12-26T10:00:00.000Z'));
  assert.throws(() => Recall.recordRecall(fx.state, itemId, 'good', 'not-a-time'));
});

test('decks cover weak items, due cards, bookmarked cards and all ten subjects', () => {
  const fx = realFixture();
  let state = fx.state;
  const bnCards = fx.content.cards.filter((card) => card.subjectId === 'bangla' && card.ready === true);
  assert.equal(bnCards.length, 38);

  let decks = Recall.buildDecks(fx.content, state, '2026-12-26');
  assert.equal(decks.length, 13);
  const byId = Object.fromEntries(decks.map((deck) => [deck.id, deck]));
  assert.equal(byId['subject-bangla'].itemCount, 38 * 7);
  assert.equal(byId['subject-bangla'].newCount, 38 * 7);
  assert.equal(byId['weak'].itemCount, 0);
  assert.equal(byId['weak'].available, false);
  assert.equal(byId['due'].itemCount, 0);
  assert.equal(byId['bookmarked'].itemCount, 0);

  // Shaky card puts all 7 of its cards into the weak deck.
  state = Core.completeCard(state, fx.content, bnCards[0].id, 'shaky', '2026-12-26T08:00:00.000Z');
  decks = Recall.buildDecks(fx.content, state, '2026-12-26');
  const weak = decks.find((deck) => deck.id === 'weak');
  assert.equal(weak.itemCount, 7);
  assert.equal(weak.available, true);
  const weakDeck = Recall.getDeck(fx.content, state, '2026-12-26', 'weak');
  assert.equal(weakDeck.items.length, 7);
  assert.ok(weakDeck.items.every((item) => item.cardId === bnCards[0].id));

  // Grading an item Good schedules it for tomorrow; it becomes due then.
  const itemId = weakDeck.items[0].id;
  state = Recall.recordRecall(state, itemId, 'good', '2026-12-26T09:00:00.000Z');
  let dueDeck = Recall.getDeck(fx.content, state, '2026-12-26', 'due');
  assert.equal(dueDeck.items.length, 0);
  dueDeck = Recall.getDeck(fx.content, state, '2026-12-27', 'due');
  assert.equal(dueDeck.items.length, 1);
  assert.equal(dueDeck.items[0].id, itemId);

  // Grading Again keeps a lapse even after the card's due date passes later.
  state = Recall.recordRecall(state, itemId, 'again', '2026-12-27T09:00:00.000Z');
  const weakLater = Recall.getDeck(fx.content, state, '2027-01-05', 'weak');
  assert.equal(weakLater.items.length, 7);
  assert.equal(weakLater.meta.dueCount, 1);

  // Bookmarking a card makes its items available as a deck.
  state = Core.toggleBookmark(state, 'cards', bnCards[1].id, '2026-12-26T10:00:00.000Z');
  const bookmarked = Recall.getDeck(fx.content, state, '2026-12-26', 'bookmarked');
  assert.equal(bookmarked.items.length, 7);
  assert.ok(bookmarked.items.every((item) => item.cardId === bnCards[1].id));
  state = Core.toggleBookmark(state, 'cards', bnCards[1].id, '2026-12-26T10:01:00.000Z');
  assert.equal(Recall.getDeck(fx.content, state, '2026-12-26', 'bookmarked').items.length, 0);

  assert.equal(Recall.getDeck(fx.content, state, '2026-12-26', 'nope'), null);
  assert.equal(Recall.getDeck(fx.content, state, '2026-12-26', 'subject-nope'), null);

  const stats = Recall.getRecallStats(fx.content, state, '2026-12-27');
  assert.equal(stats.total, 1659);
  assert.equal(stats.seen, 1);
  assert.equal(stats.newCount, 1658);
  assert.equal(stats.due, 1, 'the Again card is due on its review day');
  assert.equal(Recall.getRecallStats(fx.content, state, '2026-12-26').due, 0, 'a grade given on the 27th is not due on the 26th');
});

test('buildSession caps rounds at 20, prioritises due cards and supports requeueing', () => {
  const fx = realFixture();
  let state = fx.state;
  const session = Recall.buildSession(fx.content, state, '2026-12-26', 'subject-bangla');
  assert.equal(session.itemIds.length, 20);
  assert.equal(session.deckSize, 38 * 7);
  assert.equal(session.title, fx.content.subjectsById.bangla.title);

  // Pick one scheduled item and make sure it comes first when due.
  const catalog = Recall.buildCatalog(fx.content);
  const lastBn = catalog.filter((item) => item.subjectId === 'bangla').slice(-1)[0];
  state = Recall.recordRecall(state, lastBn.id, 'again', '2026-12-26T09:00:00.000Z');
  const next = Recall.buildSession(fx.content, state, '2026-12-26', 'subject-bangla');
  assert.equal(next.itemIds[0], lastBn.id, 'due seen item comes before unseen items');

  // With every item in a tiny deck scheduled in the future, the round is empty.
  const raw = makeRaw();
  raw.subjects[0].chapters[0].topics[0].cards[0].clusters = [{
    title: 'Cluster', minutes: 3, points: ['A point.'],
    check: { prompt: 'Prompt here?', answer: 'Answer here.' }
  }];
  raw.subjects[0].chapters[0].topics[0].cards[0].recalls = [{ prompt: 'Recall prompt?', answer: 'Recall answer.' }];
  const content = Core.flattenContent(raw);
  let small = Core.createInitialState(raw.meta, '2026-12-26');
  const smallCatalog = Recall.buildCatalog(content);
  assert.equal(smallCatalog.length, 2, 'one cluster check + one final recall');
  for (const item of smallCatalog) {
    small = Recall.recordRecall(small, item.id, 'good', '2026-12-26T09:00:00.000Z');
  }
  const emptyRound = Recall.buildSession(content, small, '2026-12-26', 'subject-bangla');
  assert.deepEqual(emptyRound.itemIds, []);
  assert.equal(Recall.buildSession(content, small, '2026-12-27', 'subject-bangla').itemIds.length, 2);
  assert.equal(Recall.buildSession(content, small, '2026-12-26', 'missing-deck'), null);
});

test('bookmarks and notes validate, toggle, trim and delete safely', () => {
  const fx = fixture();
  let state = fx.state;
  assert.equal(Core.isBookmarked(state, 'cards', 'bangla-card-1'), false);
  state = Core.toggleBookmark(state, 'cards', 'bangla-card-1', '2026-12-26T10:00:00.000Z');
  state = Core.toggleBookmark(state, 'questions', 'bank-bangla-001', '2026-12-26T10:01:00.000Z');
  state = Core.toggleBookmark(state, 'facts', 'fact:bangla:0:0', '2026-12-26T10:02:00.000Z');
  assert.equal(Core.isBookmarked(state, 'cards', 'bangla-card-1'), true);
  assert.equal(Core.isBookmarked(state, 'questions', 'bank-bangla-001'), true);
  assert.equal(Core.isBookmarked(state, 'facts', 'fact:bangla:0:0'), true);
  assert.deepEqual(state.bookmarks.cards['bangla-card-1'], { at: '2026-12-26T10:00:00.000Z', removed: false });
  state = Core.toggleBookmark(state, 'cards', 'bangla-card-1', '2026-12-26T10:05:00.000Z');
  assert.equal(Core.isBookmarked(state, 'cards', 'bangla-card-1'), false);
  assert.deepEqual(state.bookmarks.cards['bangla-card-1'], { at: '2026-12-26T10:05:00.000Z', removed: true });
  assert.throws(() => Core.toggleBookmark(state, 'nope', 'x', '2026-12-26T10:00:00.000Z'));
  assert.throws(() => Core.toggleBookmark(state, 'cards', '', '2026-12-26T10:00:00.000Z'));
  assert.throws(() => Core.toggleBookmark(state, 'cards', 'x', 'bad-time'));

  assert.equal(Core.getNote(state, 'card:bangla-card-1'), null);
  state = Core.setNote(state, 'card:bangla-card-1', '  Remember সন্ধি rules.\r\nCheck examples.  ', '2026-12-26T11:00:00.000Z');
  assert.deepEqual(Core.getNote(state, 'card:bangla-card-1'), {
    text: 'Remember সন্ধি rules.\nCheck examples.',
    updatedAt: '2026-12-26T11:00:00.000Z'
  });
  state = Core.setNote(state, 'question:bank-bangla-001', 'Trap: move balance.', '2026-12-26T11:01:00.000Z');
  assert.equal(Core.getNote(state, 'question:bank-bangla-001').text, 'Trap: move balance.');
  state = Core.setNote(state, 'card:bangla-card-1', '', '2026-12-26T11:05:00.000Z');
  assert.equal(Core.getNote(state, 'card:bangla-card-1'), null);
  assert.deepEqual(state.notes['card:bangla-card-1'], { text: '', updatedAt: '2026-12-26T11:05:00.000Z' });
  assert.throws(() => Core.setNote(state, 'bad-target', 'x', '2026-12-26T11:00:00.000Z'));
  assert.throws(() => Core.setNote(state, 'card:x', 'a'.repeat(4001), '2026-12-26T11:00:00.000Z'));
  assert.throws(() => Core.setNote(state, 'card:x', 5, '2026-12-26T11:00:00.000Z'));
});

test('state v3 export/import round-trips recall, bookmarks and notes and rejects malformed blocks', () => {
  const fx = fixture();
  let state = fx.state;
  state = Core.toggleBookmark(state, 'cards', 'bangla-card-1', '2026-12-26T10:00:00.000Z');
  state = Core.setNote(state, 'card:bangla-card-1', 'Keep this note.', '2026-12-26T10:01:00.000Z');
  state = Recall.recordRecall(state, 'check:bangla-card-1:0', 'good', '2026-12-26T10:02:00.000Z');
  const exported = Core.exportState(state);
  const parsed = JSON.parse(exported);
  assert.equal(parsed.version, 3);
  assert.equal(parsed.recall.items['check:bangla-card-1:0'].box, 1);
  assert.equal(parsed.bookmarks.cards['bangla-card-1'].removed, false);
  assert.equal(parsed.notes['card:bangla-card-1'].text, 'Keep this note.');
  const imported = Core.importState(fx.raw.meta, exported);
  assert.equal(imported.ok, true);
  assert.deepEqual(imported.state, state);

  const malformed = [
    ['missing recall block', { ...parsed, recall: undefined }],
    ['bad recall items', { ...parsed, recall: { items: [] } }],
    ['bad recall id', { ...parsed, recall: { items: { 'nope': { box: 0, reps: 1, lapses: 0, due: '2026-12-26', lastReviewedAt: 'x' } } } }],
    ['bad recall box', { ...parsed, recall: { items: { 'check:bangla-card-1:0': { box: 9, reps: 1, lapses: 0, due: '2026-12-26', lastReviewedAt: 'x' } } } }],
    ['bad recall due', { ...parsed, recall: { items: { 'check:bangla-card-1:0': { box: 1, reps: 1, lapses: 0, due: 'bad', lastReviewedAt: 'x' } } } }],
    ['missing bookmarks block', { ...parsed, bookmarks: undefined }],
    ['bad bookmark kind', { ...parsed, bookmarks: { cards: [], questions: {}, facts: {} } }],
    ['bad bookmark entry', { ...parsed, bookmarks: { cards: { x: { at: 'x' } }, questions: {}, facts: {} } }],
    ['missing notes block', { ...parsed, notes: undefined }],
    ['bad note target', { ...parsed, notes: { bogus: { text: 'x', updatedAt: 'x' } } }],
    ['bad note entry', { ...parsed, notes: { 'card:x': { text: 5, updatedAt: 'x' } } }],
    ['note too long', { ...parsed, notes: { 'card:x': { text: 'a'.repeat(4001), updatedAt: 'x' } } }]
  ];
  for (const [label, bad] of malformed) {
    const result = Core.importState(fx.raw.meta, JSON.stringify(bad));
    assert.equal(result.ok, false, `${label} should be rejected`);
  }
  // Sanitizer drops malformed entries without throwing.
  const cleaned = Core.sanitizeState(fx.raw.meta, {
    ...parsed,
    recall: { items: { ...parsed.recall.items, bogus: { box: 1 } } },
    bookmarks: { cards: { ...parsed.bookmarks.cards, bad: { at: 5 } }, questions: {}, facts: {} },
    notes: { ...parsed.notes, 'card:bad': { text: 'ok', updatedAt: '' } }
  });
  assert.equal(cleaned.recall.items.bogus, undefined);
  assert.equal(cleaned.bookmarks.cards.bad, undefined);
  assert.equal(cleaned.notes['card:bad'], undefined);
  assert.ok(cleaned.recall.items['check:bangla-card-1:0']);
});

test('sync merge keeps newer bookmarks, tombstones, notes and recall states symmetrically', () => {
  const fx = fixture();
  const meta = fx.raw.meta;
  let local = Core.createInitialState(meta, '2026-12-26');
  let remote = Core.createInitialState(meta, '2026-12-26');

  local = Core.toggleBookmark(local, 'cards', 'bangla-card-1', '2026-12-26T10:00:00.000Z');
  remote = Core.toggleBookmark(remote, 'cards', 'english-card-1', '2026-12-26T10:01:00.000Z');
  // Local removes bangla later than remote added it.
  local = Core.toggleBookmark(local, 'cards', 'bangla-card-1', '2026-12-26T10:05:00.000Z');
  local = Core.setNote(local, 'card:bangla-card-1', 'Local newer note', '2026-12-26T10:06:00.000Z');
  remote = Core.setNote(remote, 'card:bangla-card-1', 'Remote older note', '2026-12-26T10:02:00.000Z');
  remote = Core.setNote(remote, 'card:english-card-1', 'Remote only', '2026-12-26T10:03:00.000Z');
  local = Core.setNote(local, 'card:math-card-1', 'To be deleted', '2026-12-26T10:01:00.000Z');
  local = Core.setNote(local, 'card:math-card-1', '', '2026-12-26T10:07:00.000Z');
  remote = Core.setNote(remote, 'card:math-card-1', 'Remote tried to keep', '2026-12-26T10:02:00.000Z');
  local = Recall.recordRecall(local, 'check:bangla-card-1:0', 'good', '2026-12-26T10:10:00.000Z');
  remote = Recall.recordRecall(remote, 'check:bangla-card-1:0', 'again', '2026-12-26T10:09:00.000Z');
  remote = Recall.recordRecall(remote, 'check:english-card-1:0', 'easy', '2026-12-26T10:04:00.000Z');

  const a = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  const b = Sync.mergeStates(meta, remote, local, { settingsUpdatedAt: 0, resetAt: 0 }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.equal(Sync.sameState(a.state, b.state), true, 'merge is order-independent');
  assert.equal(Core.isBookmarked(a.state, 'cards', 'bangla-card-1'), false, 'newer removal tombstone wins');
  assert.equal(Core.isBookmarked(a.state, 'cards', 'english-card-1'), true, 'remote bookmark is kept');
  assert.equal(Core.getNote(a.state, 'card:bangla-card-1').text, 'Local newer note');
  assert.equal(Core.getNote(a.state, 'card:english-card-1').text, 'Remote only');
  assert.equal(Core.getNote(a.state, 'card:math-card-1'), null, 'newer deletion tombstone wins');
  assert.equal(a.state.recall.items['check:bangla-card-1:0'].box, 1, 'newer recall review wins');
  assert.equal(a.state.recall.items['check:bangla-card-1:0'].lapses, 0);
  assert.equal(a.state.recall.items['check:english-card-1:0'].box, 2, 'remote recall item is merged');
  assert.equal(a.state.version, 3);

  // Reset clears entries older than resetAt across all three blocks.
  const resetAt = Date.parse('2026-12-26T10:05:30.000Z');
  const afterReset = Sync.mergeStates(meta, a.state, Core.createInitialState(meta, '2026-12-26'), { settingsUpdatedAt: resetAt, resetAt }, { settingsUpdatedAt: 0, resetAt: 0 });
  assert.equal(afterReset.state.bookmarks.cards['english-card-1'], undefined, 'pre-reset bookmark cleared');
  assert.equal(afterReset.state.bookmarks.cards['bangla-card-1'], undefined, 'pre-reset tombstone cleared');
  assert.equal(afterReset.state.notes['card:english-card-1'], undefined, 'pre-reset note cleared');
  assert.equal(afterReset.state.notes['card:math-card-1'].text, '', 'post-reset deletion tombstone kept');
  assert.equal(Core.getNote(afterReset.state, 'card:bangla-card-1').text, 'Local newer note', 'note after resetAt is kept');
  assert.equal(afterReset.state.recall.items['check:english-card-1:0'], undefined, 'pre-reset recall item cleared');
  assert.equal(afterReset.state.recall.items['check:bangla-card-1:0'].box, 1, 'review after resetAt is kept');
});

test('encrypted sync v3 round-trips bookmarks, notes and recall state', async () => {
  const fx = realFixture();
  let state = fx.state;
  state = Core.toggleBookmark(state, 'facts', 'fact:bangla:0:0', '2026-12-26T10:00:00.000Z');
  state = Core.setNote(state, 'card:bn-bakaran-prayog-01', 'My personal note.', '2026-12-26T10:01:00.000Z');
  state = Recall.recordRecall(state, 'check:bn-bakaran-prayog-01:0', 'good', '2026-12-26T10:02:00.000Z');
  const cfg = { namespace: 'abc', writeKey: 'a'.repeat(64), encKey: 'b'.repeat(64) };
  const envelope = await Sync.encryptState(cfg, state, { settingsUpdatedAt: 1, resetAt: 0, savedAt: 2 });
  assert.equal(envelope.v, 3);
  assert.equal(JSON.stringify(envelope).includes('My personal note'), false);
  const decrypted = await Sync.decryptState(cfg, envelope);
  assert.equal(Sync.sameState(decrypted.state, state), true);
  assert.equal(decrypted.state.version, 3);
  assert.equal(decrypted.state.notes['card:bn-bakaran-prayog-01'].text, 'My personal note.');
  assert.ok(decrypted.state.recall.items['check:bn-bakaran-prayog-01:0']);
});

test('Recall Gym hub renders decks, stats, bookmarks and notes', () => {
  const Views = loadViews();
  const fx = realFixture();
  let state = fx.state;
  const cardId = 'bn-bakaran-prayog-01';
  const questionId = fx.content.questionBank.list[0].id;
  state = Core.toggleBookmark(state, 'cards', cardId, '2026-12-26T10:00:00.000Z');
  state = Core.toggleBookmark(state, 'questions', questionId, '2026-12-26T10:01:00.000Z');
  state = Core.toggleBookmark(state, 'facts', 'fact:bangla:0:0', '2026-12-26T10:02:00.000Z');
  state = Core.setNote(state, `card:${cardId}`, 'My private note.', '2026-12-26T10:03:00.000Z');
  state = Recall.recordRecall(state, `check:${cardId}:0`, 'again', '2026-12-26T10:04:00.000Z');

  const html = Views.recall({ content: fx.content, state, todayKey: '2026-12-26' });
  assert.match(html, /Recall Gym · Bookmarks · Notes/);
  assert.equal((html.match(/class="recall-deck-card/g) || []).length, 13, '3 special decks + 10 subject decks');
  assert.match(html, /data-deck-id="weak"/);
  assert.match(html, /data-deck-id="subject-bangla"/);
  assert.match(html, /1 due/);
  assert.match(html, /Deck cards/);
  assert.match(html, /data-action="recall-start" data-deck-id="subject-bangla"/);
  assert.match(html, /data-bookmark-kind="cards" data-bookmark-id="bn-bakaran-prayog-01"/);
  assert.match(html, /data-bookmark-kind="questions"/);
  assert.match(html, /data-bookmark-kind="facts" data-bookmark-id="fact:bangla:0:0"/);
  assert.match(html, /My private note\./);
  assert.match(html, /Add a note to a bookmark/);
  assert.match(html, /data-role="note-target"/);
  assert.match(html, /Bookmarked cards/);

  const empty = Views.recall({ content: fx.content, state: fx.state, todayKey: '2026-12-26' });
  assert.match(empty, /Nothing bookmarked yet/);
  assert.match(empty, /Bookmark a card, exam question or revision fact first/);
});

test('recall deck view shows intro, reveal/grades with interval previews, and round summary', () => {
  const Views = loadViews();
  const fx = realFixture();
  const deckId = 'subject-bangla';
  const intro = Views.recallDeck({ content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: deckId } });
  assert.match(intro, /Recall deck/);
  assert.match(intro, /Start round/);
  assert.match(intro, /data-action="recall-start" data-deck-id="subject-bangla"/);
  assert.match(intro, /up to 20 cards/);

  const session = Recall.buildSession(fx.content, fx.state, '2026-12-26', deckId);
  assert.equal(session.itemIds.length, 20);
  const first = Recall.buildCatalog(fx.content).find((item) => item.id === session.itemIds[0]);
  const active = { deckId, title: session.title, itemIds: session.itemIds, index: 0, revealed: false, complete: false, stats: { again: 0, good: 0, easy: 0 } };
  const hidden = Views.recallDeck({ content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: deckId }, recallSession: active });
  assert.ok(hidden.includes(first.prompt.slice(0, 30)), 'prompt shown');
  assert.match(hidden, /Show answer/);
  assert.equal(hidden.includes(first.answer), false, 'answer hidden before reveal');
  assert.equal((hidden.match(/data-action="recall-grade"/g) || []).length, 0, 'no grade buttons before reveal');

  const revealed = Views.recallDeck({
    content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: deckId },
    recallSession: { ...active, revealed: true }
  });
  assert.match(revealed, /data-role="recall-answer"/);
  assert.equal((revealed.match(/data-action="recall-grade"/g) || []).length, 3);
  assert.match(revealed, /data-grade="again"/);
  assert.match(revealed, /data-grade="good"/);
  assert.match(revealed, /data-grade="easy"/);
  assert.match(revealed, /Good <small>1 day<\/small>/);
  assert.match(revealed, /Easy <small>3 days<\/small>/);
  assert.match(revealed, /Again <small>today<\/small>/);

  const done = Views.recallDeck({
    content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: deckId },
    recallSession: { ...active, complete: true, stats: { again: 1, good: 2, easy: 1 } }
  });
  assert.match(done, /Round complete\./);
  assert.match(done, /2 good, 1 easy, 1 again/);
  assert.match(done, /Another round/);

  const missing = Views.recallDeck({ content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: 'nope' } });
  assert.match(missing, /That deck is not here/);
});

test('card view, revision facts and exam review expose bookmark and note controls', () => {
  const Views = loadViews();
  const fx = realFixture();
  const todayKey = '2026-12-26';
  const summary = Core.getPlanSummary(fx.content, fx.state, todayKey);
  const cardId = 'bn-bakaran-prayog-01';
  const question = fx.content.questionBank.list[0];
  const qid = question.id;

  // Today keeps the optional Recall Gym block separate from capacity.
  const todayHtml = Views.today({ content: fx.content, state: fx.state, summary, todayKey });
  assert.match(todayHtml, /today-recall-optional/);
  assert.match(todayHtml, /Optional · not counted in Today/);
  assert.match(todayHtml, /Open Recall Gym/);
  assert.equal((todayHtml.match(/class="hero-card"/g) || []).length, 1);
  const queue = Core.buildTodayQueue(fx.content, fx.state, todayKey);
  assert.ok(queue.items.length >= 1 && queue.items.length <= summary.capacity, 'recall block never adds queue items beyond capacity');

  // Card view bookmark toggle + note editor reflect state.
  let state = fx.state;
  state = Core.toggleBookmark(state, 'cards', cardId, '2026-12-26T10:00:00.000Z');
  state = Core.setNote(state, `card:${cardId}`, 'Card note text.', '2026-12-26T10:01:00.000Z');
  const cardHtml = Views.card({ content: fx.content, state, todayKey, params: { id: cardId } });
  assert.match(cardHtml, /data-action="bookmark-toggle" data-kind="cards" data-id="bn-bakaran-prayog-01" aria-pressed="true"/);
  assert.match(cardHtml, /Card note text\./);
  assert.match(cardHtml, /data-action="note-save" data-target="card:bn-bakaran-prayog-01"/);
  assert.match(cardHtml, /data-action="note-delete" data-target="card:bn-bakaran-prayog-01"/);
  const cardUnbookmarked = Views.card({ content: fx.content, state: fx.state, todayKey, params: { id: cardId } });
  assert.match(cardUnbookmarked, /aria-pressed="false"/);

  // Subject centre revision facts carry bookmark buttons reflecting state.
  state = Core.toggleBookmark(state, 'facts', 'fact:bangla:0:0', '2026-12-26T10:02:00.000Z');
  const centreHtml = Views.subjectCentre({ content: fx.content, state, todayKey, params: { id: 'bangla' }, query: {} });
  assert.match(centreHtml, /data-action="bookmark-toggle" data-kind="facts" data-id="fact:bangla:0:0" aria-pressed="true"/);
  assert.match(centreHtml, /data-fact-key="fact:bangla:0:1"/);

  // Exam result review and Mistake Book show per-question tools.
  const blueprint = Exam.buildCustomBlueprint(fx.content, { [question.subjectId]: 5 }, 3).blueprint;
  const active = Exam.startExam(fx.content, fx.state, blueprint, {
    nowIso: '2026-12-26T09:00:00.000Z', id: 'att-recall-view', seed: 'recall-view'
  }).activeExam;
  active.answers[0].selected = (active.questions[0].answer + 1) % 4;
  for (let i = 1; i < active.answers.length; i++) active.answers[i].selected = active.questions[i].answer;
  state = Exam.submitExam(active, fx.state, { nowIso: '2026-12-26T09:02:00.000Z', autoSubmitted: false }).state;
  const resultHtml = Views.examResult({ content: fx.content, state, todayKey, params: { id: 'att-recall-view' }, query: {} });
  assert.match(resultHtml, /data-question-tools=/);
  assert.match(resultHtml, /data-action="bookmark-toggle" data-kind="questions"/);
  assert.match(resultHtml, /data-action="note-save" data-target="question:/);
  const mistakesHtml = Views.mistakes({ content: fx.content, state, todayKey });
  assert.match(mistakesHtml, /data-question-tools=/);
  assert.match(mistakesHtml, /data-action="bookmark-toggle" data-kind="questions"/);
});
