(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BCSCore = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const BAND_ORDER = ['P0', 'P1', 'P2', 'P3'];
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

  function flattenContent(raw) {
    const source = isObj(raw) ? raw : {};
    const rawSubjects = Array.isArray(source.subjects) ? source.subjects : [];
    const rawPatterns = Array.isArray(source.patterns) ? source.patterns : [];
    const rawSourceLines = Array.isArray(source.sourceLines) ? source.sourceLines : [];

    const patterns = rawPatterns.filter(isObj).map((p) => ({ ...p, exampleCardIds: [] }));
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
              topicId: topic.id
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

    return {
      meta: source.meta,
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
      patternsPlanned: 0,
      patternsReady: 0,
      sourceLines: 0,
      readyStrengthByDefaultProfile: 0,
      readyNonStrengthP0P1: 0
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
                if (!Array.isArray(card.learn) || card.learn.length < 1 || card.learn.length > 6 || !isTextArray(card.learn)) {
                  errors.push(`${label} learn must contain 1 to 6 non-empty strings.`);
                }
                const example = isObj(card.example) ? card.example : null;
                if (!example) {
                  errors.push(`${label} example must be an object.`);
                } else {
                  if (!isText(example.q)) errors.push(`${label} example.q must be non-empty.`);
                  if (!Array.isArray(example.options) || example.options.length !== 4 || !isTextArray(example.options)) {
                    errors.push(`${label} example.options must contain exactly 4 non-empty strings.`);
                  }
                  if (!Number.isInteger(example.answer) || example.answer < 0 || example.answer > 3) {
                    errors.push(`${label} example.answer must be an integer from 0 to 3.`);
                  }
                  if (!isText(example.explanation)) errors.push(`${label} example.explanation must be non-empty.`);
                  const sourceTypes = ['actual-bcs', 'recalled-bcs', 'bcs-style'];
                  if (!sourceTypes.includes(example.sourceType)) {
                    errors.push(`${label} example.sourceType is invalid.`);
                  } else if (example.sourceType !== 'bcs-style' && !isText(example.sourceYear)) {
                    errors.push(`${label} example.sourceYear must be non-empty for ${example.sourceType}.`);
                  }
                }
                const recall = isObj(card.recall) ? card.recall : null;
                if (!recall) {
                  errors.push(`${label} recall must be an object.`);
                } else {
                  if (!isText(recall.prompt)) errors.push(`${label} recall.prompt must be non-empty.`);
                  if (!isText(recall.answer)) errors.push(`${label} recall.answer must be non-empty.`);
                }

                if (pattern && pattern.ready !== true) {
                  errors.push(`${label} is ready but its pattern "${pattern.id}" is not ready.`);
                }
                if (pattern) {
                  patternReadyUse.set(pattern.id, (patternReadyUse.get(pattern.id) || 0) + 1);
                }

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
    } catch (error) {
      errors.push(`Validation could not complete: ${error && error.message ? error.message : String(error)}`);
    }

    return { ok: errors.length === 0, errors, stats };
  }

  return {
    BAND_ORDER,
    FIRST_HANDOFF_MIN,
    flattenContent,
    validateContent
  };
});
