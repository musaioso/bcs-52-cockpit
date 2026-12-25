(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BCSCurrentAffairs = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const START_MONTH = '2026-12';
  const DEFAULT_MONTH_CAP = 18;
  const DAY_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
  const MONTH_RE = /^(\d{4})-(\d{2})$/;
  const MONTH_NAMES = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const SECTION_IDS = [
    'bangladesh',
    'international',
    'economy',
    'environment',
    'science-tech',
    'awards-sports-culture',
    'appointments'
  ];
  const SOURCE_TYPES = ['official', 'reputable-news', 'reference'];
  const BRIEFING_STATUSES = ['published', 'awaiting-verification'];
  const FINDING_STATUSES = [
    'not-yet-published',
    'not-announced',
    'no-change-announced',
    'reported-unconfirmed',
    'published'
  ];
  const CIRCULAR_STATUSES = ['not-yet-published', 'published'];
  const PLACEHOLDER_RE = /\b(?:TBD|TODO|placeholder|lorem ipsum|coming soon|awaiting verified sources|to be added|example only)\b/i;
  const AWAITING_COPY = 'Awaiting verified sources — not yet published';
  const ALL_NONE_RE = /\ball of (?:the )?above\b|\bnone of (?:the )?above\b/i;
  const DISCLAIMER_RE = /not an official BPSC publication/i;
  const NOT_YET_PUBLISHED_RE = /not yet published as of\s+\d{4}-\d{2}-\d{2}/i;
  const BPSC_URL_RE = /bpsc\.gov\.bd/i;

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isTextArray(value) {
    return Array.isArray(value) && value.every(isText);
  }

  function isValidDay(value) {
    if (typeof value !== 'string') return false;
    const match = DAY_RE.exec(value);
    if (!match) return false;
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  }

  function isValidMonth(value) {
    if (typeof value !== 'string') return false;
    const match = MONTH_RE.exec(value);
    if (!match) return false;
    const month = Number(match[2]);
    return month >= 1 && month <= 12;
  }

  function monthOfDay(dayKey) {
    return isValidDay(dayKey) ? dayKey.slice(0, 7) : '';
  }

  function monthLabel(month) {
    if (!isValidMonth(month)) return String(month || '');
    const year = Number(month.slice(0, 4));
    const index = Number(month.slice(5, 7)) - 1;
    return `${MONTH_NAMES[index]} ${year}`;
  }

  function formatDayLabel(dayKey) {
    if (!isValidDay(dayKey)) return String(dayKey || '');
    const year = Number(dayKey.slice(0, 4));
    const month = Number(dayKey.slice(5, 7)) - 1;
    const day = Number(dayKey.slice(8, 10));
    return `${day} ${MONTH_NAMES[month]} ${year}`;
  }

  function addMonths(month, delta) {
    if (!isValidMonth(month)) return month;
    const year = Number(month.slice(0, 4));
    const index = Number(month.slice(5, 7)) - 1;
    const total = year * 12 + index + delta;
    const nextYear = Math.floor(total / 12);
    const nextMonth = ((total % 12) + 12) % 12 + 1;
    return `${String(nextYear).padStart(4, '0')}-${String(nextMonth).padStart(2, '0')}`;
  }

  function defaultGuidance(month, examDate) {
    const nextMonth = addMonths(month, 1);
    const checkFrom = `${nextMonth}-01`;
    const examMonth = monthOfDay(examDate) || '2027-03';
    const inExamMonth = month === examMonth;
    return {
      month,
      checkFrom,
      checkWhen: inExamMonth
        ? `Before the exam in ${monthLabel(month)} — only verified events published before the paper`
        : `From ${formatDayLabel(checkFrom)} after ${monthLabel(month)} closes`,
      whatToCheck: [
        'Verify the month\'s Bangladesh and international developments from official and reputable sources.',
        'Check BPSC notices for the 52nd BCS circular, exam date, application window and any marks or syllabus change.',
        'Publish only facts with a source name, URL and accessed date; keep volatile items flagged for recheck.'
      ]
    };
  }

  function buildMonthPlan(currentAffairs, examDate, cap) {
    const source = isObj(currentAffairs) ? currentAffairs : {};
    const startMonth = isValidMonth(source.startMonth) ? source.startMonth : START_MONTH;
    const limit = Number.isInteger(cap) && cap > 0 ? cap : DEFAULT_MONTH_CAP;
    const examMonth = monthOfDay(examDate) || '2027-03';
    const targetMonth = examMonth < startMonth ? startMonth : examMonth;
    const briefings = Array.isArray(source.briefings) ? source.briefings : [];
    const futureMonths = isObj(source.futureMonths) ? source.futureMonths : {};
    const months = [];
    let cursor = startMonth;

    while (cursor <= targetMonth && months.length < limit) {
      const published = briefings.find((briefing) => isObj(briefing) && briefing.month === cursor && briefing.status === 'published');
      if (published) {
        months.push({
          month: cursor,
          label: monthLabel(cursor),
          status: 'published',
          briefing: published,
          guidance: null
        });
      } else {
        const storedAwaiting = briefings.find((briefing) => isObj(briefing) && briefing.month === cursor && briefing.status !== 'published');
        const configured = isObj(futureMonths[cursor]) ? futureMonths[cursor] : null;
        const base = defaultGuidance(cursor, examDate);
        const guidance = {
          month: cursor,
          checkFrom: configured && isValidDay(configured.checkFrom) ? configured.checkFrom : base.checkFrom,
          checkWhen: configured && isText(configured.checkWhen) ? configured.checkWhen : base.checkWhen,
          whatToCheck: configured && isTextArray(configured.whatToCheck) ? configured.whatToCheck.slice() : base.whatToCheck,
          note: AWAITING_COPY
        };
        if (storedAwaiting) {
          if (isText(storedAwaiting.checkWhen)) guidance.checkWhen = storedAwaiting.checkWhen;
          if (isValidDay(storedAwaiting.checkFrom)) guidance.checkFrom = storedAwaiting.checkFrom;
          if (isTextArray(storedAwaiting.whatToCheck)) guidance.whatToCheck = storedAwaiting.whatToCheck.slice();
        }
        months.push({
          month: cursor,
          label: monthLabel(cursor),
          status: 'awaiting',
          briefing: null,
          guidance
        });
      }
      cursor = addMonths(cursor, 1);
    }

    const lastMonth = months.length > 0 ? months[months.length - 1].month : startMonth;
    const truncated = lastMonth < targetMonth;
    return {
      startMonth,
      examMonth,
      targetMonth,
      cap: limit,
      truncated,
      months
    };
  }

  function urlIsValid(value) {
    if (!isText(value)) return false;
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch (_error) {
      return false;
    }
  }

  function validateSources(sources, prefix, maxDate, errors) {
    const map = new Map();
    if (!Array.isArray(sources) || sources.length === 0) {
      errors.push(`${prefix}.sources must contain at least one source.`);
      return map;
    }
    for (const source of sources) {
      if (!isObj(source)) {
        errors.push(`${prefix} source entry must be an object.`);
        continue;
      }
      const label = isText(source.id) ? `${prefix} source "${source.id}"` : `${prefix} source`;
      if (!isText(source.id)) {
        errors.push(`${label} id must be non-empty.`);
      } else if (map.has(source.id)) {
        errors.push(`${prefix} has duplicate source id "${source.id}".`);
      } else {
        map.set(source.id, source);
      }
      if (!isText(source.name)) errors.push(`${label} name must be non-empty.`);
      if (!urlIsValid(source.url)) errors.push(`${label} url must be a valid http(s) URL.`);
      if (!isValidDay(source.accessed)) {
        errors.push(`${label} accessed must be a valid YYYY-MM-DD date.`);
      } else if (isValidDay(maxDate) && source.accessed > maxDate) {
        errors.push(`${label} accessed date cannot be after ${maxDate}.`);
      }
      if (!SOURCE_TYPES.includes(source.type)) {
        errors.push(`${label} type must be one of ${SOURCE_TYPES.join(', ')}.`);
      }
    }
    return map;
  }

  function normalizeText(value) {
    return String(value || '').toLowerCase().replace(/\s+/g, ' ').trim();
  }

  function validateQuizQuestion(question, prefix, sourceMap, factIds, seenQuestionIds, errors) {
    if (!isObj(question)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    if (!isText(question.id)) {
      errors.push(`${prefix} id must be non-empty.`);
    } else if (seenQuestionIds.has(question.id)) {
      errors.push(`${prefix} duplicates quiz id "${question.id}".`);
    } else {
      seenQuestionIds.add(question.id);
    }
    if (!isText(question.question)) errors.push(`${prefix}.question must be non-empty.`);
    let optionsValid = false;
    if (!Array.isArray(question.options) || question.options.length !== 4 || !isTextArray(question.options)) {
      errors.push(`${prefix}.options must contain exactly 4 non-empty strings.`);
    } else {
      const normalized = question.options.map((option) => normalizeText(option));
      if (new Set(normalized).size !== 4) {
        errors.push(`${prefix}.options must be distinct.`);
      } else {
        optionsValid = true;
      }
      question.options.forEach((option, index) => {
        if (ALL_NONE_RE.test(option)) {
          errors.push(`${prefix}.options[${index}] must not use all/none of the above.`);
        }
      });
    }
    if (!Number.isInteger(question.answer) || question.answer < 0 || question.answer > 3) {
      errors.push(`${prefix}.answer must be an integer from 0 to 3.`);
    }
    if (!isText(question.explanation)) errors.push(`${prefix}.explanation must be non-empty.`);
    if (!Array.isArray(question.factIds) || question.factIds.length === 0) {
      errors.push(`${prefix}.factIds must reference at least one briefing fact.`);
    } else {
      for (const factId of question.factIds) {
        if (!factIds.has(factId)) {
          errors.push(`${prefix}.factIds references unknown fact "${factId}".`);
        }
      }
    }
    if (Array.isArray(question.sourceIds)) {
      for (const sourceId of question.sourceIds) {
        if (!sourceMap.has(sourceId)) {
          errors.push(`${prefix}.sourceIds references unknown source "${sourceId}".`);
        }
      }
    }
    if (Number.isInteger(question.answer) && question.answer >= 0 && question.answer <= 3 && optionsValid && isText(question.question)) {
      const correct = question.options[question.answer];
      const otherLengths = question.options
        .filter((_, index) => index !== question.answer)
        .map((option) => String(option).length);
      const maxOther = Math.max(...otherLengths);
      if (String(correct).length > maxOther) {
        errors.push(`${prefix} correct option must not be uniquely longest.`);
      }
      const stem = normalizeText(question.question);
      const answerText = normalizeText(correct);
      if (answerText.length >= 6 && stem.includes(answerText)) {
        errors.push(`${prefix} answer text must not appear in the stem.`);
      }
    }
    if (isText(question.question) && PLACEHOLDER_RE.test(question.question)) {
      errors.push(`${prefix}.question contains placeholder text in a published briefing.`);
    }
    if (isText(question.explanation) && PLACEHOLDER_RE.test(question.explanation)) {
      errors.push(`${prefix}.explanation contains placeholder text in a published briefing.`);
    }
    if (Array.isArray(question.options)) {
      for (const option of question.options) {
        if (isText(option) && PLACEHOLDER_RE.test(option)) {
          errors.push(`${prefix}.options contains placeholder text in a published briefing.`);
          break;
        }
      }
    }
  }

  function validateAwaitingEntry(entry, prefix, month, errors, stats) {
    if (!isObj(entry)) {
      errors.push(`${prefix} must be an object.`);
      return;
    }
    const label = `${prefix} month "${month}"`;
    const factFields = ['sections', 'facts', 'items', 'quiz', 'briefing', 'briefingItems', 'relatedCardIds'];
    for (const field of factFields) {
      if (Object.prototype.hasOwnProperty.call(entry, field)) {
        const value = entry[field];
        const hasContent = Array.isArray(value) ? value.length > 0 : Boolean(value);
        if (hasContent || field === 'sections' || field === 'quiz' || field === 'facts' || field === 'items') {
          errors.push(`${label} is awaiting verification and must not carry ${field}.`);
        }
      }
    }
    if (!isText(entry.checkWhen)) errors.push(`${label}.checkWhen must be non-empty.`);
    if (!isValidDay(entry.checkFrom)) errors.push(`${label}.checkFrom must be a valid YYYY-MM-DD date.`);
    if (!Array.isArray(entry.whatToCheck) || entry.whatToCheck.length === 0 || !isTextArray(entry.whatToCheck)) {
      errors.push(`${label}.whatToCheck must contain at least one non-empty string.`);
    }
    if (stats) stats.briefingsAwaiting++;
  }

  function validatePublishedBriefing(briefing, data, prefix, ctx, errors, stats) {
    const label = `${prefix} month "${briefing.month}"`;
    if (!isText(briefing.title)) errors.push(`${label} title must be non-empty.`);
    if (!isText(briefing.summary)) errors.push(`${label} summary must be non-empty.`);
    if (!isValidDay(briefing.currentThrough)) {
      errors.push(`${label} currentThrough must be a valid YYYY-MM-DD date.`);
    } else if (isValidDay(data.currentThrough) && briefing.currentThrough > data.currentThrough) {
      errors.push(`${label} currentThrough cannot be after ${data.currentThrough}.`);
    }
    if (!isValidDay(briefing.accessedOn)) {
      errors.push(`${label} accessedOn must be a valid YYYY-MM-DD date.`);
    } else if (isValidDay(briefing.currentThrough) && briefing.accessedOn > briefing.currentThrough) {
      errors.push(`${label} accessedOn cannot be after its currentThrough date.`);
    }
    const sourceMap = validateSources(briefing.sources, label, briefing.currentThrough, errors);
    stats.sources += Array.isArray(briefing.sources) ? briefing.sources.length : 0;

    const itemIds = new Set();
    const seenSections = new Set();
    if (!Array.isArray(briefing.sections) || briefing.sections.length === 0) {
      errors.push(`${label}.sections must contain the required briefing groups.`);
    } else {
      for (const section of briefing.sections) {
        if (!isObj(section)) {
          errors.push(`${label} section entry must be an object.`);
          continue;
        }
        if (!isText(section.id) || !SECTION_IDS.includes(section.id)) {
          errors.push(`${label} has unknown section id "${section.id}".`);
        } else if (seenSections.has(section.id)) {
          errors.push(`${label} has duplicate section id "${section.id}".`);
        } else {
          seenSections.add(section.id);
        }
        if (!isText(section.title)) errors.push(`${label} section "${section.id}" title must be non-empty.`);
        if (!Array.isArray(section.items) || section.items.length === 0) {
          errors.push(`${label} section "${section.id}" must contain at least one item.`);
          continue;
        }
        for (const item of section.items) {
          if (!isObj(item)) {
            errors.push(`${label} section "${section.id}" has an invalid item.`);
            continue;
          }
          const itemLabel = `${label} fact "${item.id || '(missing id)'}"`;
          if (!isText(item.id)) {
            errors.push(`${label} section "${section.id}" item id must be non-empty.`);
          } else if (itemIds.has(item.id)) {
            errors.push(`${label} has duplicate fact id "${item.id}".`);
          } else {
            itemIds.add(item.id);
          }
          if (!isText(item.text)) errors.push(`${itemLabel} text must be non-empty.`);
          if (!isValidDay(item.date)) {
            errors.push(`${itemLabel} date must be a valid YYYY-MM-DD date.`);
          }
          if (!isValidDay(item.currentThrough)) {
            errors.push(`${itemLabel} currentThrough must be a valid YYYY-MM-DD date.`);
          } else if (isValidDay(briefing.currentThrough) && item.currentThrough > briefing.currentThrough) {
            errors.push(`${itemLabel} currentThrough cannot be after ${briefing.currentThrough}.`);
          }
          if (isValidDay(item.date) && isValidDay(item.currentThrough) && item.date > item.currentThrough) {
            errors.push(`${itemLabel} date cannot be after its currentThrough date.`);
          }
          if (typeof item.volatile !== 'boolean') errors.push(`${itemLabel} volatile must be a boolean.`);
          if (!Array.isArray(item.sourceIds) || item.sourceIds.length === 0) {
            errors.push(`${itemLabel} sourceIds must reference at least one source.`);
          } else {
            for (const sourceId of item.sourceIds) {
              if (!sourceMap.has(sourceId)) {
                errors.push(`${itemLabel} sourceIds references unknown source "${sourceId}".`);
              }
            }
          }
          if (isText(item.text) && PLACEHOLDER_RE.test(item.text)) {
            errors.push(`${itemLabel} contains placeholder text in a published briefing.`);
          }
          stats.facts++;
        }
      }
    }
    for (const required of SECTION_IDS) {
      if (!seenSections.has(required)) {
        errors.push(`${label} is missing required section "${required}".`);
      }
    }

    if (!Array.isArray(briefing.relatedCardIds) || briefing.relatedCardIds.length === 0) {
      errors.push(`${label}.relatedCardIds must link to at least one existing card.`);
    } else {
      const seenCards = new Set();
      for (const cardId of briefing.relatedCardIds) {
        if (!isText(cardId)) {
          errors.push(`${label}.relatedCardIds must contain non-empty card ids.`);
        } else if (seenCards.has(cardId)) {
          errors.push(`${label}.relatedCardIds has duplicate card "${cardId}".`);
        } else {
          seenCards.add(cardId);
          if (ctx && ctx.cardIds && !ctx.cardIds.has(cardId)) {
            errors.push(`${label}.relatedCardIds references unknown card "${cardId}".`);
          }
        }
      }
    }

    if (!Array.isArray(briefing.subjectIds) || briefing.subjectIds.length === 0) {
      errors.push(`${label}.subjectIds must link to at least one subject command centre.`);
    } else {
      const seenSubjects = new Set();
      for (const subjectId of briefing.subjectIds) {
        if (!isText(subjectId)) {
          errors.push(`${label}.subjectIds must contain non-empty subject ids.`);
        } else if (seenSubjects.has(subjectId)) {
          errors.push(`${label}.subjectIds has duplicate subject "${subjectId}".`);
        } else {
          seenSubjects.add(subjectId);
          if (ctx && ctx.subjectIds && !ctx.subjectIds.has(subjectId)) {
            errors.push(`${label}.subjectIds references unknown subject "${subjectId}".`);
          }
        }
      }
    }

    if (!Array.isArray(briefing.quiz) || briefing.quiz.length < 4 || briefing.quiz.length > 10) {
      errors.push(`${label}.quiz must contain 4 to 10 questions.`);
    } else {
      const seenQuestionIds = new Set();
      briefing.quiz.forEach((question, index) => {
        validateQuizQuestion(question, `${label} quiz[${index}]`, sourceMap, itemIds, seenQuestionIds, errors);
        stats.quizQuestions++;
      });
    }

    if (PLACEHOLDER_RE.test(JSON.stringify(briefing))) {
      if (!errors.some((error) => error.includes(label) && error.includes('placeholder'))) {
        errors.push(`${label} contains placeholder text in a published briefing.`);
      }
    }
  }

  function validateCircularWatch(watch, errors, stats) {
    const prefix = 'currentAffairs.circularWatch';
    if (!isObj(watch)) {
      errors.push(`${prefix} is required.`);
      return;
    }
    if (!isValidDay(watch.checkedOn)) {
      errors.push(`${prefix}.checkedOn must be a valid YYYY-MM-DD date.`);
    }
    if (!CIRCULAR_STATUSES.includes(watch.status)) {
      errors.push(`${prefix}.status must be one of ${CIRCULAR_STATUSES.join(', ')}.`);
    }
    if (!isText(watch.statusLine)) {
      errors.push(`${prefix}.statusLine must be non-empty.`);
    } else if (watch.status === 'not-yet-published' && !NOT_YET_PUBLISHED_RE.test(watch.statusLine)) {
      errors.push(`${prefix}.statusLine must clearly say "not yet published as of YYYY-MM-DD".`);
    }
    if (!isText(watch.summary)) errors.push(`${prefix}.summary must be non-empty.`);
    if (!isText(watch.safetyNote)) {
      errors.push(`${prefix}.safetyNote must be non-empty.`);
    } else {
      if (!DISCLAIMER_RE.test(watch.safetyNote)) {
        errors.push(`${prefix}.safetyNote must state it is not an official BPSC publication.`);
      }
      if (!BPSC_URL_RE.test(watch.safetyNote)) {
        errors.push(`${prefix}.safetyNote must direct readers to bpsc.gov.bd.`);
      }
    }
    if (!Array.isArray(watch.whatToWatch) || watch.whatToWatch.length === 0 || !isTextArray(watch.whatToWatch)) {
      errors.push(`${prefix}.whatToWatch must contain at least one non-empty string.`);
    }
    const sourceMap = validateSources(watch.sources, prefix, watch.checkedOn, errors);
    stats.sources += Array.isArray(watch.sources) ? watch.sources.length : 0;
    if (!Array.isArray(watch.findings) || watch.findings.length === 0) {
      errors.push(`${prefix}.findings must contain at least one finding.`);
      return;
    }
    const seenFindingIds = new Set();
    for (const finding of watch.findings) {
      if (!isObj(finding)) {
        errors.push(`${prefix} finding entry must be an object.`);
        continue;
      }
      const label = `${prefix} finding "${finding.id || '(missing id)'}"`;
      if (!isText(finding.id)) {
        errors.push(`${prefix} finding id must be non-empty.`);
      } else if (seenFindingIds.has(finding.id)) {
        errors.push(`${prefix} has duplicate finding id "${finding.id}".`);
      } else {
        seenFindingIds.add(finding.id);
      }
      if (!isText(finding.label)) errors.push(`${label}.label must be non-empty.`);
      if (!isText(finding.detail)) errors.push(`${label}.detail must be non-empty.`);
      if (!FINDING_STATUSES.includes(finding.status)) {
        errors.push(`${label}.status must be one of ${FINDING_STATUSES.join(', ')}.`);
      }
      if (!isValidDay(finding.checkedOn)) {
        errors.push(`${label}.checkedOn must be a valid YYYY-MM-DD date.`);
      } else if (isValidDay(watch.checkedOn) && finding.checkedOn > watch.checkedOn) {
        errors.push(`${label}.checkedOn cannot be after ${watch.checkedOn}.`);
      }
      if (!Array.isArray(finding.sourceIds) || finding.sourceIds.length === 0) {
        errors.push(`${label}.sourceIds must reference at least one source.`);
      } else {
        for (const sourceId of finding.sourceIds) {
          if (!sourceMap.has(sourceId)) {
            errors.push(`${label}.sourceIds references unknown source "${sourceId}".`);
          }
        }
      }
      if (isText(finding.detail) && PLACEHOLDER_RE.test(finding.detail)) {
        errors.push(`${label}.detail contains placeholder text.`);
      }
      stats.circularFindings++;
    }
  }

  function validateCurrentAffairs(data, context) {
    const errors = [];
    const stats = {
      briefingsPublished: 0,
      briefingsAwaiting: 0,
      facts: 0,
      quizQuestions: 0,
      circularFindings: 0,
      sources: 0
    };
    if (data === undefined || data === null) {
      return { ok: true, errors, stats };
    }
    if (!isObj(data)) {
      errors.push('currentAffairs must be an object.');
      return { ok: false, errors, stats };
    }
    const ctx = isObj(context) ? context : {};
    const startMonth = data.startMonth;
    if (!isValidMonth(startMonth)) {
      errors.push('currentAffairs.startMonth must be a valid YYYY-MM month.');
    } else if (startMonth !== START_MONTH) {
      errors.push(`currentAffairs.startMonth must be ${START_MONTH}.`);
    }
    if (!isValidDay(data.currentThrough)) {
      errors.push('currentAffairs.currentThrough must be a valid YYYY-MM-DD date.');
    }
    if (!Array.isArray(data.briefings)) {
      errors.push('currentAffairs.briefings must be an array.');
    } else {
      const seenMonths = new Set();
      data.briefings.forEach((briefing, index) => {
        const prefix = `currentAffairs.briefings[${index}]`;
        if (!isObj(briefing)) {
          errors.push(`${prefix} must be an object.`);
          return;
        }
        if (!isValidMonth(briefing.month)) {
          errors.push(`${prefix}.month must be a valid YYYY-MM month.`);
        } else {
          if (seenMonths.has(briefing.month)) {
            errors.push(`${prefix} has duplicate month "${briefing.month}".`);
          } else {
            seenMonths.add(briefing.month);
          }
          if (isValidMonth(startMonth) && briefing.month < startMonth) {
            errors.push(`${prefix}.month cannot be before ${startMonth}.`);
          }
          if (isValidDay(data.currentThrough) && briefing.month > monthOfDay(data.currentThrough)) {
            errors.push(`${prefix}.month cannot be after the verified currentThrough month.`);
          }
        }
        if (!BRIEFING_STATUSES.includes(briefing.status)) {
          errors.push(`${prefix}.status must be one of ${BRIEFING_STATUSES.join(', ')}.`);
          return;
        }
        if (briefing.status === 'published') {
          validatePublishedBriefing(briefing, data, prefix, ctx, errors, stats);
          stats.briefingsPublished++;
        } else {
          if (!isText(briefing.title)) errors.push(`${prefix} title must be non-empty.`);
          if (!isText(briefing.summary)) errors.push(`${prefix} summary must be non-empty.`);
          validateAwaitingEntry(briefing, prefix, briefing.month, errors, stats);
        }
      });
    }

    if (!isObj(data.futureMonths)) {
      errors.push('currentAffairs.futureMonths must be an object.');
    } else {
      for (const [month, guide] of Object.entries(data.futureMonths)) {
        if (!isValidMonth(month)) {
          errors.push(`currentAffairs.futureMonths key "${month}" must be a valid YYYY-MM month.`);
          continue;
        }
        if (isValidMonth(startMonth) && month <= startMonth) {
          errors.push(`currentAffairs.futureMonths "${month}" must be after ${startMonth}.`);
        }
        validateAwaitingEntry(guide, 'currentAffairs.futureMonths', month, errors, stats);
      }
    }

    validateCircularWatch(data.circularWatch, errors, stats);
    return { ok: errors.length === 0, errors, stats };
  }

  return {
    START_MONTH,
    DEFAULT_MONTH_CAP,
    SECTION_IDS,
    SOURCE_TYPES,
    FINDING_STATUSES,
    AWAITING_COPY,
    isValidDay,
    isValidMonth,
    monthOfDay,
    monthLabel,
    formatDayLabel,
    addMonths,
    buildMonthPlan,
    validateCurrentAffairs
  };
});
