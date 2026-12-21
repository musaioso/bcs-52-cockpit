'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const { loadRealRaw, realDataExists } = require('./helpers.js');

test('real curriculum data exists and passes structural validation', () => {
  if (!realDataExists()) return; // inventory task may not have run yet
  const raw = loadRealRaw();
  const result = Core.validateContent(raw);
  assert.deepEqual(result.errors, []);
  assert.equal(result.ok, true);
  assert.equal(result.stats.subjects, 10);
  assert.ok(result.stats.cardsPlanned >= 200 && result.stats.cardsPlanned <= 270);
});

test('delivery stage gates match content readiness', () => {
  if (!realDataExists()) return;
  const raw = loadRealRaw();
  const { stats, ok } = Core.validateContent(raw);
  assert.equal(ok, true);
  if (raw.meta.deliveryStage === 'first-handoff' || raw.meta.deliveryStage === 'complete') {
    assert.ok(stats.cardsReady >= 21);
    assert.ok(stats.readyStrengthByDefaultProfile >= 14);
    assert.ok(stats.readyNonStrengthP0P1 >= 7);
  }
  if (raw.meta.deliveryStage === 'complete') {
    assert.equal(stats.cardsInWriting, 0);
    assert.equal(stats.patternsReady, stats.patternsPlanned);
  }
});

test('ready Bangla spelling card carries verified corrections', () => {
  if (!realDataExists()) return;
  const card = Core.flattenContent(loadRealRaw()).cardsById['bn-bakaran-banan-01'];
  assert.equal(card.ready, true);
  const text = [card.why, ...card.learn, card.example.explanation, card.recall.prompt, card.recall.answer].join('\n');
  assert.ok(text.includes('‘মুহুর্ত’ নয় ‘মুহূর্ত’'));
  assert.ok(text.includes('‘সমিচীন’ নয় ‘সমীচীন’'));
  assert.ok(text.includes('‘উজ্জল’ নয় ‘উজ্জ্বল’'));
  assert.ok(text.includes('‘দ্বার’ অর্থ দরজা'));
  assert.equal(text.includes('‘সমীচীন’ নয় ‘সমিচীন’'), false);
  assert.equal(text.includes('‘স্বাগতম’ নয় ‘স্বাগতম’'), false);
  assert.equal(text.includes('‘বার’ (দরজা/সময়)'), false);
  assert.ok(card.example.explanation.includes('দীর্ঘ ঊকার'));
});

test('math patterns match their linked cards and titles', () => {
  if (!realDataExists()) return;
  const content = Core.flattenContent(loadRealRaw());
  const expected = {
    'math-pat-1': { title: 'পাটিগণিত', prefixes: ['math-arith-'] },
    'math-pat-2': { title: 'বীজগণিত: সূত্র, উৎপাদক ও সমীকরণ', prefixes: ['math-algebra-'] },
    'math-pat-3': { title: 'সূচক, লগারিদম ও ধারা', prefixes: ['math-exponent-', 'math-logarithm-', 'math-sequence-', 'math-series-'] },
    'math-pat-4': { title: 'জ্যামিতি ও পরিমিতি', prefixes: ['math-geometry-', 'math-mensuration-'] },
    'math-pat-5': { title: 'সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা', prefixes: ['math-set-', 'math-permutation-', 'math-combination-', 'math-statistics-', 'math-probability-'] }
  };
  for (const [patternId, spec] of Object.entries(expected)) {
    const pattern = content.patternsById[patternId];
    assert.ok(pattern, `${patternId} exists`);
    assert.equal(pattern.title, spec.title, `${patternId} title`);
    const cards = content.cards.filter((card) => card.patternId === patternId);
    assert.ok(cards.length > 0, `${patternId} has cards`);
    assert.ok(cards.every((card) => spec.prefixes.some((prefix) => card.id.startsWith(prefix))), `${patternId} cards match its topic`);
  }
  assert.equal(content.cards.filter((card) => card.subjectId === 'math' && !expected[card.patternId]).length, 0, 'no math card uses an unexpected pattern');
  assert.match(content.patternsById['math-pat-4'].howAsked, /geometric|area|perimeter|volume/i);
  assert.match(content.patternsById['math-pat-5'].howAsked, /permutation|probability/i);
  assert.match(content.patternsById['math-pat-5'].trap, /order/i);
});

test('clustered Bangla and English literature cards carry full 15-minute lessons', () => {
  if (!realDataExists()) return;
  const content = Core.flattenContent(loadRealRaw());
  const ids = [
    'bn-mod-rabindra-01',
    'bn-mod-rabindra-02',
    'en-lit-elizabethan-01',
    'en-lit-jacobean-01',
    'en-lit-metaphysical-01',
    'en-lit-romantic-01',
    'en-lit-victorian-01',
    'en-lit-modern-novel-01',
    'en-lit-modern-poetry-01',
    'en-lit-modern-drama-01',
    'en-lit-21st-01',
    'en-lit-movements-01',
    'en-lit-quote-01',
    'en-lit-quote-02',
    'en-lit-quote-03',
    'en-lit-work-01',
    'en-lit-work-02'
  ];
  for (const id of ids) {
    const card = content.cardsById[id];
    assert.ok(card, `${id} exists`);
    assert.equal(card.ready, true, `${id} ready`);
    assert.ok(Array.isArray(card.clusters) && card.clusters.length >= 3 && card.clusters.length <= 5, `${id} clusters`);
    assert.ok(Array.isArray(card.drill) && card.drill.length >= 5 && card.drill.length <= 8, `${id} drill`);
    assert.ok(Array.isArray(card.recalls) && card.recalls.length >= 2 && card.recalls.length <= 4, `${id} recalls`);
    assert.equal(Core.getCardExample(card), card.drill[0], `${id} example helper uses drill[0]`);

    const clusterMinutes = card.clusters.reduce((sum, cluster) => sum + cluster.minutes, 0);
    assert.ok(clusterMinutes >= card.minutes - 4 && clusterMinutes <= card.minutes - 2, `${id} minutes ${clusterMinutes}`);

    const teachingText = [
      ...card.clusters.flatMap((cluster) => [
        cluster.title,
        ...cluster.points,
        cluster.check.prompt,
        cluster.check.answer
      ]),
      ...card.drill.flatMap((question) => [
        question.q,
        ...question.options,
        question.explanation
      ]),
      ...card.recalls.flatMap((recall) => [recall.prompt, recall.answer])
    ].join(' ');
    assert.ok(teachingText.length >= 3500, `${id} has ${teachingText.length} chars of teaching text; expected >= 3500`);
    for (const question of card.drill) {
      assert.equal(question.sourceType, 'bcs-style', `${id} question is labelled bcs-style`);
    }
  }
});

test('ready card why lines avoid unsupported frequency and certainty claims', () => {
  if (!realDataExists()) return;
  const cards = Core.flattenContent(loadRealRaw()).cards.filter((card) => card.ready === true);
  const banned = [/guaranteed/i, /most frequent/i, /recurring/i, /frequent/i, /সবচেয়ে নিয়মিত/, /নিশ্চিত/, /সবচেয়ে সম্ভাব্য/];
  for (const card of cards) {
    for (const pattern of banned) {
      assert.doesNotMatch(card.why, pattern, `${card.id} why contains an unsupported claim: ${card.why}`);
    }
  }
});

test('inventory respects planned counts, band limits and per-subject ranges', () => {
  if (!realDataExists()) return;
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const counts = {};
  for (const card of content.cards) counts[card.subjectId] = (counts[card.subjectId] || 0) + 1;

  assert.ok(counts.bangla >= 30 && counts.bangla <= 40, `bangla=${counts.bangla}`);
  assert.ok(counts.english >= 28 && counts.english <= 38, `english=${counts.english}`);
  assert.ok(counts.bangladesh >= 26 && counts.bangladesh <= 36, `bangladesh=${counts.bangladesh}`);
  assert.ok(counts.international >= 18 && counts.international <= 26, `international=${counts.international}`);
  assert.ok(counts.geography >= 12 && counts.geography <= 18, `geography=${counts.geography}`);
  assert.ok(counts.science >= 22 && counts.science <= 30, `science=${counts.science}`);
  assert.ok(counts.ict >= 18 && counts.ict <= 24, `ict=${counts.ict}`);
  assert.ok(counts.math >= 20 && counts.math <= 28, `math=${counts.math}`);
  assert.ok(counts.mental >= 12 && counts.mental <= 16, `mental=${counts.mental}`);
  assert.ok(counts.ethics >= 10 && counts.ethics <= 14, `ethics=${counts.ethics}`);

  const p0 = content.cards.filter((c) => c.band === 'P0').length;
  const p01 = content.cards.filter((c) => c.band === 'P0' || c.band === 'P1').length;
  assert.ok(p0 <= 40, `P0=${p0}`);
  assert.ok(p01 <= 150, `P0+P1=${p01}`);
});
