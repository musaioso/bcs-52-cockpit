'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const { makeRaw, loadRealRaw, SUBJECT_IDS, SUBJECT_MARKS } = require('./helpers.js');

function authoredQuestion(subjectId, n, { topicId, cardId, patternId, id }) {
  return {
    id: id || `bank-${subjectId}-${String(n).padStart(3, '0')}`,
    subjectId,
    topicId,
    cardId,
    patternId,
    q: `${subjectId} authored question ${n}: choose the correct option.`,
    options: [`${subjectId} A${n}`, `${subjectId} B${n}`, `${subjectId} C${n}`, `${subjectId} D${n}`],
    answer: n % 4,
    explanation: `Option ${'ABCD'[n % 4]} is the verified answer for authored question ${n}.`,
    sourceType: 'bcs-style',
    sourceYear: ''
  };
}

function addAuthored(raw, subjectId, count, start = 1) {
  raw.questions = Array.isArray(raw.questions) ? raw.questions : [];
  const subject = raw.subjects.find((s) => s.id === subjectId);
  const chapter = subject.chapters[0];
  const topic = chapter.topics[0];
  const card = topic.cards[0];
  const existing = raw.questions.filter((q) => q.subjectId === subjectId).length;
  for (let i = 0; i < count; i++) {
    raw.questions.push(authoredQuestion(subjectId, start + i, {
      id: `bank-${subjectId}-${String(existing + i + 1).padStart(3, '0')}`,
      topicId: topic.id,
      cardId: card.id,
      patternId: card.patternId
    }));
  }
  return raw;
}

function contentFor(raw) {
  return Core.flattenContent(raw);
}

function clock(iso) {
  return iso;
}

test('real exam bank contains only 400 compiled past-paper questions at exam quality', () => {
  const raw = loadRealRaw();
  const content = contentFor(raw);
  const bank = content.questionBank;
  assert.equal(bank.list.length, 400);
  assert.equal(new Set(bank.list.map((q) => q.id)).size, 400);
  for (const subjectId of SUBJECT_IDS) {
    assert.equal(bank.bySubject[subjectId].length, SUBJECT_MARKS[subjectId] * 2, subjectId);
  }
  assert.ok(bank.list.every((q) => /^exam-(50|47|46|45)-\d{3}$/.test(q.id)));
  assert.equal(bank.list.filter((q) => q.id.startsWith('exam-46-')).length, 147, '46th items selected');
  assert.equal(bank.list.filter((q) => q.id.startsWith('exam-45-')).length, 53, '45th items selected');
  for (const prefix of ['exam-46-', 'exam-45-']) {
    const item = bank.list.find((q) => q.id.startsWith(prefix));
    assert.equal(item.sourceType, 'compiled-bcs');
    assert.match(item.sourceRef, /^BD3-(46|45) #\d+$/);
    assert.ok(item.sourceYear.includes(prefix === 'exam-46-' ? '46th' : '45th'));
    assert.equal(item.currentThrough, '2026-12-26');
  }
  assert.ok(bank.list.every((q) => q.origin === 'compiled-bank' && q.sourceType === 'compiled-bcs'));
  assert.ok(bank.list.every((q) => q.sourceUrl && q.sourceRef && q.sourceYear && q.explanation));
  assert.equal(bank.list.some((q) => q.id.startsWith('card:')), false, 'lesson drills are never in the exam bank');
  for (const q of bank.list) {
    const n = String(q.q).toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]+/g, ' ').trim();
    const correct = String(q.options[q.answer]).toLowerCase().replace(/[^a-z0-9\u0980-\u09FF]+/g, ' ').trim();
    assert.equal(correct.length >= 4 && n.includes(correct), false, `${q.id} leaks its answer text in the stem`);
    const lens = q.options.map((option) => option.length);
    const maxOther = Math.max(...lens.filter((_, i) => i !== q.answer));
    assert.equal(lens[q.answer] > maxOther, false, `${q.id} has the uniquely longest correct option`);
    assert.equal(q.options.some((option) => /all of (the )?above|none of (the )?above/i.test(option)), false, `${q.id} uses all/none above`);
    assert.equal(new RegExp('\u099A\u09BF\u09A4\u09CD\u09B0|\\b(figure|diagram|graph)\\b', 'i').test(q.q), false, `${q.id} depends on a figure`);
  }
  assert.equal(content.questionBank.bySubject.bangla.length, 60);
  assert.equal(content.questionBank.bySubject.math.length, 40);
  assert.equal(content.topicTests.length, 16, 'curated topic tests load');
});

test('topic tests are valid, explicit and reject malformed definitions', () => {
  const raw = loadRealRaw();
  const content = contentFor(raw);
  assert.equal(content.topicTests.length, 16);
  for (const test of content.topicTests) {
    assert.match(test.id, /^topic-[a-z0-9-]+$/);
    assert.ok(Array.isArray(test.questionIds) && test.questionIds.length >= 5);
    for (const qid of test.questionIds) {
      const question = content.questionBank.byId.get(qid);
      assert.ok(question, `${test.id} question exists`);
      assert.equal(question.subjectId, test.subjectId, `${test.id} subject match`);
    }
  }
  const badRaw = loadRealRaw();
  badRaw.topicTests = [
    { ...badRaw.topicTests[0], id: 'bad-id' },
    { ...badRaw.topicTests[0], questionIds: ['missing-question', ...badRaw.topicTests[0].questionIds.slice(1)] },
    { ...badRaw.topicTests[0], id: 'topic-wrong-subject', subjectId: 'english' }
  ];
  const result = Core.validateContent(badRaw);
  assert.equal(result.ok, false);
  const errors = result.errors.join('\n');
  assert.match(errors, /topic-<slug>/);
  assert.match(errors, /unknown question "missing-question"/);
  assert.match(errors, /question from another subject|subjectId/);
});

test('legacy example cards and authored raw.questions are normalised', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 1);
  const content = contentFor(raw);
  const bank = content.questionBank;
  assert.equal(bank.list.length, 201);
  assert.equal(bank.byId.has('card:bangla-card-1:example'), false, 'legacy card examples are not exam questions');
  const newest = raw.questions[raw.questions.length - 1];
  const authored = bank.byId.get(newest.id);
  assert.ok(authored);
  assert.equal(authored.origin, 'authored-bank');
  assert.equal(authored.subjectId, 'bangla');
  assert.equal(authored.q, 'bangla authored question 1: choose the correct option.');
  const result = Core.validateContent(raw);
  assert.equal(result.stats.questionsAuthored, 201);
  assert.equal(result.stats.questionsTotal, 201);
  assert.equal(result.stats.questionsCompiled, 0);
  assert.deepEqual(result.errors, []);
});

test('bank validation rejects invalid authored questions', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 2);
  raw.questions[0].id = 'not-prefixed';
  raw.questions[1].cardId = 'unknown-card';
  raw.questions[1].options = ['only', 'three', 'options'];
  raw.questions.push({ ...raw.questions[0], id: 'bank-bangla-003', answer: 9 });
  const result = Core.validateContent(raw);
  assert.ok(result.errors.some((error) => /bank-bangla|authored|question/i.test(error)));
  assert.ok(result.errors.some((error) => /unknown-card/.test(error)));
  assert.ok(result.errors.some((error) => /options/.test(error)));
});

test('real blueprints derive from meta marks and format', () => {
  const content = contentFor(loadRealRaw());
  const blueprints = Exam.getExamBlueprints(content);
  assert.equal(blueprints.length, 28, '2 full mocks + 10 subject tests + 16 topic tests');
  assert.equal(blueprints.filter((b) => b.kind === 'full').length, 2);
  assert.equal(blueprints.filter((b) => b.kind === 'subject').length, 10);
  assert.equal(blueprints.filter((b) => b.kind === 'topic').length, 16);
  const full02 = Exam.getExamBlueprint(content, 'full-02');
  assert.equal(full02.kind, 'full');
  assert.equal(full02.totalQuestions, 200);
  assert.equal(full02.durationSec, 7200);
  assert.deepEqual(full02.paperPrefixes, ['BD3-46', 'BD3-45']);
  assert.equal(full02.sections.reduce((sum, section) => sum + section.count, 0), 200);
  const full = Exam.getExamBlueprint(content, 'full-01');
  assert.deepEqual(full.paperPrefixes, ['BD3-50', 'BD3-47']);
  assert.equal(full.totalQuestions, 200);
  assert.equal(full.durationSec, 7200);
  assert.equal(full.maxScore, 200);
  assert.equal(full.negativePerWrong, 0.5);
  assert.equal(full.sections.length, 10);
  assert.equal(full.sections.reduce((sum, section) => sum + section.count, 0), 200);
  for (const section of full.sections) {
    assert.equal(section.count, SUBJECT_MARKS[section.subjectId]);
  }
  for (const subjectId of SUBJECT_IDS) {
    const subjectTest = Exam.getExamBlueprint(content, `subject-${subjectId}`);
    assert.equal(subjectTest.kind, 'subject');
    assert.equal(subjectTest.totalQuestions, SUBJECT_MARKS[subjectId]);
    assert.equal(subjectTest.durationSec, Math.round(SUBJECT_MARKS[subjectId] * 36));
    assert.equal(subjectTest.sections[0].subjectId, subjectId);
  }
  assert.equal(Exam.getExamBlueprint(content, 'missing'), null);
});

test('custom and mistake blueprints validate counts, duration and subject grouping', () => {
  const content = contentFor(loadRealRaw());
  const ok = Exam.buildCustomBlueprint(content, { bangla: 10, english: 15 });
  assert.equal(ok.ok, true);
  assert.equal(ok.blueprint.totalQuestions, 25);
  assert.equal(ok.blueprint.durationSec, 15 * 60);
  assert.deepEqual(ok.blueprint.sections.map((s) => [s.subjectId, s.count]), [['bangla', 10], ['english', 15]]);
  const customTime = Exam.buildCustomBlueprint(content, { ethics: 5 }, 12);
  assert.equal(customTime.ok, true);
  assert.equal(customTime.blueprint.durationSec, 720);
  assert.equal(Exam.buildCustomBlueprint(content, { bangla: 1 }).ok, false);
  assert.equal(Exam.buildCustomBlueprint(content, { bangla: 999 }).ok, false);
  assert.equal(Exam.buildCustomBlueprint(content, {}).ok, false);
  assert.equal(Exam.buildCustomBlueprint(content, { bangla: 10 }, 0).ok, false);

  const ids = ['bangla-x-1', 'ethics-x-1', 'bangla-x-2', 'english-x-1'].map((id) => {
    const found = content.questionBank.list.find((q) => q.subjectId === id.split('-')[0] && !idsUsed.has(q.id));
    idsUsed.add(found.id);
    return found.id;
  });
  const mistake = Exam.buildMistakeBlueprint(content, ids);
  assert.equal(mistake.ok, true);
  assert.deepEqual(mistake.blueprint.sections.map((s) => s.subjectId), ['bangla', 'english', 'ethics']);
  assert.deepEqual(mistake.blueprint.sections.map((s) => s.questionIds.length), [2, 1, 1]);
  assert.equal(mistake.blueprint.totalQuestions, 4);
  assert.equal(mistake.blueprint.durationSec, 3 * 60);
});
const idsUsed = new Set();

test('selection fills Full Mock deterministically with no duplicate questions', () => {
  const content = contentFor(loadRealRaw());
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const full = Exam.getExamBlueprint(content, 'full-01');
  const first = Exam.selectExamQuestions(content, full, state, 'seed-a');
  assert.equal(first.ok, true);
  assert.equal(first.questionIds.length, 200);
  assert.equal(new Set(first.questionIds).size, 200);
  for (const section of full.sections) {
    const count = first.questionIds.filter((id) => content.questionBank.byId.get(id).subjectId === section.subjectId).length;
    assert.equal(count, section.count);
    assert.ok(first.questionIds.filter((id) => content.questionBank.byId.get(id).subjectId === section.subjectId)
      .every((id) => content.questionBank.byId.get(id).answer >= 0));
  }
  const second = Exam.selectExamQuestions(content, full, state, 'seed-a');
  assert.deepEqual(second.questionIds, first.questionIds);
  const other = Exam.selectExamQuestions(content, full, state, 'seed-b');
  assert.notDeepEqual(other.questionIds, first.questionIds);

  const full02 = Exam.getExamBlueprint(content, 'full-02');
  const secondForm = Exam.selectExamQuestions(content, full02, state, 'seed-a');
  assert.equal(secondForm.ok, true);
  assert.equal(secondForm.questionIds.length, 200);
  assert.equal(new Set(secondForm.questionIds).size, 200);
  assert.equal(secondForm.questionIds.some((id) => first.questionIds.includes(id)), false, 'Full Mock 02 shares no questions with Full Mock 01');
  for (const id of secondForm.questionIds) {
    assert.match(content.questionBank.byId.get(id).sourceRef, /^BD3-(46|45) /);
  }
  const topicBp = Exam.getExamBlueprint(content, 'topic-bangla-grammar');
  const topicPick = Exam.selectExamQuestions(content, topicBp, state, 'seed-a');
  assert.equal(topicPick.ok, true);
  assert.deepEqual(topicPick.questionIds, content.topicTests.find((t) => t.id === 'topic-bangla-grammar').questionIds);
  assert.equal(topicBp.kind, 'topic');
  assert.equal(topicBp.sections[0].questionIds.length, 8);
  const topicActive = Exam.startExam(content, state, topicBp, { nowIso: '2026-12-26T10:00:00.000Z', id: 'att-topic-1' });
  assert.equal(topicActive.ok, true);
  assert.equal(topicActive.activeExam.kind, 'topic');
});

test('selection prefers unseen questions and fails cleanly when the pool is short', () => {
  const raw = addAuthored(makeRaw(), 'english', 90);
  const content = contentFor(raw);
  assert.equal(Exam.getExamPoolCounts(content).english, 120);
  const subjectTest = Exam.getExamBlueprint(content, 'subject-english');
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const fresh = Exam.selectExamQuestions(content, subjectTest, state, 'seen-test');
  const first30 = fresh.questionIds.slice(0, 30);
  const seenState = { examAttempts: [{ answers: first30.map((questionId) => ({ questionId })) }] };
  const later = Exam.selectExamQuestions(content, subjectTest, seenState, 'seen-test');
  assert.equal(later.ok, true);
  assert.equal(later.questionIds.length, 30);
  assert.equal(later.questionIds.some((id) => first30.includes(id)), false);

  const tooBig = { id: 'custom', kind: 'custom', title: 'Too big', durationSec: 600, negativePerWrong: 0.5,
    maxScore: 200, totalQuestions: 200, sections: [{ subjectId: 'ethics', title: 'Ethics', count: 200 }] };
  const failed = Exam.selectExamQuestions(content, tooBig, state, 'x');
  assert.equal(failed.ok, false);
  assert.match(failed.error, /enough/i);
});

test('selection exhausts every unseen question before reusing any seen one', () => {
  const raw = addAuthored(makeRaw(), 'english', 150);
  const content = contentFor(raw);
  assert.equal(Exam.getExamPoolCounts(content).english, 180);
  const subjectTest = Exam.getExamBlueprint(content, 'subject-english');
  let state = { examAttempts: [] };
  const seen = new Set();
  for (let round = 0; round < 5; round++) {
    const picked = Exam.selectExamQuestions(content, subjectTest, state, `unseen-round-${round}`);
    assert.equal(picked.ok, true);
    assert.equal(picked.questionIds.length, 30);
    assert.equal(picked.questionIds.some((id) => seen.has(id)), false, `round ${round + 1} reuses a seen question while unseen ones remain`);
    picked.questionIds.forEach((id) => seen.add(id));
    state.examAttempts.push({ answers: picked.questionIds.map((questionId) => ({ questionId })) });
  }
  assert.equal(seen.size, 150);
  const sixth = Exam.selectExamQuestions(content, subjectTest, state, 'unseen-round-5');
  assert.equal(sixth.ok, true);
  assert.equal(sixth.questionIds.length, 30);
  assert.equal(sixth.questionIds.some((id) => seen.has(id)), false, 'sixth round must use the 30 remaining unseen English questions');
});

test('selection seed is deterministic for a blueprint and attempt history', () => {
  const content = contentFor(loadRealRaw());
  const full = Exam.getExamBlueprint(content, 'full-01');
  const empty = { examAttempts: [] };
  const seedA = Exam.selectionSeed(full, empty);
  const seedB = Exam.selectionSeed(full, { examAttempts: [] });
  assert.equal(seedA, seedB);
  const first = Exam.selectExamQuestions(content, full, empty, seedA);
  const second = Exam.selectExamQuestions(content, full, empty, seedB);
  assert.deepEqual(second.questionIds, first.questionIds, 'same bank/history/blueprint yields the same paper');
  const after = { examAttempts: [{ id: 'att-1', answers: first.questionIds.slice(0, 20).map((questionId) => ({ questionId })) }] };
  assert.notEqual(Exam.selectionSeed(full, after), seedA, 'new attempt history changes the seed');
});

test('content validation fails when a subject pool is below its exam marks quota', () => {
  const raw = makeRaw();
  const ethicsAuthored = raw.questions.filter((q) => q.subjectId === 'ethics');
  const keepAuthored = raw.meta.marks.ethics - 1;
  for (const remove of ethicsAuthored.slice(keepAuthored)) {
    raw.questions.splice(raw.questions.indexOf(remove), 1);
  }
  const result = Core.validateContent(raw);
  assert.equal(result.ok, false);
  assert.equal(result.stats.questionsBySubject.ethics, raw.meta.marks.ethics - 1);
  assert.ok(result.errors.some((error) => /ethics/i.test(error) && /at least 15|quota|needed/i.test(error)), result.errors.join('\n'));
});

test('a full mock from the compiled bank can be sanitised and resumed after reload', () => {
  const content = contentFor(loadRealRaw());
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const full = Exam.getExamBlueprint(content, 'full-01');
  const started = Exam.startExam(content, state, full, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-real-resume', seed: 'real'
  });
  assert.equal(started.ok, true);
  assert.equal(started.activeExam.questions.length, 200);
  assert.ok(started.activeExam.questions.every((q) => q.sourceType === 'compiled-bcs' && q.sourceRef));
  const resumed = Exam.sanitizeActiveExam(JSON.parse(JSON.stringify(started.activeExam)));
  assert.ok(resumed, 'compiled questions with no card/topic link stay resumable');
  assert.equal(resumed.id, 'att-real-resume');
});

test('starting an exam freezes questions and handles answer, flag and time updates', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  const started = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-test-1', seed: 'seed-1'
  });
  assert.equal(started.ok, true);
  const active = started.activeExam;
  assert.equal(active.questions.length, 5);
  assert.equal(active.deadlineAt, '2026-12-26T10:03:00.000Z');
  assert.equal(Exam.remainingSeconds(active, Date.parse('2026-12-26T10:00:30.000Z')), 150);
  assert.equal(Exam.isExamExpired(active, Date.parse('2026-12-26T10:03:00.000Z')), true);
  assert.equal(Exam.updateActiveExam(active, 0, { selected: 2, flagged: true }), true);
  assert.equal(Exam.updateActiveExam(active, 0, { selected: 4 }), false);
  assert.equal(Exam.updateActiveExam(active, 0, { timeSec: 9 }), true);
  Exam.updateActiveExam(active, 0, { timeSec: 12 });
  assert.equal(active.answers[0].selected, 2);
  assert.equal(active.answers[0].flagged, true);
  assert.equal(active.answers[0].timeSec, 12);

  const originalStem = active.questions[0].q;
  content.questionBank.byId.get(active.questions[0].id).q = 'EDITED IN BANK';
  assert.equal(active.questions[0].q, originalStem);

  const roundTrip = Exam.sanitizeActiveExam(JSON.parse(JSON.stringify(active)));
  assert.ok(roundTrip);
  assert.equal(roundTrip.id, 'att-test-1');
  const corrupt = JSON.parse(JSON.stringify(active));
  corrupt.questions.pop();
  assert.equal(Exam.sanitizeActiveExam(corrupt), null);
  assert.equal(Exam.sanitizeActiveExam(null), null);
});

test('scoring applies negative marking, unanswered and section totals', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  const active = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-score-1', seed: 'score'
  }).activeExam;
  const correct = active.questions.map((question) => question.answer);
  const wrong = correct.map((answer) => (answer + 1) % 4);
  active.answers[0].selected = correct[0]; // correct
  active.answers[1].selected = wrong[1]; // wrong
  active.answers[2].selected = wrong[2]; // wrong
  active.answers[3].selected = null; // unanswered
  active.answers[4].selected = correct[4]; // correct
  const submitted = Exam.submitExam(active, state, { nowIso: '2026-12-26T10:01:30.000Z', autoSubmitted: false });
  assert.equal(submitted.error, undefined);
  const attempt = submitted.attempt;
  assert.equal(attempt.result.total, 5);
  assert.equal(attempt.result.correct, 2);
  assert.equal(attempt.result.wrong, 2);
  assert.equal(attempt.result.unanswered, 1);
  assert.equal(attempt.result.score, 1);
  assert.equal(attempt.result.maxScore, 5);
  assert.equal(attempt.result.accuracy, 0.5);
  assert.equal(attempt.result.sections[0].score, 1);
  assert.equal(attempt.timeUsedSec, 90);
  assert.equal(attempt.answers[1].selectedText, active.questions[1].options[wrong[1]]);
  assert.equal(attempt.answers[1].correctText, active.questions[1].options[correct[1]]);
  assert.equal(attempt.answers[1].questionHash, Exam.questionHash(active.questions[1]));
  assert.equal(attempt.answers[3].outcome, 'unanswered');
  assert.equal(submitted.state.examAttempts.length, 1);

  const again = Exam.submitExam(active, submitted.state, { nowIso: '2026-12-26T10:02:00.000Z', autoSubmitted: true });
  assert.equal(again.state.examAttempts.length, 1, 'submit is idempotent by attempt id');
  assert.equal(Exam.getExamAttempt(again.state, 'att-score-1').submittedAt, '2026-12-26T10:01:30.000Z');
});

test('all-wrong attempt scores negative and null accuracy when nothing was answered', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  const active = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-wrong-1', seed: 'wrong'
  }).activeExam;
  active.answers.forEach((answer, i) => { answer.selected = (active.questions[i].answer + 1) % 4; });
  const attempt = Exam.submitExam(active, state, { nowIso: '2026-12-26T10:03:00.000Z', autoSubmitted: true }).attempt;
  assert.equal(attempt.result.correct, 0);
  assert.equal(attempt.result.wrong, 5);
  assert.equal(attempt.result.score, -2.5);
  assert.equal(attempt.result.accuracy, 0);
  assert.equal(attempt.autoSubmitted, true);
  assert.equal(attempt.timeUsedSec, 180);

  const blank = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T11:00:00.000Z', id: 'att-blank-1', seed: 'blank'
  }).activeExam;
  const blankAttempt = Exam.submitExam(blank, state, { nowIso: '2026-12-26T11:00:10.000Z', autoSubmitted: false }).attempt;
  assert.equal(blankAttempt.result.score, 0);
  assert.equal(blankAttempt.result.accuracy, null);
  assert.equal(blankAttempt.result.unanswered, 5);
});

test('attempt validation rejects tampered results and caps history at 20', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  let state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  for (let i = 0; i < 22; i++) {
    const now = new Date(Date.UTC(2026, 11, 26, 10, i, 0)).toISOString();
    const active = Exam.startExam(content, state, blueprint, {
      nowIso: now, id: `att-loop-${String(i).padStart(2, '0')}`, seed: `loop-${i}`
    }).activeExam;
    state = Exam.submitExam(active, state, { nowIso: new Date(Date.UTC(2026, 11, 26, 10, i, 30)).toISOString(), autoSubmitted: false }).state;
  }
  assert.equal(state.examAttempts.length, 20);
  assert.equal(state.examAttempts[0].id, 'att-loop-02');
  assert.equal(state.examAttempts[19].id, 'att-loop-21');
  const attempt = state.examAttempts[19];
  assert.equal(Exam.attemptShapeError(attempt), '');
  const tampered = JSON.parse(JSON.stringify(attempt));
  tampered.result.score = 999;
  assert.notEqual(Exam.attemptShapeError(tampered), '');
  assert.equal(Exam.sanitizeAttempt(tampered), null);
  const badAnswer = JSON.parse(JSON.stringify(attempt));
  badAnswer.answers[0].selected = 9;
  assert.notEqual(Exam.attemptShapeError(badAnswer), '');
});

test('mistake book derives open and resolved mistakes and groups reattempts', () => {
  let raw = addAuthored(makeRaw(), 'bangla', 5);
  raw = addAuthored(raw, 'english', 5);
  const content = contentFor(raw);
  let state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5, english: 5 }).blueprint;
  const active = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-mist-1', seed: 'mist'
  }).activeExam;
  // All unanswered except first two wrong
  active.answers.forEach((answer, i) => { answer.selected = (active.questions[i].answer + 1) % 4; });
  active.answers.forEach((answer, i) => { answer.selected = i < 2 ? (active.questions[i].answer + 1) % 4 : null; });
  state = Exam.submitExam(active, state, { nowIso: '2026-12-26T10:02:00.000Z', autoSubmitted: false }).state;
  const attempt1 = state.examAttempts[0];
  const entries = Exam.getMistakeEntries(content, state);
  assert.equal(entries.length, 10);
  assert.equal(entries.filter((entry) => entry.open).length, 10);
  assert.equal(entries.filter((entry) => entry.open && entry.subjectId === 'bangla').length, 5);
  assert.equal(Exam.getReattemptQuestionIds(content, attempt1).length, 10);
  const openIds = Exam.getOpenMistakeQuestionIds(content, state);
  assert.equal(openIds.length, 10);

  const wrongOnly = Exam.getMistakeEntries(content, state).filter((e) => e.open).slice(0, 2).map((e) => e.questionId);
  const mistakeBp = Exam.buildMistakeBlueprint(content, openIds).blueprint;
  const retake = Exam.startExam(content, state, mistakeBp, {
    nowIso: '2026-12-26T11:00:00.000Z', id: 'att-mist-2', seed: 'retry', retryOf: 'att-mist-1'
  }).activeExam;
  assert.equal(retake.questions.length, 10);
  assert.equal(retake.retryOf, 'att-mist-1');
  const retakeIds = retake.questions.map((q) => q.id);
  // Make every question correct on retake except one
  retake.answers.forEach((answer, i) => { answer.selected = retake.questions[i].answer; });
  retake.answers[0].selected = (retake.questions[0].answer + 1) % 4;
  state = Exam.submitExam(retake, state, { nowIso: '2026-12-26T11:05:00.000Z', autoSubmitted: false }).state;
  const after = Exam.getMistakeEntries(content, state);
  const stillOpen = after.filter((entry) => entry.open);
  assert.equal(stillOpen.length, 1);
  assert.equal(stillOpen[0].questionId, retakeIds[0]);
  assert.ok(after.find((entry) => entry.questionId === wrongOnly[0]).occurrences >= 1);
  assert.equal(after.some((entry) => entry.open && entry.questionId === retakeIds[1]), false);
});

test('reattempt of this attempt uses only that attempt wrong or unanswered and skips missing', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  let state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  const active = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-re-1', seed: 're'
  }).activeExam;
  // q0 wrong, q1 unanswered, rest correct
  active.answers.forEach((answer, i) => { answer.selected = active.questions[i].answer; });
  active.answers[0].selected = (active.questions[0].answer + 1) % 4;
  active.answers[1].selected = null;
  state = Exam.submitExam(active, state, {
    nowIso: '2026-12-26T10:02:00.000Z', autoSubmitted: false
  }).state;
  const attempt = state.examAttempts[0];
  assert.equal(Exam.getMistakeEntries(content, state).length, 2, 'never-missed questions stay out of the Mistake Book');
  const ids = Exam.getReattemptQuestionIds(content, attempt);
  assert.equal(ids.length, 2);
  const bp = Exam.buildMistakeBlueprint(content, ids, 'Reattempt incorrect').blueprint;
  const retake = Exam.startExam(content, state, bp, {
    nowIso: '2026-12-26T11:00:00.000Z', id: 'att-re-2', seed: 're2', retryOf: attempt.id
  }).activeExam;
  assert.equal(retake.kind, 'mistake');
  assert.equal(retake.retryOf, attempt.id);
  assert.equal(retake.questions.length, 2);
});

test('state v2 export/import keeps valid attempts and rejects malformed v2 without touching state', () => {
  const raw = addAuthored(makeRaw(), 'bangla', 5);
  const content = contentFor(raw);
  const fresh = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.buildCustomBlueprint(content, { bangla: 5 }).blueprint;
  const active = Exam.startExam(content, fresh, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-import-1', seed: 'import'
  }).activeExam;
  const state = Exam.submitExam(active, fresh, {
    nowIso: '2026-12-26T10:02:00.000Z', autoSubmitted: false
  }).state;
  assert.equal(state.version, 3);
  assert.equal(state.examAttempts.length, 1);
  const exported = Core.exportState(state);
  const parsed = JSON.parse(exported);
  assert.equal(parsed.version, 3);
  const imported = Core.importState(content.meta, exported);
  assert.equal(imported.ok, true);
  assert.deepEqual(imported.state, state);

  const legacy = { version: 1, settings: state.settings, progress: state.progress, history: state.history };
  const migrated = Core.importState(content.meta, JSON.stringify(legacy));
  assert.equal(migrated.ok, true);
  assert.equal(migrated.state.version, 3);
  assert.deepEqual(migrated.state.examAttempts, []);

  const tampered = JSON.parse(exported);
  tampered.examAttempts[0].result.score = 999;
  const rejected = Core.importState(content.meta, JSON.stringify(tampered));
  assert.equal(rejected.ok, false);
  assert.match(rejected.error, /exam attempt/i);
  assert.equal(state.examAttempts.length, 1);
  assert.equal(Exam.attemptShapeError(state.examAttempts[0]), '');

  const importedWithExtraAttempts = JSON.parse(exported);
  const extra = JSON.parse(JSON.stringify(importedWithExtraAttempts.examAttempts[0]));
  extra.id = 'att-import-2';
  extra.submittedAt = '2026-12-26T10:03:00.000Z';
  importedWithExtraAttempts.examAttempts.push(extra);
  const two = Core.importState(content.meta, JSON.stringify(importedWithExtraAttempts));
  assert.equal(two.ok, true);
  assert.equal(two.state.examAttempts.length, 2);
});
