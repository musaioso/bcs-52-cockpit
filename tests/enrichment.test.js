'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const Core = require('../src/core.js');
const { makeRaw, loadRealRaw, realDataExists } = require('./helpers.js');

function mutateRaw(mutate) {
  const raw = makeRaw();
  mutate(raw);
  return Core.validateContent(raw);
}

function assertRejected(result, needle, message) {
  assert.equal(result.ok, false, message);
  assert.ok(
    result.errors.some((error) => error.includes(needle)),
    `${message}: expected error containing "${needle}", got: ${result.errors.join(' | ')}`
  );
}

function loadViews() {
  const win = { BCSCore: Core, BCSViews: {} };
  const context = vm.createContext({ window: win, console, Intl, Date });
  for (const file of ['today.js', 'library.js']) {
    const full = path.join(__dirname, '..', 'src', 'views', file);
    vm.runInContext(fs.readFileSync(full, 'utf8'), context, { filename: full });
  }
  return win.BCSViews;
}

test('enrichment is required for every ready card and every pattern', () => {
  assertRejected(
    mutateRaw((raw) => { delete raw.cardEnrichment['bangla-card-1']; }),
    'card "bangla-card-1" requires an enrichment entry',
    'missing card enrichment'
  );
  assertRejected(
    mutateRaw((raw) => { delete raw.patternEnrichment['bangla-pat-1']; }),
    'pattern "bangla-pat-1" requires an enrichment entry',
    'missing pattern enrichment'
  );
  assertRejected(
    mutateRaw((raw) => { raw.cardEnrichment['ghost-card'] = raw.cardEnrichment['bangla-card-1']; }),
    'unknown card "ghost-card"',
    'unknown card enrichment key'
  );
  assertRejected(
    mutateRaw((raw) => { raw.patternEnrichment['ghost-pattern'] = raw.patternEnrichment['bangla-pat-1']; }),
    'unknown pattern "ghost-pattern"',
    'unknown pattern enrichment key'
  );
  const raw = makeRaw();
  delete raw.cardEnrichment;
  delete raw.patternEnrichment;
  const result = Core.validateContent(raw);
  assertRejected(result, 'cardEnrichment must be an object', 'missing enrichment maps');
});

test('pattern enrichment is validated even for a pattern still in writing', () => {
  const raw = makeRaw();
  raw.subjects[0].chapters[0].topics[0].cards[0].ready = false;
  const pattern = raw.patterns.find((entry) => entry.id === 'bangla-pat-1');
  pattern.ready = false;
  delete pattern.howAsked;
  delete pattern.trap;
  raw.patternEnrichment['bangla-pat-1'].keyFacts = ['শুধু একটি তথ্য'];
  const result = Core.validateContent(raw);
  assertRejected(result, 'pattern "bangla-pat-1" enrichment.keyFacts', 'unready pattern enrichment schema');
});

test('enrichment schema rejects bad key facts, traps, mnemonics and examples', () => {
  const cases = [
    ['too few key facts', (raw) => { raw.cardEnrichment['bangla-card-1'].keyFacts = ['একটি মাত্র তথ্য এখানে দেওয়া হলো।']; }, 'keyFacts must contain 2 to 4'],
    ['blank key fact', (raw) => { raw.cardEnrichment['bangla-card-1'].keyFacts[0] = ' '; }, 'keyFacts must contain 2 to 4'],
    ['duplicate key fact', (raw) => { raw.cardEnrichment['bangla-card-1'].keyFacts[1] = raw.cardEnrichment['bangla-card-1'].keyFacts[0]; }, 'duplicate fact'],
    ['too long fact', (raw) => { raw.cardEnrichment['bangla-card-1'].keyFacts[0] = 'ক'.repeat(340); }, 'must be 12 to 320'],
    ['short trap', (raw) => { raw.cardEnrichment['bangla-card-1'].trap = 'ছোট ফাঁদ'; }, 'trap must be 12 to 340'],
    ['blank mnemonic', (raw) => { raw.cardEnrichment['bangla-card-1'].mnemonic = ' '; }, 'mnemonic must be non-empty'],
    ['no examples', (raw) => { raw.cardEnrichment['bangla-card-1'].examples = []; }, 'examples must contain 1 to 2'],
    ['three examples', (raw) => {
      const example = raw.cardEnrichment['bangla-card-1'].examples[0];
      raw.cardEnrichment['bangla-card-1'].examples = [example, example, example];
    }, 'examples must contain 1 to 2'],
    ['three options', (raw) => { raw.cardEnrichment['bangla-card-1'].examples[0].options = ['এক', 'দুই', 'তিন']; }, 'exactly 4'],
    ['duplicate options', (raw) => { raw.cardEnrichment['bangla-card-1'].examples[0].options[1] = raw.cardEnrichment['bangla-card-1'].examples[0].options[0]; }, 'must be distinct'],
    ['invalid answer index', (raw) => { raw.cardEnrichment['bangla-card-1'].examples[0].answer = 4; }, 'answer must be an integer'],
    ['wrong source type', (raw) => { raw.cardEnrichment['bangla-card-1'].examples[0].sourceType = 'recalled-bcs'; }, 'sourceType must be bcs-style'],
    ['empty explanation', (raw) => { raw.cardEnrichment['bangla-card-1'].examples[0].explanation = ''; }, 'explanation must be non-empty'],
    ['placeholder text', (raw) => { raw.cardEnrichment['bangla-card-1'].keyFacts[0] = 'এখানে TBD placeholder আছে যা পরে লেখা হবে।'; }, 'placeholder text'],
    ['banned certainty claim', (raw) => { raw.cardEnrichment['bangla-card-1'].trap = 'এই প্রশ্নটি পরীক্ষায় guaranteed হিসেবে আসবে বলে ধরে নিন।'; }, 'unsupported certainty/frequency'],
    ['banned Bangla claim', (raw) => { raw.cardEnrichment['bangla-card-1'].trap = 'এই প্রশ্নটি পরীক্ষায় নিশ্চিতভাবে আসবে বলে ধরে নিন।'; }, 'unsupported certainty/frequency'],
    ['English on Bangla card', (raw) => { raw.cardEnrichment['bangla-card-1'].trap = 'This trap is written only in English and should be rejected.'; }, 'must be written in Bangla'],
    ['Bangla on English card', (raw) => { raw.cardEnrichment['english-card-1'].trap = 'এই ফাঁদটি ইংরেজি কার্ডের জন্য বাংলায় লেখা হয়েছে।'; }, 'must be written in English']
  ];
  for (const [name, mutate, needle] of cases) {
    const result = mutateRaw(mutate);
    assertRejected(result, needle, name);
  }
});

test('enrichment example quality screen rejects leaks, longest answers, all/none and figures', () => {
  const cases = [
    ['answer leak', (raw) => {
      const example = raw.cardEnrichment['english-card-1'].examples[0];
      example.q = 'Which option is Correct choice english-card-1 in this stem?';
    }, 'leaks its answer text'],
    ['uniquely longest correct', (raw) => {
      const example = raw.cardEnrichment['english-card-1'].examples[0];
      example.q = 'Which rule applies to this fixture item?';
      example.options = ['A deliberately very long correct answer that is longer than every distractor here', 'short one', 'short two', 'short three'];
    }, 'uniquely longest correct option'],
    ['all of the above option', (raw) => {
      raw.cardEnrichment['english-card-1'].examples[0].options[1] = 'All of the above';
    }, 'all/none answer'],
    ['none of the above option', (raw) => {
      raw.cardEnrichment['english-card-1'].examples[0].options[2] = 'None of the above';
    }, 'all/none answer'],
    ['figure dependence', (raw) => {
      raw.cardEnrichment['english-card-1'].examples[0].q = 'In the diagram, which choice matches the fixture?';
    }, 'depend on a figure'],
    ['duplicate enrichment example', (raw) => {
      raw.cardEnrichment['english-card-1'].examples.push({ ...raw.cardEnrichment['english-card-1'].examples[0] });
    }, 'duplicates another enrichment example'],
    ['duplicates existing lesson content', (raw) => {
      raw.cardEnrichment['english-card-1'].keyFacts[0] = 'First teaching bullet.';
    }, 'duplicates existing lesson content verbatim']
  ];
  for (const [name, mutate, needle] of cases) {
    assertRejected(mutateRaw(mutate), needle, name);
  }
});

test('real corpus has curated enrichment for all 237 cards and all 36 patterns', () => {
  if (!realDataExists()) return;
  const raw = loadRealRaw();
  const result = Core.validateContent(raw);
  assert.deepEqual(result.errors, []);
  assert.equal(result.ok, true);
  assert.equal(result.stats.cardsReady, 237);
  assert.equal(result.stats.cardsEnriched, 237);
  assert.equal(result.stats.patternsPlanned, 36);
  assert.equal(result.stats.patternsReady, 36);
  assert.equal(result.stats.patternsEnriched, 36);
  assert.ok(result.stats.cardEnrichmentExamples >= 237);
  assert.ok(result.stats.patternEnrichmentExamples >= 36);
  assert.equal(
    result.stats.enrichmentExamples,
    result.stats.cardEnrichmentExamples + result.stats.patternEnrichmentExamples
  );
  assert.ok(result.stats.enrichmentKeyFacts >= 2 * (237 + 36));

  const content = Core.flattenContent(raw);
  let mnemonicCount = 0;
  for (const card of content.cards.filter((entry) => entry.ready === true)) {
    assert.ok(card.enrichment && typeof card.enrichment === 'object', `${card.id} has enrichment`);
    assert.ok(card.enrichment.keyFacts.length >= 2, `${card.id} has key facts`);
    assert.ok(card.enrichment.examples.length >= 1, `${card.id} has an extra example`);
    if (card.enrichment.mnemonic) mnemonicCount++;
  }
  for (const pattern of content.patterns) {
    assert.ok(pattern.enrichment && typeof pattern.enrichment === 'object', `${pattern.id} has enrichment`);
    assert.ok(pattern.enrichment.keyFacts.length >= 2, `${pattern.id} has key facts`);
    assert.ok(pattern.enrichment.examples.length >= 1, `${pattern.id} has an extra example`);
    if (pattern.enrichment.mnemonic) mnemonicCount++;
  }
  assert.ok(mnemonicCount >= 20, `expected genuine mnemonics in the corpus, got ${mnemonicCount}`);
});

test('every real card and pattern detail view renders its Go deeper layer', () => {
  if (!realDataExists()) return;
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  const Views = loadViews();
  let rendered = 0;
  for (const card of content.cards.filter((entry) => entry.ready === true)) {
    const html = Views.card({ content, state, params: { id: card.id } });
    assert.ok(html.includes(`data-role="go-deeper" data-enrichment-kind="card" data-enrichment-id="${card.id}"`), `${card.id} renders Go deeper`);
    assert.ok(html.includes('<summary>'), `${card.id} has an accessible summary`);
    rendered++;
  }
  for (const pattern of content.patterns) {
    const html = Views.patternDetail({ content, state, params: { id: pattern.id } });
    assert.ok(html.includes(`data-role="go-deeper" data-enrichment-kind="pattern" data-enrichment-id="${pattern.id}"`), `${pattern.id} renders Go deeper`);
    rendered++;
  }
  assert.equal(rendered, 273);
});

test('card view renders optional collapsed Go deeper after the lesson and preserves the 15-minute flow', () => {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  const Views = loadViews();
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.match(html, /<details class="go-deeper" data-role="go-deeper" data-enrichment-kind="card" data-enrichment-id="bangla-card-1" lang="bn">/);
  assert.equal(/<details class="go-deeper"[^>]*\bopen\b/.test(html), false, 'Go deeper is collapsed by default');
  assert.match(html, /Go deeper <span class="go-deeper-optional">optional<\/span>/);
  assert.match(html, /not required for the 15-minute card/);
  assert.match(html, /<h3>Key facts<\/h3>/);
  assert.match(html, /<h3>Common trap<\/h3>/);
  assert.match(html, /<h3>Mnemonic<\/h3>/);
  assert.match(html, /Extra practice 1/);
  assert.match(html, /data-question-key="enrichment:card:bangla-card-1:0"/);
  assert.match(html, /Show answer and explanation/);
  assert.match(html, /BCS-style practice question/);
  assert.ok(html.indexOf('id="learn-heading"') > 0);
  assert.ok(html.indexOf('data-role="go-deeper"') > html.indexOf('id="learn-heading"'));
  assert.match(html, /15 min/);
  assert.match(html, /data-action="finish-new"/);
});

test('clustered card and Pattern Lab views render Go deeper in the right language and escape content', () => {
  if (!realDataExists()) return;
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  const Views = loadViews();

  const bnHtml = Views.card({ content, state, params: { id: 'bn-bakaran-banan-01' } });
  assert.match(bnHtml, /Learning clusters/);
  assert.match(bnHtml, /data-role="go-deeper" data-enrichment-kind="card" data-enrichment-id="bn-bakaran-banan-01" lang="bn"/);
  assert.ok(bnHtml.indexOf('data-role="go-deeper"') > bnHtml.indexOf('Final recall'));
  assert.match(bnHtml, /Go deeper/);

  const enHtml = Views.card({ content, state, params: { id: 'en-grammar-noun-01' } });
  assert.match(enHtml, /data-role="go-deeper" data-enrichment-kind="card" data-enrichment-id="en-grammar-noun-01"/);
  assert.match(enHtml, /Extra practice/);

  const patternHtml = Views.patternDetail({ content, state, params: { id: 'bn-pat-1' } });
  assert.match(patternHtml, /data-role="go-deeper" data-enrichment-kind="pattern" data-enrichment-id="bn-pat-1" lang="bn"/);
  assert.ok(patternHtml.indexOf('data-role="go-deeper"') > patternHtml.indexOf('Worked example'));
  assert.match(patternHtml, /Go deeper/);

  const enPatternHtml = Views.patternDetail({ content, state, params: { id: 'math-pat-1' } });
  assert.match(enPatternHtml, /data-role="go-deeper" data-enrichment-kind="pattern" data-enrichment-id="math-pat-1" lang="bn"/);

  const escapedRaw = makeRaw();
  escapedRaw.cardEnrichment['bangla-card-1'].keyFacts[0] = 'নিরাপদ তথ্য <img src=x onerror="alert(1)"> এখানে আছে।';
  const escapedHtml = Views.card({
    content: Core.flattenContent(escapedRaw),
    state: Core.createInitialState(escapedRaw.meta, '2026-12-19'),
    params: { id: 'bangla-card-1' }
  });
  assert.equal(escapedHtml.includes('<img src=x'), false);
  assert.ok(escapedHtml.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
});
