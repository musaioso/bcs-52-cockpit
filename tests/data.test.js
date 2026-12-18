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
