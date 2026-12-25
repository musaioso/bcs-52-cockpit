'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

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

const SUBJECT_MARKS = {
  bangla: 30,
  english: 30,
  bangladesh: 25,
  international: 25,
  geography: 10,
  science: 15,
  ict: 15,
  math: 20,
  mental: 15,
  ethics: 15
};

const SUBJECT_TITLES = {
  bangla: 'Bangla Language and Literature',
  english: 'English Language and Literature',
  bangladesh: 'Bangladesh Affairs',
  international: 'International Affairs',
  geography: 'Geography, Environment and Disaster Management',
  science: 'General Science',
  ict: 'Computer and Information Technology',
  math: 'Mathematical Reasoning',
  mental: 'Mental Ability',
  ethics: 'Ethics, Values and Good Governance'
};

const SUBJECT_TITLE_BN = {
  bangla: 'বাংলা ভাষা ও সাহিত্য',
  english: 'ইংরেজি ভাষা ও সাহিত্য',
  bangladesh: 'বাংলাদেশ বিষয়াবলি',
  international: 'আন্তর্জাতিক বিষয়াবলি',
  geography: 'ভূগোল, পরিবেশ ও দুর্যোগ ব্যবস্থাপনা',
  science: 'সাধারণ বিজ্ঞান',
  ict: 'কম্পিউটার ও তথ্য প্রযুক্তি',
  math: 'গাণিতিক যুক্তি',
  mental: 'মানসিক দক্ষতা',
  ethics: 'নৈতিকতা, মূল্যবোধ ও সুশাসন'
};

const TAG_BY_SUBJECT = {
  english: ['english-grammar'],
  math: ['math'],
  mental: ['mental'],
  ict: ['ict'],
  ethics: ['ethics']
};

const STRENGTH_TAG_OPTIONS = [
  { id: 'english-grammar', label: 'English grammar' },
  { id: 'math', label: 'Mathematical reasoning' },
  { id: 'mental', label: 'Mental ability' },
  { id: 'bangla-grammar', label: 'Bangla language and grammar' },
  { id: 'ict', label: 'ICT' },
  { id: 'ethics', label: 'Ethics and good governance' }
];

const DEFAULT_PROFILE_TAGS = ['english-grammar', 'math', 'mental'];

function makeMeta() {
  return {
    examName: '52nd BCS Preliminary',
    examDateDefault: '2027-03-01',
    normalCapacityDefault: 3,
    bufferDaysDefault: 12,
    capacityMin: 1,
    capacityMax: 5,
    bufferDaysMin: 0,
    bufferDaysMax: 30,
    reentryActiveDays: 7,
    reviewFirstGapDays: 2,
    reviewLaterGapDays: 7,
    dueReviewCap: 2,
    marks: { ...SUBJECT_MARKS },
    totalMarks: 200,
    format: { questions: 200, minutes: 120, negativePerWrong: 0.5 },
    strengthTagOptions: STRENGTH_TAG_OPTIONS.map((t) => ({ ...t })),
    defaultProfileTags: [...DEFAULT_PROFILE_TAGS],
    syllabusBasis: '50th BCS Preliminary Syllabus (BPSC, 9 December 2025)',
    syllabusUrl: 'https://bpsc.gov.bd/',
    circularStatus: '52nd BCS general circular not yet published as of 2026-12-19',
    contentCurrentThrough: '2026-12-19',
    deliveryStage: 'first-handoff'
  };
}

function makeCard(subjectId, rank, overrides = {}) {
  const card = {
    id: `${subjectId}-card-1`,
    title: `${SUBJECT_TITLES[subjectId]} card 1`,
    band: 'P0',
    priorityRank: rank,
    minutes: 15,
    strengthTags: [...(TAG_BY_SUBJECT[subjectId] || [])],
    patternId: `${subjectId}-pat-1`,
    ready: true,
    why: 'This is a fixture card with exam value.',
    learn: ['First teaching bullet.', 'Second teaching bullet.', 'Third teaching bullet.'],
    example: {
      q: 'Which option is correct in this fixture question?',
      options: ['Option A', 'Option B', 'Option C', 'Option D'],
      answer: 1,
      explanation: 'Option B is correct because the fixture says so; option A is the trap.',
      sourceType: 'bcs-style',
      sourceYear: ''
    },
    recall: {
      prompt: 'State the fixture idea in one line.',
      answer: 'The fixture idea is stated here.'
    }
  };
  return { ...card, ...overrides };
}

const BANGLA_MEDIUM_SUBJECTS = new Set(['bangla', 'bangladesh', 'international', 'geography', 'math']);

function makeEnrichment(subjectId, id) {
  if (BANGLA_MEDIUM_SUBJECTS.has(subjectId)) {
    return {
      keyFacts: [
        `পরীক্ষামূলক তথ্য: ${id} কার্ডের মূল ধারণাটি এখানে সংক্ষেপে ব্যাখ্যা করা হয়েছে।`,
        `দ্বিতীয় তথ্যে ${id} বিষয়ের একটি অতিরিক্ত দিক স্পষ্ট করা হয়েছে।`
      ],
      trap: `সাধারণ ভুল হলো ${id} বিষয়ের শর্ত না পড়ে উত্তর বেছে নেওয়া।`,
      mnemonic: `মনে রাখুন: ${id} এর মূল সূত্রটি ধাপে ধাপে প্রয়োগ করুন।`,
      examples: [
        {
          q: `পরীক্ষামূলক প্রশ্ন ${id}: নিচের কোন বিকল্পটি সঠিক?`,
          options: [`সঠিক উত্তর ${id}`, `ভুল উত্তর ক ${id}`, `ভুল উত্তর খ ${id}`, `ভুল উত্তর গ ${id}`],
          answer: 0,
          explanation: `সঠিক উত্তরটি ${id} এর মূল ধারণার সঙ্গে মেলে; অন্য বিকল্পগুলো ভুল।`,
          sourceType: 'bcs-style'
        }
      ]
    };
  }
  return {
    keyFacts: [
      `Fixture enrichment fact for ${id}: the core idea is explained in a fresh way.`,
      `A second fixture fact for ${id} adds a distinct point beyond the lesson.`
    ],
    trap: `A common fixture trap for ${id} is choosing an option before checking the condition.`,
    mnemonic: `Remember ${id} by testing each condition in order.`,
    examples: [
      {
        q: `Fixture practice question for ${id}: which choice is correct?`,
        options: [`Correct choice ${id}`, `Incorrect distracting choice A ${id}`, `Incorrect distracting choice B ${id}`, `Incorrect distracting choice C ${id}`],
        answer: 0,
        explanation: `The first choice fits the fixture rule for ${id}; the other choices reverse or confuse it.`,
        sourceType: 'bcs-style'
      }
    ]
  };
}

function makeRaw() {
  const meta = makeMeta();
  const subjects = [];
  const patterns = [];
  const sourceLines = [];
  const questions = [];
  const cardEnrichment = {};
  const patternEnrichment = {};

  SUBJECT_IDS.forEach((subjectId, index) => {
    const title = SUBJECT_TITLES[subjectId];
    const chapterId = `${subjectId}-ch-1`;
    const topicId = `${subjectId}-topic-1`;
    const card = makeCard(subjectId, index + 1);
    cardEnrichment[card.id] = makeEnrichment(subjectId, card.id);
    patternEnrichment[`${subjectId}-pat-1`] = makeEnrichment(subjectId, `${subjectId}-pat-1`);

    subjects.push({
      id: subjectId,
      title,
      titleBn: SUBJECT_TITLE_BN[subjectId],
      marks: SUBJECT_MARKS[subjectId],
      intro: `A short fixture introduction to ${title}.`,
      chapters: [
        {
          id: chapterId,
          title: `${title} chapter 1`,
          topics: [
            {
              id: topicId,
              title: `${title} topic 1`,
              overview: `Overview for ${title} topic 1.`,
              cards: [card]
            }
          ]
        }
      ]
    });

    patterns.push({
      id: `${subjectId}-pat-1`,
      subjectId,
      title: `${title} pattern 1`,
      ready: true,
      howAsked: `How ${title} is asked in the fixture.`,
      trap: `The common trap for ${title} in the fixture.`
    });

    sourceLines.push({
      id: `${subjectId}-src-1`,
      subjectId,
      text: `Official fixture line for ${title}.`,
      cardIds: [card.id]
    });

    for (let n = 1; n <= SUBJECT_MARKS[subjectId]; n++) {
      questions.push({
        id: `bank-${subjectId}-${String(n).padStart(3, '0')}`,
        subjectId,
        topicId,
        cardId: card.id,
        patternId: card.patternId,
        q: `${title} fixture exam question ${n}: choose the correct option.`,
        options: [`${subjectId} fixture A${n}`, `${subjectId} fixture B${n}`, `${subjectId} fixture C${n}`, `${subjectId} fixture D${n}`],
        answer: n % 4,
        explanation: `Option ${'ABCD'[n % 4]} is correct for ${title} fixture exam question ${n}; the others are traps.`,
        sourceType: 'bcs-style',
        sourceYear: ''
      });
    }
  });

  return { meta, subjects, patterns, sourceLines, questions, cardEnrichment, patternEnrichment };
}

function dataFiles() {
  return [
    'meta.js',
    ...SUBJECT_IDS.map((id) => `subjects/${id}.js`)
  ];
}

function loadRealRaw() {
  const dataDir = path.join(ROOT, 'data');
  delete globalThis.BCS_RAW;
  const files = dataFiles();
  for (const extra of ['exam-bank.js', 'subject-guides.js', 'card-enrichment.js', 'pattern-enrichment.js']) {
    if (fs.existsSync(path.join(dataDir, extra))) files.push(extra);
  }
  for (const rel of files) {
    const file = path.join(dataDir, rel);
    if (!fs.existsSync(file)) {
      throw new Error(`Missing data file: ${file}`);
    }
    const resolved = require.resolve(file);
    delete require.cache[resolved];
    require(resolved);
  }
  return globalThis.BCS_RAW;
}

function realDataExists() {
  return fs.existsSync(path.join(ROOT, 'data', 'meta.js'));
}

module.exports = {
  ROOT,
  SUBJECT_IDS,
  SUBJECT_MARKS,
  SUBJECT_TITLES,
  SUBJECT_TITLE_BN,
  DEFAULT_PROFILE_TAGS,
  STRENGTH_TAG_OPTIONS,
  makeMeta,
  makeCard,
  makeRaw,
  loadRealRaw,
  realDataExists
};
