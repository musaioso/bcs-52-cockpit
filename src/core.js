(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./exam-core.js'), require('./readiness.js'), require('./recall.js'));
  else root.BCSCore = factory(root.BCSExamCore, root.BCSReadiness, root.BCSRecall);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (ExamCore, Readiness, Recall) {
  'use strict';

  const BAND_ORDER = ['P0', 'P1', 'P2', 'P3'];
  const BAND_WEIGHT = { P0: 4, P1: 3, P2: 1, P3: 0 };
  const FIRST_HANDOFF_MIN = { strength: 14, nonStrength: 7 };
  const FIXED_MARKS = {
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

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isTextArray(value) {
    return Array.isArray(value) && value.every(isText);
  }

  const SOURCE_TYPES = ['actual-bcs', 'recalled-bcs', 'compiled-bcs', 'bcs-style'];
  const BANGLA_MEDIUM_SUBJECTS = new Set(['bangla', 'bangladesh', 'international', 'geography', 'math']);
  const ENRICHMENT_CLAIM_PATTERNS = [
    /guaranteed/i,
    /most frequent/i,
    /recurring/i,
    /\bfrequent(?:ly)?\b/i,
    /always (?:appears|asked|comes)/i,
    /every (?:year|exam)/i,
    /100%/,
    /সবচেয়ে নিয়মিত/,
    /নিশ্চিত/,
    /সবচেয়ে সম্ভাব্য/,
    /প্রায়ই (?:আসে|পরীক্ষায়)/,
    /প্রতিবার (?:আসে|থাকে)/,
    /গ্যারান্টি/,
    /শতভাগ/
  ];
  const ENRICHMENT_PLACEHOLDER_PATTERNS = [
    /\b(?:TBD|TODO|FIXME|placeholder|lorem ipsum)\b/i,
    /to be (?:written|added|determined)/i,
    /\[(?:insert|add)[^\]]*\]/i,
    /খালি রাখা/,
    /এখনো লেখা হয়নি/,
    /শীঘ্রই যোগ/
  ];
  const ENRICHMENT_ALL_NONE_RE = /all of (?:the )?above|none of (?:the )?above|all of these|none of these|সবগুলো|কোনোটিই নয়|কোনোটি নয়|উপরের সব/i;
  const ENRICHMENT_FIGURE_RE = /চিত্র|\b(?:figure|diagram|graph)\b/i;

  function normalizeEnrichmentText(value) {
    return String(value == null ? '' : value).toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function normalizedLetters(value) {
    return normalizeEnrichmentText(value).replace(/[^a-z0-9\u0980-\u09FF]+/g, ' ').trim();
  }

  function countScript(value) {
    const text = String(value == null ? '' : value);
    return {
      bn: (text.match(/[\u0980-\u09FF]/g) || []).length,
      latin: (text.match(/[A-Za-z]/g) || []).length
    };
  }

  function checkEnrichmentText(value, label, expectedLanguage, errors) {
    if (!isText(value)) return;
    for (const pattern of ENRICHMENT_CLAIM_PATTERNS) {
      if (pattern.test(value)) {
        errors.push(`${label} contains an unsupported certainty/frequency claim.`);
        break;
      }
    }
    for (const pattern of ENRICHMENT_PLACEHOLDER_PATTERNS) {
      if (pattern.test(value)) {
        errors.push(`${label} contains placeholder text.`);
        break;
      }
    }
    if (expectedLanguage === 'bn' && !/[\u0980-\u09FF]/.test(value)) {
      errors.push(`${label} must be written in Bangla.`);
    }
    if (expectedLanguage === 'en' && /[\u0980-\u09FF]/.test(value)) {
      errors.push(`${label} must be written in English without Bengali script.`);
    }
  }

  function validateEnrichmentExample(question, prefix, expectedLanguage, errors) {
    if (!isObj(question)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    if (!isText(question.q)) {
      errors.push(`${prefix}.q must be non-empty.`);
    } else {
      const q = question.q.trim();
      if (q.length < 8 || q.length > 320) errors.push(`${prefix}.q must be 8 to 320 characters.`);
      checkEnrichmentText(q, `${prefix}.q`, expectedLanguage, errors);
      if (ENRICHMENT_FIGURE_RE.test(q)) errors.push(`${prefix}.q must not depend on a figure.`);
    }
    if (!Array.isArray(question.options) || question.options.length !== 4 || !isTextArray(question.options)) {
      errors.push(`${prefix}.options must contain exactly 4 non-empty strings.`);
    } else {
      const trimmed = question.options.map((option) => option.trim());
      if (new Set(trimmed).size !== 4) errors.push(`${prefix}.options must be distinct.`);
      trimmed.forEach((option, index) => {
        const optionLabel = `${prefix}.options[${index}]`;
        if (option.length > 180) errors.push(`${optionLabel} must be at most 180 characters.`);
        if (ENRICHMENT_ALL_NONE_RE.test(option)) errors.push(`${optionLabel} must not use an all/none answer.`);
        if (expectedLanguage === 'en' && /[\u0980-\u09FF]/.test(option)) {
          errors.push(`${optionLabel} must be written in English without Bengali script.`);
        }
        for (const pattern of ENRICHMENT_PLACEHOLDER_PATTERNS) {
          if (pattern.test(option)) errors.push(`${optionLabel} contains placeholder text.`);
        }
        for (const pattern of ENRICHMENT_CLAIM_PATTERNS) {
          if (pattern.test(option)) errors.push(`${optionLabel} contains an unsupported certainty/frequency claim.`);
        }
      });
      if (
        Number.isInteger(question.answer) &&
        question.answer >= 0 &&
        question.answer < 4 &&
        isText(question.q)
      ) {
        const answerText = trimmed[question.answer];
        const stem = normalizedLetters(question.q);
        const correct = normalizedLetters(answerText);
        if (correct.length >= 4 && stem.includes(correct)) {
          errors.push(`${prefix} leaks its answer text in the stem.`);
        }
        const lengths = trimmed.map((option) => option.length);
        const answerLength = lengths[question.answer];
        const longestOther = Math.max(...lengths.filter((_, index) => index !== question.answer));
        if (answerLength > longestOther) {
          errors.push(`${prefix} has the uniquely longest correct option.`);
        }
      }
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
      errors.push(`${prefix}.answer must be an integer from 0 to 3.`);
    }
    if (!isText(question.explanation)) {
      errors.push(`${prefix}.explanation must be non-empty.`);
    } else {
      const explanation = question.explanation.trim();
      if (explanation.length < 12 || explanation.length > 420) {
        errors.push(`${prefix}.explanation must be 12 to 420 characters.`);
      }
      checkEnrichmentText(explanation, `${prefix}.explanation`, expectedLanguage, errors);
    }
    if (question.sourceType !== 'bcs-style') {
      errors.push(`${prefix}.sourceType must be bcs-style.`);
    }
  }

  function validateEnrichmentEntry(entry, prefix, subjectId, errors) {
    if (!isObj(entry)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    const expectedLanguage = BANGLA_MEDIUM_SUBJECTS.has(subjectId) ? 'bn' : 'en';
    if (!Array.isArray(entry.keyFacts) || entry.keyFacts.length < 2 || entry.keyFacts.length > 4 || !isTextArray(entry.keyFacts)) {
      errors.push(`${prefix}.keyFacts must contain 2 to 4 non-empty strings.`);
    } else {
      const seen = new Set();
      entry.keyFacts.forEach((fact, index) => {
        const factLabel = `${prefix}.keyFacts[${index}]`;
        const trimmed = fact.trim();
        if (trimmed.length < 12 || trimmed.length > 320) {
          errors.push(`${factLabel} must be 12 to 320 characters.`);
        }
        const key = normalizeEnrichmentText(trimmed);
        if (seen.has(key)) errors.push(`${prefix}.keyFacts contains a duplicate fact.`);
        else seen.add(key);
        checkEnrichmentText(trimmed, factLabel, expectedLanguage, errors);
      });
    }
    if (!isText(entry.trap)) {
      errors.push(`${prefix}.trap must be non-empty.`);
    } else {
      const trap = entry.trap.trim();
      if (trap.length < 12 || trap.length > 340) errors.push(`${prefix}.trap must be 12 to 340 characters.`);
      checkEnrichmentText(trap, `${prefix}.trap`, expectedLanguage, errors);
    }
    if (Object.prototype.hasOwnProperty.call(entry, 'mnemonic')) {
      if (!isText(entry.mnemonic)) {
        errors.push(`${prefix}.mnemonic must be non-empty when present.`);
      } else {
        const mnemonic = entry.mnemonic.trim();
        if (mnemonic.length < 6 || mnemonic.length > 200) {
          errors.push(`${prefix}.mnemonic must be 6 to 200 characters.`);
        }
        checkEnrichmentText(mnemonic, `${prefix}.mnemonic`, expectedLanguage, errors);
      }
    }
    if (!Array.isArray(entry.examples) || entry.examples.length < 1 || entry.examples.length > 2) {
      errors.push(`${prefix}.examples must contain 1 to 2 entries.`);
    } else {
      entry.examples.forEach((example, index) => {
        validateEnrichmentExample(example, `${prefix}.examples[${index}]`, expectedLanguage, errors);
      });
    }
    const prose = [];
    if (Array.isArray(entry.keyFacts)) prose.push(...entry.keyFacts.filter((item) => typeof item === 'string'));
    if (typeof entry.trap === 'string') prose.push(entry.trap);
    if (typeof entry.mnemonic === 'string') prose.push(entry.mnemonic);
    if (Array.isArray(entry.examples)) {
      for (const example of entry.examples) {
        if (!isObj(example)) continue;
        if (typeof example.q === 'string') prose.push(example.q);
        if (typeof example.explanation === 'string') prose.push(example.explanation);
      }
    }
    const counts = countScript(prose.join(' '));
    if (expectedLanguage === 'bn') {
      if (counts.bn < 25) errors.push(`${prefix} must contain substantial Bangla text.`);
      else if (counts.bn < counts.latin) errors.push(`${prefix} must be predominantly Bangla.`);
    } else if (counts.latin < 25) {
      errors.push(`${prefix} must contain substantial English text.`);
    }
  }

  function collectEnrichmentBaseline(raw) {
    const texts = new Set();
    const exampleSignatures = new Set();
    const addText = (value) => {
      if (typeof value !== 'string') return;
      const normalized = normalizeEnrichmentText(value);
      if (normalized.length >= 20) texts.add(normalized);
    };
    const addExample = (question) => {
      if (!isObj(question) || !isText(question.q) || !Array.isArray(question.options)) return;
      const sig = JSON.stringify([
        normalizedLetters(question.q),
        question.options.map((option) => normalizedLetters(option))
      ]);
      exampleSignatures.add(sig);
    };
    const addStrip = (block) => {
      addText(block.title);
      for (const step of Array.isArray(block.steps) ? block.steps : []) {
        if (!isObj(step)) continue;
        addText(step.label);
        addText(step.example);
      }
      addText(block.example);
      if (isObj(block.contrast)) {
        addText(block.contrast.good);
        addText(block.contrast.bad);
        addText(block.contrast.note);
      }
    };
    for (const subject of Array.isArray(raw.subjects) ? raw.subjects : []) {
      if (!isObj(subject)) continue;
      for (const chapter of Array.isArray(subject.chapters) ? subject.chapters : []) {
        if (!isObj(chapter)) continue;
        for (const topic of Array.isArray(chapter.topics) ? chapter.topics : []) {
          if (!isObj(topic)) continue;
          for (const card of Array.isArray(topic.cards) ? topic.cards : []) {
            if (!isObj(card)) continue;
            for (const bullet of Array.isArray(card.learn) ? card.learn : []) addText(bullet);
            for (const cluster of Array.isArray(card.clusters) ? card.clusters : []) {
              if (!isObj(cluster)) continue;
              addText(cluster.title);
              for (const point of Array.isArray(cluster.points) ? cluster.points : []) {
                if (typeof point === 'string') addText(point);
                else if (isObj(point)) addStrip(point);
              }
              if (isObj(cluster.check)) {
                addText(cluster.check.prompt);
                addText(cluster.check.answer);
              }
            }
            if (isObj(card.example)) {
              addText(card.example.q);
              addText(card.example.explanation);
              addExample(card.example);
            }
            for (const question of Array.isArray(card.drill) ? card.drill : []) {
              if (!isObj(question)) continue;
              addText(question.q);
              addText(question.explanation);
              addExample(question);
            }
            for (const recall of Array.isArray(card.recalls) ? card.recalls : []) {
              if (!isObj(recall)) continue;
              addText(recall.prompt);
              addText(recall.answer);
            }
            if (isObj(card.recall)) {
              addText(card.recall.prompt);
              addText(card.recall.answer);
            }
          }
        }
      }
    }
    for (const pattern of Array.isArray(raw.patterns) ? raw.patterns : []) {
      if (!isObj(pattern)) continue;
      addText(pattern.howAsked);
      addText(pattern.trap);
    }
    return { texts, exampleSignatures };
  }

  function enrichmentEntryStrings(entry) {
    const strings = [];
    if (Array.isArray(entry.keyFacts)) strings.push(...entry.keyFacts.filter((item) => typeof item === 'string'));
    if (typeof entry.trap === 'string') strings.push(entry.trap);
    if (typeof entry.mnemonic === 'string') strings.push(entry.mnemonic);
    if (Array.isArray(entry.examples)) {
      for (const example of entry.examples) {
        if (!isObj(example)) continue;
        if (typeof example.q === 'string') strings.push(example.q);
        if (typeof example.explanation === 'string') strings.push(example.explanation);
      }
    }
    return strings;
  }

  function enrichmentEntryExamples(entry) {
    if (!Array.isArray(entry.examples)) return [];
    return entry.examples.filter((example) => isObj(example) && isText(example.q) && Array.isArray(example.options));
  }

  function exampleSignature(example) {
    return JSON.stringify([
      normalizedLetters(example.q),
      example.options.map((option) => normalizedLetters(option))
    ]);
  }

  function validateQuestion(question, prefix, errors) {
    if (!isObj(question)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    if (!isText(question.q)) errors.push(`${prefix}.q must be non-empty.`);
    if (
      !Array.isArray(question.options) ||
      question.options.length !== 4 ||
      !isTextArray(question.options)
    ) {
      errors.push(`${prefix}.options must contain exactly 4 non-empty strings.`);
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
      errors.push(`${prefix}.answer must be an integer from 0 to 3.`);
    }
    if (!isText(question.explanation)) errors.push(`${prefix}.explanation must be non-empty.`);
    if (!SOURCE_TYPES.includes(question.sourceType)) {
      errors.push(`${prefix}.sourceType is invalid.`);
    } else if (question.sourceType !== 'bcs-style' && !isText(question.sourceYear)) {
      errors.push(`${prefix}.sourceYear must be non-empty for ${question.sourceType}.`);
    }
  }

  function validatePromptAnswer(value, prefix, errors) {
    if (!isObj(value)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    if (!isText(value.prompt)) errors.push(`${prefix}.prompt must be non-empty.`);
    if (!isText(value.answer)) errors.push(`${prefix}.answer must be non-empty.`);
  }

  function validateStripBlock(block, prefix, errors) {
    if (!isObj(block)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    if (block.type !== 'strip') errors.push(`${prefix}.type must be "strip".`);
    if (!isText(block.title)) errors.push(`${prefix}.title must be non-empty.`);
    if (!Array.isArray(block.steps) || block.steps.length < 2 || block.steps.length > 10) {
      errors.push(`${prefix}.steps must contain 2 to 10 steps.`);
    } else {
      block.steps.forEach((step, index) => {
        const stepPrefix = `${prefix}.steps[${index}]`;
        if (!isObj(step)) {
          errors.push(`${stepPrefix} must be an object.`);
          return;
        }
        if (!isText(step.label)) errors.push(`${stepPrefix}.label must be non-empty.`);
        if (Object.prototype.hasOwnProperty.call(step, 'example') && !isText(step.example)) {
          errors.push(`${stepPrefix}.example must be non-empty.`);
        }
      });
    }
    if (Object.prototype.hasOwnProperty.call(block, 'example') && !isText(block.example)) {
      errors.push(`${prefix}.example must be non-empty.`);
    }
    if (Object.prototype.hasOwnProperty.call(block, 'contrast')) {
      if (!isObj(block.contrast)) {
        errors.push(`${prefix}.contrast must be an object.`);
      } else {
        if (!isText(block.contrast.good)) errors.push(`${prefix}.contrast.good must be non-empty.`);
        if (!isText(block.contrast.bad)) errors.push(`${prefix}.contrast.bad must be non-empty.`);
        if (Object.prototype.hasOwnProperty.call(block.contrast, 'note') && !isText(block.contrast.note)) {
          errors.push(`${prefix}.contrast.note must be non-empty.`);
        }
      }
    }
  }

  function getCardExample(card) {
    if (!isObj(card)) return null;
    if (isObj(card.example)) return card.example;
    if (Array.isArray(card.drill) && card.drill.length > 0 && isObj(card.drill[0])) {
      return card.drill[0];
    }
    return null;
  }

  function flattenContent(raw) {
    const source = isObj(raw) ? raw : {};
    const rawSubjects = Array.isArray(source.subjects) ? source.subjects : [];
    const rawPatterns = Array.isArray(source.patterns) ? source.patterns : [];
    const rawSourceLines = Array.isArray(source.sourceLines) ? source.sourceLines : [];

    const cardEnrichment = isObj(source.cardEnrichment) ? source.cardEnrichment : {};
    const patternEnrichment = isObj(source.patternEnrichment) ? source.patternEnrichment : {};
    const patterns = rawPatterns.filter(isObj).map((p) => ({
      ...p,
      exampleCardIds: [],
      enrichment: isText(p.id) && isObj(patternEnrichment[p.id]) ? patternEnrichment[p.id] : null
    }));
    const patternsById = {};
    for (const pattern of patterns) {
      if (isText(pattern.id)) patternsById[pattern.id] = pattern;
    }

    const chapters = [];
    const topics = [];
    const cards = [];
    const cardsById = {};
    const subjectsById = {};

    for (const subject of rawSubjects) {
      if (!isObj(subject)) continue;
      if (isText(subject.id)) subjectsById[subject.id] = subject;
      const subjectChapters = Array.isArray(subject.chapters) ? subject.chapters : [];
      for (const chapter of subjectChapters) {
        if (!isObj(chapter)) continue;
        const flatChapter = { ...chapter, subjectId: subject.id };
        chapters.push(flatChapter);
        const chapterTopics = Array.isArray(chapter.topics) ? chapter.topics : [];
        for (const topic of chapterTopics) {
          if (!isObj(topic)) continue;
          const flatTopic = { ...topic, subjectId: subject.id, chapterId: chapter.id };
          topics.push(flatTopic);
          const topicCards = Array.isArray(topic.cards) ? topic.cards : [];
          for (const card of topicCards) {
            if (!isObj(card)) continue;
            const flatCard = {
              ...card,
              subjectId: subject.id,
              chapterId: chapter.id,
              topicId: topic.id,
              enrichment: isText(card.id) && isObj(cardEnrichment[card.id]) ? cardEnrichment[card.id] : null
            };
            cards.push(flatCard);
            if (isText(flatCard.id)) cardsById[flatCard.id] = flatCard;
            if (flatCard.ready === true && isText(flatCard.patternId)) {
              const pattern = patternsById[flatCard.patternId];
              if (pattern) pattern.exampleCardIds.push(flatCard.id);
            }
          }
        }
      }
    }

    const flat = {
      meta: source.meta,
      subjectGuides: isObj(source.subjectGuides) ? source.subjectGuides : {},
      subjects: rawSubjects,
      chapters,
      topics,
      cards,
      patterns,
      patternsById,
      sourceLines: rawSourceLines.filter(isObj).map((line) => ({ ...line })),
      cardsById,
      subjectsById
    };
    flat.questionBank = ExamCore.buildQuestionBank(flat, source.questions, source.examQuestions);
    flat.questionsById = flat.questionBank.byId;
    return flat;
  }

  function validateContent(raw) {
    const errors = [];
    const stats = {
      subjects: 0,
      chapters: 0,
      topics: 0,
      cardsPlanned: 0,
      cardsReady: 0,
      cardsInWriting: 0,
      cardsEnriched: 0,
      cardEnrichmentExamples: 0,
      patternsPlanned: 0,
      patternsReady: 0,
      patternsEnriched: 0,
      patternEnrichmentExamples: 0,
      enrichmentExamples: 0,
      enrichmentKeyFacts: 0,
      sourceLines: 0,
      readyStrengthByDefaultProfile: 0,
      readyNonStrengthP0P1: 0,
      questionsTotal: 0,
      questionsAuthored: 0,
      questionsCompiled: 0,
      questionsBySubject: {}
    };

    try {
      if (!isObj(raw)) {
        errors.push('Content data is missing or is not an object.');
        return { ok: false, errors, stats };
      }

      const meta = isObj(raw.meta) ? raw.meta : {};
      if (!isObj(raw.meta)) errors.push('meta is missing or invalid.');

      const marks = isObj(meta.marks) ? meta.marks : {};
      for (const [subjectId, expected] of Object.entries(FIXED_MARKS)) {
        if (marks[subjectId] !== expected) {
          errors.push(`meta.marks.${subjectId} must be ${expected}.`);
        }
      }
      for (const key of Object.keys(marks)) {
        if (!(key in FIXED_MARKS)) errors.push(`meta.marks contains unknown subject "${key}".`);
      }
      const markTotal = Object.values(marks).reduce(
        (sum, value) => sum + (typeof value === 'number' && Number.isFinite(value) ? value : 0),
        0
      );
      if (markTotal !== 200) errors.push('meta.marks must total 200.');
      if (meta.totalMarks !== 200) errors.push('meta.totalMarks must be 200.');

      const tagOptions = Array.isArray(meta.strengthTagOptions) ? meta.strengthTagOptions : [];
      const knownTags = new Set(
        tagOptions.filter(isObj).map((option) => option.id).filter(isText)
      );
      if (tagOptions.length === 0) errors.push('meta.strengthTagOptions must not be empty.');
      const defaultTags = Array.isArray(meta.defaultProfileTags)
        ? meta.defaultProfileTags.filter(isText)
        : [];
      if (defaultTags.length === 0) errors.push('meta.defaultProfileTags must not be empty.');
      for (const tag of defaultTags) {
        if (!knownTags.has(tag)) errors.push(`meta.defaultProfileTags contains unknown tag "${tag}".`);
      }

      const rawSubjects = Array.isArray(raw.subjects) ? raw.subjects : null;
      if (!rawSubjects) errors.push('subjects must be an array.');
      const subjects = rawSubjects || [];
      const subjectById = new Map();
      for (const subject of subjects) {
        if (!isObj(subject)) {
          errors.push('subject entry is invalid.');
          continue;
        }
        if (!isText(subject.id)) {
          errors.push('subject is missing a non-empty id.');
          continue;
        }
        if (subjectById.has(subject.id)) {
          errors.push(`duplicate subject id "${subject.id}".`);
          continue;
        }
        subjectById.set(subject.id, subject);
        if (!(subject.id in FIXED_MARKS)) {
          errors.push(`unknown subject id "${subject.id}".`);
        } else if (subject.marks !== FIXED_MARKS[subject.id]) {
          errors.push(`subject "${subject.id}" marks must be ${FIXED_MARKS[subject.id]}.`);
        }
        if (!isText(subject.title)) errors.push(`subject "${subject.id}" title must be non-empty.`);
        if (!isText(subject.titleBn)) errors.push(`subject "${subject.id}" titleBn must be non-empty.`);
        if (!isText(subject.intro)) errors.push(`subject "${subject.id}" intro must be non-empty.`);
      }
      for (const subjectId of Object.keys(FIXED_MARKS)) {
        if (!subjectById.has(subjectId)) errors.push(`missing subject "${subjectId}".`);
      }
      stats.subjects = subjectById.size;

      const rawPatterns = Array.isArray(raw.patterns) ? raw.patterns : null;
      if (!rawPatterns) errors.push('patterns must be an array.');
      const patternById = new Map();
      const patternOrder = [];
      for (const pattern of rawPatterns || []) {
        if (!isObj(pattern)) {
          errors.push('pattern entry is invalid.');
          continue;
        }
        if (!isText(pattern.id)) {
          errors.push('pattern is missing a non-empty id.');
          continue;
        }
        if (patternById.has(pattern.id)) {
          errors.push(`duplicate pattern id "${pattern.id}".`);
          continue;
        }
        patternById.set(pattern.id, pattern);
        patternOrder.push(pattern);
        stats.patternsPlanned++;
        if (!isText(pattern.title)) errors.push(`pattern "${pattern.id}" title must be non-empty.`);
        if (!subjectById.has(pattern.subjectId)) {
          errors.push(`pattern "${pattern.id}" has unknown subjectId "${pattern.subjectId}".`);
        }
        if (typeof pattern.ready !== 'boolean') {
          errors.push(`pattern "${pattern.id}" ready must be a boolean.`);
        }
        if (pattern.ready === true) {
          stats.patternsReady++;
          if (!isText(pattern.howAsked)) {
            errors.push(`ready pattern "${pattern.id}" must have a non-empty howAsked.`);
          }
          if (!isText(pattern.trap)) {
            errors.push(`ready pattern "${pattern.id}" must have a non-empty trap.`);
          }
        }
      }

      const seenChapterIds = new Set();
      const seenTopicIds = new Set();
      const seenCardIds = new Set();
      const seenRanks = new Set();
      const cardById = new Map();
      const readyEnrichmentTargets = [];
      const patternReadyUse = new Map();

      function claimUnique(seen, id, kind) {
        if (!isText(id)) {
          errors.push(`${kind} is missing a non-empty id.`);
          return false;
        }
        if (seen.has(id)) {
          errors.push(`duplicate ${kind} id "${id}".`);
          return false;
        }
        seen.add(id);
        return true;
      }

      for (const subject of subjects) {
        if (!isObj(subject) || !isText(subject.id)) continue;
        const chapters = Array.isArray(subject.chapters) ? subject.chapters : [];
        if (chapters.length === 0) {
          errors.push(`subject "${subject.id}" must have at least one chapter.`);
          continue;
        }
        for (const chapter of chapters) {
          if (!isObj(chapter)) {
            errors.push(`subject "${subject.id}" has an invalid chapter entry.`);
            continue;
          }
          claimUnique(seenChapterIds, chapter.id, 'chapter');
          stats.chapters++;
          if (!isText(chapter.title)) {
            errors.push(`chapter "${chapter.id || '(missing id)'}" title must be non-empty.`);
          }
          const topics = Array.isArray(chapter.topics) ? chapter.topics : [];
          if (topics.length === 0) {
            errors.push(`chapter "${chapter.id || '(missing id)'}" must have at least one topic.`);
            continue;
          }
          for (const topic of topics) {
            if (!isObj(topic)) {
              errors.push(`chapter "${chapter.id || '(missing id)'}" has an invalid topic entry.`);
              continue;
            }
            claimUnique(seenTopicIds, topic.id, 'topic');
            stats.topics++;
            if (!isText(topic.title)) {
              errors.push(`topic "${topic.id || '(missing id)'}" title must be non-empty.`);
            }
            if (!isText(topic.overview)) {
              errors.push(`topic "${topic.id || '(missing id)'}" overview must be non-empty.`);
            }
            const cards = Array.isArray(topic.cards) ? topic.cards : [];
            if (cards.length === 0) {
              errors.push(`topic "${topic.id || '(missing id)'}" must have at least one card.`);
              continue;
            }
            for (const card of cards) {
              stats.cardsPlanned++;
              if (!isObj(card)) {
                errors.push(`topic "${topic.id || '(missing id)'}" has an invalid card entry.`);
                continue;
              }
              const label = isText(card.id) ? `card "${card.id}"` : 'a card';
              const cardIdUnique = claimUnique(seenCardIds, card.id, 'card');
              if (isText(card.id) && cardIdUnique) {
                cardById.set(card.id, { subjectId: subject.id });
              }

              if (!isText(card.title)) errors.push(`${label} title must be non-empty.`);
              if (!BAND_ORDER.includes(card.band)) {
                errors.push(`${label} band must be one of ${BAND_ORDER.join(', ')}.`);
              }
              if (!Number.isInteger(card.priorityRank) || card.priorityRank < 1) {
                errors.push(`${label} priorityRank must be a positive integer.`);
              } else if (seenRanks.has(card.priorityRank)) {
                errors.push(`duplicate priorityRank ${card.priorityRank} on ${label}.`);
              } else {
                seenRanks.add(card.priorityRank);
              }
              if (card.minutes !== 15 && card.minutes !== 20) {
                errors.push(`${label} minutes must be 15 or 20.`);
              }
              if (!Array.isArray(card.strengthTags)) {
                errors.push(`${label} strengthTags must be an array.`);
              } else {
                for (const tag of card.strengthTags) {
                  if (!knownTags.has(tag)) {
                    errors.push(`${label} has unknown strengthTag "${tag}".`);
                  }
                }
              }
              if (!isText(card.patternId)) {
                errors.push(`${label} patternId must be non-empty.`);
              }
              const pattern = isText(card.patternId) ? patternById.get(card.patternId) : null;
              if (isText(card.patternId) && !pattern) {
                errors.push(`${label} references unknown pattern "${card.patternId}".`);
              }
              if (pattern && pattern.subjectId !== subject.id) {
                errors.push(`${label} uses pattern "${pattern.id}" from another subject.`);
              }
              if (typeof card.ready !== 'boolean') {
                errors.push(`${label} ready must be a boolean.`);
              }

              if (card.ready === true) {
                if (!isText(card.why)) errors.push(`${label} why must be non-empty.`);
                if (Object.prototype.hasOwnProperty.call(card, 'clusters')) {
                  if (
                    !Array.isArray(card.clusters) ||
                    card.clusters.length < 3 ||
                    card.clusters.length > 5
                  ) {
                    errors.push(`${label} clusters must contain 3 to 5 entries.`);
                  } else {
                    let clusterMinutes = 0;
                    card.clusters.forEach((cluster, clusterIndex) => {
                      const prefix = `${label} cluster ${clusterIndex + 1}`;
                      if (!isObj(cluster)) {
                        errors.push(`${prefix} must be an object.`);
                        return;
                      }
                      if (!isText(cluster.title)) errors.push(`${prefix}.title must be non-empty.`);
                      if (
                        !Number.isInteger(cluster.minutes) ||
                        cluster.minutes < 1 ||
                        cluster.minutes > 10
                      ) {
                        errors.push(`${prefix}.minutes must be an integer from 1 to 10.`);
                      } else {
                        clusterMinutes += cluster.minutes;
                      }
                      if (
                        !Array.isArray(cluster.points) ||
                        cluster.points.length < 4 ||
                        cluster.points.length > 8
                      ) {
                        errors.push(`${prefix}.points must contain 4 to 8 entries.`);
                      } else {
                        cluster.points.forEach((point, pointIndex) => {
                          const pointPrefix = `${prefix}.points[${pointIndex}]`;
                          if (isText(point)) return;
                          if (isObj(point)) {
                            validateStripBlock(point, pointPrefix, errors);
                            return;
                          }
                          errors.push(`${pointPrefix} must be a non-empty string or strip block.`);
                        });
                      }
                      validatePromptAnswer(cluster.check, `${prefix}.check`, errors);
                    });
                    const minMinutes = card.minutes - 4;
                    const maxMinutes = card.minutes - 2;
                    if (clusterMinutes < minMinutes || clusterMinutes > maxMinutes) {
                      errors.push(`${label} cluster minutes must total ${minMinutes} to ${maxMinutes}.`);
                    }
                  }
                  if (
                    !Array.isArray(card.drill) ||
                    card.drill.length < 5 ||
                    card.drill.length > 8
                  ) {
                    errors.push(`${label} drill must contain 5 to 8 questions.`);
                  } else {
                    card.drill.forEach((question, questionIndex) => {
                      validateQuestion(question, `${label} drill[${questionIndex}]`, errors);
                    });
                  }
                  if (
                    !Array.isArray(card.recalls) ||
                    card.recalls.length < 2 ||
                    card.recalls.length > 4
                  ) {
                    errors.push(`${label} recalls must contain 2 to 4 entries.`);
                  } else {
                    card.recalls.forEach((recall, recallIndex) => {
                      validatePromptAnswer(recall, `${label} recalls[${recallIndex}]`, errors);
                    });
                  }
                } else {
                  if (!Array.isArray(card.learn) || card.learn.length < 1 || card.learn.length > 6 || !isTextArray(card.learn)) {
                    errors.push(`${label} learn must contain 1 to 6 non-empty strings.`);
                  }
                  validateQuestion(card.example, `${label} example`, errors);
                  validatePromptAnswer(card.recall, `${label} recall`, errors);
                }

                if (pattern && pattern.ready !== true) {
                  errors.push(`${label} is ready but its pattern "${pattern.id}" is not ready.`);
                }
                if (pattern) {
                  patternReadyUse.set(pattern.id, (patternReadyUse.get(pattern.id) || 0) + 1);
                }
                readyEnrichmentTargets.push({ id: card.id, subjectId: subject.id, label });

                stats.cardsReady++;
                const tags = Array.isArray(card.strengthTags) ? card.strengthTags : [];
                const isStrength = tags.some((tag) => defaultTags.includes(tag));
                if (isStrength) stats.readyStrengthByDefaultProfile++;
                else if (card.band === 'P0' || card.band === 'P1') stats.readyNonStrengthP0P1++;
              } else if (card.ready === false) {
                stats.cardsInWriting++;
              }
            }
          }
        }
      }

      for (const [patternId, pattern] of patternById.entries()) {
        if (pattern.ready === true && !patternReadyUse.get(patternId)) {
          errors.push(`ready pattern "${patternId}" must have at least one ready card using it.`);
        }
      }

      const cardEnrichment = isObj(raw.cardEnrichment) ? raw.cardEnrichment : null;
      const patternEnrichment = isObj(raw.patternEnrichment) ? raw.patternEnrichment : null;
      if (!cardEnrichment) errors.push('cardEnrichment must be an object keyed by card id.');
      if (!patternEnrichment) errors.push('patternEnrichment must be an object keyed by pattern id.');
      const cardEnrichmentMap = cardEnrichment || {};
      const patternEnrichmentMap = patternEnrichment || {};
      for (const id of Object.keys(cardEnrichmentMap)) {
        if (!cardById.has(id)) errors.push(`cardEnrichment references unknown card "${id}".`);
      }
      for (const id of Object.keys(patternEnrichmentMap)) {
        if (!patternById.has(id)) errors.push(`patternEnrichment references unknown pattern "${id}".`);
      }
      const baseline = collectEnrichmentBaseline(raw);
      const seenEnrichmentExamples = new Set();
      const validateTarget = (kind, target) => {
        const map = kind === 'card' ? cardEnrichmentMap : patternEnrichmentMap;
        const prefix = `${kind} "${target.id}" enrichment`;
        if (!Object.prototype.hasOwnProperty.call(map, target.id)) {
          errors.push(`${kind} "${target.id}" requires an enrichment entry.`);
          return;
        }
        const entry = map[target.id];
        validateEnrichmentEntry(entry, prefix, target.subjectId, errors);
        if (!isObj(entry)) return;
        if (kind === 'card') stats.cardsEnriched++;
        else stats.patternsEnriched++;
        const exampleCount = Array.isArray(entry.examples) ? entry.examples.length : 0;
        if (kind === 'card') stats.cardEnrichmentExamples += exampleCount;
        else stats.patternEnrichmentExamples += exampleCount;
        stats.enrichmentExamples += exampleCount;
        if (Array.isArray(entry.keyFacts)) stats.enrichmentKeyFacts += entry.keyFacts.length;
        for (const text of enrichmentEntryStrings(entry)) {
          const normalized = normalizeEnrichmentText(text);
          if (normalized.length >= 20 && baseline.texts.has(normalized)) {
            errors.push(`${prefix} duplicates existing lesson content verbatim.`);
          }
        }
        for (const example of enrichmentEntryExamples(entry)) {
          if (example.options.some((option) => typeof option !== 'string')) continue;
          const sig = exampleSignature(example);
          if (baseline.exampleSignatures.has(sig)) {
            errors.push(`${prefix} example duplicates an existing question.`);
          }
          if (seenEnrichmentExamples.has(sig)) {
            errors.push(`${prefix} example duplicates another enrichment example.`);
          } else {
            seenEnrichmentExamples.add(sig);
          }
        }
      };
      for (const target of readyEnrichmentTargets) validateTarget('card', target);
      for (const pattern of patternOrder) {
        validateTarget('pattern', { id: pattern.id, subjectId: pattern.subjectId });
      }

      const rawSourceLines = Array.isArray(raw.sourceLines) ? raw.sourceLines : null;
      if (!rawSourceLines) errors.push('sourceLines must be an array.');
      const seenSourceIds = new Set();
      const referencedCards = new Set();
      const sourceCountBySubject = new Map();
      for (const line of rawSourceLines || []) {
        stats.sourceLines++;
        if (!isObj(line)) {
          errors.push('source line entry is invalid.');
          continue;
        }
        claimUnique(seenSourceIds, line.id, 'source line');
        const lineLabel = isText(line.id) ? `source line "${line.id}"` : 'a source line';
        if (!subjectById.has(line.subjectId)) {
          errors.push(`${lineLabel} has unknown subjectId "${line.subjectId}".`);
        } else {
          sourceCountBySubject.set(line.subjectId, (sourceCountBySubject.get(line.subjectId) || 0) + 1);
        }
        if (!isText(line.text)) errors.push(`${lineLabel} text must be non-empty.`);
        if (!Array.isArray(line.cardIds) || line.cardIds.length === 0) {
          errors.push(`${lineLabel} must map to at least one card.`);
          continue;
        }
        for (const cardId of line.cardIds) {
          const cardRef = cardById.get(cardId);
          if (!cardRef) {
            errors.push(`${lineLabel} maps to unknown card "${cardId}".`);
          } else if (cardRef.subjectId !== line.subjectId) {
            errors.push(`${lineLabel} maps to card "${cardId}" from another subject.`);
          } else {
            referencedCards.add(cardId);
          }
        }
      }

      for (const cardId of cardById.keys()) {
        if (!referencedCards.has(cardId)) {
          errors.push(`card "${cardId}" is not mapped from any source line.`);
        }
      }
      for (const subjectId of subjectById.keys()) {
        if (!sourceCountBySubject.get(subjectId)) {
          errors.push(`subject "${subjectId}" must have at least one source line.`);
        }
      }

      const bankStats = ExamCore.validateQuestionBank(raw, errors);
      stats.questionsTotal = bankStats.total;
      stats.questionsAuthored = bankStats.authored;
      stats.questionsCompiled = bankStats.compiled;
      stats.questionsBySubject = bankStats.bySubject;
    } catch (error) {
      errors.push(`Validation could not complete: ${error && error.message ? error.message : String(error)}`);
    }

    return { ok: errors.length === 0, errors, stats };
  }

  const COUNTED_KINDS = new Set(['card', 'review', 'rapid-review', 'drill']);
  const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function parseDayKey(key) {
    if (typeof key !== 'string') return null;
    const match = DAY_RE.exec(key);
    if (!match) return null;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      return null;
    }
    return date;
  }

  function isValidDayKey(key) {
    return parseDayKey(key) !== null;
  }

  function formatUTCDay(date) {
    const year = String(date.getUTCFullYear()).padStart(4, '0');
    const month = String(date.getUTCMonth() + 1).padStart(2, '0');
    const day = String(date.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function dayKey(date = new Date()) {
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) {
      throw new Error('Invalid date for dayKey.');
    }
    const year = String(value.getFullYear()).padStart(4, '0');
    const month = String(value.getMonth() + 1).padStart(2, '0');
    const day = String(value.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  function addDays(key, n) {
    const date = parseDayKey(key);
    if (!date) throw new Error(`Invalid day key: ${key}`);
    if (!Number.isInteger(n)) throw new Error('addDays expects an integer day offset.');
    date.setUTCDate(date.getUTCDate() + n);
    return formatUTCDay(date);
  }

  function diffDays(fromKey, toKey) {
    const from = parseDayKey(fromKey);
    const to = parseDayKey(toKey);
    if (!from || !to) throw new Error('diffDays expects valid day keys.');
    return Math.round((to.getTime() - from.getTime()) / 86400000);
  }

  function clampNumber(value, fallback, min, max) {
    const number = typeof value === 'number' && Number.isFinite(value) ? value : fallback;
    return Math.min(max, Math.max(min, Math.round(number)));
  }

  const STATE_VERSION = 3;
  const BOOKMARK_KINDS = ['cards', 'questions', 'facts'];
  const NOTE_TARGET_RE = /^(card|question|fact):.+$/;
  const NOTE_MAX_LENGTH = 4000;
  const BOOKMARK_MAX_ITEMS = 500;

  function emptyBookmarks() {
    return { cards: {}, questions: {}, facts: {} };
  }

  function createInitialState(meta, _todayKey) {
    const source = isObj(meta) ? meta : {};
    const examDate = isValidDayKey(source.examDateDefault) ? source.examDateDefault : '2027-03-01';
    return {
      version: STATE_VERSION,
      settings: {
        examDate,
        normalCapacity: clampNumber(source.normalCapacityDefault, 3, 1, 5),
        bufferDays: clampNumber(source.bufferDaysDefault, 12, 0, 30),
        profileTags: Array.isArray(source.defaultProfileTags)
          ? source.defaultProfileTags.filter(isText).slice()
          : []
      },
      progress: {},
      history: [],
      examAttempts: [],
      recall: { items: {} },
      bookmarks: emptyBookmarks(),
      notes: {}
    };
  }

  function isBookmarked(state, kind, id) {
    if (!BOOKMARK_KINDS.includes(kind) || !isText(id)) return false;
    const group = state && isObj(state.bookmarks) && isObj(state.bookmarks[kind]) ? state.bookmarks[kind] : null;
    const entry = group ? group[id] : null;
    return Boolean(isObj(entry) && entry.removed !== true);
  }

  function toggleBookmark(state, kind, id, nowIso) {
    if (!BOOKMARK_KINDS.includes(kind)) throw new Error('Unknown bookmark kind.');
    if (!isText(id)) throw new Error('Bookmark id must be non-empty.');
    const date = new Date(nowIso);
    if (typeof nowIso !== 'string' || Number.isNaN(date.getTime())) throw new Error('Invalid timestamp.');
    const next = clone(isObj(state) ? state : {});
    if (!isObj(next.bookmarks)) next.bookmarks = emptyBookmarks();
    for (const key of BOOKMARK_KINDS) {
      if (!isObj(next.bookmarks[key])) next.bookmarks[key] = {};
    }
    const active = isBookmarked(next, kind, id);
    if (!active) {
      const activeCount = Object.values(next.bookmarks[kind]).filter((entry) => isObj(entry) && entry.removed !== true).length;
      if (activeCount >= BOOKMARK_MAX_ITEMS) throw new Error('Bookmark limit reached for this kind.');
    }
    next.bookmarks[kind][id] = { at: nowIso, removed: active };
    return next;
  }

  function getNote(state, targetKey) {
    if (!isText(targetKey) || !isObj(state) || !isObj(state.notes)) return null;
    const entry = state.notes[targetKey];
    if (!isObj(entry) || !isText(entry.text)) return null;
    return { text: entry.text, updatedAt: entry.updatedAt || '' };
  }

  function setNote(state, targetKey, text, nowIso) {
    if (typeof targetKey !== 'string' || !NOTE_TARGET_RE.test(targetKey) || targetKey.length > 200) {
      throw new Error('Unknown note target.');
    }
    if (typeof text !== 'string') throw new Error('Note text must be a string.');
    const clean = text.replace(/\r\n/g, '\n').trim();
    if (clean.length > NOTE_MAX_LENGTH) throw new Error(`Notes can be at most ${NOTE_MAX_LENGTH} characters.`);
    const date = new Date(nowIso);
    if (typeof nowIso !== 'string' || Number.isNaN(date.getTime())) throw new Error('Invalid timestamp.');
    const next = clone(isObj(state) ? state : {});
    if (!isObj(next.notes)) next.notes = {};
    if (!clean) {
      const existing = next.notes[targetKey];
      if (isObj(existing) && existing.text === '') return next;
      next.notes[targetKey] = { text: '', updatedAt: nowIso };
    } else {
      next.notes[targetKey] = { text: clean, updatedAt: nowIso };
    }
    return next;
  }

  function sanitizeBookmarks(candidate) {
    const result = emptyBookmarks();
    if (!isObj(candidate)) return result;
    for (const kind of BOOKMARK_KINDS) {
      if (!isObj(candidate[kind])) continue;
      const entries = Object.entries(candidate[kind])
        .filter(([id, entry]) => isText(id) && id.length <= 400 && isObj(entry) && isText(entry.at) && typeof entry.removed === 'boolean')
        .sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0))
        .slice(0, BOOKMARK_MAX_ITEMS);
      for (const [id, entry] of entries) {
        result[kind][id] = { at: entry.at, removed: entry.removed };
      }
    }
    return result;
  }

  function sanitizeNotes(candidate) {
    const notes = {};
    if (!isObj(candidate)) return notes;
    for (const [key, entry] of Object.entries(candidate)) {
      if (typeof key !== 'string' || !NOTE_TARGET_RE.test(key) || key.length > 200) continue;
      if (!isObj(entry) || typeof entry.text !== 'string' || !isText(entry.updatedAt)) continue;
      const text = entry.text.replace(/\r\n/g, '\n').trim().slice(0, NOTE_MAX_LENGTH);
      notes[key] = { text, updatedAt: entry.updatedAt };
    }
    return notes;
  }

  function validateBookmarksShape(candidate) {
    if (!isObj(candidate)) return 'Progress file has an invalid bookmarks block.';
    for (const kind of BOOKMARK_KINDS) {
      if (!isObj(candidate[kind])) return 'Progress file has an invalid bookmarks block.';
      for (const [id, entry] of Object.entries(candidate[kind])) {
        if (!isText(id) || id.length > 400) return 'Progress file has an invalid bookmark id.';
        if (!isObj(entry) || !isText(entry.at) || typeof entry.removed !== 'boolean') {
          return 'Progress file has an invalid bookmark entry.';
        }
      }
    }
    return '';
  }

  function validateNotesShape(candidate) {
    if (!isObj(candidate)) return 'Progress file has an invalid notes block.';
    for (const [key, entry] of Object.entries(candidate)) {
      if (typeof key !== 'string' || !NOTE_TARGET_RE.test(key) || key.length > 200) {
        return 'Progress file has an invalid note target.';
      }
      if (!isObj(entry) || typeof entry.text !== 'string' || !isText(entry.updatedAt)) {
        return 'Progress file has an invalid note entry.';
      }
      if (entry.text.length > NOTE_MAX_LENGTH) return 'Progress file has a note that is too long.';
    }
    return '';
  }

  function getReadyCard(content, cardId) {
    const card = content && content.cardsById ? content.cardsById[cardId] : null;
    if (!card) throw new Error(`Unknown card "${cardId}".`);
    if (card.ready !== true) throw new Error(`Card "${cardId}" is not ready.`);
    return card;
  }

  function assertResult(result) {
    if (result !== 'solid' && result !== 'shaky') {
      throw new Error('Result must be "solid" or "shaky".');
    }
  }

  function nowContext(nowIso) {
    const date = new Date(nowIso);
    if (Number.isNaN(date.getTime())) throw new Error('Invalid timestamp.');
    return { at: nowIso, day: dayKey(date) };
  }

  function completeCard(state, content, cardId, result, nowIso) {
    assertResult(result);
    getReadyCard(content, cardId);
    if (state.progress && Object.prototype.hasOwnProperty.call(state.progress, cardId)) {
      return state;
    }

    const { at, day } = nowContext(nowIso);
    const next = clone(state);
    if (!isObj(next.progress)) next.progress = {};
    if (!Array.isArray(next.history)) next.history = [];

    next.progress[cardId] = result === 'shaky'
      ? {
          status: 'done-needs-pass',
          completedAt: at,
          lastReviewedAt: null,
          nextReviewAt: addDays(day, 2),
          reviewStep: 1
        }
      : {
          status: 'done-solid',
          completedAt: at,
          lastReviewedAt: null,
          nextReviewAt: null,
          reviewStep: 0
        };
    next.history.push({ at, day, kind: 'card', cardId, result });
    return next;
  }

  function recordReview(state, content, cardId, result, nowIso) {
    assertResult(result);
    getReadyCard(content, cardId);
    if (!state.progress || !isObj(state.progress[cardId])) {
      throw new Error(`Card "${cardId}" has not been completed.`);
    }

    const { at, day } = nowContext(nowIso);
    const next = clone(state);
    const progress = next.progress[cardId];
    progress.lastReviewedAt = at;

    if (result === 'solid') {
      progress.status = 'done-solid';
      progress.nextReviewAt = null;
      progress.reviewStep = 0;
    } else {
      const step = Number.isInteger(progress.reviewStep) && progress.reviewStep >= 0
        ? progress.reviewStep
        : 0;
      progress.status = 'done-needs-pass';
      if (step >= 1) {
        progress.nextReviewAt = addDays(day, 7);
        progress.reviewStep = step + 1;
      } else {
        progress.nextReviewAt = addDays(day, 2);
        progress.reviewStep = 1;
      }
    }

    if (!Array.isArray(next.history)) next.history = [];
    next.history.push({ at, day, kind: 'review', cardId, result });
    return next;
  }

  function recordDrill(state, content, results, nowIso) {
    if (!Array.isArray(results) || results.length === 0) {
      throw new Error('Drill results must not be empty.');
    }

    const seen = new Set();
    const items = [];
    for (const item of results) {
      if (!isObj(item) || !isText(item.cardId) || typeof item.correct !== 'boolean') {
        throw new Error('Invalid drill result.');
      }
      if (seen.has(item.cardId)) continue;
      seen.add(item.cardId);
      getReadyCard(content, item.cardId);
      if (!state.progress || !isObj(state.progress[item.cardId])) {
        throw new Error(`Card "${item.cardId}" has not been completed.`);
      }
      items.push({ cardId: item.cardId, correct: item.correct });
    }

    const { at, day } = nowContext(nowIso);
    const next = clone(state);
    const cardIds = [];
    const missedCardIds = [];
    for (const item of items) {
      const progress = next.progress[item.cardId];
      progress.lastReviewedAt = at;
      cardIds.push(item.cardId);
      if (!item.correct) {
        progress.status = 'done-needs-pass';
        progress.nextReviewAt = addDays(day, 2);
        progress.reviewStep = 1;
        missedCardIds.push(item.cardId);
      }
    }
    if (!Array.isArray(next.history)) next.history = [];
    next.history.push({
      at,
      day,
      kind: 'drill',
      cardIds,
      missedCardIds,
      correctCount: items.length - missedCardIds.length,
      total: items.length
    });
    return next;
  }

  function getActiveStudyDayCount(state) {
    const days = new Set();
    const history = state && Array.isArray(state.history) ? state.history : [];
    for (const event of history) {
      if (isObj(event) && event.kind === 'card' && isValidDayKey(event.day)) {
        days.add(event.day);
      }
    }
    return days.size;
  }

  function isReentryActive(meta, state) {
    const threshold = isObj(meta) && Number.isInteger(meta.reentryActiveDays) && meta.reentryActiveDays > 0
      ? meta.reentryActiveDays
      : 7;
    return getActiveStudyDayCount(state) < threshold;
  }

  function isFinalSprint(meta, state, todayKey) {
    try {
      if (!state || !isObj(state.settings) || !isValidDayKey(state.settings.examDate) || !isValidDayKey(todayKey)) {
        return false;
      }
      const fallback = isObj(meta) && Number.isInteger(meta.bufferDaysDefault) ? meta.bufferDaysDefault : 12;
      const bufferDays = Number.isInteger(state.settings.bufferDays) ? state.settings.bufferDays : fallback;
      return diffDays(todayKey, state.settings.examDate) <= bufferDays;
    } catch (_error) {
      return false;
    }
  }

  function getDueReviewCardIds(content, state, todayKey) {
    if (!isValidDayKey(todayKey)) return [];
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cardsById = content && content.cardsById ? content.cardsById : {};
    const rows = [];

    for (const [cardId, entry] of Object.entries(progress)) {
      if (!isObj(entry)) continue;
      if (entry.status !== 'done-needs-pass') continue;
      if (!isValidDayKey(entry.nextReviewAt) || entry.nextReviewAt > todayKey) continue;
      const card = cardsById[cardId];
      if (!card || card.ready !== true) continue;
      const band = BAND_ORDER.indexOf(card.band);
      rows.push({
        cardId,
        nextReviewAt: entry.nextReviewAt,
        band: band === -1 ? BAND_ORDER.length : band,
        rank: Number.isInteger(card.priorityRank) ? card.priorityRank : Number.MAX_SAFE_INTEGER
      });
    }

    rows.sort((a, b) => (
      a.nextReviewAt.localeCompare(b.nextReviewAt) ||
      a.band - b.band ||
      a.rank - b.rank ||
      a.cardId.localeCompare(b.cardId)
    ));
    return rows.map((row) => row.cardId);
  }

  function getCompletionCounts(state, todayKey) {
    if (!isValidDayKey(todayKey)) return { doneToday: 0, last7Days: 0 };
    const start = addDays(todayKey, -6);
    const history = state && Array.isArray(state.history) ? state.history : [];
    let doneToday = 0;
    let last7Days = 0;
    for (const event of history) {
      if (!isObj(event) || !COUNTED_KINDS.has(event.kind) || !isValidDayKey(event.day)) continue;
      if (event.day === todayKey) doneToday++;
      if (event.day >= start && event.day <= todayKey) last7Days++;
    }
    return { doneToday, last7Days };
  }

  function isValidHistoryEvent(event) {
    if (!isObj(event) || !isText(event.at) || !isValidDayKey(event.day)) return false;
    if (event.kind === 'card' || event.kind === 'review' || event.kind === 'rapid-review') {
      return isText(event.cardId) && (event.result === 'solid' || event.result === 'shaky');
    }
    if (event.kind === 'drill') {
      return (
        Array.isArray(event.cardIds) &&
        event.cardIds.length > 0 &&
        event.cardIds.every(isText) &&
        Array.isArray(event.missedCardIds) &&
        event.missedCardIds.every(isText) &&
        Number.isInteger(event.correctCount) &&
        Number.isInteger(event.total) &&
        event.total === event.cardIds.length
      );
    }
    return false;
  }

  function sanitizeState(meta, candidate) {
    const fresh = createInitialState(meta);
    try {
      if (!isObj(candidate) || (candidate.version !== 1 && candidate.version !== 2 && candidate.version !== 3)) return fresh;

      const next = {
        version: STATE_VERSION,
        settings: {
          examDate: fresh.settings.examDate,
          normalCapacity: fresh.settings.normalCapacity,
          bufferDays: fresh.settings.bufferDays,
          profileTags: fresh.settings.profileTags.slice()
        },
        progress: {},
        history: [],
        examAttempts: [],
        recall: { items: {} },
        bookmarks: emptyBookmarks(),
        notes: {}
      };

      const settings = isObj(candidate.settings) ? candidate.settings : {};
      if (isValidDayKey(settings.examDate)) next.settings.examDate = settings.examDate;
      next.settings.normalCapacity = clampNumber(
        settings.normalCapacity,
        fresh.settings.normalCapacity,
        1,
        5
      );
      next.settings.bufferDays = clampNumber(settings.bufferDays, fresh.settings.bufferDays, 0, 30);

      const metaObj = isObj(meta) ? meta : {};
      const knownTags = new Set(
        (Array.isArray(metaObj.strengthTagOptions) ? metaObj.strengthTagOptions : [])
          .filter(isObj)
          .map((option) => option.id)
          .filter(isText)
      );
      if (Array.isArray(settings.profileTags)) {
        const tags = [];
        for (const tag of settings.profileTags) {
          if (isText(tag) && knownTags.has(tag) && !tags.includes(tag)) tags.push(tag);
        }
        if (tags.length > 0) next.settings.profileTags = tags;
      }

      if (isObj(candidate.progress)) {
        for (const [cardId, entry] of Object.entries(candidate.progress)) {
          if (!isText(cardId) || !isObj(entry)) continue;
          if (entry.status !== 'done-solid' && entry.status !== 'done-needs-pass') continue;
          if (!isText(entry.completedAt)) continue;
          if (entry.lastReviewedAt !== null && entry.lastReviewedAt !== undefined && !isText(entry.lastReviewedAt)) {
            continue;
          }
          let nextReviewAt = null;
          if (entry.nextReviewAt !== null && entry.nextReviewAt !== undefined) {
            if (!isValidDayKey(entry.nextReviewAt)) continue;
            nextReviewAt = entry.nextReviewAt;
          }
          const reviewStep = Number.isInteger(entry.reviewStep) && entry.reviewStep >= 0
            ? entry.reviewStep
            : 0;
          next.progress[cardId] = {
            status: entry.status,
            completedAt: entry.completedAt,
            lastReviewedAt: isText(entry.lastReviewedAt) ? entry.lastReviewedAt : null,
            nextReviewAt,
            reviewStep
          };
        }
      }

      if (Array.isArray(candidate.history)) {
        for (const event of candidate.history) {
          if (isValidHistoryEvent(event)) next.history.push(clone(event));
        }
      }
      if (candidate.version >= 2 && Array.isArray(candidate.examAttempts)) {
        next.examAttempts = ExamCore.normalizeAttemptList(candidate.examAttempts, 0);
      }
      if (candidate.version === 3) {
        next.recall = Recall && typeof Recall.sanitizeRecall === 'function'
          ? Recall.sanitizeRecall(candidate.recall)
          : { items: {} };
        next.bookmarks = sanitizeBookmarks(candidate.bookmarks);
        next.notes = sanitizeNotes(candidate.notes);
      }
      return next;
    } catch (_error) {
      return fresh;
    }
  }

  function exportState(state) {
    return JSON.stringify(state, null, 2);
  }

  function stateShapeError(meta, candidate) {
    if (!isObj(candidate) || (candidate.version !== 1 && candidate.version !== 2 && candidate.version !== 3)) {
      return 'Progress file is not a supported BCS 52 backup.';
    }
    if (!isObj(candidate.settings)) {
      return 'Progress file has an invalid settings block.';
    }
    const settings = candidate.settings;
    if (!isValidDayKey(settings.examDate)) return 'Progress file has an invalid exam date.';
    if (!Number.isInteger(settings.normalCapacity) || settings.normalCapacity < 1 || settings.normalCapacity > 5) {
      return 'Progress file has an invalid normal capacity.';
    }
    if (!Number.isInteger(settings.bufferDays) || settings.bufferDays < 0 || settings.bufferDays > 30) {
      return 'Progress file has an invalid buffer length.';
    }
    const metaObj = isObj(meta) ? meta : {};
    const knownTags = new Set(
      (Array.isArray(metaObj.strengthTagOptions) ? metaObj.strengthTagOptions : [])
        .filter(isObj)
        .map((option) => option.id)
        .filter(isText)
    );
    if (!Array.isArray(settings.profileTags) || settings.profileTags.length === 0) {
      return 'Progress file has an invalid strength profile.';
    }
    for (const tag of settings.profileTags) {
      if (!isText(tag) || !knownTags.has(tag)) return 'Progress file has an unknown strength profile tag.';
    }
    if (new Set(settings.profileTags).size !== settings.profileTags.length) {
      return 'Progress file has duplicate strength profile tags.';
    }
    if (!isObj(candidate.progress)) return 'Progress file has an invalid progress block.';
    for (const [cardId, entry] of Object.entries(candidate.progress)) {
      if (!isText(cardId) || !isObj(entry)) return 'Progress file has an invalid progress entry.';
      if (entry.status !== 'done-solid' && entry.status !== 'done-needs-pass') {
        return 'Progress file has an invalid progress entry.';
      }
      if (!isText(entry.completedAt)) return 'Progress file has an invalid progress entry.';
      if (!(entry.lastReviewedAt === null || isText(entry.lastReviewedAt))) {
        return 'Progress file has an invalid progress entry.';
      }
      if (!(entry.nextReviewAt === null || isValidDayKey(entry.nextReviewAt))) {
        return 'Progress file has an invalid progress entry.';
      }
      if (!Number.isInteger(entry.reviewStep) || entry.reviewStep < 0) {
        return 'Progress file has an invalid progress entry.';
      }
    }
    if (!Array.isArray(candidate.history)) return 'Progress file has an invalid history block.';
    for (const event of candidate.history) {
      if (!isValidHistoryEvent(event)) return 'Progress file has an invalid history entry.';
    }
    if (candidate.version === 2 || candidate.version === 3) {
      if (!Array.isArray(candidate.examAttempts)) return 'Progress file has an invalid exam history block.';
      for (const attempt of candidate.examAttempts) {
        const attemptError = ExamCore.attemptShapeError(attempt);
        if (attemptError) return `Progress file has an invalid exam attempt: ${attemptError}`;
      }
    }
    if (candidate.version === 3) {
      const recallError = Recall && typeof Recall.validateRecallShape === 'function'
        ? Recall.validateRecallShape(candidate.recall)
        : 'Progress file has an invalid recall block.';
      if (recallError) return recallError;
      const bookmarksError = validateBookmarksShape(candidate.bookmarks);
      if (bookmarksError) return bookmarksError;
      const notesError = validateNotesShape(candidate.notes);
      if (notesError) return notesError;
    }
    return '';
  }

  function importState(meta, text) {
    if (typeof text !== 'string') {
      return { ok: false, error: 'Progress file must be JSON text.' };
    }
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch (_error) {
      return { ok: false, error: 'Progress file is not valid JSON.' };
    }
    const shapeError = stateShapeError(meta, parsed);
    if (shapeError) {
      return { ok: false, error: shapeError };
    }
    return { ok: true, state: sanitizeState(meta, parsed) };
  }

  function bandIndex(band) {
    const index = BAND_ORDER.indexOf(band);
    return index === -1 ? BAND_ORDER.length : index;
  }

  function compareBandRank(a, b) {
    return (
      bandIndex(a.band) - bandIndex(b.band) ||
      (Number.isInteger(a.priorityRank) ? a.priorityRank : Number.MAX_SAFE_INTEGER) -
        (Number.isInteger(b.priorityRank) ? b.priorityRank : Number.MAX_SAFE_INTEGER) ||
      String(a.id).localeCompare(String(b.id))
    );
  }

  function unstartedReadyCards(content, state) {
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cards = content && Array.isArray(content.cards) ? content.cards : [];
    return cards
      .filter((card) => card.ready === true && !Object.prototype.hasOwnProperty.call(progress, card.id))
      .sort(compareBandRank);
  }

  function getPlanSummary(content, state, todayKey) {
    const meta = isObj(content.meta) ? content.meta : {};
    const cards = Array.isArray(content.cards) ? content.cards : [];
    const progress = state && isObj(state.progress) ? state.progress : {};
    const readyCards = cards.filter((card) => card.ready === true);
    const unstarted = readyCards
      .filter((card) => !Object.prototype.hasOwnProperty.call(progress, card.id))
      .sort(compareBandRank);
    const activeDays = getActiveStudyDayCount(state);
    const reentryDays = Number.isInteger(meta.reentryActiveDays) && meta.reentryActiveDays > 0
      ? meta.reentryActiveDays
      : 7;
    const examDate = state.settings.examDate;
    const capacity = state.settings.normalCapacity;
    const bufferDays = state.settings.bufferDays;
    const daysToExam = diffDays(todayKey, examDate);
    const bufferStart = addDays(examDate, -bufferDays);
    const studyDaysLeft = Math.max(0, diffDays(todayKey, bufferStart));
    const phase = daysToExam <= bufferDays ? 'final-sprint' : (activeDays < reentryDays ? 'reentry' : 'normal');

    const cardsDone = readyCards.filter((card) => Object.prototype.hasOwnProperty.call(progress, card.id)).length;
    const deferredByBand = { P0: 0, P1: 0, P2: 0, P3: 0 };
    let activeCardIds = [];
    let requiredPerDay = 0;
    let fits = true;

    if (phase === 'final-sprint') {
      for (const card of unstarted) {
        if (Object.prototype.hasOwnProperty.call(deferredByBand, card.band)) {
          deferredByBand[card.band]++;
        }
      }
    } else {
      const buckets = { P0: [], P1: [], P2: [], P3: [] };
      for (const card of unstarted) {
        if (buckets[card.band]) buckets[card.band].push(card);
      }
      const activeCount = () => BAND_ORDER.reduce((sum, band) => sum + buckets[band].length, 0);
      const required = () => {
        const count = activeCount();
        return count === 0 ? 0 : Math.ceil(count / Math.max(1, studyDaysLeft));
      };

      for (const band of ['P3', 'P2', 'P1']) {
        if (required() <= capacity) break;
        if (buckets[band].length === 0) continue;
        deferredByBand[band] += buckets[band].length;
        buckets[band] = [];
      }

      for (const band of BAND_ORDER) {
        buckets[band].sort(compareBandRank);
        for (const card of buckets[band]) activeCardIds.push(card.id);
      }
      requiredPerDay = required();
      fits = requiredPerDay <= capacity;
    }

    const deferredTotal = BAND_ORDER.reduce((sum, band) => sum + deferredByBand[band], 0);
    return {
      phase,
      examDate,
      today: todayKey,
      daysToExam,
      bufferDays,
      bufferStart,
      studyDaysLeft,
      capacity,
      activeDays,
      reentryActiveDaysLeft: Math.max(0, reentryDays - activeDays),
      cardsReadyTotal: readyCards.length,
      cardsDone,
      cardsRemaining: readyCards.length - cardsDone,
      cardsInWriting: cards.filter((card) => card.ready !== true).length,
      activeRemaining: activeCardIds.length,
      activeCardIds,
      deferredByBand,
      deferredTotal,
      requiredPerDay,
      fits
    };
  }

  function getTouchedCardIds(state, todayKey) {
    const touched = new Set();
    const history = state && Array.isArray(state.history) ? state.history : [];
    for (const event of history) {
      if (!isObj(event) || event.day !== todayKey) continue;
      if ((event.kind === 'card' || event.kind === 'review' || event.kind === 'rapid-review') && isText(event.cardId)) {
        touched.add(event.cardId);
      } else if (event.kind === 'drill' && Array.isArray(event.cardIds)) {
        for (const cardId of event.cardIds) {
          if (isText(cardId)) touched.add(cardId);
        }
      }
    }
    return touched;
  }

  function hasNonStrengthTouchedToday(content, state, todayKey, profileTags) {
    const touched = getTouchedCardIds(state, todayKey);
    const cardsById = content && content.cardsById ? content.cardsById : {};
    for (const cardId of touched) {
      const card = cardsById[cardId];
      if (!card || card.ready !== true) continue;
      const tags = Array.isArray(card.strengthTags) ? card.strengthTags : [];
      if (!tags.some((tag) => profileTags.includes(tag))) return true;
    }
    return false;
  }

  function pickNonStrengthCard(content, state, profileTags, activeCardIds, selectedIds) {
    const selected = new Set(selectedIds);
    const active = new Set(activeCardIds);
    for (const card of unstartedReadyCards(content, state)) {
      if (!active.has(card.id) || selected.has(card.id)) continue;
      if (card.band !== 'P0' && card.band !== 'P1') continue;
      const tags = Array.isArray(card.strengthTags) ? card.strengthTags : [];
      if (!tags.some((tag) => profileTags.includes(tag))) return card;
    }
    return null;
  }

  function normalFill(content, activeCardIds, count, alreadySelected) {
    const cardsById = content && content.cardsById ? content.cardsById : {};
    const selected = [...alreadySelected];
    const available = activeCardIds.filter((id) => !selected.includes(id));
    const result = [];
    while (result.length < count && available.length > 0) {
      const recent = [...selected, ...result].slice(-2);
      const recentCards = recent.map((id) => cardsById[id]).filter(Boolean);
      let pickIndex = 0;
      if (
        recentCards.length === 2 &&
        recentCards[0].subjectId === recentCards[1].subjectId
      ) {
        const blockedSubject = recentCards[0].subjectId;
        const alternative = available.findIndex((id) => cardsById[id] && cardsById[id].subjectId !== blockedSubject);
        if (alternative !== -1) pickIndex = alternative;
      }
      const chosen = available.splice(pickIndex, 1)[0];
      result.push(chosen);
    }
    return result;
  }

  function selectDrillCardIds(content, state, todayKey, limit = 8) {
    const touched = getTouchedCardIds(state, todayKey);
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cap = Number.isInteger(limit) && limit > 0 ? limit : 8;
    const cards = content && Array.isArray(content.cards) ? content.cards : [];
    const candidates = cards
      .filter((card) => (
        card.ready === true &&
        Object.prototype.hasOwnProperty.call(progress, card.id) &&
        !touched.has(card.id)
      ))
      .sort((a, b) => {
        const aEntry = progress[a.id];
        const bEntry = progress[b.id];
        const aNeedsPass = aEntry && aEntry.status === 'done-needs-pass' ? 0 : 1;
        const bNeedsPass = bEntry && bEntry.status === 'done-needs-pass' ? 0 : 1;
        if (aNeedsPass !== bNeedsPass) return aNeedsPass - bNeedsPass;
        if (aNeedsPass === 0) {
          const aNext = isValidDayKey(aEntry.nextReviewAt) ? aEntry.nextReviewAt : '9999-99-99';
          const bNext = isValidDayKey(bEntry.nextReviewAt) ? bEntry.nextReviewAt : '9999-99-99';
          if (aNext !== bNext) return aNext.localeCompare(bNext);
        }
        return compareBandRank(a, b);
      });
    return candidates.slice(0, cap).map((card) => card.id);
  }

  function buildTodayQueue(content, state, todayKey) {
    const summary = getPlanSummary(content, state, todayKey);
    const phase = summary.phase;
    const capacity = state.settings.normalCapacity;
    const items = [];
    const remainingSlots = Math.max(0, capacity - getCompletionCounts(state, todayKey).doneToday);
    if (remainingSlots === 0) return { phase, items };

    const meta = isObj(content.meta) ? content.meta : {};
    const dueCap = Number.isInteger(meta.dueReviewCap) && meta.dueReviewCap >= 0 ? meta.dueReviewCap : 2;
    const dueCards = getDueReviewCardIds(content, state, todayKey)
      .slice(0, Math.max(0, Math.min(dueCap, remainingSlots)));
    for (const cardId of dueCards) items.push({ kind: 'review', cardId });

    let slotsLeft = remainingSlots - items.length;
    if (slotsLeft <= 0) return { phase, items };

    if (phase === 'final-sprint') {
      const touched = getTouchedCardIds(state, todayKey);
      const progress = state.progress || {};
      const queuedReviewIds = new Set(
        items.filter((item) => item.kind === 'review' && isText(item.cardId)).map((item) => item.cardId)
      );
      const candidates = (content.cards || [])
        .filter((card) => (
          card.ready === true &&
          Object.prototype.hasOwnProperty.call(progress, card.id) &&
          !touched.has(card.id) &&
          !queuedReviewIds.has(card.id)
        ))
        .sort(compareBandRank);
      if (candidates.length === 0) return { phase, items };

      const usedReviewIds = new Set();
      const first = candidates[0];
      items.push({ kind: 'review', cardId: first.id });
      usedReviewIds.add(first.id);
      slotsLeft--;

      if (slotsLeft > 0 && candidates.length >= 2) {
        const drillIds = selectDrillCardIds(content, state, todayKey, 8)
          .filter((cardId) => !queuedReviewIds.has(cardId));
        if (drillIds.length >= 2) {
          items.push({ kind: 'drill', cardIds: drillIds });
          slotsLeft--;
        }
      }
      while (slotsLeft > 0) {
        const next = candidates.find((card) => !usedReviewIds.has(card.id));
        if (!next) break;
        usedReviewIds.add(next.id);
        items.push({ kind: 'review', cardId: next.id });
        slotsLeft--;
      }
      return { phase, items };
    }

    const profileTags = Array.isArray(state.settings.profileTags) ? state.settings.profileTags : [];
    const selectedNew = [];
    const addSelected = (cardId) => {
      if (!selectedNew.includes(cardId)) selectedNew.push(cardId);
    };

    if (isReentryActive(content.meta, state) && slotsLeft > 0) {
      const strengthCards = unstartedReadyCards(content, state).filter((card) => {
        const tags = Array.isArray(card.strengthTags) ? card.strengthTags : [];
        return tags.some((tag) => profileTags.includes(tag));
      });
      const nonStrengthTouched = hasNonStrengthTouchedToday(content, state, todayKey, profileTags);

      if (capacity >= 2 && !nonStrengthTouched && slotsLeft === 1) {
        const nonStrength = pickNonStrengthCard(content, state, profileTags, summary.activeCardIds, selectedNew);
        if (nonStrength) addSelected(nonStrength.id);
      } else if (capacity >= 2 && !nonStrengthTouched && slotsLeft >= 2) {
        const strengthCount = Math.min(slotsLeft >= 3 ? 2 : 1, strengthCards.length);
        for (let i = 0; i < strengthCount; i++) addSelected(strengthCards[i].id);
        const nonStrength = pickNonStrengthCard(content, state, profileTags, summary.activeCardIds, selectedNew);
        if (nonStrength) addSelected(nonStrength.id);
      } else {
        const strengthCount = Math.min(slotsLeft, strengthCards.length);
        for (let i = 0; i < strengthCount; i++) addSelected(strengthCards[i].id);
      }
    }

    const leftover = slotsLeft - selectedNew.length;
    if (leftover > 0) {
      selectedNew.push(...normalFill(content, summary.activeCardIds, leftover, selectedNew));
    }
    for (const cardId of selectedNew.slice(0, slotsLeft)) {
      items.push({ kind: 'new', cardId });
    }
    return { phase, items };
  }

  function getSubjectRows(content, state) {
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cards = Array.isArray(content.cards) ? content.cards : [];
    const rows = (content.subjects || []).map((subject, index) => {
      const subjectCards = cards.filter((card) => card.subjectId === subject.id);
      const readyCards = subjectCards.filter((card) => card.ready === true);
      const ranks = subjectCards
        .map((card) => card.priorityRank)
        .filter((rank) => Number.isInteger(rank));
      return {
        subjectId: subject.id,
        title: subject.title,
        titleBn: subject.titleBn,
        marks: subject.marks,
        readyTotal: readyCards.length,
        done: readyCards.filter((card) => Object.prototype.hasOwnProperty.call(progress, card.id)).length,
        inWriting: subjectCards.filter((card) => card.ready !== true).length,
        firstRank: ranks.length > 0 ? Math.min(...ranks) : Number.MAX_SAFE_INTEGER,
        _score: subjectCards.reduce((sum, card) => sum + (BAND_WEIGHT[card.band] || 0), 0),
        _index: index
      };
    });
    rows.sort((a, b) => b._score - a._score || a._index - b._index);
    return rows.map(({ _score, _index, ...row }) => row);
  }

  function listNextUnready(content, limit = 21) {
    const cap = Number.isInteger(limit) && limit > 0 ? limit : 0;
    if (cap === 0) return [];
    return (content && Array.isArray(content.cards) ? content.cards : [])
      .filter((card) => card.ready !== true)
      .sort(compareBandRank)
      .slice(0, cap);
  }

  function safeLower(value) {
    if (value === null || value === undefined) return '';
    const text = String(value);
    try {
      return text.normalize('NFC').toLowerCase();
    } catch (_error) {
      return text.toLowerCase();
    }
  }

  function searchCards(content, query) {
    if (typeof query !== 'string') return [];
    const needle = safeLower(query).trim();
    if (!needle) return [];
    const subjectsById = content && content.subjectsById ? content.subjectsById : {};
    const topics = content && Array.isArray(content.topics) ? content.topics : [];
    const topicById = new Map(topics.map((topic) => [topic.id, topic]));
    return (content && Array.isArray(content.cards) ? content.cards : [])
      .slice()
      .sort(compareBandRank)
      .filter((card) => {
        const subject = subjectsById[card.subjectId] || {};
        const topic = topicById.get(card.topicId) || {};
        const haystacks = [card.title, subject.title, subject.titleBn, topic.title, topic.titleBn];
        return haystacks.some((text) => safeLower(text).includes(needle));
      });
  }

  function escapeHtml(value) {
    if (value === null || value === undefined) return '';
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    };
    return String(value).replace(/[&<>"']/g, (char) => map[char]);
  }

  return {
    BAND_ORDER,
    FIRST_HANDOFF_MIN,
    flattenContent,
    validateContent,
    getCardExample,
    getQuestionBank: ExamCore.getQuestionBank,
    getQuestion: ExamCore.getQuestion,
    dayKey,
    addDays,
    diffDays,
    createInitialState,
    completeCard,
    recordReview,
    recordDrill,
    sanitizeState,
    importState,
    exportState,
    getActiveStudyDayCount,
    isReentryActive,
    isFinalSprint,
    getDueReviewCardIds,
    getCompletionCounts,
    getPlanSummary,
    buildTodayQueue,
    selectDrillCardIds,
    getSubjectRows,
    listNextUnready,
    searchCards,
    escapeHtml,
    Readiness,
    Recall,
    STATE_VERSION,
    BOOKMARK_KINDS,
    NOTE_MAX_LENGTH,
    isBookmarked,
    toggleBookmark,
    getNote,
    setNote
  };
});
