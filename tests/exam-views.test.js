'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const { makeRaw, loadRealRaw } = require('./helpers.js');

function loadExamView() {
  const win = { BCSCore: Core, BCSExamCore: Exam, BCSViews: {} };
  for (const name of ['readiness', 'exam']) {
    const file = path.join(__dirname, '..', 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

function examFixture() {
  const raw = makeRaw();
  raw.questions = [];
  for (const subjectId of ['bangla', 'english', 'ethics', 'mental']) {
    const subject = raw.subjects.find((s) => s.id === subjectId);
    const topic = subject.chapters[0].topics[0];
    const card = topic.cards[0];
    for (let n = 1; n <= 6; n++) {
      raw.questions.push({
        id: `bank-${subjectId}-${String(n).padStart(3, '0')}`,
        subjectId,
        topicId: topic.id,
        cardId: card.id,
        patternId: card.patternId,
        q: `${subjectId} view question ${n}: choose the correct option.`,
        options: [`${subjectId} A${n}`, `${subjectId} B${n}`, `${subjectId} C${n}`, `${subjectId} D${n}`],
        answer: n % 4,
        explanation: `${subjectId} explanation ${n}: option ${'ABCD'[n % 4]} is right.`,
        sourceType: 'bcs-style',
        sourceYear: ''
      });
    }
  }
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-26');
  return { raw, content, state };
}

function withAttempt(fx) {
  const bp = Exam.buildCustomBlueprint(fx.content, { bangla: 5, ethics: 2 }).blueprint;
  const active = Exam.startExam(fx.content, fx.state, bp, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-view-1', seed: 'view'
  }).activeExam;
  const correct = active.questions.map((q) => q.answer);
  active.answers[0].selected = (correct[0] + 1) % 4;
  active.answers[1].selected = null;
  active.answers[2].selected = correct[2];
  active.answers[2].flagged = true;
  active.answers.slice(3).forEach((answer, i) => { answer.selected = correct[i + 3]; });
  const submitted = Exam.submitExam(active, fx.state, { nowIso: '2026-12-26T10:02:00.000Z', autoSubmitted: false });
  return { active, state: submitted.state, attempt: submitted.attempt };
}

test('real Exam Hall lists Full Mock 01, Full Mock 02 and curated topic tests', () => {
  const Views = loadExamView();
  const content = Core.flattenContent(loadRealRaw());
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const html = Views.examList({ content, state, query: {}, params: {} });
  assert.match(html, /Full Mock 01/);
  assert.match(html, /Full Mock 02/);
  assert.match(html, /#\/exams\/brief\/full-02/);
  assert.match(html, /Topic tests/);
  assert.match(html, /#\/exams\/brief\/topic-bangla-grammar/);
  assert.match(html, /#\/exams\/brief\/topic-geography/);
  assert.match(html, /data-full-mock="full-02"/);
  assert.match(html, /Compiled past-paper items/);
});

test('exam list shows Full Mock, subject tests, custom, resume banner and mistakes', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const html = Views.examList({ content: fx.content, state: fx.state, query: {}, params: {} });
  assert.match(html, /Exam Hall/);
  assert.match(html, /Full Mock 01/);
  assert.match(html, /#\/exams\/brief\/full-01/);
  assert.match(html, /not an official BPSC paper/);
  assert.equal(html.includes('Full Mock 02'), false, 'synthetic authored fixtures only get one full mock');
  assert.equal(html.includes('Topic tests'), false, 'synthetic fixtures have no topic tests');
  assert.match(html, /Subject tests/);
  assert.match(html, /#\/exams\/brief\/subject-bangla/);
  assert.match(html, /Custom exam/);
  assert.match(html, /#\/exams\/custom/);
  assert.match(html, /Mistake Book/);
  assert.match(html, /#\/exams\/mistakes/);
  assert.match(html, /No exam attempts yet/i);

  const active = Exam.startExam(fx.content, fx.state, Exam.buildCustomBlueprint(fx.content, { ethics: 5 }).blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-active-1', seed: 'a'
  }).activeExam;
  const resumeHtml = Views.examList({ content: fx.content, state: fx.state, query: {}, params: {}, activeExam: active });
  assert.match(resumeHtml, /Exam in progress/i);
  assert.match(resumeHtml, /Resume exam/);
  assert.match(resumeHtml, /#\/exams\/take/);
});

test('exam brief shows the section table and rules for a fixed paper', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const html = Views.examBrief({ content: fx.content, state: fx.state, params: { id: 'subject-bangla' }, query: {} });
  assert.match(html, /Bangla Language and Literature — Subject Test/);
  assert.match(html, /30 questions/);
  assert.match(html, /18 minutes/);
  assert.match(html, /Before you begin/);
  assert.match(html, /0\.5/);
  assert.match(html, /data-action="exam-start"/);
  assert.match(html, /data-blueprint-id="subject-bangla"/);
  const missing = Views.examBrief({ content: fx.content, state: fx.state, params: { id: 'nope' }, query: {} });
  assert.match(missing, /That exam is not here/);
});

test('custom exam view renders per-subject counts, duration and start form', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const html = Views.examCustom({ content: fx.content, state: fx.state, query: {} });
  assert.match(html, /data-role="exam-custom-form"/);
  assert.match(html, /name="count-bangla"/);
  assert.match(html, /name="count-english"/);
  assert.match(html, /name="durationMinutes"/);
  assert.match(html, /Custom exam/);
  assert.match(html, /id="custom-total"/);
  assert.match(html, /Start custom exam/);
});

test('exam runner renders one question, options, palette and exam action bar', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const active = Exam.startExam(fx.content, fx.state, Exam.buildCustomBlueprint(fx.content, { bangla: 5, ethics: 2 }).blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-run-1', seed: 'run'
  }).activeExam;
  Exam.updateActiveExam(active, 0, { selected: 1 });
  const html = Views.examTake({ content: fx.content, state: fx.state, activeExam: active, query: {}, params: {} });
  assert.match(html, /data-exam-take/);
  assert.match(html, /Question 1 of 7/);
  assert.match(html, /data-exam-timer/);
  assert.match(html, /Back to Exams/);
  assert.equal((html.match(/data-action="exam-select"/g) || []).length, 4);
  assert.equal((html.match(/data-action="exam-jump"/g) || []).length, 7);
  assert.match(html, /class="sheet exam-palette"/);
  assert.match(html, /data-action="exam-next"/);
  assert.match(html, /data-action="exam-prev"/);
  assert.match(html, /data-action="exam-palette-open"/);
  assert.match(html, /data-action="exam-flag"/);
  assert.match(html, /data-action="exam-submit"/);
  assert.match(html, /aria-pressed="true"/);

  const last = JSON.parse(JSON.stringify(active));
  last.currentIndex = last.questions.length - 1;
  const lastHtml = Views.examTake({ content: fx.content, state: fx.state, activeExam: last, query: {}, params: {} });
  assert.match(lastHtml, /Question 7 of 7/);
  assert.match(lastHtml, />Submit<\/button>/);

  const none = Views.examTake({ content: fx.content, state: fx.state, activeExam: null, query: {}, params: {} });
  assert.match(none, /No exam is running/);
});

test('result view shows score, sections, retry actions and filtered review', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const { state, attempt } = withAttempt(fx);
  const html = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: {} });
  assert.match(html, /att-view-1|Result/);
  assert.match(html, /Exam result/);
  assert.match(html, /Reattempt incorrect/);
  assert.match(html, /data-action="exam-reattempt-incorrect"/);
  assert.match(html, /data-action="exam-retake"/);
  assert.match(html, /Review answers/);
  assert.match(html, /data-action="exam-scroll-review"/);
  assert.equal(html.includes('href="#review"'), false, 'review scroll must not change the hash route');
  assert.equal((html.match(/class="exam-review-item/g) || []).length, 7);
  assert.match(html, /Correct answer/);
  assert.match(html, /#\/card\/bangla-card-1/);
  assert.match(html, /#\/patterns\/bangla-pat-1/);

  const wrong = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: { filter: 'wrong' } });
  assert.equal((wrong.match(/class="exam-review-item/g) || []).length, 1);
  const skipped = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: { filter: 'skipped' } });
  assert.equal((skipped.match(/class="exam-review-item/g) || []).length, 1);
  const flagged = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: { filter: 'flagged' } });
  assert.equal((flagged.match(/class="exam-review-item/g) || []).length, 1);

  const missing = Views.examResult({ content: fx.content, state, params: { id: 'att-nope' }, query: {} });
  assert.match(missing, /That exam result is not here/);
});

test('result view uses a frozen historical summary when question content changed or is missing', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const { state, attempt } = withAttempt(fx);
  const qid = attempt.answers[0].questionId;
  fx.content.questionBank.byId.get(qid).q = 'This stem was edited after the attempt.';
  const changed = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: { filter: 'wrong' } });
  assert.equal(/This stem was edited after the attempt/.test(changed), false);
  assert.match(changed, /changed since this attempt|no longer in the bank/i);
  assert.equal((changed.match(/class="exam-review-item/g) || []).length, 1);
  fx.content.questionBank.byId.delete(qid);
  const removed = Views.examResult({ content: fx.content, state, params: { id: attempt.id }, query: { filter: 'wrong' } });
  assert.match(removed, /changed since this attempt|no longer in the bank/i);
  assert.ok(removed.includes(attempt.answers[0].correctText));
});

test('mistake book lists open mistakes by subject and offers reattempt', () => {
  const Views = loadExamView();
  const fx = examFixture();
  const { state } = withAttempt(fx);
  const html = Views.mistakes({ content: fx.content, state, query: {}, params: {} });
  assert.match(html, /Mistake Book/);
  assert.match(html, /Open mistakes/);
  assert.match(html, /data-action="mistakes-reattempt"/);
  assert.match(html, /Reattempt open mistakes/);
  assert.match(html, /2 open/);
  const empty = Views.mistakes({ content: fx.content, state: fx.state, query: {}, params: {} });
  assert.match(empty, /No open mistakes yet/);
  assert.match(empty, /disabled/);
});
