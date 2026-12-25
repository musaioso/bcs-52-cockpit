'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Core = require('../src/core.js');
const Exam = require('../src/exam-core.js');
const { loadRealRaw, SUBJECT_IDS, SUBJECT_MARKS } = require('./helpers.js');

function loadSubjectViews() {
  const win = { BCSCore: Core, BCSExamCore: Exam, BCSViews: {} };
  for (const name of ['readiness', 'subjects']) {
    const file = path.join(__dirname, '..', 'src', 'views', `${name}.js`);
    vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  }
  return win.BCSViews;
}

function realFixture() {
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  return { raw, content, state };
}

test('every subject has a complete rapid revision guide', () => {
  const { content } = realFixture();
  const guides = content.subjectGuides;
  assert.ok(guides && typeof guides === 'object');
  for (const subjectId of SUBJECT_IDS) {
    const guide = guides[subjectId];
    assert.ok(guide, `${subjectId} has a subject guide`);
    assert.ok(typeof guide.tagline === 'string' && guide.tagline.length > 10, `${subjectId} tagline`);
    assert.ok(Array.isArray(guide.examFocus) && guide.examFocus.length >= 3, `${subjectId} exam focus`);
    assert.ok(guide.examFocus.every((item) => typeof item === 'string' && item.length > 15), `${subjectId} focus text`);
    assert.ok(Array.isArray(guide.revision) && guide.revision.length >= 4, `${subjectId} revision groups`);
    const seen = new Set();
    let total = 0;
    for (const group of guide.revision) {
      assert.ok(typeof group.title === 'string' && group.title.length > 2, `${subjectId} group title`);
      assert.ok(Array.isArray(group.items) && group.items.length >= 5, `${subjectId} / ${group.title} needs 5+ facts`);
      for (const item of group.items) {
        assert.ok(typeof item === 'string' && item.length >= 18, `${subjectId} / ${group.title} fact too short: ${item}`);
        assert.equal(seen.has(item), false, `${subjectId} duplicate fact: ${item}`);
        assert.equal(/TBD|TODO|placeholder/i.test(item), false, `${subjectId} placeholder text`);
        seen.add(item);
        total++;
      }
    }
    assert.ok(total >= 20, `${subjectId} needs 20+ rapid revision facts (got ${total})`);
  }
});

test('subject list shows all 10 command centres with revision counts and progress', () => {
  const Views = loadSubjectViews();
  const { content, state } = realFixture();
  const html = Views.subjectList({ content, state, query: {}, params: {} });
  assert.match(html, /Subject Command Centres/);
  assert.match(html, /Ten subjects\. One page each\./);
  assert.equal((html.match(/class="subject-hub-card"/g) || []).length, 10);
  for (const subjectId of SUBJECT_IDS) {
    assert.ok(html.includes(`href="#/subjects/${subjectId}"`), `${subjectId} command centre link`);
    assert.ok(html.includes(content.subjectsById[subjectId].title), `${subjectId} title`);
    assert.ok(html.includes('revision facts'), 'revision fact count');
  }
});

test('each subject command centre renders its guide, progress, test links and cards', () => {
  const Views = loadSubjectViews();
  const { content, state } = realFixture();
  for (const subjectId of SUBJECT_IDS) {
    const guide = content.subjectGuides[subjectId];
    const subject = content.subjectsById[subjectId];
    const html = Views.subjectCentre({ content, state, params: { id: subjectId }, query: {} });
    assert.match(html, /Subject Command Centre/);
    assert.ok(html.includes(subject.title), `${subjectId} title`);
    assert.ok(html.includes(`${SUBJECT_MARKS[subjectId]} marks`), `${subjectId} marks`);
    assert.match(html, /Rapid Revision Shelf/);
    assert.ok(html.includes('data-action="print-sheet"'), 'print action');
    assert.equal((html.match(/class="revision-group"/g) || []).length, guide.revision.length, `${subjectId} group count`);
    for (const group of guide.revision) {
      assert.ok(html.includes(group.title), `${subjectId} group ${group.title}`);
      assert.ok(html.includes(group.items[0].slice(0, 30)), `${subjectId} first fact rendered`);
    }
    assert.ok(html.includes(`href="#/exams/brief/subject-${subjectId}"`), `${subjectId} subject test link`);
    assert.match(html, /Chapters and cards/);
    assert.ok(html.includes('href="#/card/'), `${subjectId} card links`);
    assert.match(html, /Question accuracy in exams/);
    assert.equal(html.includes('href="#/exams/mistakes"'), true, 'Mistake Book action');
  }
  const missing = Views.subjectCentre({ content, state, params: { id: 'nope' }, query: {} });
  assert.match(missing, /That subject is not here/);
  assert.match(missing, /href="#\/subjects"/);
});

test('subject centre shows last subject-test score and aggregate accuracy after an attempt', () => {
  const Views = loadSubjectViews();
  const { content } = realFixture();
  let state = Core.createInitialState(content.meta, '2026-12-26');
  const blueprint = Exam.getExamBlueprint(content, 'subject-bangla');
  assert.equal(blueprint.totalQuestions, 30);
  const active = Exam.startExam(content, state, blueprint, {
    nowIso: '2026-12-26T10:00:00.000Z', id: 'att-subject-bangla-1', seed: 'subject-bangla'
  }).activeExam;
  active.answers[0].selected = active.questions[0].answer;
  active.answers[1].selected = (active.questions[1].answer + 1) % 4;
  active.answers[2].selected = null;
  for (let i = 3; i < active.answers.length; i++) active.answers[i].selected = active.questions[i].answer;
  state = Exam.submitExam(active, state, { nowIso: '2026-12-26T10:12:00.000Z', autoSubmitted: false }).state;
  const html = Views.subjectCentre({ content, state, params: { id: 'bangla' }, query: {} });
  assert.match(html, /Last subject test/);
  assert.match(html, /Question accuracy in exams: 97%/);
  assert.match(html, /href="#\/exams\/result\/att-subject-bangla-1"/);
  assert.match(html, /Open last result/);
});
