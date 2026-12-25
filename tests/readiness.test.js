'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const Readiness = require('../src/readiness.js');
const { makeRaw, SUBJECT_IDS } = require('./helpers.js');

function fixture() {
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-26');
  return { raw, content, state };
}

function loadViews() {
  const win = { BCSCore: Core, BCSExamCore: Exam, BCSReadiness: Readiness, BCSViews: {} };
  for (const name of ['readiness', 'plan', 'exam', 'subjects']) {
    const file = path.join(__dirname, '..', 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

function complete(fx, cardId, result, nowIso) {
  fx.state = Core.completeCard(fx.state, fx.content, cardId, result, nowIso);
}

// Sit a custom exam for one subject with the given outcomes.
function sit(fx, subjectId, outcomes, options = {}) {
  const count = outcomes.length;
  const blueprint = Exam.buildCustomBlueprint(fx.content, { [subjectId]: count }, options.minutes).blueprint;
  const startedAt = options.startedAt || '2026-12-26T10:00:00.000Z';
  const submittedAt = options.submittedAt || '2026-12-26T10:05:00.000Z';
  const active = Exam.startExam(fx.content, fx.state, blueprint, {
    nowIso: startedAt,
    id: options.id || `att-${subjectId}-${count}-${Math.random().toString(36).slice(2, 8)}`,
    seed: options.seed || 'seed'
  }).activeExam;
  outcomes.forEach((outcome, index) => {
    const answer = active.questions[index].answer;
    if (outcome === 'correct') active.answers[index].selected = answer;
    else if (outcome === 'wrong') active.answers[index].selected = (answer + 1) % 4;
    else active.answers[index].selected = null;
    active.answers[index].timeSec = options.timePerQuestion || 30;
  });
  const submitted = Exam.submitExam(active, fx.state, { nowIso: submittedAt, autoSubmitted: false });
  assert.equal(submitted.error, undefined, submitted.error);
  fx.state = submitted.state;
  return submitted.attempt;
}

test('fresh state: every subject is Not started with no invented percentages', () => {
  const fx = fixture();
  const readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  assert.equal(readiness.subjects.length, 10);
  for (const subject of readiness.subjects) {
    assert.equal(subject.tier, 'not-started');
    assert.equal(subject.tierMeta.tone, 0);
    assert.equal(subject.cards.done, 0);
    assert.equal(subject.exam.accuracyPct, null);
    assert.equal(subject.exam.paceSecPerAnswered, null);
    assert.equal(subject.exam.trend.direction, 'insufficient');
    assert.equal(subject.confidence.level, 'none');
    assert.match(subject.confidence.label, /No exam answers yet/);
  }
  assert.equal(readiness.overall.exam.accuracyPct, null);
  assert.equal(readiness.overall.confidence.level, 'none');
  assert.ok(readiness.actions.length >= 2 && readiness.actions.length <= 3);
  assert.equal(readiness.actions[0].href, '#/today');
  assert.equal(new Set(readiness.actions.map((action) => action.id)).size, readiness.actions.length);
});

test('card progress, shaky cards and due reviews drive tiers honestly', () => {
  const fx = fixture();
  // One shaky card is due two days later.
  complete(fx, 'bangla-card-1', 'shaky', '2026-12-20T09:00:00.000Z');
  let readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-21');
  let bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.cards.done, 1);
  assert.equal(bangla.cards.needsPass, 1);
  assert.equal(bangla.cards.due, 0, 'not due before its review date');
  assert.equal(bangla.tier, 'needs-attention', 'a fully shaky started subject asks for attention');
  assert.equal(bangla.tierMeta.tone, 1);

  readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-22');
  bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.cards.due, 1, 'due on the review date');
  assert.equal(readiness.overall.cards.due, 1);
  assert.equal(readiness.actions[0].id, 'due-reviews');
  assert.match(readiness.actions[0].title, /Clear 1 due review/);
  assert.equal(readiness.actions[0].href, '#/today');

  // A review recorded as solid clears the shaky status.
  fx.state = Core.recordReview(fx.state, fx.content, 'bangla-card-1', 'solid', '2026-12-22T12:00:00.000Z');
  readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-22');
  bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.cards.solid, 1);
  assert.equal(bangla.cards.needsPass, 0);
  assert.equal(bangla.cards.due, 0);
  assert.equal(bangla.recalls.reviews, 1);
  assert.equal(bangla.recalls.solid, 1);
  assert.equal(bangla.recalls.lastReviewedAt, '2026-12-22T12:00:00.000Z');
  assert.equal(readiness.overall.cards.due, 0);
});

test('exam accuracy, pace and trend show their sample size and thresholds', () => {
  const fx = fixture();
  complete(fx, 'bangla-card-1', 'solid', '2026-12-26T08:00:00.000Z');

  // 5 answers: 4 correct, 1 wrong -> 80%, early signal, one attempt -> no trend.
  sit(fx, 'bangla', ['correct', 'correct', 'correct', 'correct', 'wrong'], {
    id: 'att-bangla-a', timePerQuestion: 40, startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:05:00.000Z'
  });
  let readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  let bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.exam.answered, 5);
  assert.equal(bangla.exam.accuracyPct, 80);
  assert.equal(bangla.exam.paceSecPerAnswered, 40);
  assert.equal(bangla.exam.targetSecPerQuestion, 36);
  assert.equal(bangla.exam.trend.direction, 'insufficient');
  assert.match(bangla.exam.trend.label, /Only one attempt/);
  assert.equal(bangla.confidence.level, 'low');
  assert.match(bangla.confidence.label, /Early signal · only 5 exam answers/);
  assert.equal(bangla.tier, 'steady');

  // 5 more answers: 1 correct, 4 wrong -> 20% on the second attempt -> down trend; low accuracy drags the tier.
  sit(fx, 'bangla', ['correct', 'wrong', 'wrong', 'wrong', 'wrong'], {
    id: 'att-bangla-b', timePerQuestion: 20, startedAt: '2026-12-26T11:00:00.000Z', submittedAt: '2026-12-26T11:05:00.000Z'
  });
  readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.exam.answered, 10);
  assert.equal(bangla.exam.accuracyPct, 50);
  assert.equal(bangla.exam.paceSecPerAnswered, 30);
  assert.equal(bangla.exam.trend.direction, 'down');
  assert.equal(bangla.exam.trend.deltaPts, -60);
  assert.match(bangla.exam.trend.label, /Down 60 pts vs previous attempt \(2 attempts/);
  assert.equal(bangla.confidence.level, 'medium');
  assert.match(bangla.confidence.label, /Building picture · 10 exam answers/);
  assert.equal(bangla.tier, 'needs-attention');
  assert.equal(bangla.exam.attempts, 2);
  assert.equal(bangla.exam.recent.length, 2);
  assert.equal(bangla.openMistakes, 5);

  // Third attempt: 10/10 correct -> 15/20 cumulative (75%), trend up from 20%, still medium sample.
  sit(fx, 'bangla', ['correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct'], {
    id: 'att-bangla-c', timePerQuestion: 36, startedAt: '2026-12-26T12:00:00.000Z', submittedAt: '2026-12-26T12:08:00.000Z'
  });
  readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.exam.answered, 20, 'the previous 10 plus 10 new');
  assert.equal(readiness.overall.exam.answered, 20);
  assert.equal(bangla.exam.accuracyPct, 75);
  assert.equal(bangla.exam.trend.direction, 'up');
  assert.equal(bangla.exam.trend.deltaPts, 80);
  assert.equal(bangla.confidence.level, 'medium');
  assert.equal(bangla.tier, 'well-practised');

  // One more 10-question attempt gives 30 answers overall -> larger sample wording.
  sit(fx, 'bangla', ['correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct', 'correct'], {
    id: 'att-bangla-d', timePerQuestion: 36, startedAt: '2026-12-26T13:00:00.000Z', submittedAt: '2026-12-26T13:08:00.000Z'
  });
  readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  bangla = readiness.subjects.find((subject) => subject.subjectId === 'bangla');
  assert.equal(bangla.exam.answered, 30);
  assert.equal(bangla.confidence.level, 'higher');
  assert.match(bangla.confidence.label, /Larger sample · 30 exam answers/);
  assert.equal(bangla.tier, 'well-practised');
  assert.equal(bangla.exam.trend.direction, 'steady');
});

test('a fully answered subject with 75%+ accuracy is Well practised, not before', () => {
  const fx = fixture();
  complete(fx, 'ethics-card-1', 'solid', '2026-12-26T08:00:00.000Z');
  sit(fx, 'ethics', Array(10).fill('correct'), {
    id: 'att-ethics-a', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:06:00.000Z'
  });
  let stat = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'ethics');
  assert.equal(stat.cards.done, 1);
  assert.equal(stat.cards.ready, 1);
  assert.equal(stat.exam.accuracyPct, 100);
  assert.equal(stat.tier, 'well-practised');
  assert.equal(stat.tierMeta.tone, 4);

  // Shaky fraction too high for Well practised.
  const fx2 = fixture();
  for (const id of SUBJECT_IDS) {
    const cardId = `${id}-card-1`;
    complete(fx2, cardId, id === 'ethics' ? 'shaky' : 'solid', '2026-12-26T08:00:00.000Z');
  }
  sit(fx2, 'ethics', Array(10).fill('correct'), {
    id: 'att-ethics-b', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:06:00.000Z'
  });
  stat = Readiness.getSubjectReadiness(fx2.content, fx2.state, '2026-12-26', 'ethics');
  assert.equal(stat.tier, 'needs-attention', 'a fully shaky subject asks for another pass even when the exam sample is 100%');
});

test('tiers follow transparent rules for not-started, started, needs-attention, steady and well-practised', () => {
  const fx = fixture();
  // Started: one exam attempt but no cards yet, accuracy >= 60%.
  sit(fx, 'math', ['correct', 'correct', 'correct', 'correct', 'wrong'], {
    id: 'att-math-a', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:04:00.000Z'
  });
  let math = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'math');
  assert.equal(math.tier, 'started');
  assert.equal(math.tierMeta.tone, 2);

  // Low accuracy (5 answered, 40%) -> needs attention.
  const fx2 = fixture();
  sit(fx2, 'math', ['correct', 'correct', 'wrong', 'wrong', 'wrong'], {
    id: 'att-math-b', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:04:00.000Z'
  });
  math = Readiness.getSubjectReadiness(fx2.content, fx2.state, '2026-12-26', 'math');
  assert.equal(math.exam.accuracyPct, 40);
  assert.equal(math.tier, 'needs-attention');
  assert.equal(math.tierMeta.tone, 1);
});

test('next best actions prioritise due reviews, open mistakes, weak subjects and untested subjects', () => {
  const fx = fixture();
  // Complete two cards; sit a low-accuracy exam in bangla -> mistakes + weak subject.
  complete(fx, 'bangla-card-1', 'solid', '2026-12-26T08:00:00.000Z');
  complete(fx, 'english-card-1', 'shaky', '2026-12-20T08:00:00.000Z');
  sit(fx, 'bangla', ['correct', 'wrong', 'wrong', 'wrong', 'wrong'], {
    id: 'att-actions-a', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:04:00.000Z'
  });
  const readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  const ids = readiness.actions.map((action) => action.id);
  assert.ok(ids.includes('due-reviews'), 'due review is offered first');
  assert.equal(ids[0], 'due-reviews');
  assert.ok(ids.includes('open-mistakes'), 'open mistakes are offered');
  assert.equal(readiness.actions.length, 3);
  for (const action of readiness.actions) {
    assert.ok(action.title && action.reason && action.href && action.cta, 'action is complete');
    assert.ok(action.href.startsWith('#/'), 'action links inside the app');
  }

  // Subject-specific next actions.
  const english = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'english');
  assert.equal(english.nextAction.id, 'due-english');
  const bangla = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'bangla');
  assert.equal(bangla.nextAction.id, 'mistakes-bangla');
  const science = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'science');
  assert.equal(science.nextAction.id, 'card-science');
  assert.match(science.nextAction.href, /^#\/card\//);
  assert.equal(Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'nope'), null);

  // Once the card is done and no test exists, the subject action suggests the subject test.
  complete(fx, 'science-card-1', 'solid', '2026-12-26T09:00:00.000Z');
  const scienceDone = Readiness.getSubjectReadiness(fx.content, fx.state, '2026-12-26', 'science');
  assert.equal(scienceDone.nextAction.id, 'test-science');
  assert.equal(scienceDone.nextAction.href, '#/exams/brief/subject-science');
});

test('all-cards-done state offers the full mock and keeps 2-3 actions', () => {
  const fx = fixture();
  for (const id of SUBJECT_IDS) complete(fx, `${id}-card-1`, 'solid', '2026-12-26T08:00:00.000Z');
  const readiness = Readiness.buildReadiness(fx.content, fx.state, '2026-12-26');
  assert.equal(readiness.overall.cards.done, 10);
  assert.equal(readiness.overall.cards.donePct, 100);
  const ids = readiness.actions.map((action) => action.id);
  assert.ok(ids.includes('first-exam') || ids.includes('first-full-mock') || ids.includes('test-'));
  assert.ok(readiness.actions.length >= 2 && readiness.actions.length <= 3);
  assert.equal(new Set(readiness.actions.map((action) => action.href)).size, readiness.actions.length, 'no duplicate destinations');
});

test('readiness view renders heatmap, sample wording, actions and honest limits without forecast language', () => {
  const Views = loadViews();
  const fx = fixture();
  complete(fx, 'bangla-card-1', 'solid', '2026-12-26T08:00:00.000Z');
  sit(fx, 'bangla', ['correct', 'correct', 'wrong', 'wrong', 'wrong'], {
    id: 'att-view-a', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:04:00.000Z'
  });
  const html = Views.readiness({ content: fx.content, state: fx.state, todayKey: '2026-12-26' });
  assert.match(html, /Readiness Dashboard/);
  assert.match(html, /What your own work says so far/);
  assert.equal((html.match(/class="heat-cell /g) || []).length, 10);
  assert.match(html, /data-tier="needs-attention"/);
  assert.match(html, /No exam answers yet/);
  assert.match(html, /40% from 5 answers/);
  assert.match(html, /6 s faster than the 36-second target/);
  assert.match(html, /Early signal · only 5 exam answers/);
  assert.match(html, /Do this next/);
  assert.match(html, /What the colours mean/);
  assert.match(html, /does not forecast your result/);
  assert.match(html, /href="#\/subjects\/bangla"/);
  assert.match(html, /href="#\/exams\/mistakes"/);
  assert.equal(/percentile|predicted|probability|chance of|likely to pass|pass rate|guaranteed/i.test(html), false, 'no fake forecast wording');
  assert.equal(/<script/i.test(html), false);
});

test('Plan, Exam Hall, Subject list and Subject centre surface readiness and next actions', () => {
  const Views = loadViews();
  const fx = fixture();
  complete(fx, 'bangla-card-1', 'solid', '2026-12-26T08:00:00.000Z');
  sit(fx, 'bangla', ['correct', 'correct', 'wrong', 'wrong', 'wrong'], {
    id: 'att-integrate-a', startedAt: '2026-12-26T10:00:00.000Z', submittedAt: '2026-12-26T10:04:00.000Z'
  });
  const todayKey = '2026-12-26';
  const summary = Core.getPlanSummary(fx.content, fx.state, todayKey);

  const planHtml = Views.plan({ content: fx.content, state: fx.state, todayKey, summary });
  assert.match(planHtml, /Where your own work stands/);
  assert.match(planHtml, /href="#\/readiness"/);
  assert.match(planHtml, /class="heatmap heatmap-compact"/);
  assert.match(planHtml, /Next best actions/);
  assert.equal((planHtml.match(/class="heat-cell /g) || []).length, 10);

  const examHtml = Views.examList({ content: fx.content, state: fx.state, todayKey, query: {}, params: {} });
  assert.match(examHtml, /Next best step from your practice/);
  assert.match(examHtml, /href="#\/readiness"/);
  assert.match(examHtml, /class="next-actions"/);

  const listHtml = Views.subjectList({ content: fx.content, state: fx.state, todayKey, query: {}, params: {} });
  assert.match(listHtml, /No exam answers yet/);
  assert.match(listHtml, /tier-pill tier-1/);

  const centreHtml = Views.subjectCentre({ content: fx.content, state: fx.state, todayKey, params: { id: 'bangla' }, query: {} });
  assert.match(centreHtml, /subject-readiness/);
  assert.match(centreHtml, /Exam accuracy:/);
  assert.match(centreHtml, /40% from 5 answers/);
  assert.match(centreHtml, /Trend:/);
  assert.match(centreHtml, /next best action/i);
  assert.match(centreHtml, /href="#\/readiness"/);
  assert.match(centreHtml, /Mistake Book/);
});
