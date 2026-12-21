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
