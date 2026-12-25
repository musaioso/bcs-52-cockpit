'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const Readiness = require('../src/readiness.js');
const Recall = require('../src/recall.js');
const Sync = require('../src/sync.js');
const { makeRaw, loadRealRaw, SUBJECT_IDS } = require('./helpers.js');

const ROOT = path.resolve(__dirname, '..');

function loadViews() {
  const win = {
    BCSCore: Core,
    BCSExamCore: Exam,
    BCSReadiness: Readiness,
    BCSRecall: Recall,
    BCSViews: {}
  };
  for (const name of ['readiness', 'recall', 'today', 'library', 'subjects', 'exam', 'plan', 'glossary']) {
    const file = path.join(ROOT, 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

function realFixture(displayLanguage = 'en') {
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  state.settings.displayLanguage = displayLanguage;
  return { raw, content, state };
}

function fixture(displayLanguage = 'en') {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-26');
  state.settings.displayLanguage = displayLanguage;
  return { raw, content, state };
}

test('reviewed bilingual glossary and subject key notes cover all 10 subjects', () => {
  const raw = loadRealRaw();
  const bilingual = raw.bilingual;
  assert.ok(bilingual && typeof bilingual === 'object');
  assert.ok(typeof bilingual.reviewed === 'string' && bilingual.reviewed.length >= 8);
  assert.ok(Array.isArray(bilingual.glossary) && bilingual.glossary.length >= 30);

  const ids = new Set();
  const counts = {};
  for (const entry of bilingual.glossary) {
    assert.equal(typeof entry.id, 'string', 'term id');
    assert.equal(ids.has(entry.id), false, `duplicate term id ${entry.id}`);
    ids.add(entry.id);
    assert.ok(entry.subjectId === 'general' || SUBJECT_IDS.includes(entry.subjectId), `${entry.id} subject`);
    for (const field of ['en', 'bn', 'noteEn', 'noteBn']) {
      assert.ok(typeof entry[field] === 'string' && entry[field].trim().length >= 2, `${entry.id}.${field} non-empty`);
      assert.equal(/TBD|TODO|placeholder|lorem ipsum|\?\?\?|\uFFFD/i.test(entry[field]), false, `${entry.id}.${field} placeholder`);
    }
    assert.match(entry.bn, /[\u0980-\u09FF]/, `${entry.id} has Bangla text`);
    assert.match(entry.noteBn, /[\u0980-\u09FF]/, `${entry.id} Bangla note`);
    assert.match(entry.en, /[A-Za-z]/, `${entry.id} has English text`);
    if (entry.subjectId !== 'general') counts[entry.subjectId] = (counts[entry.subjectId] || 0) + 1;
  }
  for (const subjectId of SUBJECT_IDS) {
    assert.ok((counts[subjectId] || 0) >= 2, `${subjectId} has at least 2 reviewed glossary terms`);
    const note = bilingual.subjects[subjectId];
    assert.ok(note, `${subjectId} key note exists`);
    for (const field of ['keyEn', 'keyBn', 'noteEn', 'noteBn']) {
      assert.ok(typeof note[field] === 'string' && note[field].trim().length >= 8, `${subjectId}.${field} non-empty`);
      assert.equal(/TBD|TODO|placeholder|lorem ipsum|\?\?\?|\uFFFD/i.test(note[field]), false, `${subjectId}.${field} placeholder`);
    }
    assert.match(note.keyBn, /[\u0980-\u09FF]/, `${subjectId}.keyBn Bangla`);
    assert.match(note.noteBn, /[\u0980-\u09FF]/, `${subjectId}.noteBn Bangla`);
  }

  const result = Core.validateContent(raw);
  assert.equal(result.ok, true, result.errors.join(' | '));
  assert.equal(result.stats.bilingualTerms, bilingual.glossary.length);
  assert.equal(result.stats.bilingualSubjects, 10);
});

test('validateContent rejects missing, incomplete or placeholder bilingual data', () => {
  const cases = [
    ['missing bilingual', (raw) => { delete raw.bilingual; }, /bilingual/],
    ['empty glossary', (raw) => { raw.bilingual.glossary = []; }, /glossary/],
    ['missing reviewed date', (raw) => { raw.bilingual.reviewed = ''; }, /reviewed/],
    ['duplicate term id', (raw) => { raw.bilingual.glossary[1].id = raw.bilingual.glossary[0].id; }, /duplicate/],
    ['unknown subject id', (raw) => { raw.bilingual.glossary[0].subjectId = 'nope'; }, /subjectId/],
    ['missing English term', (raw) => { raw.bilingual.glossary[0].en = ''; }, /\.en/],
    ['Bangla term without Bengali', (raw) => { raw.bilingual.glossary[0].bn = 'Exam Hall'; }, /Bangla/],
    ['placeholder note', (raw) => { raw.bilingual.glossary[0].noteEn = 'TODO translate later'; }, /placeholder/],
    ['missing subject term coverage', (raw) => { raw.bilingual.glossary = raw.bilingual.glossary.filter((entry) => entry.subjectId !== 'ethics'); }, /ethics/],
    ['missing subject key note', (raw) => { delete raw.bilingual.subjects.ethics; }, /bilingual\.subjects\.ethics/],
    ['empty Bangla key note', (raw) => { raw.bilingual.subjects.bangla.noteBn = ''; }, /noteBn/],
    ['machine-mangled replacement char', (raw) => { raw.bilingual.subjects.ict.noteEn = 'Bad \uFFFD text'; }, /placeholder/],
    ['missing subjects block', (raw) => { delete raw.bilingual.subjects; }, /bilingual\.subjects/]
  ];
  for (const [label, mutate, pattern] of cases) {
    const raw = loadRealRaw();
    mutate(raw);
    const result = Core.validateContent(raw);
    assert.equal(result.ok, false, `${label} should fail validation`);
    assert.ok(result.errors.some((error) => pattern.test(error)), `${label} error mentions ${pattern}: ${result.errors.join(' | ')}`);
  }
});

test('displayLanguage is an optional backward-compatible v3 setting with safe sanitization', () => {
  const raw = makeRaw();
  const fresh = Core.createInitialState(raw.meta, '2026-12-26');
  assert.equal(fresh.settings.displayLanguage, 'en');
  assert.equal(Core.isBanglaFirst(fresh), false);
  assert.equal(Core.normalizeDisplayLanguage('bn-first'), 'bn-first');
  assert.equal(Core.normalizeDisplayLanguage('xx'), 'en');

  const banglaFirst = Core.sanitizeState(raw.meta, {
    ...fresh,
    settings: { ...fresh.settings, displayLanguage: 'bn-first' }
  });
  assert.equal(banglaFirst.settings.displayLanguage, 'bn-first');
  assert.equal(Core.isBanglaFirst(banglaFirst), true);

  const invalid = Core.sanitizeState(raw.meta, {
    ...fresh,
    settings: { ...fresh.settings, displayLanguage: 'klingon' }
  });
  assert.equal(invalid.settings.displayLanguage, 'en');

  // Old v3 state without the additive field migrates to English default.
  const oldV3 = JSON.parse(JSON.stringify(fresh));
  delete oldV3.settings.displayLanguage;
  const migrated = Core.importState(raw.meta, JSON.stringify(oldV3));
  assert.equal(migrated.ok, true);
  assert.equal(migrated.state.version, 3);
  assert.equal(migrated.state.settings.displayLanguage, 'en');

  // v1 and v2 backups still import cleanly.
  const v1 = { version: 1, settings: { examDate: '2027-03-01', normalCapacity: 3, bufferDays: 12, profileTags: ['math'] }, progress: {}, history: [] };
  const v1Imported = Core.importState(raw.meta, JSON.stringify(v1));
  assert.equal(v1Imported.ok, true);
  assert.equal(v1Imported.state.settings.displayLanguage, 'en');
  const v2 = { ...v1, version: 2, examAttempts: [] };
  const v2Imported = Core.importState(raw.meta, JSON.stringify(v2));
  assert.equal(v2Imported.ok, true);
  assert.equal(v2Imported.state.settings.displayLanguage, 'en');

  // Round-trip preserves the Bangla-first preference.
  banglaFirst.settings.displayLanguage = 'bn-first';
  const text = Core.exportState(banglaFirst);
  assert.equal(JSON.parse(text).settings.displayLanguage, 'bn-first');
  const roundTrip = Core.importState(raw.meta, text);
  assert.equal(roundTrip.ok, true);
  assert.equal(roundTrip.state.settings.displayLanguage, 'bn-first');

  // Invalid values are rejected on import instead of silently changing UI language.
  const bad = JSON.parse(JSON.stringify(banglaFirst));
  bad.settings.displayLanguage = 'bn';
  const rejected = Core.importState(raw.meta, JSON.stringify(bad));
  assert.equal(rejected.ok, false);
  assert.match(rejected.error, /display language/i);
});

test('displayLanguage sync signature, settings merge and encrypted v3 payload stay compatible', async () => {
  const fx = fixture();
  const meta = fx.raw.meta;
  const local = Core.createInitialState(meta, '2026-12-26');
  const remote = Core.createInitialState(meta, '2026-12-26');
  remote.settings.displayLanguage = 'bn-first';

  assert.equal(Sync.stateSignature(local) === Sync.stateSignature(remote), false, 'signature detects displayLanguage');

  const remoteNewer = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 100, resetAt: 0 }, { settingsUpdatedAt: 200, resetAt: 0 });
  assert.equal(remoteNewer.state.settings.displayLanguage, 'bn-first');
  assert.equal(remoteNewer.settingsUpdatedAt, 200);
  const localNewer = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 300, resetAt: 0 }, { settingsUpdatedAt: 200, resetAt: 0 });
  assert.equal(localNewer.state.settings.displayLanguage, 'en');

  // Deterministic tie-break independent of argument order.
  const a = Sync.mergeStates(meta, local, remote, { settingsUpdatedAt: 50, resetAt: 0 }, { settingsUpdatedAt: 50, resetAt: 0 });
  const b = Sync.mergeStates(meta, remote, local, { settingsUpdatedAt: 50, resetAt: 0 }, { settingsUpdatedAt: 50, resetAt: 0 });
  assert.equal(a.state.settings.displayLanguage, b.state.settings.displayLanguage);
  assert.equal(a.settingsUpdatedAt, 50);

  // An old payload/device with no displayLanguage sanitizes to 'en' and merges without loss.
  const legacy = Core.createInitialState(meta, '2026-12-26');
  delete legacy.settings.displayLanguage;
  const mergedLegacy = Sync.mergeStates(meta, remote, legacy, { settingsUpdatedAt: 10, resetAt: 0 }, { settingsUpdatedAt: 20, resetAt: 0 });
  assert.equal(mergedLegacy.state.settings.displayLanguage, 'en');
  assert.equal(mergedLegacy.state.version, 3);

  // Encrypted payload remains v3 and round-trips the preference.
  const cfg = { namespace: 'bcs52-0123456789abcdef01234567', writeKey: 'a'.repeat(64), encKey: 'b'.repeat(64) };
  const envelope = await Sync.encryptState(cfg, remote, { settingsUpdatedAt: 1, resetAt: 0, savedAt: 2 });
  assert.equal(envelope.v, 3);
  const decrypted = await Sync.decryptState(cfg, envelope);
  assert.equal(decrypted.state.settings.displayLanguage, 'bn-first');
  assert.equal(Sync.sameState(decrypted.state, remote), true);
});

test('views switch key UI strings to Bangla-first while card content keeps its language', () => {
  const Views = loadViews();
  const en = realFixture('en');
  const bn = realFixture('bn-first');

  const enToday = Views.today({ content: en.content, state: en.state, summary: Core.getPlanSummary(en.content, en.state, '2026-12-26'), todayKey: '2026-12-26' });
  const bnToday = Views.today({ content: bn.content, state: bn.state, summary: Core.getPlanSummary(bn.content, bn.state, '2026-12-26'), todayKey: '2026-12-26' });
  assert.match(enToday, /One card is enough for today\./);
  assert.match(bnToday, /আজকের জন্য একটি কার্ডই যথেষ্ট।/);
  assert.equal(bnToday.includes('One card is enough for today.'), false);
  assert.match(bnToday, /lang="bn"/);
  assert.match(bnToday, /আজ/);

  const enPlan = Views.plan({ content: en.content, state: en.state, summary: Core.getPlanSummary(en.content, en.state, '2026-12-26'), todayKey: '2026-12-26' });
  const bnPlan = Views.plan({ content: bn.content, state: bn.state, summary: Core.getPlanSummary(bn.content, bn.state, '2026-12-26'), todayKey: '2026-12-26' });
  assert.match(enPlan, /A pace you can actually keep\./);
  assert.match(bnPlan, /যে গতি আপনি সত্যিই ধরে রাখতে পারেন।/);
  assert.match(bnPlan, /পরিকল্পনা/);

  const enExams = Views.examList({ content: en.content, state: en.state, todayKey: '2026-12-26' });
  const bnExams = Views.examList({ content: bn.content, state: bn.state, todayKey: '2026-12-26' });
  assert.match(enExams, /Exam Hall/);
  assert.match(bnExams, /পরীক্ষা হল/);
  assert.match(bnExams, /পূর্ণ মক/);
  assert.match(bnExams, /বিষয়ভিত্তিক পরীক্ষা/);
  assert.match(bnExams, /ভুলের খাতা/);
  assert.equal(bnExams.includes('Exam Hall'), false);

  const enSubjects = Views.subjectList({ content: en.content, state: en.state, todayKey: '2026-12-26' });
  const bnSubjects = Views.subjectList({ content: bn.content, state: bn.state, todayKey: '2026-12-26' });
  assert.match(enSubjects, /Subject Command Centres/);
  assert.match(bnSubjects, /বিষয় কমান্ড সেন্টার/);
  assert.match(bnSubjects, /দশটি বিষয়। প্রতিটির জন্য একটি পাতা।/);

  const enRecall = Views.recall({ content: en.content, state: en.state, todayKey: '2026-12-26' });
  const bnRecall = Views.recall({ content: bn.content, state: bn.state, todayKey: '2026-12-26' });
  assert.match(enRecall, /Recall Gym · Bookmarks · Notes/);
  assert.match(bnRecall, /রিকল জিম · বুকমার্ক · নোট/);
  assert.match(bnRecall, /দুর্বল আইটেম/);
  assert.match(bnRecall, /ডেক/);

  const enReadiness = Views.readiness({ content: en.content, state: en.state, todayKey: '2026-12-26' });
  const bnReadiness = Views.readiness({ content: bn.content, state: bn.state, todayKey: '2026-12-26' });
  assert.match(enReadiness, /Readiness Dashboard/);
  assert.match(bnReadiness, /প্রস্তুতি ড্যাশবোর্ড/);
  assert.match(bnReadiness, /শুরু হয়নি/);
  assert.match(bnReadiness, /পরের সেরা কাজ/);
  assert.equal(/Not started/.test(bnReadiness), false);

  const enSettings = Views.settings({ content: en.content, state: en.state, summary: Core.getPlanSummary(en.content, en.state, '2026-12-26'), sync: { configured: false, statusText: 'Off' }, ui: { persistent: true } });
  const bnSettings = Views.settings({ content: bn.content, state: bn.state, summary: Core.getPlanSummary(bn.content, bn.state, '2026-12-26'), sync: { configured: false, statusText: 'Off' }, ui: { persistent: true } });
  assert.match(enSettings, /Interface language/);
  assert.match(enSettings, /name="displayLanguage"/);
  assert.match(bnSettings, /ইন্টারফেস ভাষা/);
  assert.match(bnSettings, /বাংলা-প্রথম \(দ্বিভাষিক\)/);
  assert.match(bnSettings, /সেটিংস সংরক্ষণ করুন/);
  assert.match(bnSettings, /value="bn-first" selected/);
  assert.match(bnSettings, /বিসিএস পিএসসি-র সরকারি প্রকাশনা নয়/);
  assert.match(enSettings, /not an official BPSC publication/);

  // English-subject card content stays English while Bangla-first UI chrome switches.
  const bnCard = Views.card({ content: bn.content, state: bn.state, params: { id: 'en-grammar-noun-01' } });
  assert.match(bnCard, /শেখার ক্লাস্টার/);
  assert.match(bnCard, /পরীক্ষা ড্রিল/);
  assert.match(bnCard, /lang="en"/, 'English lesson content is marked lang=en inside Bangla-first UI');
  assert.ok(bnCard.includes(en.content.cardsById['en-grammar-noun-01'].title), 'card title keeps its original language');
  const enCard = Views.card({ content: en.content, state: en.state, params: { id: 'en-grammar-noun-01' } });
  assert.match(enCard, /Learning clusters/);
  assert.match(enCard, /Exam drill/);
  assert.ok(enCard.includes(en.content.cardsById['en-grammar-noun-01'].title));
});

test('compiled source labels stay honest in both languages', () => {
  const Views = loadViews();
  const en = realFixture('en');
  const bn = realFixture('bn-first');
  const enHtml = Views.examList({ content: en.content, state: en.state, todayKey: '2026-12-26' });
  const bnHtml = Views.examList({ content: bn.content, state: bn.state, todayKey: '2026-12-26' });
  assert.match(enHtml, /Exam Hall/);
  assert.match(bnHtml, /পরীক্ষা হল/);
  assert.match(enHtml, /compiled past-paper|compiled past paper/i);
  assert.match(bnHtml, /সংকলিত বিগত প্রশ্ন/);

  // Submitted exam review keeps the honest compiled-source label in both modes.
  const sit = (fx) => {
    const blueprint = Exam.buildCustomBlueprint(fx.content, { bangla: 5 }).blueprint;
    const active = Exam.startExam(fx.content, fx.state, blueprint, {
      nowIso: '2026-12-26T10:00:00.000Z', id: 'att-bilingual-source', seed: 'source'
    }).activeExam;
    active.answers[0].selected = (active.questions[0].answer + 1) % 4;
    return Exam.submitExam(active, fx.state, { nowIso: '2026-12-26T10:05:00.000Z', autoSubmitted: false }).state;
  };
  const enState = sit(en);
  const bnState = sit(bn);
  const resultEn = Views.examResult({ content: en.content, state: enState, params: { id: 'att-bilingual-source' }, query: {} });
  const resultBn = Views.examResult({ content: bn.content, state: bnState, params: { id: 'att-bilingual-source' }, query: {} });
  assert.match(resultEn, /not official BPSC/);
  assert.match(resultEn, /Compiled past paper/);
  assert.match(resultBn, /বিসিএস পিএসসি-র সরকারি নয়/);
  assert.match(resultBn, /সংকলিত বিগত প্রশ্নপত্র/);
  assert.match(resultBn, /ভুলগুলো আবার করুন/);
  const sourceEn = Views.examResult({ content: en.content, state: en.state, params: { id: 'missing' }, query: {} });
  assert.match(sourceEn, /That exam result is not here/);
  const sourceBn = Views.examResult({ content: bn.content, state: bn.state, params: { id: 'missing' }, query: {} });
  assert.match(sourceBn, /এই পরীক্ষার ফলাফল এখানে নেই/);
  const briefBn = Views.examBrief({ content: bn.content, state: bn.state, params: { id: 'subject-bangla' }, query: {} });
  assert.match(briefBn, /শুরু করার আগে/);
  assert.match(briefBn, /নেগেটিভ মার্কিং|ভুল উত্তরে/);
  const briefEn = Views.examBrief({ content: en.content, state: en.state, params: { id: 'subject-bangla' }, query: {} });
  assert.match(briefEn, /Before you begin/);
});

test('subject command centres and the glossary expose bilingual key notes, terms and search', () => {
  const Views = loadViews();
  const fx = realFixture('bn-first');
  for (const subjectId of SUBJECT_IDS) {
    const guide = fx.content.bilingual.subjects[subjectId];
    const html = Views.subjectCentre({ content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: subjectId }, query: {} });
    assert.match(html, /বিষয় কমান্ড সেন্টার/);
    assert.ok(html.includes(`data-bilingual-key-note="${subjectId}"`), `${subjectId} bilingual key note`);
    assert.ok(html.includes(guide.keyEn), `${subjectId} English key`);
    assert.ok(html.includes(guide.keyBn), `${subjectId} Bangla key`);
    assert.ok(html.includes(guide.noteEn), `${subjectId} English note`);
    assert.ok(html.includes(guide.noteBn), `${subjectId} Bangla note`);
    const terms = fx.content.bilingual.glossary.filter((entry) => entry.subjectId === subjectId);
    assert.ok(terms.length >= 2);
    for (const term of terms) {
      assert.ok(html.includes(term.en) && html.includes(term.bn), `${subjectId} term ${term.id}`);
    }
    assert.ok(html.includes(`href="#/glossary?subject=${subjectId}"`), `${subjectId} glossary link`);
  }

  const all = Views.glossary({ content: fx.content, state: fx.state, query: {}, params: {} });
  assert.match(all, /দ্বিভাষিক শব্দকোষ/);
  assert.equal((all.match(/class="glossary-term panel"/g) || []).length, fx.content.bilingual.glossary.length);
  assert.match(all, /data-role="glossary-search"/);
  assert.match(all, /lang="en"/);
  assert.match(all, /lang="bn"/);
  assert.match(all, /Exam Hall/);
  assert.match(all, /পরীক্ষা হল/);
  for (const subjectId of SUBJECT_IDS) {
    assert.ok(all.includes(`href="#/glossary?subject=${subjectId}"`), `${subjectId} filter`);
    assert.ok(all.includes(fx.content.bilingual.subjects[subjectId].noteBn), `${subjectId} note on glossary`);
  }

  const filtered = Views.glossary({ content: fx.content, state: fx.state, query: { subject: 'bangla' }, params: {} });
  assert.equal((filtered.match(/class="glossary-term panel"/g) || []).length, 4);
  assert.match(filtered, /data-glossary-id="sandhi"/);
  assert.equal(filtered.includes('data-glossary-id="cpu"'), false);
  const searched = Views.glossary({ content: fx.content, state: fx.state, query: { q: 'সন্ধি' }, params: {} });
  assert.match(searched, /data-glossary-id="sandhi"/);
  assert.equal((searched.match(/class="glossary-term panel"/g) || []).length, 1);
  const searchedEn = Views.glossary({ content: fx.content, state: fx.state, query: { q: 'Malware' }, params: {} });
  assert.match(searchedEn, /data-glossary-id="malware"/);
  const none = Views.glossary({ content: fx.content, state: fx.state, query: { q: 'zzzznotfound' }, params: {} });
  assert.match(none, /এই খোঁজে কোনো পরিভাষা মেলেনি/);
});

test('readiness, recall and plan helpers localize derived labels and intervals in Bangla-first mode', () => {
  const Views = loadViews();
  const fx = realFixture('bn-first');
  const readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  assert.equal(readiness.subjects[0].tierMeta.label, 'শুরু হয়নি');
  assert.equal(readiness.actions[0].id, 'today-first');
  assert.match(readiness.actions[0].title, /আজকের ১৫ মিনিটের কার্ড/);
  assert.match(readiness.actions[0].cta, /আজ খুলুন/);
  assert.match(readiness.subjects[0].confidence.label, /পরীক্ষার উত্তর/);

  const decks = Recall.buildDecks(fx.content, fx.state, '2026-12-26');
  const weak = decks.find((deck) => deck.id === 'weak');
  assert.equal(weak.title, 'দুর্বল আইটেম');
  assert.match(weak.description, /আরেকবার দেখা দরকার/);
  const banglaDeck = decks.find((deck) => deck.id === 'subject-bangla');
  assert.equal(banglaDeck.title, 'বাংলা ভাষা ও সাহিত্য');
  assert.match(banglaDeck.description, /দ্রুত যাচাই/);

  const session = Recall.buildSession(fx.content, fx.state, '2026-12-26', 'subject-bangla');
  const active = { deckId: 'subject-bangla', title: session.title, itemIds: session.itemIds, index: 0, revealed: true, complete: false, stats: { again: 0, good: 0, easy: 0 } };
  const deckHtml = Views.recallDeck({ content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: 'subject-bangla' }, recallSession: active });
  assert.match(deckHtml, /ভালো <small>1 দিন<\/small>/);
  assert.match(deckHtml, /সহজ <small>3 দিন<\/small>/);
  assert.match(deckHtml, /আবার <small>আজ<\/small>/);
  const hiddenHtml = Views.recallDeck({
    content: fx.content, state: fx.state, todayKey: '2026-12-26', params: { id: 'subject-bangla' },
    recallSession: { ...active, revealed: false }
  });
  assert.match(hiddenHtml, /উত্তর দেখান/);

  // English state keeps the original English outputs.
  const en = realFixture('en');
  assert.equal(Readiness.buildReadiness(en.content, en.state, '2026-12-26').subjects[0].tierMeta.label, 'Not started');
  assert.equal(Recall.buildDecks(en.content, en.state, '2026-12-26').find((deck) => deck.id === 'weak').title, 'Weak items');
});

test('bilingual placement and mobile-first layout rules stay wired and overflow-safe', () => {
  const css = fs.readFileSync(path.join(ROOT, 'assets', 'styles.css'), 'utf8');
  const appJs = fs.readFileSync(path.join(ROOT, 'src', 'app.js'), 'utf8');
  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

  assert.match(indexHtml, /data\/bilingual\.js/);
  assert.match(indexHtml, /src\/views\/glossary\.js/);
  assert.match(appJs, /data-action="language-toggle"/);
  assert.match(appJs, /language-toggle/);
  assert.match(appJs, /displayLanguage/);
  assert.match(appJs, /noteSettingsChanged/);
  assert.match(appJs, /document\.documentElement\.lang = bn \? 'bn' : 'en'/);
  assert.match(appJs, /glossary-search/);
  assert.match(appJs, /role === 'glossary-search'/);

  assert.match(css, /\.header-tools\s*\{/);
  assert.match(css, /\.lang-toggle\s*\{/);
  assert.match(css, /\.glossary-grid,[\s\S]*?grid-template-columns:\s*repeat\(auto-fit,\s*minmax\(240px,\s*1fr\)\)/);
  assert.match(css, /\.glossary-term,[\s\S]*?overflow-wrap:\s*anywhere;/);
  assert.match(css, /\.subject-bilingual\s*\{[\s\S]*?overflow-wrap:\s*anywhere;/);
  assert.match(css, /@media \(max-width: 760px\)\s*\{[\s\S]*?\.glossary-grid,[\s\S]*?grid-template-columns:\s*1fr;/);
  // Mobile bottom tab bar and safe-area padding remain in place.
  assert.match(css, /\.site-nav-mobile\s*\{[\s\S]*?position:\s*fixed;/);
  assert.match(css, /env\(safe-area-inset-bottom\)/);
});
