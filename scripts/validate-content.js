'use strict';

const fs = require('fs');
const path = require('path');
const Core = require('../src/core.js');

const SUBJECT_IDS = [
  'bangla',
  'english',
  'bangladesh',
  'international',
  'geography',
  'science',
  'ict',
  'math',
  'mental',
  'ethics'
];

function loadRealRaw() {
  const root = path.resolve(__dirname, '..');
  const dataDir = path.join(root, 'data');
  delete globalThis.BCS_RAW;
  const files = ['meta.js', ...SUBJECT_IDS.map((id) => `subjects/${id}.js`), 'exam-bank.js', 'subject-guides.js', 'current-affairs.js'];
  for (const rel of files) {
    const file = path.join(dataDir, rel);
    if (!fs.existsSync(file)) throw new Error(`Missing data file: data/${rel}`);
    const resolved = require.resolve(file);
    delete require.cache[resolved];
    require(resolved);
  }
  if (!globalThis.BCS_RAW) throw new Error('Data files did not populate BCS_RAW.');
  return globalThis.BCS_RAW;
}

function main() {
  const flags = new Set(process.argv.slice(2));
  let raw;
  try {
    raw = loadRealRaw();
  } catch (error) {
    console.error(`Content load failed: ${error.message}`);
    process.exit(1);
  }

  const result = Core.validateContent(raw);
  const s = result.stats;
  for (const error of result.errors) console.error(`- ${error}`);
  console.log(
    [
      `ok=${result.ok}`,
      `subjects=${s.subjects}`,
      `cardsPlanned=${s.cardsPlanned}`,
      `cardsReady=${s.cardsReady}`,
      `cardsInWriting=${s.cardsInWriting}`,
      `patternsPlanned=${s.patternsPlanned}`,
      `patternsReady=${s.patternsReady}`,
      `sourceLines=${s.sourceLines}`,
      `readyStrengthByDefaultProfile=${s.readyStrengthByDefaultProfile}`,
      `readyNonStrengthP0P1=${s.readyNonStrengthP0P1}`,
      `examQuestions=${s.questionsTotal}`,
      `compiledQuestions=${s.questionsCompiled}`,
      `authoredQuestions=${s.questionsAuthored}`,
      `currentAffairsBriefings=${s.currentAffairsBriefingsPublished}`,
      `currentAffairsAwaiting=${s.currentAffairsBriefingsAwaiting}`,
      `currentAffairsFacts=${s.currentAffairsFacts}`,
      `currentAffairsQuiz=${s.currentAffairsQuizQuestions}`,
      `circularFindings=${s.currentAffairsCircularFindings}`,
      `currentAffairsSources=${s.currentAffairsSources}`
    ].join(' ')
  );

  let failed = !result.ok;
  if (flags.has('--first-handoff')) {
    const gates = [
      [s.cardsReady >= 21, `cardsReady must be at least 21 (got ${s.cardsReady})`],
      [s.readyStrengthByDefaultProfile >= 14, `readyStrengthByDefaultProfile must be at least 14 (got ${s.readyStrengthByDefaultProfile})`],
      [s.readyNonStrengthP0P1 >= 7, `readyNonStrengthP0P1 must be at least 7 (got ${s.readyNonStrengthP0P1})`]
    ];
    for (const [pass, message] of gates) {
      if (!pass) {
        failed = true;
        console.error(`- first-handoff gate: ${message}`);
      }
    }
  }
  if (flags.has('--complete')) {
    const gates = [
      [s.cardsInWriting === 0, `cardsInWriting must be 0 (got ${s.cardsInWriting})`],
      [s.patternsReady === s.patternsPlanned, `patternsReady must equal patternsPlanned (${s.patternsReady}/${s.patternsPlanned})`]
    ];
    for (const [pass, message] of gates) {
      if (!pass) {
        failed = true;
        console.error(`- complete gate: ${message}`);
      }
    }
  }
  process.exit(failed ? 1 : 0);
}

main();
