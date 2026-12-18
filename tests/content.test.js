'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const { makeRaw, SUBJECT_IDS } = require('./helpers.js');

function formalCard(card) {
  return {
    id: card.id,
    title: card.title,
    band: card.band,
    priorityRank: card.priorityRank,
    minutes: card.minutes,
    strengthTags: [...card.strengthTags],
    patternId: card.patternId,
    ready: false
  };
}

test('valid fixture flattens and validates with zero errors', () => {
  const raw = makeRaw();
  const result = Core.validateContent(raw);

  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.deepEqual(result.stats, {
    subjects: 10,
    chapters: 10,
    topics: 10,
    cardsPlanned: 10,
    cardsReady: 10,
    cardsInWriting: 0,
    patternsPlanned: 10,
    patternsReady: 10,
    sourceLines: 10,
    readyStrengthByDefaultProfile: 3,
    readyNonStrengthP0P1: 7
  });

  const content = Core.flattenContent(raw);
  assert.equal(content.cards.length, 10);
  assert.equal(content.chapters.length, 10);
  assert.equal(content.topics.length, 10);
  assert.equal(content.cardsById['bangla-card-1'].topicId, 'bangla-topic-1');
  assert.equal(content.cardsById['bangla-card-1'].chapterId, 'bangla-ch-1');
  assert.equal(content.cardsById['bangla-card-1'].subjectId, 'bangla');
  assert.deepEqual(content.patternsById['bangla-pat-1'].exampleCardIds, ['bangla-card-1']);
  assert.equal(content.subjectsById.bangla.marks, 30);
  assert.equal(content.sourceLines.length, 10);
});

test('ready card requires complete lesson, example and recall', () => {
  const raw = makeRaw();
  raw.subjects[0].chapters[0].topics[0].cards[0].example.options = ['only one'];
  const result = Core.validateContent(raw);

  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('bangla-card-1') || e.includes('example')));
});

test('coverage rejects unmapped source lines, orphan cards and missing cards', () => {
  const raw = makeRaw();
  raw.sourceLines[0].cardIds = ['missing-card'];
  assert.equal(Core.validateContent(raw).ok, false);

  const orphanRaw = makeRaw();
  const cards = orphanRaw.subjects[0].chapters[0].topics[0].cards;
  cards.push({
    ...formalCard(cards[0]),
    id: 'bangla-card-2',
    priorityRank: 11,
    ready: true,
    why: 'Second card.',
    learn: ['A bullet.'],
    example: { ...cards[0].example },
    recall: { ...cards[0].recall }
  });
  const orphan = Core.validateContent(orphanRaw);
  assert.equal(orphan.ok, false);
  assert.ok(orphan.errors.some((e) => e.includes('bangla-card-2')));
});

test('rejects duplicate card ids and duplicate priority ranks', () => {
  const dupIdRaw = makeRaw();
  dupIdRaw.subjects[1].chapters[0].topics[0].cards[0].id = 'bangla-card-1';
  const dupId = Core.validateContent(dupIdRaw);
  assert.equal(dupId.ok, false);
  assert.ok(dupId.errors.some((e) => e.includes('duplicate') && e.includes('bangla-card-1')));

  const dupRankRaw = makeRaw();
  dupRankRaw.subjects[1].chapters[0].topics[0].cards[0].priorityRank = 1;
  const dupRank = Core.validateContent(dupRankRaw);
  assert.equal(dupRank.ok, false);
  assert.ok(dupRank.errors.some((e) => e.includes('priorityRank') || e.includes('rank')));
});

test('rejects card minutes outside 15 and 20', () => {
  const raw = makeRaw();
  raw.subjects[0].chapters[0].topics[0].cards[0].minutes = 10;
  const result = Core.validateContent(raw);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('bangla-card-1') && e.includes('minutes')));
});

test('rejects wrong subject marks and missing or extra subjects', () => {
  const wrongMarksRaw = makeRaw();
  wrongMarksRaw.subjects[0].marks = 31;
  const wrongMarks = Core.validateContent(wrongMarksRaw);
  assert.equal(wrongMarks.ok, false);
  assert.ok(wrongMarks.errors.some((e) => e.includes('bangla') && e.includes('marks')));

  const missingRaw = makeRaw();
  missingRaw.subjects = missingRaw.subjects.filter((s) => s.id !== 'ethics');
  const missing = Core.validateContent(missingRaw);
  assert.equal(missing.ok, false);
  assert.ok(missing.errors.some((e) => e.includes('ethics')));
});

test('a ready card requires a ready pattern with howAsked and trap', () => {
  const raw = makeRaw();
  const pattern = raw.patterns.find((p) => p.id === 'bangla-pat-1');
  pattern.ready = false;
  const result = Core.validateContent(raw);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('bangla-pat-1') || e.toLowerCase().includes('pattern')));
});

test('a ready pattern must have at least one ready card using it', () => {
  const raw = makeRaw();
  const bangla = raw.subjects[0].chapters[0].topics[0];
  bangla.cards[0] = formalCard(bangla.cards[0]);
  const result = Core.validateContent(raw);
  assert.equal(result.ok, false);
  assert.ok(result.errors.some((e) => e.includes('bangla-pat-1')));
});

test('ready false cards are accepted with planning fields only', () => {
  const raw = makeRaw();
  const bangla = raw.subjects[0].chapters[0].topics[0];
  bangla.cards[0] = formalCard(bangla.cards[0]);
  const pattern = raw.patterns.find((p) => p.id === 'bangla-pat-1');
  pattern.ready = false;
  delete pattern.howAsked;
  delete pattern.trap;

  const result = Core.validateContent(raw);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
  assert.equal(result.stats.cardsReady, 9);
  assert.equal(result.stats.cardsInWriting, 1);
  assert.equal(result.stats.patternsReady, 9);
});

test('rejects malformed raw input without throwing', () => {
  for (const bad of [undefined, null, 'nope', {}, { meta: null }]) {
    assert.doesNotThrow(() => Core.validateContent(bad));
    assert.equal(Core.validateContent(bad).ok, false);
  }
});

test('fixture helper produces all 10 subjects in official order', () => {
  const raw = makeRaw();
  assert.deepEqual(raw.subjects.map((s) => s.id), SUBJECT_IDS);
});
