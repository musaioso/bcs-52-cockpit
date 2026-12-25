(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BCSExamCore = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SUBJECT_ORDER = [
    'bangla', 'english', 'bangladesh', 'international', 'geography',
    'science', 'ict', 'math', 'mental', 'ethics'
  ];
  const EXAM_ATTEMPT_CAP = 20;
  const ATTEMPT_KINDS = ['full', 'subject', 'custom', 'mistake', 'topic'];
  const OUTCOMES = ['correct', 'wrong', 'unanswered'];
  const SOURCE_TYPES = ['actual-bcs', 'recalled-bcs', 'compiled-bcs', 'bcs-style'];
  const BANK_ID_RE = /^bank-([a-z]+)-(\d{3,})$/;

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isTextArray(value) {
    return Array.isArray(value) && value.every(isText);
  }

  function isNonNegInt(value) {
    return Number.isInteger(value) && value >= 0;
  }

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function validIso(value) {
    return isText(value) && Number.isFinite(Date.parse(value));
  }

  function hashString(text) {
    const input = String(text);
    let hash = 2166136261 >>> 0;
    for (let i = 0; i < input.length; i++) {
      hash ^= input.charCodeAt(i);
      hash = Math.imul(hash, 16777619) >>> 0;
    }
    return hash.toString(16).padStart(8, '0');
  }

  function questionHash(question) {
    if (!isObj(question)) return '';
    return hashString(JSON.stringify([question.q, question.options, question.answer]));
  }

  function normalizeCompiledQuestion(question, maps) {
    const topic = isText(question.topicId) ? maps.topicsById.get(question.topicId) : null;
    const card = isText(question.cardId) ? maps.cardsById.get(question.cardId) : null;
    return {
      id: question.id,
      subjectId: question.subjectId,
      topicId: topic ? topic.id : '',
      chapterId: topic ? topic.chapterId : (card ? card.chapterId : ''),
      cardId: card ? card.id : null,
      patternId: isText(question.patternId) ? question.patternId : null,
      q: question.q,
      options: Array.isArray(question.options) ? question.options.slice() : [],
      answer: question.answer,
      explanation: question.explanation,
      sourceType: question.sourceType,
      sourceYear: question.sourceYear || '',
      sourceUrl: question.sourceUrl || '',
      sourceRef: question.sourceRef || '',
      currentThrough: question.currentThrough || '',
      origin: 'compiled-bank'
    };
  }

  function normalizeAuthoredQuestion(question, maps) {
    const topic = maps.topicsById.get(question.topicId);
    const card = isText(question.cardId) ? maps.cardsById.get(question.cardId) : null;
    const patternId = isText(question.patternId)
      ? question.patternId
      : (card ? card.patternId : null);
    return {
      id: question.id,
      subjectId: question.subjectId,
      topicId: question.topicId,
      chapterId: topic ? topic.chapterId : (card ? card.chapterId : ''),
      cardId: card ? card.id : null,
      patternId: patternId || null,
      q: question.q,
      options: Array.isArray(question.options) ? question.options.slice() : [],
      answer: question.answer,
      explanation: question.explanation,
      sourceType: question.sourceType,
      sourceYear: question.sourceYear || '',
      sourceUrl: question.sourceUrl || '',
      sourceRef: question.sourceRef || '',
      currentThrough: question.currentThrough || '',
      origin: 'authored-bank'
    };
  }

  function mapContext(content) {
    const topicsById = new Map((content.topics || []).map((topic) => [topic.id, {
      id: topic.id,
      subjectId: topic.subjectId,
      chapterId: topic.chapterId
    }]));
    const cardsById = new Map((content.cards || []).map((card) => [card.id, card]));
    return { topicsById, cardsById };
  }

  function buildQuestionBank(content, rawQuestions, rawExamQuestions) {
    const maps = mapContext(content || {});
    const list = [];
    const byId = new Map();
    const bySubject = {};
    const byTopic = {};
    for (const subjectId of SUBJECT_ORDER) bySubject[subjectId] = [];

    const add = (question) => {
      if (!question || byId.has(question.id)) return;
      byId.set(question.id, question);
      list.push(question);
      if (bySubject[question.subjectId]) bySubject[question.subjectId].push(question);
      if (!byTopic[question.topicId]) byTopic[question.topicId] = [];
      byTopic[question.topicId].push(question);
    };

    // Only exam-grade questions enter the exam bank. Lesson drills/examples in
    // data/subjects/*.js stay in their cards and are never used for exams.
    if (Array.isArray(rawExamQuestions)) {
      for (const question of rawExamQuestions) {
        if (!isObj(question) || !isText(question.id)) continue;
        if (!SUBJECT_ORDER.includes(question.subjectId)) continue;
        add(normalizeCompiledQuestion(question, maps));
      }
    }
    if (Array.isArray(rawQuestions)) {
      for (const question of rawQuestions) {
        if (!isObj(question) || !isText(question.id)) continue;
        const subjectId = question.subjectId;
        if (!SUBJECT_ORDER.includes(subjectId)) continue;
        const topic = maps.topicsById.get(question.topicId);
        if (!topic || topic.subjectId !== subjectId) continue;
        if (isText(question.cardId)) {
          const card = maps.cardsById.get(question.cardId);
          if (!card || card.subjectId !== subjectId) continue;
        }
        add(normalizeAuthoredQuestion(question, maps));
      }
    }

    const counts = {};
    for (const subjectId of SUBJECT_ORDER) counts[subjectId] = bySubject[subjectId].length;
    return { list, byId, bySubject, byTopic, counts };
  }

  function validateQuestionBank(raw, errors) {
    const stats = { total: 0, authored: 0, compiled: 0, bySubject: {} };
    for (const subjectId of SUBJECT_ORDER) stats.bySubject[subjectId] = 0;
    if (!isObj(raw)) return stats;

    const topicsById = new Map();
    const cardsById = new Map();
    const patternsById = new Map();
    for (const subject of Array.isArray(raw.subjects) ? raw.subjects : []) {
      if (!isObj(subject) || !isText(subject.id)) continue;
      for (const chapter of Array.isArray(subject.chapters) ? subject.chapters : []) {
        if (!isObj(chapter)) continue;
        for (const topic of Array.isArray(chapter.topics) ? chapter.topics : []) {
          if (!isObj(topic) || !isText(topic.id)) continue;
          topicsById.set(topic.id, { subjectId: subject.id, chapterId: chapter.id });
          for (const card of Array.isArray(topic.cards) ? topic.cards : []) {
            if (!isObj(card) || !isText(card.id)) continue;
            cardsById.set(card.id, { subjectId: subject.id, topicId: topic.id, chapterId: chapter.id, patternId: card.patternId });
          }
        }
      }
    }
    for (const pattern of Array.isArray(raw.patterns) ? raw.patterns : []) {
      if (isObj(pattern) && isText(pattern.id)) patternsById.set(pattern.id, pattern.subjectId);
    }

    const seenIds = new Set();
    const seenContent = new Set();

    function claimId(id, subjectId) {
      if (seenIds.has(id)) {
        errors.push(`question bank has duplicate question id "${id}".`);
        return false;
      }
      seenIds.add(id);
      stats.total++;
      if (Object.prototype.hasOwnProperty.call(stats.bySubject, subjectId)) stats.bySubject[subjectId]++;
      return true;
    }

    function claimContent(question, label) {
      if (!isObj(question) || !isText(question.q) || !Array.isArray(question.options)) return;
      const key = JSON.stringify([question.q.trim(), question.options.map((o) => String(o).trim())]);
      if (seenContent.has(key)) {
        errors.push(`${label} duplicates another question's stem and options.`);
      } else {
        seenContent.add(key);
      }
    }

    function validateCommon(question, label) {
      if (!isText(question.q)) errors.push(`${label}.q must be non-empty.`);
      if (!Array.isArray(question.options) || question.options.length !== 4 || !isTextArray(question.options)) {
        errors.push(`${label} options must contain exactly 4 non-empty strings.`);
      } else if (new Set(question.options.map((option) => option.trim())).size !== 4) {
        errors.push(`${label} options must be distinct.`);
      }
      if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
        errors.push(`${label}.answer must be an integer from 0 to 3.`);
      }
      if (!isText(question.explanation)) errors.push(`${label}.explanation must be non-empty.`);
      if (!SOURCE_TYPES.includes(question.sourceType)) {
        errors.push(`${label}.sourceType is invalid.`);
      } else if (question.sourceType !== 'bcs-style' && !isText(question.sourceYear)) {
        errors.push(`${label}.sourceYear must be non-empty for ${question.sourceType}.`);
      } else if (question.sourceType === 'bcs-style' && isText(question.sourceYear)) {
        errors.push(`${label}.sourceYear must be empty for bcs-style.`);
      }
      if (Object.prototype.hasOwnProperty.call(question, 'currentThrough') && question.currentThrough !== undefined && question.currentThrough !== '' && !isText(question.currentThrough)) {
        errors.push(`${label}.currentThrough must be text when present.`);
      }
    }

    const rawExamQuestions = raw.examQuestions;
    if (rawExamQuestions !== undefined && !Array.isArray(rawExamQuestions)) {
      errors.push('examQuestions must be an array when present.');
    }
    const compiledIds = new Set();
    for (const question of Array.isArray(rawExamQuestions) ? rawExamQuestions : []) {
      if (!isObj(question)) {
        errors.push('Every compiled exam question must be an object.');
        continue;
      }
      const label = isText(question.id) ? `compiled exam question "${question.id}"` : 'a compiled exam question';
      const validSubject = SUBJECT_ORDER.includes(question.subjectId);
      if (validSubject) stats.compiled++;
      if (!isText(question.id)) {
        errors.push('Every compiled exam question needs a non-empty id.');
        continue;
      }
      if (!/^exam-(50|47|46|45)-\d{3}$/.test(question.id)) {
        errors.push(`${label} id must match exam-<paper>-NNN.`);
      }
      if (!validSubject) {
        errors.push(`${label} has invalid subjectId "${question.subjectId}".`);
      }
      if (question.topicId !== undefined && question.topicId !== null && question.topicId !== '') {
        const topic = topicsById.get(question.topicId);
        if (!topic) errors.push(`${label} references unknown topic "${question.topicId}".`);
        else if (topic.subjectId !== question.subjectId) errors.push(`${label} uses a topic from another subject.`);
      }
      if (question.cardId !== undefined && question.cardId !== null) {
        const card = isText(question.cardId) ? cardsById.get(question.cardId) : null;
        if (!card) errors.push(`${label} references unknown card "${question.cardId}".`);
        else if (card.subjectId !== question.subjectId) errors.push(`${label} uses a card from another subject.`);
      }
      if (question.patternId !== undefined && question.patternId !== null) {
        if (!isText(question.patternId) || !patternsById.has(question.patternId)) {
          errors.push(`${label} references unknown pattern "${question.patternId}".`);
        } else if (patternsById.get(question.patternId) !== question.subjectId) {
          errors.push(`${label} uses a pattern from another subject.`);
        }
      }
      validateCommon(question, label);
      if (question.sourceType !== 'compiled-bcs') {
        errors.push(`${label}.sourceType must be compiled-bcs.`);
      }
      if (!isText(question.sourceUrl)) errors.push(`${label}.sourceUrl must be non-empty.`);
      if (!isText(question.sourceRef)) errors.push(`${label}.sourceRef must be non-empty.`);
      if (!Number.isInteger(question.sourceQuestionNo) || question.sourceQuestionNo < 1) {
        errors.push(`${label}.sourceQuestionNo must be a positive integer.`);
      }
      if (validSubject && !compiledIds.has(question.id) && claimId(question.id, question.subjectId)) {
        compiledIds.add(question.id);
        claimContent(question, label);
      }
    }

    const rawQuestions = raw.questions;
    if (rawQuestions !== undefined && !Array.isArray(rawQuestions)) {
      errors.push('questions must be an array when present.');
      return stats;
    }
    for (const question of Array.isArray(rawQuestions) ? rawQuestions : []) {
      stats.authored++;
      const label = isObj(question) && isText(question.id) ? `authored question "${question.id}"` : 'an authored question';
      if (!isObj(question)) {
        errors.push('Every authored question must be an object.');
        continue;
      }
      if (!isText(question.id)) {
        errors.push('Every authored question needs a non-empty id.');
        continue;
      }
      const idMatch = BANK_ID_RE.exec(question.id);
      if (!idMatch) {
        errors.push(`${label} id must match bank-<subject>-NNN.`);
      }
      if (!SUBJECT_ORDER.includes(question.subjectId)) {
        errors.push(`${label} has invalid subjectId "${question.subjectId}".`);
      } else if (idMatch && idMatch[1] !== question.subjectId) {
        errors.push(`${label} id does not match subject "${question.subjectId}".`);
      }
      const subjectId = question.subjectId;
      const topic = topicsById.get(question.topicId);
      if (!topic) {
        errors.push(`${label} references unknown topic "${question.topicId}".`);
      } else if (topic.subjectId !== subjectId) {
        errors.push(`${label} uses topic "${question.topicId}" from another subject.`);
      }
      let card = null;
      if (question.cardId !== undefined && question.cardId !== null) {
        if (!isText(question.cardId) || !cardsById.has(question.cardId)) {
          errors.push(`${label} references unknown card "${question.cardId}".`);
        } else {
          card = cardsById.get(question.cardId);
          if (card.subjectId !== subjectId) errors.push(`${label} uses a card from another subject.`);
          if (topic && card.topicId !== question.topicId) errors.push(`${label} card does not belong to topic "${question.topicId}".`);
        }
      }
      if (question.patternId !== undefined && question.patternId !== null) {
        if (!isText(question.patternId) || !patternsById.has(question.patternId)) {
          errors.push(`${label} references unknown pattern "${question.patternId}".`);
        } else {
          if (patternsById.get(question.patternId) !== subjectId) errors.push(`${label} uses a pattern from another subject.`);
          if (card && card.patternId !== question.patternId) errors.push(`${label} pattern does not match its card pattern.`);
        }
      }
      validateCommon(question, label);
      if (question.sourceType === 'compiled-bcs') {
        if (!isText(question.sourceUrl)) errors.push(`${label}.sourceUrl must be non-empty.`);
        if (!isText(question.sourceRef)) errors.push(`${label}.sourceRef must be non-empty.`);
      }
      if (SUBJECT_ORDER.includes(subjectId) && !seenIds.has(question.id) && claimId(question.id, subjectId)) {
        claimContent(question, label);
      }
    }

    const marks = isObj(raw.meta) && isObj(raw.meta.marks) ? raw.meta.marks : {};
    for (const subjectId of SUBJECT_ORDER) {
      const needed = marks[subjectId];
      if (Number.isInteger(needed) && needed > 0 && stats.bySubject[subjectId] < needed) {
        errors.push(`question bank for ${subjectId} has ${stats.bySubject[subjectId]} questions; at least ${needed} are needed for the full mock and subject test.`);
      }
    }
    return stats;
  }

  function getQuestionBank(content) {
    if (content && content.questionBank) return content.questionBank;
    return { list: [], byId: new Map(), bySubject: {}, byTopic: {}, counts: {} };
  }

  function getQuestion(content, id) {
    const bank = getQuestionBank(content);
    return bank.byId && bank.byId.has(id) ? bank.byId.get(id) : null;
  }

  function getSecondsPerQuestion(meta) {
    const format = isObj(meta && meta.format) ? meta.format : {};
    const questions = Number(format.questions);
    const minutes = Number(format.minutes);
    if (Number.isFinite(questions) && questions > 0 && Number.isFinite(minutes) && minutes > 0) {
      return (minutes * 60) / questions;
    }
    return 36;
  }

  function subjectOrderFor(content) {
    const subjectsById = (content && content.subjectsById) || {};
    const present = SUBJECT_ORDER.filter((id) => subjectsById[id]);
    if (present.length > 0) return present;
    return SUBJECT_ORDER.slice();
  }

  function subjectTitle(content, subjectId) {
    const subject = content && content.subjectsById ? content.subjectsById[subjectId] : null;
    return subject && isText(subject.title) ? subject.title : subjectId;
  }

  function negativePerWrong(meta) {
    const format = isObj(meta && meta.format) ? meta.format : {};
    return Number.isFinite(Number(format.negativePerWrong)) && Number(format.negativePerWrong) >= 0
      ? Number(format.negativePerWrong)
      : 0.5;
  }

  function poolSupportsSections(content, prefixes, sections) {
    const bank = getQuestionBank(content);
    for (const section of sections) {
      const pool = (bank.bySubject && bank.bySubject[section.subjectId]) || [];
      const count = pool.filter((question) => (
        question.origin === 'compiled-bank' &&
        prefixes.some((prefix) => String(question.sourceRef || '').startsWith(`${prefix} `))
      )).length;
      if (count < section.count) return false;
    }
    return true;
  }

  function getExamBlueprints(content) {
    const meta = isObj(content && content.meta) ? content.meta : {};
    const marks = isObj(meta.marks) ? meta.marks : {};
    const order = subjectOrderFor(content);
    const spq = getSecondsPerQuestion(meta);
    const penalty = negativePerWrong(meta);
    const fullSections = order.map((subjectId) => ({
      subjectId,
      title: subjectTitle(content, subjectId),
      count: Number.isInteger(marks[subjectId]) ? marks[subjectId] : 0
    })).filter((section) => section.count > 0);
    const fullTotal = fullSections.reduce((sum, section) => sum + section.count, 0);
    const format = isObj(meta.format) ? meta.format : {};
    const fullDurationSec = Math.max(1, Math.round((Number(format.minutes) || 120) * 60));
    const full = {
      id: 'full-01',
      kind: 'full',
      title: 'Full Mock 01',
      description: 'The complete 200-question preliminary paper, with official marks and negative marking.',
      totalQuestions: fullTotal,
      durationSec: fullDurationSec,
      maxScore: fullTotal,
      negativePerWrong: penalty,
      sections: fullSections
    };
    const bank = getQuestionBank(content);
    const hasCompiled = Array.isArray(bank.list) && bank.list.some((q) => q.origin === 'compiled-bank');
    const fullMocks = [];
    if (!hasCompiled) {
      fullMocks.push(full);
    } else {
      const primaryPrefixes = ['BD3-50', 'BD3-47'];
      if (poolSupportsSections(content, primaryPrefixes, fullSections)) {
        fullMocks.push({
          ...full,
          description: 'The complete 200-question preliminary paper from the 50th and 47th BCS compilations, with official marks and negative marking.',
          paperPrefixes: primaryPrefixes
        });
      } else if (!poolSupportsSections(content, ['BD3-46', 'BD3-45'], fullSections)) {
        fullMocks.push(full);
      } else {
        fullMocks.push(full);
      }
      const extraPrefixes = ['BD3-46', 'BD3-45'];
      if (poolSupportsSections(content, extraPrefixes, fullSections)) {
        fullMocks.push({
          ...full,
          id: 'full-02',
          title: 'Full Mock 02',
          description: 'A second complete 200-question paper drawn from the 46th and 45th BCS compilations, mapped to the 50th blueprint with official marks and negative marking.',
          paperPrefixes: extraPrefixes
        });
      }
    }
    const subjectTests = order.map((subjectId) => {
      const count = Number.isInteger(marks[subjectId]) ? marks[subjectId] : 0;
      return {
        id: `subject-${subjectId}`,
        kind: 'subject',
        title: `${subjectTitle(content, subjectId)} — Subject Test`,
        subjectId,
        description: `${count} questions from this subject at the official exam pace.`,
        totalQuestions: count,
        durationSec: Math.max(1, Math.round(count * spq)),
        maxScore: count,
        negativePerWrong: penalty,
        sections: [{ subjectId, title: subjectTitle(content, subjectId), count }]
      };
    });
    const topicTests = [];
    const rawTopics = Array.isArray(content && content.topicTests) ? content.topicTests : [];
    for (const def of rawTopics) {
      if (!isObj(def) || !isText(def.id) || !isText(def.title) || !SUBJECT_ORDER.includes(def.subjectId)) continue;
      if (!Array.isArray(def.questionIds) || def.questionIds.length < 5) continue;
      const ids = [];
      let valid = true;
      for (const qid of def.questionIds) {
        const question = bank.byId ? bank.byId.get(qid) : null;
        if (!question || question.subjectId !== def.subjectId || ids.includes(qid)) { valid = false; break; }
        ids.push(qid);
      }
      if (!valid) continue;
      const total = ids.length;
      topicTests.push({
        id: def.id,
        kind: 'topic',
        title: def.title,
        subjectId: def.subjectId,
        topicLabel: def.topicLabel || '',
        description: def.description || `${total} exam-bank questions focused on ${def.topicLabel || def.title}, at exam pace.`,
        totalQuestions: total,
        durationSec: Math.max(60, Math.ceil((total * spq) / 60) * 60),
        maxScore: total,
        negativePerWrong: penalty,
        sections: [{ subjectId: def.subjectId, title: def.topicLabel || def.title, count: total, questionIds: ids }]
      });
    }
    return [...fullMocks, ...subjectTests, ...topicTests];
  }

  function getExamBlueprint(content, id) {
    return getExamBlueprints(content).find((blueprint) => blueprint.id === id) || null;
  }

  function getExamPoolCounts(content) {
    const counts = getQuestionBank(content).counts || {};
    const result = {};
    for (const subjectId of SUBJECT_ORDER) result[subjectId] = counts[subjectId] || 0;
    return result;
  }

  function blueprintFigure(content, blueprint) {
    return {
      durationSec: blueprint.durationSec,
      negativePerWrong: blueprint.negativePerWrong,
      maxScore: blueprint.totalQuestions,
      totalQuestions: blueprint.totalQuestions,
      sections: blueprint.sections.map((section) => ({
        subjectId: section.subjectId,
        title: section.title,
        count: section.count
      }))
    };
  }

  function buildCustomBlueprint(content, counts, durationMinutes) {
    if (!isObj(counts)) return { ok: false, error: 'Choose at least one subject.' };
    const order = subjectOrderFor(content);
    const pool = getExamPoolCounts(content);
    const selected = [];
    for (const subjectId of order) {
      const rawCount = counts[subjectId];
      if (rawCount === undefined || rawCount === null || rawCount === 0) continue;
      if (!Number.isInteger(rawCount) || rawCount < 0) {
        return { ok: false, error: `Question count for ${subjectTitle(content, subjectId)} must be a whole number.` };
      }
      if (rawCount > (pool[subjectId] || 0)) {
        return { ok: false, error: `Only ${pool[subjectId] || 0} questions are available for ${subjectTitle(content, subjectId)}.` };
      }
      selected.push({ subjectId, count: rawCount });
    }
    for (const key of Object.keys(counts)) {
      if (!order.includes(key) && counts[key] !== 0 && counts[key] !== undefined && counts[key] !== null) {
        return { ok: false, error: `Unknown subject "${key}".` };
      }
    }
    const total = selected.reduce((sum, section) => sum + section.count, 0);
    if (total < 5) return { ok: false, error: 'A custom exam needs at least 5 questions.' };
    if (total > 200) return { ok: false, error: 'A custom exam can have at most 200 questions.' };
    const spq = getSecondsPerQuestion(content.meta);
    const penalty = negativePerWrong(content.meta);
    let durationSec;
    if (durationMinutes === undefined || durationMinutes === null || durationMinutes === '') {
      durationSec = Math.max(1, Math.ceil((total * spq) / 60)) * 60;
    } else {
      const minutes = Number(durationMinutes);
      if (!Number.isInteger(minutes) || minutes < 1 || minutes > 120) {
        return { ok: false, error: 'Time must be between 1 and 120 minutes.' };
      }
      durationSec = minutes * 60;
    }
    const blueprint = {
      id: 'custom',
      kind: 'custom',
      title: 'Custom exam',
      description: `${total} questions from the subjects you chose.`,
      totalQuestions: total,
      durationSec,
      maxScore: total,
      negativePerWrong: penalty,
      sections: selected.map((section) => ({
        subjectId: section.subjectId,
        title: subjectTitle(content, section.subjectId),
        count: section.count
      }))
    };
    return { ok: true, blueprint };
  }

  function buildMistakeBlueprint(content, questionIds, title = 'Mistake reattempt') {
    if (!Array.isArray(questionIds) || questionIds.length === 0) {
      return { ok: false, error: 'There are no questions to reattempt.' };
    }
    const bank = getQuestionBank(content);
    const unique = [];
    for (const id of questionIds) {
      if (!isText(id) || unique.includes(id)) continue;
      const question = bank.byId.get(id);
      if (!question) continue;
      unique.push(id);
    }
    if (unique.length === 0) return { ok: false, error: 'Those questions are no longer in the bank.' };
    const order = subjectOrderFor(content);
    const groups = new Map();
    for (const id of unique) {
      const question = bank.byId.get(id);
      if (!groups.has(question.subjectId)) groups.set(question.subjectId, []);
      groups.get(question.subjectId).push(id);
    }
    const sections = [];
    for (const subjectId of order) {
      const ids = groups.get(subjectId);
      if (!ids || ids.length === 0) continue;
      sections.push({
        subjectId,
        title: subjectTitle(content, subjectId),
        count: ids.length,
        questionIds: ids.slice()
      });
    }
    const total = unique.length;
    const spq = getSecondsPerQuestion(content.meta);
    const blueprint = {
      id: 'mistake',
      kind: 'mistake',
      title: isText(title) ? title : 'Mistake reattempt',
      description: `${total} question${total === 1 ? '' : 's'} from your mistakes.`,
      totalQuestions: total,
      durationSec: Math.max(1, Math.ceil((total * spq) / 60)) * 60,
      maxScore: total,
      negativePerWrong: negativePerWrong(content.meta),
      sections
    };
    return { ok: true, blueprint };
  }

  function seenCountsFromState(state) {
    const counts = new Map();
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    for (const attempt of attempts) {
      if (!isObj(attempt) || !Array.isArray(attempt.answers)) continue;
      for (const answer of attempt.answers) {
        if (!isObj(answer) || !isText(answer.questionId)) continue;
        counts.set(answer.questionId, (counts.get(answer.questionId) || 0) + 1);
      }
    }
    return counts;
  }

  function spreadSelect(pool, count, seen, seed) {
    const topicMap = new Map();
    for (const question of pool) {
      if (!topicMap.has(question.topicId)) topicMap.set(question.topicId, new Map());
      const cardMap = topicMap.get(question.topicId);
      if (!cardMap.has(question.cardId || `none:${question.id}`)) cardMap.set(question.cardId || `none:${question.id}`, []);
      cardMap.get(question.cardId || `none:${question.id}`).push(question);
    }
    const seededCompare = (left, right) => {
      const a = hashString(left);
      const b = hashString(right);
      return a === b ? 0 : (a < b ? -1 : 1);
    };
    const topics = Array.from(topicMap.entries())
      .sort((a, b) => seededCompare(`${seed}|t|${a[0]}`, `${seed}|t|${b[0]}`) || a[0].localeCompare(b[0]))
      .map(([topicId, cardMap]) => {
        const cards = Array.from(cardMap.entries())
          .sort((a, b) => seededCompare(`${seed}|c|${a[0]}`, `${seed}|c|${b[0]}`) || a[0].localeCompare(b[0]))
          .map(([, questions]) => ({
            questions: questions.slice().sort((a, b) => (
              (seen.get(a.id) || 0) - (seen.get(b.id) || 0) ||
              hashString(`${seed}|q|${a.id}`).localeCompare(hashString(`${seed}|q|${b.id}`)) ||
              a.id.localeCompare(b.id)
            )),
            index: 0
          }));
        return { topicId, cards, cursor: 0 };
      });
    const out = [];
    while (out.length < count) {
      let picked = false;
      for (const topic of topics) {
        const cardCount = topic.cards.length;
        if (cardCount === 0) continue;
        for (let step = 0; step < cardCount; step++) {
          const card = topic.cards[topic.cursor % cardCount];
          topic.cursor++;
          if (card.index < card.questions.length) {
            out.push(card.questions[card.index++]);
            picked = true;
            break;
          }
        }
        if (out.length >= count) break;
      }
      if (!picked) break;
    }
    return out;
  }

  function selectionSeed(blueprint, state) {
    const blueprintId = isObj(blueprint) && isText(blueprint.id) ? blueprint.id : 'exam';
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    const signature = attempts.map((attempt) => [
      isObj(attempt) && isText(attempt.id) ? attempt.id : '',
      isObj(attempt) && Array.isArray(attempt.answers)
        ? attempt.answers.map((answer) => (isObj(answer) && isText(answer.questionId) ? answer.questionId : ''))
        : []
    ]);
    return `${blueprintId}:${hashString(JSON.stringify(signature))}`;
  }

  function selectForSection(pool, count, seen, seed) {
    const tiers = new Map();
    for (const question of pool) {
      const used = seen.get(question.id) || 0;
      if (!tiers.has(used)) tiers.set(used, []);
      tiers.get(used).push(question);
    }
    const out = [];
    for (const used of Array.from(tiers.keys()).sort((a, b) => a - b)) {
      if (out.length >= count) break;
      const picked = spreadSelect(tiers.get(used), count - out.length, seen, `${seed}|use${used}`);
      for (const question of picked) out.push(question);
    }
    return out;
  }

  function selectExamQuestions(content, blueprint, state, seed) {
    if (!isObj(blueprint) || !Array.isArray(blueprint.sections) || blueprint.sections.length === 0) {
      return { ok: false, error: 'This exam has no sections.' };
    }
    const bank = getQuestionBank(content);
    const explicit = blueprint.sections.every((section) => Array.isArray(section.questionIds));
    if (explicit) {
      const ids = [];
      const seenIds = new Set();
      for (const section of blueprint.sections) {
        for (const id of section.questionIds) {
          if (!bank.byId.has(id)) return { ok: false, error: 'A question from this exam is no longer in the bank.' };
          if (seenIds.has(id)) return { ok: false, error: 'This exam would repeat a question.' };
          seenIds.add(id);
          ids.push(id);
        }
      }
      return { ok: true, questionIds: ids };
    }
    const seen = state && Array.isArray(state.examAttempts) ? seenCountsFromState(state) : new Map();
    const all = [];
    const prefixes = Array.isArray(blueprint.paperPrefixes) ? blueprint.paperPrefixes : null;
    for (const section of blueprint.sections) {
      const fullPool = (bank.bySubject && bank.bySubject[section.subjectId]) || [];
      const pool = prefixes
        ? fullPool.filter((question) => question.origin === 'compiled-bank' && prefixes.some((prefix) => String(question.sourceRef || '').startsWith(`${prefix} `)))
        : fullPool;
      const count = section.count;
      if (pool.length < count) {
        return {
          ok: false,
          error: `Not enough questions for ${subjectTitle(content, section.subjectId)}: ${pool.length} available, ${count} needed.`
        };
      }
      const picked = selectForSection(pool, count, seen, `${seed || blueprint.id}|${section.subjectId}`);
      for (const question of picked) all.push(question.id);
    }
    return { ok: true, questionIds: all };
  }

  function createAttemptId(nowIso, suffix) {
    const millis = Number.isFinite(Date.parse(nowIso)) ? Date.parse(nowIso) : Date.now();
    let tail;
    if (suffix !== undefined && suffix !== null && String(suffix).length > 0) {
      tail = String(suffix).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 16) || 'exam';
    } else {
      tail = Math.random().toString(36).slice(2, 8) || 'exam';
    }
    return `att-${millis.toString(36)}-${tail}`;
  }

  function frozenQuestion(question) {
    return {
      id: question.id,
      subjectId: question.subjectId,
      topicId: question.topicId,
      chapterId: question.chapterId || '',
      cardId: question.cardId || null,
      patternId: question.patternId || null,
      q: question.q,
      options: question.options.slice(),
      answer: question.answer,
      explanation: question.explanation,
      sourceType: question.sourceType,
      sourceYear: question.sourceYear || '',
      sourceUrl: question.sourceUrl || '',
      sourceRef: question.sourceRef || '',
      currentThrough: question.currentThrough || '',
      origin: question.origin || 'exam-bank'
    };
  }

  function startExam(content, state, blueprint, options) {
    const opts = isObj(options) ? options : {};
    const nowIso = opts.nowIso;
    if (!validIso(nowIso)) return { ok: false, error: 'Invalid exam start time.' };
    if (!isObj(blueprint) || !isText(blueprint.id) || !isText(blueprint.title) || !ATTEMPT_KINDS.includes(blueprint.kind)) {
      return { ok: false, error: 'This exam is not available.' };
    }
    const durationSec = Number(blueprint.durationSec);
    if (!Number.isInteger(durationSec) || durationSec <= 0) return { ok: false, error: 'This exam has an invalid timer.' };
    const id = isText(opts.id) ? opts.id : createAttemptId(nowIso, opts.suffix);
    const selected = selectExamQuestions(content, blueprint, state, opts.seed || id);
    if (!selected.ok) return selected;
    const bank = getQuestionBank(content);
    const byId = bank.byId;
    let cursor = 0;
    const sections = [];
    const questions = [];
    const answers = [];
    for (const section of blueprint.sections) {
      const ids = selected.questionIds.slice(cursor, cursor + section.count);
      cursor += section.count;
      const sectionIds = [];
      for (const qid of ids) {
        const question = byId.get(qid);
        if (!question) return { ok: false, error: 'A selected question is missing from the bank.' };
        const frozen = frozenQuestion(question);
        questions.push(frozen);
        sectionIds.push(qid);
        answers.push({ questionId: qid, selected: null, flagged: false, timeSec: 0 });
      }
      sections.push({
        subjectId: section.subjectId,
        title: isText(section.title) ? section.title : subjectTitle(content, section.subjectId),
        questionIds: sectionIds
      });
    }
    const durationMs = durationSec * 1000;
    const activeExam = {
      version: 1,
      id,
      blueprintId: blueprint.id,
      kind: blueprint.kind,
      title: blueprint.title,
      retryOf: isText(opts.retryOf) ? opts.retryOf : null,
      startedAt: nowIso,
      deadlineAt: new Date(Date.parse(nowIso) + durationMs).toISOString(),
      durationSec,
      negativePerWrong: Number.isFinite(Number(blueprint.negativePerWrong)) && Number(blueprint.negativePerWrong) >= 0
        ? Number(blueprint.negativePerWrong)
        : 0.5,
      questions,
      sections,
      answers,
      currentIndex: 0,
      updatedAt: nowIso
    };
    return { ok: true, activeExam };
  }

  function frozenQuestionError(question, label) {
    if (!isObj(question)) return `${label} is invalid.`;
    if (!isText(question.id)) return `${label} has no id.`;
    if (!SUBJECT_ORDER.includes(question.subjectId)) return `${label} has an invalid subject.`;
    if (question.topicId !== undefined && typeof question.topicId !== 'string') return `${label} has an invalid topic.`;
    if (!isText(question.q)) return `${label} has no stem.`;
    if (!Array.isArray(question.options) || question.options.length !== 4 || !isTextArray(question.options)) {
      return `${label} must have four options.`;
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) return `${label} has an invalid answer.`;
    if (!isText(question.explanation)) return `${label} has no explanation.`;
    if (!SOURCE_TYPES.includes(question.sourceType)) return `${label} has an invalid source type.`;
    return '';
  }

  function activeExamError(candidate) {
    if (!isObj(candidate) || candidate.version !== 1) return 'Unsupported exam record.';
    if (!isText(candidate.id) || !isText(candidate.blueprintId) || !isText(candidate.title)) return 'Incomplete exam record.';
    if (!ATTEMPT_KINDS.includes(candidate.kind)) return 'Invalid exam kind.';
    if (!(candidate.retryOf === null || isText(candidate.retryOf))) return 'Invalid retry reference.';
    if (!validIso(candidate.startedAt) || !validIso(candidate.deadlineAt) || !validIso(candidate.updatedAt)) return 'Invalid exam time.';
    if (!Number.isInteger(candidate.durationSec) || candidate.durationSec <= 0) return 'Invalid exam duration.';
    if (!Number.isFinite(candidate.negativePerWrong) || candidate.negativePerWrong < 0) return 'Invalid negative marking.';
    if (!Array.isArray(candidate.questions) || candidate.questions.length === 0) return 'The exam has no questions.';
    if (!Array.isArray(candidate.sections) || candidate.sections.length === 0) return 'The exam has no sections.';
    if (!Array.isArray(candidate.answers) || candidate.answers.length !== candidate.questions.length) return 'The exam answers are incomplete.';
    const qids = [];
    const seen = new Set();
    for (let i = 0; i < candidate.questions.length; i++) {
      const question = candidate.questions[i];
      const error = frozenQuestionError(question, `Question ${i + 1}`);
      if (error) return error;
      if (seen.has(question.id)) return 'The exam repeats a question.';
      seen.add(question.id);
      qids.push(question.id);
    }
    const sectionIds = [];
    for (const section of candidate.sections) {
      if (!isObj(section) || !isText(section.subjectId) || !isText(section.title) || !Array.isArray(section.questionIds) || section.questionIds.length === 0) {
        return 'An exam section is invalid.';
      }
      for (const id of section.questionIds) {
        if (!isText(id)) return 'An exam section has an invalid question.';
        sectionIds.push(id);
      }
    }
    if (sectionIds.length !== qids.length || sectionIds.some((id, i) => id !== qids[i])) return 'Exam sections do not match the questions.';
    for (let i = 0; i < candidate.answers.length; i++) {
      const answer = candidate.answers[i];
      if (!isObj(answer) || answer.questionId !== qids[i]) return 'Exam answers do not match the questions.';
      if (!(answer.selected === null || (Number.isInteger(answer.selected) && answer.selected >= 0 && answer.selected <= 3))) return 'An exam answer is invalid.';
      if (typeof answer.flagged !== 'boolean') return 'An exam flag is invalid.';
      if (!isNonNegInt(answer.timeSec)) return 'Exam timing is invalid.';
    }
    if (!Number.isInteger(candidate.currentIndex) || candidate.currentIndex < 0 || candidate.currentIndex >= candidate.questions.length) return 'The current question is invalid.';
    return '';
  }

  function sanitizeActiveExam(candidate) {
    if (activeExamError(candidate)) return null;
    const clean = clone(candidate);
    clean.questions = clean.questions.map((q) => ({
      id: q.id, subjectId: q.subjectId, topicId: q.topicId, chapterId: q.chapterId || '',
      cardId: q.cardId || null, patternId: q.patternId || null, q: q.q, options: q.options.slice(),
      answer: q.answer, explanation: q.explanation, sourceType: q.sourceType,
      sourceYear: q.sourceYear || '', sourceUrl: q.sourceUrl || '', sourceRef: q.sourceRef || '',
      currentThrough: q.currentThrough || '', origin: q.origin || 'exam-bank'
    }));
    return clean;
  }

  function remainingSeconds(activeExam, nowMs) {
    if (!isObj(activeExam) || !validIso(activeExam.deadlineAt)) return 0;
    const deadline = Date.parse(activeExam.deadlineAt);
    const now = Number.isFinite(nowMs) ? nowMs : Date.now();
    return Math.max(0, Math.ceil((deadline - now) / 1000));
  }

  function isExamExpired(activeExam, nowMs) {
    if (!isObj(activeExam) || !validIso(activeExam.deadlineAt)) return true;
    const now = Number.isFinite(nowMs) ? nowMs : Date.now();
    return now >= Date.parse(activeExam.deadlineAt);
  }

  function updateActiveExam(activeExam, index, patch) {
    if (!isObj(activeExam) || !Array.isArray(activeExam.answers)) return false;
    if (!Number.isInteger(index) || index < 0 || index >= activeExam.answers.length) return false;
    if (!isObj(patch)) return false;
    const answer = activeExam.answers[index];
    const next = {};
    if (Object.prototype.hasOwnProperty.call(patch, 'selected')) {
      if (!(patch.selected === null || (Number.isInteger(patch.selected) && patch.selected >= 0 && patch.selected <= 3))) return false;
      next.selected = patch.selected;
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'flagged')) {
      if (typeof patch.flagged !== 'boolean') return false;
      next.flagged = patch.flagged;
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'timeSec')) {
      if (!isNonNegInt(patch.timeSec)) return false;
      next.timeSec = patch.timeSec;
    }
    if (Object.prototype.hasOwnProperty.call(patch, 'currentIndex')) {
      if (!Number.isInteger(patch.currentIndex) || patch.currentIndex < 0 || patch.currentIndex >= activeExam.questions.length) return false;
      activeExam.currentIndex = patch.currentIndex;
    }
    Object.assign(answer, next);
    return true;
  }

  function roundScore(value) {
    return Math.round(value * 1e6) / 1e6;
  }

  function scoreOutcome(outcome, negativePerWrong) {
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const item of outcome) {
      if (item === 'correct') correct++;
      else if (item === 'wrong') wrong++;
      else unanswered++;
    }
    return {
      total: outcome.length,
      correct,
      wrong,
      unanswered,
      score: roundScore(correct - negativePerWrong * wrong),
      maxScore: outcome.length,
      accuracy: correct + wrong === 0 ? null : roundScore(correct / (correct + wrong))
    };
  }

  function isClose(a, b) {
    return Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-6;
  }

  function attemptShapeError(attempt) {
    if (!isObj(attempt)) return 'An exam attempt is invalid.';
    if (!isText(attempt.id) || !isText(attempt.blueprintId) || !isText(attempt.title)) return 'An exam attempt is incomplete.';
    if (!ATTEMPT_KINDS.includes(attempt.kind)) return 'An exam attempt has an invalid kind.';
    if (!(attempt.retryOf === null || isText(attempt.retryOf))) return 'An exam attempt has an invalid retry reference.';
    if (!validIso(attempt.startedAt) || !validIso(attempt.submittedAt)) return 'An exam attempt has invalid times.';
    if (!Number.isInteger(attempt.durationSec) || attempt.durationSec <= 0) return 'An exam attempt has an invalid duration.';
    if (!isNonNegInt(attempt.timeUsedSec) || attempt.timeUsedSec > attempt.durationSec) return 'An exam attempt has invalid time used.';
    if (typeof attempt.autoSubmitted !== 'boolean') return 'An exam attempt has an invalid auto-submit flag.';
    if (!Number.isFinite(attempt.negativePerWrong) || attempt.negativePerWrong < 0) return 'An exam attempt has invalid negative marking.';
    if (!Array.isArray(attempt.sections) || attempt.sections.length === 0) return 'An exam attempt has no sections.';
    const orderedIds = [];
    const seen = new Set();
    for (const section of attempt.sections) {
      if (!isObj(section) || !isText(section.subjectId) || !isText(section.title) || !Array.isArray(section.questionIds) || section.questionIds.length === 0) {
        return 'An exam attempt section is invalid.';
      }
      for (const id of section.questionIds) {
        if (!isText(id)) return 'An exam attempt section has an invalid question id.';
        if (seen.has(id)) return 'An exam attempt repeats a question.';
        seen.add(id);
        orderedIds.push(id);
      }
    }
    if (!Array.isArray(attempt.answers) || attempt.answers.length !== orderedIds.length) return 'An exam attempt has invalid answers.';
    for (let i = 0; i < attempt.answers.length; i++) {
      const answer = attempt.answers[i];
      if (!isObj(answer)) return 'An exam attempt answer is invalid.';
      if (answer.questionId !== orderedIds[i]) return 'Exam attempt answers do not match the sections.';
      if (!(answer.selected === null || (Number.isInteger(answer.selected) && answer.selected >= 0 && answer.selected <= 3))) return 'An exam attempt has an invalid selection.';
      if (!OUTCOMES.includes(answer.outcome)) return 'An exam attempt has an invalid outcome.';
      if (answer.selected === null && answer.outcome !== 'unanswered') return 'An unanswered question has an inconsistent outcome.';
      if (answer.selected !== null && answer.outcome === 'unanswered') return 'An answered question has an inconsistent outcome.';
      if (typeof answer.flagged !== 'boolean') return 'An exam attempt has an invalid flag.';
      if (!isNonNegInt(answer.timeSec)) return 'An exam attempt has invalid question timing.';
      if (typeof answer.selectedText !== 'string' || typeof answer.correctText !== 'string') return 'An exam attempt has invalid answer text.';
      if (!isText(answer.correctText)) return 'An exam attempt has missing correct answer text.';
      if (!isText(answer.questionHash)) return 'An exam attempt has a missing question hash.';
    }
    if (!isObj(attempt.result)) return 'An exam attempt has no result.';
    const result = attempt.result;
    if (!Number.isInteger(result.total) || result.total !== orderedIds.length) return 'An exam result has an invalid total.';
    if (![result.correct, result.wrong, result.unanswered].every(isNonNegInt)) return 'An exam result has invalid counts.';
    if (result.correct + result.wrong + result.unanswered !== result.total) return 'An exam result counts do not add up.';
    const outcomes = attempt.answers.map((answer) => answer.outcome);
    const expected = scoreOutcome(outcomes, attempt.negativePerWrong);
    if (result.correct !== expected.correct || result.wrong !== expected.wrong || result.unanswered !== expected.unanswered) {
      return 'An exam result does not match its answers.';
    }
    if (!isClose(result.score, expected.score)) return 'An exam result score is inconsistent.';
    if (result.maxScore !== expected.maxScore) return 'An exam result maximum is inconsistent.';
    if (expected.accuracy === null ? result.accuracy !== null : !isClose(result.accuracy, expected.accuracy)) {
      return 'An exam result accuracy is inconsistent.';
    }
    if (!Array.isArray(result.sections) || result.sections.length !== attempt.sections.length) return 'An exam result has invalid sections.';
    let cursor = 0;
    for (let s = 0; s < attempt.sections.length; s++) {
      const section = attempt.sections[s];
      const sectionResult = result.sections[s];
      const sectionOutcomes = outcomes.slice(cursor, cursor + section.questionIds.length);
      cursor += section.questionIds.length;
      const sectionExpected = scoreOutcome(sectionOutcomes, attempt.negativePerWrong);
      if (!isObj(sectionResult) || sectionResult.subjectId !== section.subjectId) return 'An exam section result does not match its section.';
      for (const key of ['total', 'correct', 'wrong', 'unanswered', 'maxScore']) {
        if (sectionResult[key] !== sectionExpected[key]) return `An exam section result has an inconsistent ${key}.`;
      }
      if (!isClose(sectionResult.score, sectionExpected.score)) return 'An exam section score is inconsistent.';
    }
    return '';
  }

  function sanitizeAttempt(attempt) {
    if (attemptShapeError(attempt)) return null;
    return {
      id: attempt.id,
      blueprintId: attempt.blueprintId,
      kind: attempt.kind,
      title: attempt.title,
      retryOf: attempt.retryOf,
      startedAt: attempt.startedAt,
      submittedAt: attempt.submittedAt,
      durationSec: attempt.durationSec,
      timeUsedSec: attempt.timeUsedSec,
      autoSubmitted: attempt.autoSubmitted,
      negativePerWrong: attempt.negativePerWrong,
      sections: attempt.sections.map((section) => ({
        subjectId: section.subjectId,
        title: section.title,
        questionIds: section.questionIds.slice()
      })),
      answers: attempt.answers.map((answer) => ({
        questionId: answer.questionId,
        selected: answer.selected,
        outcome: answer.outcome,
        flagged: answer.flagged,
        timeSec: answer.timeSec,
        selectedText: answer.selectedText,
        correctText: answer.correctText,
        questionHash: answer.questionHash
      })),
      result: {
        total: attempt.result.total,
        correct: attempt.result.correct,
        wrong: attempt.result.wrong,
        unanswered: attempt.result.unanswered,
        score: attempt.result.score,
        maxScore: attempt.result.maxScore,
        accuracy: attempt.result.accuracy,
        sections: attempt.result.sections.map((section) => ({
          subjectId: section.subjectId,
          total: section.total,
          correct: section.correct,
          wrong: section.wrong,
          unanswered: section.unanswered,
          score: section.score,
          maxScore: section.maxScore
        }))
      }
    };
  }

  function compareAttempts(a, b) {
    const at = String(a.submittedAt);
    const bt = String(b.submittedAt);
    if (at !== bt) return at < bt ? -1 : 1;
    return a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
  }

  function normalizeAttemptList(attempts, resetAtMs) {
    const map = new Map();
    const resetAt = Number.isFinite(resetAtMs) && resetAtMs > 0 ? resetAtMs : 0;
    for (const raw of Array.isArray(attempts) ? attempts : []) {
      const attempt = sanitizeAttempt(raw);
      if (!attempt) continue;
      if (resetAt > 0 && Date.parse(attempt.submittedAt) <= resetAt) continue;
      const existing = map.get(attempt.id);
      if (!existing) {
        map.set(attempt.id, attempt);
        continue;
      }
      const timeA = Date.parse(attempt.submittedAt);
      const timeB = Date.parse(existing.submittedAt);
      const keyA = JSON.stringify(attempt);
      const keyB = JSON.stringify(existing);
      if (timeA > timeB || (timeA === timeB && keyA > keyB)) map.set(attempt.id, attempt);
    }
    return Array.from(map.values()).sort(compareAttempts).slice(-EXAM_ATTEMPT_CAP);
  }

  function capAttempts(attempts) {
    return normalizeAttemptList(attempts, 0);
  }

  function mergeAttemptLists(a, b, resetAtMs) {
    return normalizeAttemptList([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])], resetAtMs);
  }

  function submitExam(activeExam, state, options) {
    const opts = isObj(options) ? options : {};
    const nowIso = opts.nowIso;
    if (!validIso(nowIso)) return { error: 'Invalid submission time.' };
    const active = sanitizeActiveExam(activeExam);
    if (!active) return { error: 'This exam could not be submitted because its saved data is invalid.' };
    const existing = state && Array.isArray(state.examAttempts)
      ? state.examAttempts.find((attempt) => isObj(attempt) && attempt.id === active.id)
      : null;
    if (existing) return { state, attempt: existing };

    const startedMs = Date.parse(active.startedAt);
    const submittedMs = Date.parse(nowIso);
    const elapsed = Math.max(0, Math.floor((submittedMs - startedMs) / 1000));
    const timeUsedSec = Math.min(active.durationSec, elapsed);
    const questionById = new Map(active.questions.map((question) => [question.id, question]));
    const answerByQid = new Map(active.answers.map((answer) => [answer.questionId, answer]));
    const sections = [];
    const sectionResults = [];
    const answers = [];
    for (const section of active.sections) {
      const sectionOutcomes = [];
      for (const qid of section.questionIds) {
        const question = questionById.get(qid);
        const working = answerByQid.get(qid);
        const selected = working ? working.selected : null;
        const outcome = selected === null ? 'unanswered' : (selected === question.answer ? 'correct' : 'wrong');
        sectionOutcomes.push(outcome);
        const correctOption = question.options[question.answer];
        const selectedOption = selected === null ? '' : (question.options[selected] || '');
        answers.push({
          questionId: qid,
          selected,
          outcome,
          flagged: Boolean(working && working.flagged),
          timeSec: working ? working.timeSec : 0,
          selectedText: selectedOption,
          correctText: correctOption || '',
          questionHash: questionHash(question)
        });
      }
      const sectionScored = scoreOutcome(sectionOutcomes, active.negativePerWrong);
      sections.push({
        subjectId: section.subjectId,
        title: section.title,
        questionIds: section.questionIds.slice()
      });
      sectionResults.push({
        subjectId: section.subjectId,
        total: sectionScored.total,
        correct: sectionScored.correct,
        wrong: sectionScored.wrong,
        unanswered: sectionScored.unanswered,
        score: sectionScored.score,
        maxScore: sectionScored.maxScore
      });
    }
    const overall = scoreOutcome(answers.map((answer) => answer.outcome), active.negativePerWrong);
    const result = { ...overall, sections: sectionResults };
    const attempt = {
      id: active.id,
      blueprintId: active.blueprintId,
      kind: active.kind,
      title: active.title,
      retryOf: active.retryOf,
      startedAt: active.startedAt,
      submittedAt: nowIso,
      durationSec: active.durationSec,
      timeUsedSec,
      autoSubmitted: Boolean(opts.autoSubmitted),
      negativePerWrong: active.negativePerWrong,
      sections,
      answers,
      result
    };
    const error = attemptShapeError(attempt);
    if (error) return { error };
    const nextAttempts = normalizeAttemptList([
      ...((state && Array.isArray(state.examAttempts)) ? state.examAttempts : []),
      attempt
    ], 0);
    const nextState = { ...(isObj(state) ? state : {}), examAttempts: nextAttempts };
    return { state: nextState, attempt };
  }

  function getExamAttempt(state, id) {
    if (!isText(id)) return null;
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    return attempts.find((attempt) => isObj(attempt) && attempt.id === id) || null;
  }

  function getMistakeEntries(content, state) {
    const bank = getQuestionBank(content);
    const attempts = (state && Array.isArray(state.examAttempts) ? state.examAttempts.slice() : [])
      .filter((attempt) => !attemptShapeError(attempt))
      .sort(compareAttempts);
    const entries = new Map();
    for (const attempt of attempts) {
      const sectionByQid = new Map();
      for (const section of attempt.sections) {
        for (const qid of section.questionIds) sectionByQid.set(qid, section);
      }
      for (const answer of attempt.answers) {
        let entry = entries.get(answer.questionId);
        if (!entry) {
          entry = {
            questionId: answer.questionId,
            subjectId: null,
            sectionTitle: '',
            open: false,
            occurrences: 0,
            lastAttemptId: null,
            lastOutcome: null,
            lastSubmittedAt: '',
            selectedText: '',
            correctText: '',
            questionHash: ''
          };
          entries.set(answer.questionId, entry);
        }
        const section = sectionByQid.get(answer.questionId);
        if (section) {
          entry.subjectId = section.subjectId;
          entry.sectionTitle = section.title;
        }
        entry.lastAttemptId = attempt.id;
        entry.lastOutcome = answer.outcome;
        entry.lastSubmittedAt = attempt.submittedAt;
        entry.selectedText = answer.selectedText;
        entry.correctText = answer.correctText;
        entry.questionHash = answer.questionHash;
        if (answer.outcome !== 'correct') {
          entry.occurrences++;
          entry.open = true;
        } else {
          entry.open = false;
        }
      }
    }
    const result = [];
    for (const entry of entries.values()) {
      if (entry.occurrences <= 0) continue;
      const current = bank.byId.get(entry.questionId) || null;
      if (current) {
        entry.subjectId = current.subjectId;
        entry.topicId = current.topicId;
        entry.cardId = current.cardId;
        entry.patternId = current.patternId;
        entry.available = true;
      } else {
        entry.topicId = null;
        entry.cardId = null;
        entry.patternId = null;
        entry.available = false;
      }
      result.push(entry);
    }
    const subjectIndex = (subjectId) => {
      const index = SUBJECT_ORDER.indexOf(subjectId);
      return index === -1 ? SUBJECT_ORDER.length : index;
    };
    result.sort((a, b) => (
      Number(b.open) - Number(a.open) ||
      subjectIndex(a.subjectId) - subjectIndex(b.subjectId) ||
      String(a.questionId).localeCompare(String(b.questionId))
    ));
    return result;
  }

  function getOpenMistakeQuestionIds(content, state) {
    return getMistakeEntries(content, state)
      .filter((entry) => entry.open && entry.available)
      .map((entry) => entry.questionId);
  }

  function getReattemptQuestionIds(content, attempt) {
    if (attemptShapeError(attempt)) return [];
    const bank = getQuestionBank(content);
    const ids = [];
    for (const answer of attempt.answers) {
      if (answer.outcome === 'correct') continue;
      if (!bank.byId.has(answer.questionId)) continue;
      if (!ids.includes(answer.questionId)) ids.push(answer.questionId);
    }
    return ids;
  }

  return {
    SUBJECT_ORDER,
    EXAM_ATTEMPT_CAP,
    hashString,
    questionHash,
    buildQuestionBank,
    validateQuestionBank,
    getQuestionBank,
    getQuestion,
    getSecondsPerQuestion,
    getExamBlueprints,
    getExamBlueprint,
    getExamPoolCounts,
    buildCustomBlueprint,
    buildMistakeBlueprint,
    selectionSeed,
    selectExamQuestions,
    createAttemptId,
    startExam,
    activeExamError,
    sanitizeActiveExam,
    remainingSeconds,
    isExamExpired,
    updateActiveExam,
    scoreOutcome,
    attemptShapeError,
    sanitizeAttempt,
    normalizeAttemptList,
    capAttempts,
    mergeAttemptLists,
    submitExam,
    getExamAttempt,
    getMistakeEntries,
    getOpenMistakeQuestionIds,
    getReattemptQuestionIds
  };
});
