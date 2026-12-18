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
  const dataDir = path.resolve(__dirname, '..', 'data');
  delete globalThis.BCS_RAW;
  const files = ['meta.js', ...SUBJECT_IDS.map((id) => `subjects/${id}.js`)];
  for (const rel of files) {
    const file = path.join(dataDir, rel);
    if (!fs.existsSync(file)) throw new Error(`Missing data file: data/${rel}`);
    const resolved = require.resolve(file);
    delete require.cache[resolved];
    require(resolved);
  }
  return globalThis.BCS_RAW;
}

function parseCount(argv) {
  let count = 21;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--count') {
      count = Number(argv[++i]);
    } else if (arg.startsWith('--count=')) {
      count = Number(arg.slice('--count='.length));
    } else {
      throw new Error(`Unknown argument: ${arg}`);
    }
  }
  if (!Number.isInteger(count) || count < 1) {
    throw new Error('--count must be a positive integer.');
  }
  return count;
}

let count;
try {
  count = parseCount(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exit(2);
}

try {
  const content = Core.flattenContent(loadRealRaw());
  const cards = Core.listNextUnready(content, count);
  if (cards.length === 0) {
    console.log('No unready cards remain.');
  } else {
    for (const card of cards) {
      const subject = content.subjectsById[card.subjectId] || {};
      console.log(
        `${card.id} | ${card.band} | ${card.minutes} | ${subject.title || card.subjectId} | ${card.title} | ${card.patternId}`
      );
    }
  }
} catch (error) {
  console.error(`Could not list the next batch: ${error.message}`);
  process.exit(1);
}
