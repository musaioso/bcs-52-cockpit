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

function clusteredCard(card) {
  const { learn, example, recall, ...base } = card;
  return {
    ...base,
    clusters: [0, 1, 2].map((index) => ({
      title: `Cluster ${index + 1}`,
      minutes: index < 2 ? 4 : 3,
      points: ['Point one.', 'Point two.', 'Point three.', 'Point four.'],
      check: { prompt: `Cluster check ${index + 1}`, answer: `Check answer ${index + 1}` }
    })),
    drill: [0, 1, 2, 3, 4].map((index) => ({
      ...example,
      q: `Drill question ${index + 1}`
    })),
    recalls: [0, 1].map((index) => ({
      prompt: `Recall prompt ${index + 1}`,
      answer: `Recall answer ${index + 1}`
    }))
  };
}

function stripBlock(overrides) {
  return {
    type: 'strip',
    title: 'Adjective order',
    steps: [
      { label: 'Opinion', example: 'lovely' },
      { label: 'Size', example: 'small' }
    ],
    example: '“a lovely small bag”',
    contrast: {
      good: 'an old grey building',
      bad: 'a grey old building',
      note: 'Opinion precedes fact.'
    },
    ...overrides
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
    readyNonStrengthP0P1: 7,
    questionsTotal: 200,
    questionsAuthored: 200,
    questionsCompiled: 0,
    questionsBySubject: {
      bangla: 30,
      english: 30,
      bangladesh: 25,
      international: 25,
      geography: 10,
      science: 15,
      ict: 15,
      math: 20,
      mental: 15,
      ethics: 15
    },
    currentAffairsBriefingsPublished: 0,
    currentAffairsBriefingsAwaiting: 0,
    currentAffairsFacts: 0,
    currentAffairsQuizQuestions: 0,
    currentAffairsCircularFindings: 0,
    currentAffairsSources: 0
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

test('clustered ready card is accepted and exposes its first drill question as primary example', () => {
  const raw = makeRaw();
  const bangla = raw.subjects[0].chapters[0].topics[0];
  bangla.cards[0] = clusteredCard(bangla.cards[0]);

  const result = Core.validateContent(raw);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);

  const content = Core.flattenContent(raw);
  const card = content.cardsById['bangla-card-1'];
  assert.equal(Core.getCardExample(card).q, 'Drill question 1');
  assert.equal(Core.getCardExample(null), null);
});

test('clustered ready card rejects missing or thin clusters, drill and recalls', () => {
  const cases = [
    ['cluster minutes', (card) => { card.clusters[0].minutes = 1; }],
    ['clusters must contain', (card) => { card.clusters = card.clusters.slice(0, 2); }],
    ['cluster 1.points', (card) => { card.clusters[0].points = ['Only one.', 'Two.', 'Three.']; }],
    ['cluster 1.check.answer', (card) => { delete card.clusters[0].check.answer; }],
    ['drill must contain', (card) => { card.drill = card.drill.slice(0, 4); }],
    ['drill[0].answer', (card) => { card.drill[0].answer = 4; }],
    ['drill[0].sourceType', (card) => { card.drill[0].sourceType = 'made-up'; }],
    ['recalls must contain', (card) => { card.recalls = card.recalls.slice(0, 1); }],
    ['recalls[0].prompt', (card) => { card.recalls[0].prompt = ''; }]
  ];
  for (const [needle, mutate] of cases) {
    const raw = makeRaw();
    const bangla = raw.subjects[0].chapters[0].topics[0];
    const card = clusteredCard(bangla.cards[0]);
    mutate(card);
    bangla.cards[0] = card;
    const result = Core.validateContent(raw);
    assert.equal(result.ok, false, `expected failure for ${needle}`);
    assert.ok(
      result.errors.some((error) => error.includes(needle)),
      `expected error containing "${needle}", got: ${result.errors.join(' | ')}`
    );
  }
});

test('clustered ready card accepts a valid strip point', () => {
  const raw = makeRaw();
  const bangla = raw.subjects[0].chapters[0].topics[0];
  const card = clusteredCard(bangla.cards[0]);
  card.clusters[0].points[0] = stripBlock();
  bangla.cards[0] = card;

  const result = Core.validateContent(raw);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
});

test('clustered ready card accepts a minimal strip without optional fields', () => {
  const raw = makeRaw();
  const bangla = raw.subjects[0].chapters[0].topics[0];
  const card = clusteredCard(bangla.cards[0]);
  card.clusters[0].points[1] = {
    type: 'strip',
    title: 'Two steps',
    steps: [{ label: 'First' }, { label: 'Second' }]
  };
  bangla.cards[0] = card;

  const result = Core.validateContent(raw);
  assert.equal(result.ok, true);
  assert.deepEqual(result.errors, []);
});

test('clustered ready card rejects malformed strip points', () => {
  const cases = [
    ['unknown type', (p) => { p.type = 'callout'; }, 'points[0]'],
    ['blank title', (p) => { p.title = ' '; }, 'points[0].title'],
    ['too few steps', (p) => { p.steps = [p.steps[0]]; }, 'points[0].steps'],
    ['too many steps', (p) => { p.steps = Array.from({ length: 11 }, (_, i) => ({ label: `S${i}` })); }, 'points[0].steps'],
    ['missing step label', (p) => { delete p.steps[0].label; }, 'points[0].steps[0].label'],
    ['empty step example', (p) => { p.steps[0].example = ''; }, 'points[0].steps[0].example'],
    ['empty example', (p) => { p.example = ''; }, 'points[0].example'],
    ['contrast not object', (p) => { p.contrast = 'good'; }, 'points[0].contrast'],
    ['missing contrast bad', (p) => { delete p.contrast.bad; }, 'points[0].contrast.bad'],
    ['empty contrast note', (p) => { p.contrast.note = ' '; }, 'points[0].contrast.note'],
    ['unknown object point', (p) => { delete p.type; }, 'points[0]']
  ];
  for (const [name, mutate, needle] of cases) {
    const raw = makeRaw();
    const bangla = raw.subjects[0].chapters[0].topics[0];
    const card = clusteredCard(bangla.cards[0]);
    const point = stripBlock();
    mutate(point);
    card.clusters[0].points[0] = point;
    bangla.cards[0] = card;
    const result = Core.validateContent(raw);
    assert.equal(result.ok, false, `expected failure for ${name}`);
    assert.ok(
      result.errors.some((error) => error.includes('bangla-card-1') && error.includes(`cluster 1.${needle}`)),
      `expected cluster-scoped error for ${name} containing "${needle}", got: ${result.errors.join(' | ')}`
    );
  }

  for (const badPoint of [42, null]) {
    const raw = makeRaw();
    const bangla = raw.subjects[0].chapters[0].topics[0];
    const card = clusteredCard(bangla.cards[0]);
    card.clusters[0].points[0] = badPoint;
    bangla.cards[0] = card;
    const result = Core.validateContent(raw);
    assert.equal(result.ok, false);
    assert.ok(result.errors.some((error) => error.includes('bangla-card-1') && error.includes('cluster 1.points[0]')));
  }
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
