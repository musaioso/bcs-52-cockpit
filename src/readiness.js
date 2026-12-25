(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./exam-core.js'));
  else root.BCSReadiness = factory(root.BCSExamCore);
})(typeof globalThis !== 'undefined' ? globalThis : this, function (ExamCore) {
  'use strict';

  const SUBJECT_ORDER = [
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
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const TIER_ORDER = ['not-started', 'needs-attention', 'started', 'steady', 'well-practised'];

  const TIERS = {
    'not-started': {
      tone: 0,
      label: 'Not started',
      summary: 'No cards done and no exam answers in this subject yet.'
    },
    'needs-attention': {
      tone: 1,
      label: 'Needs attention',
      summary: 'Something is asking for a pass: due reviews, shaky cards or a low early exam accuracy.'
    },
    started: {
      tone: 2,
      label: 'Started',
      summary: 'Some cards or exam answers are in, but the sample is still small or cards are under way.'
    },
    steady: {
      tone: 3,
      label: 'Steady',
      summary: 'Most cards are done, nothing is due and the exam sample so far is holding at 60%+ accuracy.'
    },
    'well-practised': {
      tone: 4,
      label: 'Well practised',
      summary: 'All cards are done, few are shaky, nothing is due and at least 10 exam answers are at 75%+ accuracy.'
    }
  };

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isValidDay(value) {
    return typeof value === 'string' && DAY_RE.test(value);
  }

  function dayMs(value) {
    if (!isValidDay(value)) return 0;
    const [y, m, d] = value.split('-').map(Number);
    const time = Date.UTC(y, m - 1, d);
    return Number.isFinite(time) ? time : 0;
  }

  function pct(numerator, denominator) {
    if (!(denominator > 0)) return null;
    return Math.round((numerator / denominator) * 100);
  }

  function sortedAttempts(state) {
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    return attempts.filter(isObj).slice().sort((a, b) => {
      const at = String(a.submittedAt || '');
      const bt = String(b.submittedAt || '');
      if (at !== bt) return at < bt ? -1 : 1;
      const aid = String(a.id || '');
      const bid = String(b.id || '');
      return aid < bid ? -1 : aid > bid ? 1 : 0;
    });
  }

  function targetSecondsPerQuestion(content) {
    const meta = isObj(content && content.meta) ? content.meta : {};
    const format = isObj(meta.format) ? meta.format : {};
    const minutes = Number(format.minutes);
    const questions = Number(format.questions);
    if (Number.isFinite(minutes) && Number.isFinite(questions) && minutes > 0 && questions > 0) {
      return Math.round((minutes * 60) / questions);
    }
    return 36;
  }

  function compareTrend(direction, delta, basedOn) {
    const sign = delta > 0 ? '+' : '';
    if (direction === 'up') {
      return {
        direction,
        deltaPts: delta,
        basedOn,
        label: `Up ${Math.abs(delta)} pts vs previous attempt (${basedOn} attempt${basedOn === 1 ? '' : 's'} with enough answers)`
      };
    }
    if (direction === 'down') {
      return {
        direction,
        deltaPts: delta,
        basedOn,
        label: `Down ${Math.abs(delta)} pts vs previous attempt (${basedOn} attempt${basedOn === 1 ? '' : 's'} with enough answers)`
      };
    }
    return {
      direction: 'steady',
      deltaPts: delta,
      basedOn,
      label: `Within ${Math.abs(delta)} pts of the previous attempt (${sign}${delta} pts; ${basedOn} attempt${basedOn === 1 ? '' : 's'} compared)`
    };
  }

  // Honest trend: needs at least two comparable attempts; compares the latest
  // two accuracy values and reports the sample it used.
  function buildTrend(rows, minAnswered) {
    const usable = rows.filter((row) => row.accuracyPct !== null && row.answered >= minAnswered);
    if (usable.length < 2) {
      return {
        direction: 'insufficient',
        deltaPts: null,
        basedOn: usable.length,
        label: usable.length === 0
          ? `Not enough answers for a trend yet (needs two attempts with ${minAnswered}+ answered questions each)`
          : `Only one attempt so far with ${minAnswered}+ answered questions — no trend yet`
      };
    }
    const last = usable[usable.length - 1];
    const previous = usable[usable.length - 2];
    const delta = last.accuracyPct - previous.accuracyPct;
    const direction = delta >= 3 ? 'up' : delta <= -3 ? 'down' : 'steady';
    return compareTrend(direction, delta, usable.length);
  }

  function sampleWording(examAnswered) {
    const n = Number(examAnswered) || 0;
    if (n === 0) {
      return {
        level: 'none',
        examAnswers: 0,
        label: 'No exam answers yet — marked work and timed papers will add a sample here.'
      };
    }
    if (n < 10) {
      return {
        level: 'low',
        examAnswers: n,
        label: `Early signal · only ${n} exam answer${n === 1 ? '' : 's'} so far — treat percentages as a rough hint.`
      };
    }
    if (n < 30) {
      return {
        level: 'medium',
        examAnswers: n,
        label: `Building picture · ${n} exam answers — still a small sample.`
      };
    }
    return {
      level: 'higher',
      examAnswers: n,
      label: `Larger sample · ${n} exam answers — this is still your own practice record, not a forecast.`
    };
  }

  function tierFor(stats) {
    const { cards, exam } = stats;
    const answered = exam.answered;
    const done = cards.done;
    const total = cards.ready;
    const doneShare = total > 0 ? done / total : 1;
    const shakyShare = done > 0 ? cards.needsPass / done : 0;
    if (done === 0 && answered === 0) return 'not-started';
    if (cards.due > 0) return 'needs-attention';
    if (answered >= 5 && exam.accuracyPct !== null && exam.accuracyPct < 60) return 'needs-attention';
    if (done > 0 && shakyShare >= 0.4) return 'needs-attention';
    if (
      total > 0 &&
      done === total &&
      cards.due === 0 &&
      shakyShare <= 0.2 &&
      answered >= 10 &&
      exam.accuracyPct !== null &&
      exam.accuracyPct >= 75
    ) {
      return 'well-practised';
    }
    if (doneShare >= 0.6 && cards.due === 0 && answered >= 5 && exam.accuracyPct !== null && exam.accuracyPct >= 60) {
      return 'steady';
    }
    return 'started';
  }

  function mistakeCountsBySubject(content, state) {
    const counts = {};
    for (const id of SUBJECT_ORDER) counts[id] = 0;
    if (!ExamCore || typeof ExamCore.getMistakeEntries !== 'function') return counts;
    try {
      for (const entry of ExamCore.getMistakeEntries(content, state)) {
        if (entry && entry.open && entry.subjectId && Object.prototype.hasOwnProperty.call(counts, entry.subjectId)) {
          counts[entry.subjectId]++;
        }
      }
    } catch (_error) {
      // Mistake counts are an optional enrichment; readiness still renders without them.
    }
    return counts;
  }

  function subjectAttemptRows(content, state, subjectId) {
    const targetSec = targetSecondsPerQuestion(content);
    const blueprints = {};
    if (ExamCore && typeof ExamCore.getExamBlueprints === 'function') {
      try {
        for (const blueprint of ExamCore.getExamBlueprints(content)) blueprints[blueprint.id] = blueprint;
      } catch (_error) {
        // Blueprint lookup is optional.
      }
    }
    const rows = [];
    for (const attempt of sortedAttempts(state)) {
      if (!Array.isArray(attempt.sections) || !Array.isArray(attempt.answers)) continue;
      let cursor = 0;
      for (let s = 0; s < attempt.sections.length; s++) {
        const section = attempt.sections[s];
        const count = section && Array.isArray(section.questionIds) ? section.questionIds.length : 0;
        if (section && section.subjectId === subjectId) {
          const answers = attempt.answers.slice(cursor, cursor + count);
          let correct = 0;
          let wrong = 0;
          let unanswered = 0;
          let answeredTime = 0;
          for (const answer of answers) {
            if (!isObj(answer)) {
              unanswered++;
              continue;
            }
            if (answer.outcome === 'correct') correct++;
            else if (answer.outcome === 'wrong') wrong++;
            else unanswered++;
            if (answer.outcome === 'correct' || answer.outcome === 'wrong') {
              answeredTime += Number.isFinite(answer.timeSec) && answer.timeSec > 0 ? answer.timeSec : 0;
            }
          }
          const answered = correct + wrong;
          const sectionResult = attempt.result && Array.isArray(attempt.result.sections)
            ? attempt.result.sections[s]
            : null;
          const blueprint = blueprints[attempt.blueprintId] || null;
          rows.push({
            attemptId: String(attempt.id || ''),
            blueprintId: String(attempt.blueprintId || ''),
            kind: String(attempt.kind || ''),
            title: String(attempt.title || 'Exam'),
            submittedAt: String(attempt.submittedAt || ''),
            correct,
            wrong,
            unanswered,
            total: answers.length,
            answered,
            accuracyPct: pct(correct, answered),
            score: sectionResult && Number.isFinite(sectionResult.score)
              ? sectionResult.score
              : correct - (Number(attempt.negativePerWrong) || 0) * wrong,
            maxScore: sectionResult && Number.isFinite(sectionResult.maxScore)
              ? sectionResult.maxScore
              : answers.length,
            timeSpentAnsweredSec: answeredTime,
            paceSecPerAnswered: answered > 0 ? Math.round(answeredTime / answered) : null,
            targetSecPerQuestion: targetSec,
            isSubjectTest: blueprint ? blueprint.kind === 'subject' : attempt.blueprintId === `subject-${subjectId}`
          });
        }
        cursor += count;
      }
    }
    return rows;
  }

  function buildSubject(content, state, todayKey, subjectId, openMistakes) {
    const subject = (content.subjectsById && content.subjectsById[subjectId]) || { id: subjectId, title: subjectId, marks: 0 };
    const readyCards = (content.cards || []).filter((card) => card.subjectId === subjectId && card.ready === true);
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cardIds = new Set(readyCards.map((card) => card.id));
    let solid = 0;
    let needsPass = 0;
    let due = 0;
    for (const card of readyCards) {
      const entry = progress[card.id];
      if (!isObj(entry)) continue;
      if (entry.status === 'done-solid') solid++;
      else if (entry.status === 'done-needs-pass') {
        needsPass++;
        if (isValidDay(entry.nextReviewAt) && isValidDay(todayKey) && entry.nextReviewAt <= todayKey) due++;
      }
    }
    const done = solid + needsPass;

    const history = state && Array.isArray(state.history) ? state.history : [];
    let reviews = 0;
    let reviewSolid = 0;
    let reviewShaky = 0;
    let lastReviewedAt = null;
    let drills = 0;
    let drillCorrect = 0;
    let drillTotal = 0;
    for (const event of history) {
      if (!isObj(event)) continue;
      if (event.kind === 'review' || event.kind === 'rapid-review') {
        if (!isTextId(event.cardId) || !cardIds.has(event.cardId)) continue;
        reviews++;
        if (event.result === 'solid') reviewSolid++;
        else reviewShaky++;
        if (typeof event.at === 'string' && (!lastReviewedAt || event.at > lastReviewedAt)) lastReviewedAt = event.at;
      } else if (event.kind === 'drill' && Array.isArray(event.cardIds)) {
        const touched = event.cardIds.filter((id) => cardIds.has(id));
        if (touched.length === 0) continue;
        const missed = new Set(Array.isArray(event.missedCardIds) ? event.missedCardIds : []);
        drills++;
        drillTotal += touched.length;
        drillCorrect += touched.filter((id) => !missed.has(id)).length;
      }
    }

    const rows = subjectAttemptRows(content, state, subjectId);
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    let answeredSec = 0;
    let subjectTestAttempts = 0;
    for (const row of rows) {
      correct += row.correct;
      wrong += row.wrong;
      unanswered += row.unanswered;
      answeredSec += row.timeSpentAnsweredSec;
      if (row.isSubjectTest) subjectTestAttempts++;
    }
    const answered = correct + wrong;
    const targetSec = targetSecondsPerQuestion(content);
    const lastRow = rows[rows.length - 1] || null;
    const bestRow = rows.reduce((best, row) => {
      if (!best) return row;
      const a = row.maxScore > 0 ? row.score / row.maxScore : 0;
      const b = best.maxScore > 0 ? best.score / best.maxScore : 0;
      return a > b ? row : best;
    }, null);
    const recent = rows.slice(-3);
    const exam = {
      attempts: rows.length,
      subjectTestAttempts,
      correct,
      wrong,
      unanswered,
      answered,
      totalQuestions: correct + wrong + unanswered,
      accuracyPct: pct(correct, answered),
      paceSecPerAnswered: answered > 0 ? Math.round(answeredSec / answered) : null,
      targetSecPerQuestion: targetSec,
      last: lastRow,
      best: bestRow,
      recent,
      trend: buildTrend(rows, 5)
    };

    const cards = {
      ready: readyCards.length,
      done,
      solid,
      needsPass,
      due,
      notStarted: Math.max(0, readyCards.length - done),
      donePct: pct(done, readyCards.length)
    };
    const recalls = {
      reviews,
      solid: reviewSolid,
      shaky: reviewShaky,
      lastReviewedAt,
      drills,
      drillCorrect,
      drillTotal
    };
    const stats = {
      subjectId,
      title: subject.title || subjectId,
      titleBn: subject.titleBn || '',
      marks: subject.marks || 0,
      cards,
      recalls,
      exam,
      openMistakes: openMistakes || 0
    };
    const tier = tierFor(stats);
    stats.tier = tier;
    stats.tierMeta = TIERS[tier];
    const cardPct = cards.donePct === null ? 0 : cards.donePct;
    const confidence = sampleWording(exam.answered);
    stats.confidence = {
      ...confidence,
      detail: cards.ready === 0
        ? 'No ready cards in this subject.'
        : `${cards.done} of ${cards.ready} card${cards.ready === 1 ? '' : 's'} done · ${exam.answered} exam answer${exam.answered === 1 ? '' : 's'} in this subject`
    };
    stats.cardPct = cardPct;
    return stats;
  }

  function isTextId(value) {
    return typeof value === 'string' && value.length > 0;
  }

  function nextCardFor(content, state, subjectId) {
    const rank = { P0: 0, P1: 1, P2: 2, P3: 3 };
    const progress = state && isObj(state.progress) ? state.progress : {};
    const cards = (content.cards || [])
      .filter((card) => card.subjectId === subjectId && card.ready === true && !Object.prototype.hasOwnProperty.call(progress, card.id))
      .sort((a, b) => (
        (rank[a.band] === undefined ? 9 : rank[a.band]) - (rank[b.band] === undefined ? 9 : rank[b.band]) ||
        (a.priorityRank || 0) - (b.priorityRank || 0)
      ));
    return cards[0] || null;
  }

  function subjectNextAction(stats, content, state) {
    const subjectId = stats.subjectId;
    if (stats.cards.due > 0) {
      return {
        id: `due-${subjectId}`,
        title: `Clear ${stats.cards.due} due review${stats.cards.due === 1 ? '' : 's'} in ${stats.title}`,
        reason: 'Cards marked “needs another pass” are due today; Today already counts them as one item each.',
        href: '#/today',
        cta: 'Open Today'
      };
    }
    if (stats.openMistakes > 0) {
      return {
        id: `mistakes-${subjectId}`,
        title: `Reattempt ${stats.openMistakes} open mistake${stats.openMistakes === 1 ? '' : 's'}`,
        reason: `Wrong or skipped ${stats.title} questions in exams are waiting in the Mistake Book.`,
        href: '#/exams/mistakes',
        cta: 'Open Mistake Book'
      };
    }
    const nextCard = nextCardFor(content, state, subjectId);
    if (nextCard) {
      return {
        id: `card-${subjectId}`,
        title: `Start the next ${stats.title} card`,
        reason: `${stats.cards.done} of ${stats.cards.ready} cards done · next: ${nextCard.title} (${nextCard.minutes || 15} min).`,
        href: `#/card/${encodeURIComponent(nextCard.id)}`,
        cta: 'Start card'
      };
    }
    if (stats.exam.subjectTestAttempts === 0) {
      return {
        id: `test-${subjectId}`,
        title: `Take the ${stats.title} subject test`,
        reason: `No timed subject test for this subject yet${stats.exam.answered > 0 ? `; ${stats.exam.answered} exam answers so far` : ''}.`,
        href: `#/exams/brief/${encodeURIComponent('subject-' + subjectId)}`,
        cta: 'Open subject test'
      };
    }
    if (stats.tier === 'needs-attention' || (stats.exam.accuracyPct !== null && stats.exam.accuracyPct < 70)) {
      return {
        id: `retest-${subjectId}`,
        title: `Revisit ${stats.title} with its subject test`,
        reason: stats.exam.accuracyPct !== null
          ? `${stats.exam.accuracyPct}% accuracy across ${stats.exam.answered} answered exam question${stats.exam.answered === 1 ? '' : 's'}; another timed pass checks whether that is settling.`
          : 'Another timed pass checks whether the cards are settling.',
        href: `#/exams/brief/${encodeURIComponent('subject-' + subjectId)}`,
        cta: 'Open subject test'
      };
    }
    return {
      id: `revision-${subjectId}`,
      title: `Scan the ${stats.title} Rapid Revision Shelf`,
      reason: 'Cards and a subject test are in place; a quick print/skim keeps the facts warm.',
      href: `#/subjects/${encodeURIComponent(subjectId)}`,
      cta: 'Open command centre'
    };
  }

  function buildActions(content, state, todayKey, subjects, overall, openMistakes) {
    const actions = [];
    const push = (action) => {
      if (!action) return;
      if (actions.some((existing) => existing.id === action.id || existing.href === action.href)) return;
      actions.push(action);
    };
    const fresh = overall.cards.done === 0 && overall.exam.attempts === 0;

    if (fresh) {
      push({
        id: 'today-first',
        title: 'Start today’s 15-minute card',
        reason: 'Today offers one main card and stops at your daily capacity. It is the calmest place to begin.',
        href: '#/today',
        cta: 'Open Today'
      });
      push({
        id: 'fresh-exam',
        title: 'Try a short 5-question custom paper',
        reason: 'No exam attempts yet. A short timed paper shows how questions are asked without raising Today’s load.',
        href: '#/exams/custom',
        cta: 'Build a custom exam'
      });
      push({
        id: 'fresh-shelf',
        title: 'Skim one Rapid Revision Shelf',
        reason: 'Each subject has 20 hand-written revision facts if you want a quick overview before starting.',
        href: '#/subjects',
        cta: 'Open subjects'
      });
      return actions.slice(0, 3);
    }

    if (overall.cards.due > 0) {
      push({
        id: 'due-reviews',
        title: `Clear ${overall.cards.due} due review${overall.cards.due === 1 ? '' : 's'}`,
        reason: 'Cards marked “needs another pass” are due today. Today counts each review as one item.',
        href: '#/today',
        cta: 'Open Today'
      });
    }
    if (openMistakes > 0) {
      push({
        id: 'open-mistakes',
        title: `Reattempt ${openMistakes} open mistake${openMistakes === 1 ? '' : 's'}`,
        reason: 'Exam questions you got wrong or skipped and have not yet answered correctly in a later attempt.',
        href: '#/exams/mistakes',
        cta: 'Open Mistake Book'
      });
    }

    const tierWeight = { 'needs-attention': 0, 'not-started': 1, started: 2, steady: 3, 'well-practised': 4 };
    const cardCandidate = subjects
      .filter((subject) => subject.nextCard)
      .slice()
      .sort((a, b) => (
        tierWeight[a.tier] - tierWeight[b.tier] ||
        (a.cardPct - b.cardPct) ||
        (SUBJECT_ORDER.indexOf(a.subjectId) - SUBJECT_ORDER.indexOf(b.subjectId))
      ))[0];
    if (cardCandidate) {
      push({
        id: `card-${cardCandidate.subjectId}`,
        title: `Start the next ${cardCandidate.title} card`,
        reason: `${cardCandidate.cards.done} of ${cardCandidate.cards.ready} cards done · next: ${cardCandidate.nextCard.title} (${cardCandidate.nextCard.minutes || 15} min).`,
        href: `#/card/${encodeURIComponent(cardCandidate.nextCard.id)}`,
        cta: 'Start card'
      });
    }

    const testCandidates = subjects
      .filter((subject) => subject.exam.subjectTestAttempts === 0 && (subject.cards.done > 0 || subject.exam.answered > 0))
      .slice()
      .sort((a, b) => {
        const aa = a.exam.accuracyPct === null ? 70 : a.exam.accuracyPct;
        const bb = b.exam.accuracyPct === null ? 70 : b.exam.accuracyPct;
        return aa - bb || b.cards.done - a.cards.done || (SUBJECT_ORDER.indexOf(a.subjectId) - SUBJECT_ORDER.indexOf(b.subjectId));
      });
    if (testCandidates.length > 0 && (overall.exam.answered < 15 || testCandidates[0].exam.accuracyPct === null || testCandidates[0].exam.accuracyPct < 70)) {
      const subject = testCandidates[0];
      push({
        id: `test-${subject.subjectId}`,
        title: `Take the ${subject.title} subject test`,
        reason: subject.exam.accuracyPct !== null
          ? `${subject.exam.accuracyPct}% accuracy from ${subject.exam.answered} answered question${subject.exam.answered === 1 ? '' : 's'} — a timed subject test adds a clearer sample.`
          : `No subject test yet for ${subject.title} (${subject.cards.done}/${subject.cards.ready} cards done).`,
        href: `#/exams/brief/${encodeURIComponent('subject-' + subject.subjectId)}`,
        cta: 'Open subject test'
      });
    }

    if (overall.exam.attempts === 0) {
      push({
        id: 'first-exam',
        title: 'Try a short 5-question custom paper',
        reason: 'No exam attempts yet. A short timed paper adds your first accuracy and pace sample.',
        href: '#/exams/custom',
        cta: 'Build a custom exam'
      });
    } else if (overall.fullAttempts === 0 && overall.cards.done >= Math.ceil(overall.cards.ready * 0.5)) {
      push({
        id: 'first-full-mock',
        title: 'Sit Full Mock 01',
        reason: `You have finished ${overall.cards.done} of ${overall.cards.ready} cards and have not tried the 200-question timed paper yet.`,
        href: '#/exams/brief/full-01',
        cta: 'Open Full Mock 01'
      });
    }

    if (overall.cards.due === 0 && overall.cards.needsPass > 0) {
      push({
        id: 'shaky-cards',
        title: `Revisit ${overall.cards.needsPass} card${overall.cards.needsPass === 1 ? '' : 's'} marked “needs another pass”`,
        reason: 'These come back automatically on their review date; you can also open one from the Full Map.',
        href: '#/map',
        cta: 'Open Full Map'
      });
    }

    const fallback = [
      {
        id: 'fallback-subjects',
        title: 'Skim a Rapid Revision Shelf',
        reason: '20 hand-written facts per subject, printable for paper revision.',
        href: '#/subjects',
        cta: 'Open subjects'
      },
      {
        id: 'fallback-map',
        title: 'Browse the Full Map',
        reason: 'See all 237 cards and pick an optional card when you have more in you.',
        href: '#/map',
        cta: 'Open Full Map'
      },
      {
        id: 'fallback-full-mock',
        title: 'Sit Full Mock 01',
        reason: 'A 200-question timed paper at official marks and negative marking.',
        href: '#/exams/brief/full-01',
        cta: 'Open Full Mock 01'
      }
    ];
    for (const action of fallback) {
      if (actions.length >= 2) break;
      push(action);
    }
    return actions.slice(0, 3);
  }

  function buildReadiness(content, state, todayKey) {
    const safeContent = isObj(content) ? content : {};
    const safeState = isObj(state) ? state : {};
    const mistakes = mistakeCountsBySubject(safeContent, safeState);
    let openMistakes = 0;
    for (const id of Object.keys(mistakes)) openMistakes += mistakes[id];

    const subjects = SUBJECT_ORDER.map((subjectId) => {
      const stats = buildSubject(safeContent, safeState, todayKey, subjectId, mistakes[subjectId] || 0);
      stats.nextCard = nextCardFor(safeContent, safeState, subjectId);
      stats.nextAction = subjectNextAction(stats, safeContent, safeState);
      return stats;
    });

    let cardsReady = 0;
    let cardsDone = 0;
    let cardsSolid = 0;
    let cardsNeedsPass = 0;
    let cardsDue = 0;
    let reviews = 0;
    let reviewSolid = 0;
    let reviewShaky = 0;
    let drills = 0;
    let drillCorrect = 0;
    let drillTotal = 0;
    for (const subject of subjects) {
      cardsReady += subject.cards.ready;
      cardsDone += subject.cards.done;
      cardsSolid += subject.cards.solid;
      cardsNeedsPass += subject.cards.needsPass;
      cardsDue += subject.cards.due;
      reviews += subject.recalls.reviews;
      reviewSolid += subject.recalls.solid;
      reviewShaky += subject.recalls.shaky;
      drills += subject.recalls.drills;
      drillCorrect += subject.recalls.drillCorrect;
      drillTotal += subject.recalls.drillTotal;
    }

    const attempts = sortedAttempts(safeState);
    const attemptRows = [];
    let examCorrect = 0;
    let examWrong = 0;
    let examUnanswered = 0;
    let examSec = 0;
    let fullAttempts = 0;
    let lastFull = null;
    for (const attempt of attempts) {
      if (!isObj(attempt.result) || !Array.isArray(attempt.answers)) continue;
      const total = Number.isInteger(attempt.result.total) ? attempt.result.total : attempt.answers.length;
      const correct = Number.isInteger(attempt.result.correct) ? attempt.result.correct : 0;
      const wrong = Number.isInteger(attempt.result.wrong) ? attempt.result.wrong : 0;
      const unanswered = Number.isInteger(attempt.result.unanswered) ? attempt.result.unanswered : 0;
      const answered = correct + wrong;
      let timeSec = 0;
      let timedAnswers = 0;
      for (const answer of attempt.answers) {
        if (isObj(answer) && (answer.outcome === 'correct' || answer.outcome === 'wrong')) {
          timeSec += Number.isFinite(answer.timeSec) && answer.timeSec > 0 ? answer.timeSec : 0;
          timedAnswers++;
        }
      }
      examCorrect += correct;
      examWrong += wrong;
      examUnanswered += unanswered;
      examSec += timeSec;
      if (attempt.blueprintId === 'full-01' || attempt.kind === 'full') fullAttempts++;
      const row = {
        attemptId: String(attempt.id || ''),
        blueprintId: String(attempt.blueprintId || ''),
        kind: String(attempt.kind || ''),
        title: String(attempt.title || 'Exam'),
        submittedAt: String(attempt.submittedAt || ''),
        total,
        correct,
        wrong,
        unanswered,
        answered,
        accuracyPct: pct(correct, answered),
        score: Number.isFinite(attempt.result.score) ? attempt.result.score : 0,
        maxScore: Number.isFinite(attempt.result.maxScore) ? attempt.result.maxScore : total,
        paceSecPerAnswered: timedAnswers > 0 ? Math.round(timeSec / timedAnswers) : null
      };
      attemptRows.push(row);
      if (attempt.blueprintId === 'full-01' || attempt.kind === 'full') lastFull = row;
    }
    const examAnswered = examCorrect + examWrong;
    const targetSec = targetSecondsPerQuestion(safeContent);
    const exam = {
      attempts: attemptRows.length,
      correct: examCorrect,
      wrong: examWrong,
      unanswered: examUnanswered,
      answered: examAnswered,
      totalQuestions: examCorrect + examWrong + examUnanswered,
      accuracyPct: pct(examCorrect, examAnswered),
      paceSecPerAnswered: examAnswered > 0 ? Math.round(examSec / examAnswered) : null,
      targetSecPerQuestion: targetSec,
      recent: attemptRows.slice(-3),
      last: attemptRows[attemptRows.length - 1] || null,
      trend: buildTrend(attemptRows, 10),
      lastFull
    };

    const overall = {
      cards: {
        ready: cardsReady,
        done: cardsDone,
        solid: cardsSolid,
        needsPass: cardsNeedsPass,
        due: cardsDue,
        notStarted: Math.max(0, cardsReady - cardsDone),
        donePct: pct(cardsDone, cardsReady)
      },
      recalls: {
        reviews,
        solid: reviewSolid,
        shaky: reviewShaky,
        drills,
        drillCorrect,
        drillTotal
      },
      exam,
      fullAttempts,
      openMistakes,
      confidence: sampleWording(examAnswered),
      tierCounts: subjects.reduce((counts, subject) => {
        counts[subject.tier] = (counts[subject.tier] || 0) + 1;
        return counts;
      }, {})
    };

    const actions = buildActions(safeContent, safeState, todayKey, subjects, overall, openMistakes);
    return {
      todayKey: isValidDay(todayKey) ? todayKey : '',
      subjects,
      overall,
      actions,
      tiers: TIERS,
      tierOrder: TIER_ORDER.slice(),
      targetSecPerQuestion: targetSec
    };
  }

  function getSubjectReadiness(content, state, todayKey, subjectId) {
    if (!SUBJECT_ORDER.includes(subjectId)) return null;
    const safeContent = isObj(content) ? content : {};
    const safeState = isObj(state) ? state : {};
    const mistakes = mistakeCountsBySubject(safeContent, safeState);
    const stats = buildSubject(safeContent, safeState, todayKey, subjectId, mistakes[subjectId] || 0);
    stats.nextCard = nextCardFor(safeContent, safeState, subjectId);
    stats.nextAction = subjectNextAction(stats, safeContent, safeState);
    return stats;
  }

  return {
    SUBJECT_ORDER,
    TIERS,
    TIER_ORDER,
    targetSecondsPerQuestion,
    sampleWording,
    buildTrend,
    buildReadiness,
    getSubjectReadiness
  };
});
