'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const Readiness = require('../src/readiness.js');
const { loadRealRaw } = require('./helpers.js');

const ROOT = path.resolve(__dirname, '..');
const SECTIONS = ['bangladesh', 'international', 'economy', 'environment', 'science-tech', 'awards-sports-culture', 'appointments'];

function realFixture() {
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  return { raw, content, state };
}

function clone(value) {
  return JSON.parse(JSON.stringify(value));
}

function caModule() {
  return Core.CurrentAffairs || require('../src/current-affairs.js');
}

function loadViews() {
  const win = {
    BCSCore: Core,
    BCSExamCore: Exam,
    BCSReadiness: Readiness,
    BCSCurrentAffairs: caModule(),
    BCSViews: {}
  };
  for (const name of ['readiness', 'recall', 'today', 'plan', 'subjects', 'current-affairs']) {
    const file = path.join(ROOT, 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

test('real current-affairs data exists, validates and is counted in content stats', () => {
  const raw = loadRealRaw();
  assert.ok(raw.currentAffairs && typeof raw.currentAffairs === 'object', 'data/current-affairs.js populates raw.currentAffairs');
  const result = Core.validateContent(raw);
  assert.deepEqual(result.errors, []);
  assert.equal(result.ok, true);
  assert.equal(result.stats.currentAffairsBriefingsPublished, 1);
  assert.equal(result.stats.currentAffairsBriefingsAwaiting, 3);
  assert.equal(result.stats.currentAffairsFacts, 15);
  assert.equal(result.stats.currentAffairsQuizQuestions, 8);
  assert.equal(result.stats.currentAffairsCircularFindings, 5);
  assert.ok(result.stats.currentAffairsSources >= 20);
  assert.ok(result.stats.currentAffairsSources === raw.currentAffairs.briefings[0].sources.length + raw.currentAffairs.circularWatch.sources.length);
});

test('published December 2026 briefing is sourced, current-through labelled and complete across all groups', () => {
  const { raw } = realFixture();
  const ca = raw.currentAffairs;
  assert.equal(ca.startMonth, '2026-12');
  assert.equal(ca.currentThrough, '2026-12-26');
  const briefing = ca.briefings.find((b) => b.month === '2026-12');
  assert.ok(briefing, '2026-12 briefing exists');
  assert.equal(briefing.status, 'published');
  assert.equal(briefing.currentThrough, '2026-12-26');
  assert.equal(briefing.accessedOn, '2026-12-26');
  assert.deepEqual(briefing.sections.map((s) => s.id), SECTIONS);
  assert.ok(briefing.sections.every((s) => s.items.length >= 1));

  const factIds = new Set();
  const sourceIds = new Set(briefing.sources.map((s) => s.id));
  let factCount = 0;
  for (const source of briefing.sources) {
    assert.ok(source.id && source.name && source.url && source.accessed && source.type, `source ${source.id} has complete metadata`);
    assert.match(source.url, /^https:\/\//, `source ${source.id} uses https`);
    assert.equal(source.accessed, '2026-12-26', `source ${source.id} accessed date`);
  }
  for (const section of briefing.sections) {
    assert.ok(SECTIONS.includes(section.id), `known section ${section.id}`);
    for (const item of section.items) {
      factCount++;
      assert.equal(factIds.has(item.id), false, `fact id ${item.id} unique`);
      factIds.add(item.id);
      assert.ok(item.text.length >= 40, `${item.id} fact is exam-useful`);
      assert.match(item.date, /^\d{4}-\d{2}-\d{2}$/, `${item.id} has a dated fact date`);
      assert.match(item.currentThrough, /^\d{4}-\d{2}-\d{2}$/, `${item.id} has current-through label`);
      assert.ok(item.date <= item.currentThrough && item.currentThrough <= briefing.currentThrough, `${item.id} date ordering`);
      assert.equal(typeof item.volatile, 'boolean', `${item.id} has volatile flag`);
      assert.ok(Array.isArray(item.sourceIds) && item.sourceIds.length >= 1, `${item.id} cites at least one source`);
      for (const id of item.sourceIds) assert.ok(sourceIds.has(id), `${item.id} references known source ${id}`);
    }
  }
  assert.equal(factCount, 15);
  assert.ok(briefing.sections.flatMap((s) => s.items).some((item) => item.volatile === true), 'volatile items are flagged');
  assert.ok(Array.isArray(briefing.relatedCardIds) && briefing.relatedCardIds.length >= 6);
  assert.ok(Array.isArray(briefing.subjectIds) && briefing.subjectIds.length >= 4);
  assert.ok(briefing.quiz.length === 8);

  const publishedText = JSON.stringify(briefing);
  assert.equal(/TBD|TODO|placeholder|lorem ipsum|coming soon|awaiting verified sources/i.test(publishedText), false, 'published briefing has no placeholder text');
  const allText = publishedText;
  for (const needle of [
    '1,879', '1,434', '445', '11 December 2026', 'Ganges', 'Doral Declaration',
    '3.5%', '9.5%', 'COP31', '1.5 trillion', 'Roman Space Telescope',
    'Navi Pillay', 'Max Verstappen', 'Thilmeeza Hussain', 'Abu Sayeed Md Kamruzzaman'
  ]) {
    assert.ok(allText.includes(needle), `published briefing includes verified fact text: ${needle}`);
  }
});

test('future months stay honest awaiting placeholders and never carry facts', () => {
  const { raw } = realFixture();
  const ca = raw.currentAffairs;
  assert.deepEqual(Object.keys(ca.futureMonths).sort(), ['2027-01', '2027-02', '2027-03']);
  for (const [month, guide] of Object.entries(ca.futureMonths)) {
    assert.match(guide.checkFrom, /^\d{4}-\d{2}-\d{2}$/, `${month} checkFrom date`);
    assert.ok(typeof guide.checkWhen === 'string' && guide.checkWhen.length > 10, `${month} checkWhen`);
    assert.ok(Array.isArray(guide.whatToCheck) && guide.whatToCheck.length >= 3, `${month} whatToCheck`);
    for (const field of ['sections', 'facts', 'items', 'quiz', 'briefing']) {
      assert.equal(Object.prototype.hasOwnProperty.call(guide, field), false, `${month} has no ${field}`);
    }
  }
  const plan = caModule().buildMonthPlan(ca, '2027-03-01');
  assert.deepEqual(plan.months.map((row) => row.month), ['2026-12', '2027-01', '2027-02', '2027-03']);
  assert.equal(plan.truncated, false);
  assert.equal(plan.months[0].status, 'published');
  assert.ok(plan.months[0].briefing);
  for (const row of plan.months.slice(1)) {
    assert.equal(row.status, 'awaiting');
    assert.equal(row.briefing, null);
    assert.ok(row.guidance);
    assert.match(row.guidance.whatToCheck.join(' '), /BPSC|official|source/i);
  }
});

test('month plan follows a later exam date dynamically and caps the list', () => {
  const { raw } = realFixture();
  const ca = raw.currentAffairs;
  const later = caModule().buildMonthPlan(ca, '2027-08-15');
  assert.deepEqual(later.months.map((row) => row.month), [
    '2026-12', '2027-01', '2027-02', '2027-03', '2027-04', '2027-05', '2027-06', '2027-07', '2027-08'
  ]);
  assert.equal(later.truncated, false);
  assert.ok(later.months.slice(3).every((row) => row.status === 'awaiting'));
  assert.ok(later.months.slice(3).every((row) => row.guidance && row.guidance.whatToCheck.length >= 1));

  const capped = caModule().buildMonthPlan(ca, '2030-12-01');
  assert.equal(capped.months.length, 18);
  assert.equal(capped.truncated, true);
  assert.equal(capped.months[0].month, '2026-12');
  assert.equal(capped.months[capped.months.length - 1].month, '2028-05');
  assert.ok(capped.months.slice(1).every((row) => row.status === 'awaiting'));

  const earlier = caModule().buildMonthPlan(ca, '2026-11-01');
  assert.deepEqual(earlier.months.map((row) => row.month), ['2026-12']);
});

test('real quiz questions are grounded, answerable and free of leaks or flawed option patterns', () => {
  const { raw } = realFixture();
  const briefing = raw.currentAffairs.briefings[0];
  const factIds = new Set(briefing.sections.flatMap((s) => s.items.map((item) => item.id)));
  const questionIds = new Set();
  const answerPositions = new Set();
  for (const question of briefing.quiz) {
    assert.equal(questionIds.has(question.id), false, `unique quiz id ${question.id}`);
    questionIds.add(question.id);
    assert.ok(question.question && question.question.length >= 20, `${question.id} stem`);
    assert.equal(question.options.length, 4, `${question.id} four options`);
    assert.equal(new Set(question.options.map((o) => o.trim().toLowerCase())).size, 4, `${question.id} distinct options`);
    assert.ok(Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 3, `${question.id} answer index`);
    answerPositions.add(question.answer);
    assert.ok(question.explanation && question.explanation.length >= 30, `${question.id} explanation`);
    assert.ok(Array.isArray(question.factIds) && question.factIds.length >= 1, `${question.id} grounded in facts`);
    for (const factId of question.factIds) assert.ok(factIds.has(factId), `${question.id} references existing fact ${factId}`);
    const correct = question.options[question.answer];
    const others = question.options.filter((_, index) => index !== question.answer);
    const correctLen = correct.length;
    const maxOther = Math.max(...others.map((o) => o.length));
    assert.equal(correctLen > maxOther, false, `${question.id} correct option is not uniquely longest`);
    const stem = question.question.toLowerCase();
    const option = correct.trim().toLowerCase();
    assert.equal(option.length >= 8 && stem.includes(option), false, `${question.id} answer text is not leaked in stem`);
    assert.equal(question.options.some((o) => /all of (the )?above|none of (the )?above/i.test(o)), false, `${question.id} no all/none above`);
    assert.equal(/TBD|TODO|placeholder/i.test(JSON.stringify(question)), false, `${question.id} no placeholder`);
  }
  assert.ok(answerPositions.size >= 3, 'quiz answer positions are varied');
});

test('circular watch records verified 52nd BCS status, official sources, checked dates and safety note', () => {
  const { raw } = realFixture();
  const watch = raw.currentAffairs.circularWatch;
  assert.equal(watch.status, 'not-yet-published');
  assert.equal(watch.checkedOn, '2026-12-26');
  assert.match(watch.statusLine, /not yet published as of 2026-12-26/i);
  assert.ok(Array.isArray(watch.findings) && watch.findings.length === 5);
  const ids = new Set(watch.findings.map((finding) => finding.id));
  for (const id of ['circular', 'exam-date', 'application-window', 'marks-syllabus', 'reported-timeline']) {
    assert.ok(ids.has(id), `finding ${id}`);
  }
  assert.ok(Array.isArray(watch.whatToWatch) && watch.whatToWatch.length >= 5);
  assert.match(watch.safetyNote, /not an official BPSC publication/i);
  assert.match(watch.safetyNote, /bpsc\.gov\.bd/i);
  const sourceIds = new Set(watch.sources.map((source) => source.id));
  assert.ok(watch.sources.some((source) => /bpsc\.gov\.bd/.test(source.url) && source.type === 'official'), 'official BPSC source');
  assert.ok(watch.sources.some((source) => /prothomalo\.com/.test(source.url)), 'reputable news source');
  for (const source of watch.sources) {
    assert.match(source.url, /^https:\/\//);
    assert.equal(source.accessed, '2026-12-26');
  }
  for (const finding of watch.findings) {
    assert.ok(finding.label && finding.detail && finding.status, `${finding.id} content`);
    assert.equal(finding.checkedOn, '2026-12-26', `${finding.id} checked date`);
    assert.ok(Array.isArray(finding.sourceIds) && finding.sourceIds.length >= 1, `${finding.id} sources`);
    for (const id of finding.sourceIds) assert.ok(sourceIds.has(id), `${finding.id} source ${id} exists`);
  }
  assert.equal(raw.meta.circularStatus, '52nd BCS general circular not yet published as of 2026-12-26');
  assert.equal(raw.meta.contentCurrentThrough, '2026-12-26');
});

test('validator rejects malformed briefing, source, quiz, card, future-month and circular data', () => {
  const cases = [
    ['source URL', (ca) => { ca.briefings[0].sources[0].url = 'not-a-url'; }, 'url'],
    ['source accessed date', (ca) => { ca.briefings[0].sources[0].accessed = '26-12-2026'; }, 'accessed'],
    ['source name', (ca) => { ca.briefings[0].sources[0].name = ''; }, 'name'],
    ['item missing currentThrough', (ca) => { delete ca.briefings[0].sections[0].items[0].currentThrough; }, 'currentThrough'],
    ['item date after currentThrough', (ca) => { ca.briefings[0].sections[0].items[0].date = '2026-12-27'; }, 'date'],
    ['item unknown source', (ca) => { ca.briefings[0].sections[0].items[0].sourceIds = ['missing-source']; }, 'source'],
    ['item missing volatile flag', (ca) => { delete ca.briefings[0].sections[0].items[0].volatile; }, 'volatile'],
    ['missing section', (ca) => { ca.briefings[0].sections = ca.briefings[0].sections.filter((s) => s.id !== 'appointments'); }, 'appointments'],
    ['unknown related card', (ca) => { ca.briefings[0].relatedCardIds.push('missing-card-99'); }, 'card'],
    ['unknown subject centre', (ca) => { ca.briefings[0].subjectIds.push('astrology'); }, 'subject'],
    ['published placeholder text', (ca) => { ca.briefings[0].sections[0].items[0].text += ' TODO verify later.'; }, 'placeholder'],
    ['quiz answer out of range', (ca) => { ca.briefings[0].quiz[0].answer = 4; }, 'answer'],
    ['quiz three options', (ca) => { ca.briefings[0].quiz[0].options.pop(); }, 'options'],
    ['quiz duplicate options', (ca) => { ca.briefings[0].quiz[0].options[1] = ca.briefings[0].quiz[0].options[0]; }, 'distinct'],
    ['quiz correct longest leak', (ca) => {
      const q = ca.briefings[0].quiz[0];
      q.options[q.answer] = `${q.options[q.answer]} with an unnecessarily long extra explanation tail`;
    }, 'longest'],
    ['quiz answer in stem', (ca) => {
      const q = ca.briefings[0].quiz[0];
      q.question = `${q.question} ${q.options[q.answer]}`;
    }, 'stem'],
    ['quiz all/none option', (ca) => { ca.briefings[0].quiz[0].options[0] = 'All of the above'; }, 'all/none'],
    ['quiz unknown fact id', (ca) => { ca.briefings[0].quiz[0].factIds = ['missing-fact']; }, 'fact'],
    ['future month carries sections', (ca) => { ca.futureMonths['2027-01'].sections = [{ id: 'bangladesh', items: [] }]; }, '2027-01'],
    ['future month carries quiz', (ca) => { ca.futureMonths['2027-02'].quiz = [{ question: 'Invented?' }]; }, '2027-02'],
    ['circular status without checked date', (ca) => { ca.circularWatch.statusLine = '52nd BCS circular not yet published'; }, 'not yet published as of'],
    ['circular unknown finding source', (ca) => { ca.circularWatch.findings[0].sourceIds = ['nope']; }, 'source'],
    ['circular safety note missing disclaimer', (ca) => { ca.circularWatch.safetyNote = 'Always check BPSC.'; }, 'not an official BPSC publication']
  ];
  for (const [label, mutate, needle] of cases) {
    const raw = loadRealRaw();
    const ca = clone(raw.currentAffairs);
    mutate(ca);
    raw.currentAffairs = ca;
    const result = Core.validateContent(raw);
    assert.equal(result.ok, false, `expected validation failure for ${label}`);
    assert.ok(
      result.errors.some((error) => error.toLowerCase().includes(needle.toLowerCase())),
      `expected ${label} error containing "${needle}", got: ${result.errors.join(' | ')}`
    );
  }
});

test('current-affairs view renders briefing, sources, quiz reveal, related links, circular watch and future placeholders', () => {
  const Views = loadViews();
  const fx = realFixture();
  const html = Views.currentAffairs({ content: fx.content, state: fx.state, todayKey: '2026-12-26', query: {}, params: {} });
  assert.match(html, /class="current-affairs-view"/);
  assert.match(html, /Current Affairs/);
  assert.match(html, /Circular Watch/);
  assert.match(html, /not yet published as of 2026-12-26/);
  assert.match(html, /Last checked/);
  assert.match(html, /not an official BPSC publication/i);
  assert.match(html, /class="circular-watch/);
  assert.match(html, /data-month="2026-12"/);
  assert.equal((html.match(/class="ca-section"/g) || []).length, 7);
  assert.equal((html.match(/class="ca-fact"/g) || []).length, 15);
  assert.match(html, /1,879 candidates/);
  assert.match(html, /accessed 26 December 2026/i);
  assert.match(html, /href="https:\/\/www\.nasa\.gov\/news-release\/nasa-releases-first-images-from-nancy-grace-roman-space-telescope\/"/);
  assert.match(html, /Volatile — recheck before exam/);
  assert.equal((html.match(/class="ca-quiz-question example-box question-block"/g) || []).length, 8);
  assert.match(html, /data-action="choose-option"/);
  assert.match(html, /data-answer-index="/);
  assert.match(html, /<details class="reveal">/);
  assert.match(html, /Show answer and explanation/);
  assert.match(html, /href="#\/card\/bd-industry-trade-01"/);
  assert.match(html, /href="#\/subjects\/international"/);
  assert.equal((html.match(/class="ca-month ca-future" data-month="2027-0[123]"/g) || []).length, 3);
  assert.equal((html.match(/Awaiting verified sources — not yet published/g) || []).length, 3);
  assert.match(html, /data-month="2027-01"/);
  assert.match(html, /What to check/);
  assert.match(html, /Check when/);
  assert.equal(/TBD|TODO|lorem ipsum/i.test(html), false);
});

test('current-affairs view follows later exam dates, caps months and escapes untrusted copy', () => {
  const Views = loadViews();
  const fx = realFixture();
  const laterState = clone(fx.state);
  laterState.settings.examDate = '2027-08-15';
  const laterHtml = Views.currentAffairs({ content: fx.content, state: laterState, todayKey: '2026-12-26', query: {}, params: {} });
  assert.match(laterHtml, /data-month="2027-08"/);
  assert.equal((laterHtml.match(/class="ca-month ca-future"/g) || []).length, 8);

  const cappedState = clone(fx.state);
  cappedState.settings.examDate = '2030-12-01';
  const cappedHtml = Views.currentAffairs({ content: fx.content, state: cappedState, todayKey: '2026-12-26', query: {}, params: {} });
  assert.equal((cappedHtml.match(/class="ca-month /g) || []).length, 18);
  assert.match(cappedHtml, /first 18 months/i);

  const xssContent = clone(fx.content);
  xssContent.currentAffairs.briefings[0].sections[0].items[0].text = '<img src=x onerror="alert(1)"> injected';
  xssContent.currentAffairs.circularWatch.findings[0].detail = '<script>bad()</script>';
  const xssHtml = Views.currentAffairs({ content: xssContent, state: fx.state, todayKey: '2026-12-26', query: {}, params: {} });
  assert.equal(xssHtml.includes('<img src=x'), false);
  assert.equal(xssHtml.includes('<script>bad()'), false);
  assert.ok(xssHtml.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
});

test('Today, Plan, Subjects, More sheet and index.html wire Current Affairs without changing Today capacity', () => {
  const Views = loadViews();
  const fx = realFixture();
  const todayKey = '2026-12-26';
  const summary = Core.getPlanSummary(fx.content, fx.state, todayKey);
  const queue = Core.buildTodayQueue(fx.content, fx.state, todayKey);

  const todayHtml = Views.today({ content: fx.content, state: fx.state, summary, todayKey });
  assert.match(todayHtml, /today-current-affairs-optional/);
  assert.match(todayHtml, /Optional · not counted in Today/);
  assert.match(todayHtml, /href="#\/current-affairs"/);
  assert.equal((todayHtml.match(/class="hero-card"/g) || []).length, 1);
  const queueAfter = Core.buildTodayQueue(fx.content, fx.state, todayKey);
  assert.deepEqual(queueAfter, queue);

  const planHtml = Views.plan({ content: fx.content, state: fx.state, todayKey, summary });
  assert.match(planHtml, /href="#\/current-affairs"/);
  assert.match(planHtml, /52nd BCS general circular not yet published as of 2026-12-26/);

  const listHtml = Views.subjectList({ content: fx.content, state: fx.state, todayKey, query: {}, params: {} });
  assert.match(listHtml, /href="#\/current-affairs"/);
  const centreHtml = Views.subjectCentre({ content: fx.content, state: fx.state, todayKey, params: { id: 'bangladesh' }, query: {} });
  assert.match(centreHtml, /href="#\/current-affairs"/);

  const indexHtml = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  const dataScript = indexHtml.indexOf('data/current-affairs.js');
  const moduleScript = indexHtml.indexOf('src/current-affairs.js');
  const coreScript = indexHtml.indexOf('src/core.js');
  const viewScript = indexHtml.indexOf('src/views/current-affairs.js');
  assert.ok(dataScript > 0 && moduleScript > 0 && viewScript > 0, 'current-affairs scripts are loaded');
  assert.ok(dataScript < coreScript && moduleScript < coreScript, 'data and validator module load before core');
  assert.ok(viewScript < indexHtml.indexOf('src/app.js'), 'view loads before app');

  const appSource = fs.readFileSync(path.join(ROOT, 'src', 'app.js'), 'utf8');
  assert.match(appSource, /first === 'current-affairs'/);
  assert.match(appSource, /href="#\/current-affairs"/);
  assert.match(appSource, /name: 'currentAffairs'/);
});
