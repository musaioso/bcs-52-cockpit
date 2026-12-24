'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const Core = require('../src/core.js');
const { makeRaw } = require('./helpers.js');

function loadTodayView() {
  const win = { BCSCore: Core, BCSViews: {} };
  const file = path.join(__dirname, '..', 'src', 'views', 'today.js');
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), { window: win }, { filename: file });
  return win.BCSViews;
}

function clusteredFixture(mutate) {
  const raw = makeRaw();
  const card = raw.subjects[0].chapters[0].topics[0].cards[0];
  const { learn, example, recall, ...base } = card;
  const clustered = {
    ...base,
    clusters: [0, 1, 2].map((index) => ({
      title: `Cluster title ${index + 1}`,
      minutes: index < 2 ? 4 : 3,
      points: ['Point one.', 'Point two.', 'Point three.', 'Point four.'],
      check: { prompt: `Quick prompt ${index + 1}`, answer: `Quick answer ${index + 1}` }
    })),
    drill: [0, 1, 2, 3, 4].map((index) => ({
      ...example,
      q: `Drill prompt ${index + 1}`
    })),
    recalls: [0, 1, 2].map((index) => ({
      prompt: `Final recall prompt ${index + 1}`,
      answer: `Final recall answer ${index + 1}`
    }))
  };
  if (mutate) mutate(clustered);
  raw.subjects[0].chapters[0].topics[0].cards[0] = clustered;
  return { raw, content: Core.flattenContent(raw), state: Core.createInitialState(raw.meta, '2026-12-19') };
}

test('card view renders clustered lesson, checks, drill blocks and recalls', () => {
  const Views = loadTodayView();
  const { content, state } = clusteredFixture();
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.match(html, /Learning clusters/);
  assert.match(html, /Cluster 1 of 3/);
  assert.match(html, /Cluster title 3/);
  assert.match(html, /Quick prompt 2/);
  assert.match(html, /Show quick answer/);
  assert.equal((html.match(/class="example-box question-block"/g) || []).length, 5);
  assert.match(html, /Drill prompt 5/);
  assert.equal((html.match(/data-answer-index="1"/g) || []).length, 5);
  assert.match(html, /Final recall/);
  assert.match(html, /Final recall prompt 3/);
  assert.match(html, /data-action="finish-new"/);
  assert.ok(html.includes('lang="bn"'));
});

test('card view renders strip points and inline emphasis safely', () => {
  const Views = loadTodayView();
  const { content, state } = clusteredFixture((clustered) => {
    clustered.clusters[0].points[0] = {
      type: 'strip',
      title: 'Adjectives before a noun follow a fixed order',
      steps: [
        { label: 'Opinion', example: 'lovely' },
        { label: 'Size', example: 'small' },
        { label: 'Purpose', example: 'dining' }
      ],
      example: '“a lovely small dining table”',
      contrast: {
        good: 'an old grey building',
        bad: 'a grey old building',
        note: 'Opinion precedes fact.'
      }
    };
    clustered.clusters[0].points[1] = 'After indefinite pronouns: “something cold”; “nothing new”. 12:30 is a time and 3:1 is a ratio. <img src=x onerror="alert(1)">';
    clustered.clusters[0].points[2] = 'Unmatched ‘quote stays literal and visible.';
  });
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.match(html, /class="rule-strip"/);
  assert.match(html, /class="strip-title">Adjectives before a noun follow a fixed order<\/h4>/);
  assert.equal((html.match(/class="strip-step"/g) || []).length, 3);
  const first = html.indexOf('>Opinion<');
  const second = html.indexOf('>Size<');
  const third = html.indexOf('>Purpose<');
  assert.ok(first > 0 && second > first && third > second, 'strip steps render in order');
  assert.match(html, /class="strip-step-example">lovely</);
  assert.match(html, /class="strip-step-example">small</);
  assert.match(html, /class="strip-step-example">dining</);
  assert.match(html, /class="strip-example"><span class="strip-caption">Full example<\/span>“a lovely small dining table”<\/p>/);
  assert.match(html, /class="strip-good"><span aria-hidden="true">✓<\/span><span class="sr-only">Correct: <\/span>an old grey building<\/span>/);
  assert.match(html, /class="strip-bad"><span aria-hidden="true">✗<\/span><span class="sr-only">Incorrect: <\/span>a grey old building<\/span>/);
  assert.match(html, /class="strip-note">Opinion precedes fact\.<\/span>/);

  assert.match(html, /<strong class="point-lead">After indefinite pronouns<\/strong>:/);
  assert.equal((html.match(/class="point-lead"/g) || []).length, 1, 'times and ratios are not leads');
  assert.match(html, /<span class="point-example">“something cold”<\/span>/);
  assert.match(html, /<span class="point-example">“nothing new”<\/span>/);
  assert.equal((html.match(/class="point-example"/g) || []).length, 2, 'unmatched quote stays plain');
  assert.ok(html.includes('Unmatched ‘quote stays literal and visible.'));
  assert.ok(html.includes('&lt;img src=x onerror=&quot;alert(1)&quot;&gt;'));
  assert.equal(html.includes('<img src=x'), false);
});

test('card view renders a minimal strip without optional wrappers', () => {
  const Views = loadTodayView();
  const { content, state } = clusteredFixture((clustered) => {
    clustered.clusters[0].points[0] = {
      type: 'strip',
      title: 'Two steps',
      steps: [{ label: 'First' }, { label: 'Second' }]
    };
  });
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.match(html, /class="rule-strip"/);
  assert.equal((html.match(/class="strip-step"/g) || []).length, 2);
  assert.doesNotMatch(html, /class="strip-example"/);
  assert.doesNotMatch(html, /class="strip-contrast"/);
  assert.doesNotMatch(html, /class="strip-note"/);
  assert.doesNotMatch(html, /class="strip-step-example"/);
});

test('card view does not bold colons inside parentheses or times', () => {
  const Views = loadTodayView();
  const { content, state } = clusteredFixture((clustered) => {
    clustered.clusters[0].points[0] = '১৬ ডিসেম্বর ১৯৭১ বিকেলে (ভারতীয় সময় ১৬:৩১) সশস্ত্র বাহিনীর কাছে আত্মসমর্পণ করেন।';
    clustered.clusters[0].points[1] = 'Hang - hung - hung (suspend: “The picture hangs on the wall.”).';
    clustered.clusters[0].points[2] = 'affect (verb: to influence) means to produce a change.';
    clustered.clusters[0].points[3] = 'একটি সরল বাক্য।';
  });
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.doesNotMatch(html, /class="point-lead"/);
  assert.ok(html.includes('(ভারতীয় সময় ১৬:৩১)'));
  assert.ok(html.includes('Hang - hung - hung (suspend: <span class="point-example">“The picture hangs on the wall.”</span>)'));
  assert.ok(html.includes('affect (verb: to influence)'));
});

test('card view keeps legacy rendering for cards without clusters', () => {
  const Views = loadTodayView();
  const raw = makeRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(raw.meta, '2026-12-19');
  const html = Views.card({ content, state, params: { id: 'bangla-card-1' } });

  assert.match(html, /<h2 id="learn-heading">Learn<\/h2>/);
  assert.match(html, /Worked example/);
  assert.match(html, /60-second recall/);
  assert.doesNotMatch(html, /Learning clusters/);
});
