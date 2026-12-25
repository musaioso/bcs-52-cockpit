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

  const TIERS_BN = {
    'not-started': {
      tone: 0,
      label: 'শুরু হয়নি',
      summary: 'এই বিষয়ে এখনো কোনো কার্ড শেষ হয়নি এবং পরীক্ষার উত্তর দেওয়া হয়নি।'
    },
    'needs-attention': {
      tone: 1,
      label: 'মনোযোগ দরকার',
      summary: 'পুনরালোচনা বাকি, অনিশ্চিত কার্ড বা প্রাথমিক পরীক্ষার অল্প নির্ভুলতা—কিছু একটা নজর দিতে বলছে।'
    },
    started: {
      tone: 2,
      label: 'শুরু হয়েছে',
      summary: 'কিছু কার্ড বা পরীক্ষার উত্তর হয়েছে, তবে নমুনা এখনো ছোট বা কার্ড চলছে।'
    },
    steady: {
      tone: 3,
      label: 'স্থিতিশীল',
      summary: 'বেশিরভাগ কার্ড শেষ, পুনরালোচনা বাকি নেই এবং পরীক্ষার নমুনায় নির্ভুলতা ৬০%+ ধরে আছে।'
    },
    'well-practised': {
      tone: 4,
      label: 'ভালো অনুশীলন',
      summary: 'সব কার্ড শেষ, অল্প কিছু অনিশ্চিত, পুনরালোচনা বাকি নেই এবং অন্তত ১০টি পরীক্ষার উত্তরে নির্ভুলতা ৭৫%+।'
    }
  };

  function isBnState(state) {
    return Boolean(state && isObj(state.settings) && state.settings.displayLanguage === 'bn-first');
  }

  function tiersFor(langBn) {
    return langBn ? TIERS_BN : TIERS;
  }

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

  function compareTrend(direction, delta, basedOn, langBn) {
    const sign = delta > 0 ? '+' : '';
    if (direction === 'up') {
      return {
        direction,
        deltaPts: delta,
        basedOn,
        label: langBn
          ? `আগের প্রচেষ্টার চেয়ে ${Math.abs(delta)} পয়েন্ট বেশি (${basedOn}টি যথেষ্ট উত্তরের প্রচেষ্টা)`
          : `Up ${Math.abs(delta)} pts vs previous attempt (${basedOn} attempt${basedOn === 1 ? '' : 's'} with enough answers)`
      };
    }
    if (direction === 'down') {
      return {
        direction,
        deltaPts: delta,
        basedOn,
        label: langBn
          ? `আগের প্রচেষ্টার চেয়ে ${Math.abs(delta)} পয়েন্ট কম (${basedOn}টি যথেষ্ট উত্তরের প্রচেষ্টা)`
          : `Down ${Math.abs(delta)} pts vs previous attempt (${basedOn} attempt${basedOn === 1 ? '' : 's'} with enough answers)`
      };
    }
    return {
      direction: 'steady',
      deltaPts: delta,
      basedOn,
      label: langBn
        ? `আগের প্রচেষ্টার কাছাকাছি (${Math.abs(delta)} পয়েন্টের মধ্যে; ${sign}${delta} পয়েন্ট; ${basedOn}টি প্রচেষ্টা তুলনা)`
        : `Within ${Math.abs(delta)} pts of the previous attempt (${sign}${delta} pts; ${basedOn} attempt${basedOn === 1 ? '' : 's'} compared)`
    };
  }

  // Honest trend: needs at least two comparable attempts; compares the latest
  // two accuracy values and reports the sample it used.
  function buildTrend(rows, minAnswered, langBn) {
    const usable = rows.filter((row) => row.accuracyPct !== null && row.answered >= minAnswered);
    if (usable.length < 2) {
      return {
        direction: 'insufficient',
        deltaPts: null,
        basedOn: usable.length,
        label: usable.length === 0
          ? (langBn
            ? `ট্রেন্ড দেখার জন্য যথেষ্ট উত্তর নেই (প্রতিটি কমপক্ষে ${minAnswered}+ উত্তরসহ দুটি প্রচেষ্টা দরকার)`
            : `Not enough answers for a trend yet (needs two attempts with ${minAnswered}+ answered questions each)`)
          : (langBn
            ? `এখনো মাত্র একটি প্রচেষ্টায় ${minAnswered}+ উত্তর আছে — এখনো কোনো ট্রেন্ড নেই`
            : `Only one attempt so far with ${minAnswered}+ answered questions — no trend yet`)
      };
    }
    const last = usable[usable.length - 1];
    const previous = usable[usable.length - 2];
    const delta = last.accuracyPct - previous.accuracyPct;
    const direction = delta >= 3 ? 'up' : delta <= -3 ? 'down' : 'steady';
    return compareTrend(direction, delta, usable.length, langBn);
  }

  function sampleWording(examAnswered, langBn) {
    const n = Number(examAnswered) || 0;
    if (n === 0) {
      return {
        level: 'none',
        examAnswers: 0,
        label: langBn
          ? 'এখনো কোনো পরীক্ষার উত্তর নেই — মূল্যায়ন ও সময়বদ্ধ পত্র এখানে নমুনা যোগ করবে।'
          : 'No exam answers yet — marked work and timed papers will add a sample here.'
      };
    }
    if (n < 10) {
      return {
        level: 'low',
        examAnswers: n,
        label: langBn
          ? `প্রাথমিক সংকেত · এখনো মাত্র ${n}টি পরীক্ষার উত্তর — শতাংশকে মোটামুটি ধারণা হিসেবে নিন।`
          : `Early signal · only ${n} exam answer${n === 1 ? '' : 's'} so far — treat percentages as a rough hint.`
      };
    }
    if (n < 30) {
      return {
        level: 'medium',
        examAnswers: n,
        label: langBn
          ? `চিত্র তৈরি হচ্ছে · ${n}টি পরীক্ষার উত্তর — এখনো ছোট নমুনা।`
          : `Building picture · ${n} exam answers — still a small sample.`
      };
    }
    return {
      level: 'higher',
      examAnswers: n,
      label: langBn
        ? `বড় নমুনা · ${n}টি পরীক্ষার উত্তর — এটি এখনো আপনার নিজের অনুশীলনের রেকর্ড, পূর্বাভাস নয়।`
        : `Larger sample · ${n} exam answers — this is still your own practice record, not a forecast.`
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

  function buildSubject(content, state, todayKey, subjectId, openMistakes, langBn) {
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
      trend: buildTrend(rows, 5, langBn)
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
      title: langBn ? (subject.titleBn || subject.title || subjectId) : (subject.title || subjectId),
      titleBn: subject.titleBn || '',
      marks: subject.marks || 0,
      cards,
      recalls,
      exam,
      openMistakes: openMistakes || 0
    };
    const tier = tierFor(stats);
    stats.tier = tier;
    stats.tierMeta = tiersFor(langBn)[tier];
    const cardPct = cards.donePct === null ? 0 : cards.donePct;
    const confidence = sampleWording(exam.answered, langBn);
    stats.confidence = {
      ...confidence,
      detail: cards.ready === 0
        ? (langBn ? 'এই বিষয়ে কোনো প্রস্তুত কার্ড নেই।' : 'No ready cards in this subject.')
        : (langBn
          ? `${cards.ready}টির মধ্যে ${cards.done}টি কার্ড শেষ · এই বিষয়ে ${exam.answered}টি পরীক্ষার উত্তর`
          : `${cards.done} of ${cards.ready} card${cards.ready === 1 ? '' : 's'} done · ${exam.answered} exam answer${exam.answered === 1 ? '' : 's'} in this subject`)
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

  function subjectNextAction(stats, content, state, langBn) {
    const subjectId = stats.subjectId;
    const bnText = (en, bnValue) => (langBn ? bnValue : en);
    if (stats.cards.due > 0) {
      return {
        id: `due-${subjectId}`,
        title: bnText(
          `Clear ${stats.cards.due} due review${stats.cards.due === 1 ? '' : 's'} in ${stats.title}`,
          `${stats.title}-এ ${stats.cards.due}টি পুনরালোচনা শেষ করুন`
        ),
        reason: bnText(
          'Cards marked “needs another pass” are due today; Today already counts them as one item each.',
          '“আরেকবার দেখা দরকার” চিহ্নিত কার্ড আজ ফিরে আসছে; আজ প্রতিটি পুনরালোচনা একটি আইটেম হিসেবে ধরা হয়।'
        ),
        href: '#/today',
        cta: bnText('Open Today', 'আজ খুলুন')
      };
    }
    if (stats.openMistakes > 0) {
      return {
        id: `mistakes-${subjectId}`,
        title: bnText(
          `Reattempt ${stats.openMistakes} open mistake${stats.openMistakes === 1 ? '' : 's'}`,
          `${stats.openMistakes}টি খোলা ভুল আবার করুন`
        ),
        reason: bnText(
          `Wrong or skipped ${stats.title} questions in exams are waiting in the Mistake Book.`,
          `পরীক্ষায় ভুল বা বাদ দেওয়া ${stats.title} প্রশ্ন ভুলের খাতায় অপেক্ষা করছে।`
        ),
        href: '#/exams/mistakes',
        cta: bnText('Open Mistake Book', 'ভুলের খাতা খুলুন')
      };
    }
    const nextCard = nextCardFor(content, state, subjectId);
    if (nextCard) {
      return {
        id: `card-${subjectId}`,
        title: bnText(
          `Start the next ${stats.title} card`,
          `${stats.title}-এর পরের কার্ড শুরু করুন`
        ),
        reason: bnText(
          `${stats.cards.done} of ${stats.cards.ready} cards done · next: ${nextCard.title} (${nextCard.minutes || 15} min).`,
          `${stats.cards.ready}টির মধ্যে ${stats.cards.done}টি কার্ড শেষ · পরেরটি: ${nextCard.title} (${nextCard.minutes || 15} মিনিট)।`
        ),
        href: `#/card/${encodeURIComponent(nextCard.id)}`,
        cta: bnText('Start card', 'কার্ড শুরু করুন')
      };
    }
    if (stats.exam.subjectTestAttempts === 0) {
      return {
        id: `test-${subjectId}`,
        title: bnText(
          `Take the ${stats.title} subject test`,
          `${stats.title} বিষয়ভিত্তিক পরীক্ষা দিন`
        ),
        reason: bnText(
          `No timed subject test for this subject yet${stats.exam.answered > 0 ? `; ${stats.exam.answered} exam answers so far` : ''}.`,
          `এই বিষয়ের সময়বদ্ধ পরীক্ষা এখনো দেওয়া হয়নি${stats.exam.answered > 0 ? `; এখন পর্যন্ত ${stats.exam.answered}টি পরীক্ষার উত্তর` : ''}।`
        ),
        href: `#/exams/brief/${encodeURIComponent('subject-' + subjectId)}`,
        cta: bnText('Open subject test', 'বিষয়ভিত্তিক পরীক্ষা খুলুন')
      };
    }
    if (stats.tier === 'needs-attention' || (stats.exam.accuracyPct !== null && stats.exam.accuracyPct < 70)) {
      return {
        id: `retest-${subjectId}`,
        title: bnText(
          `Revisit ${stats.title} with its subject test`,
          `${stats.title} বিষয়ভিত্তিক পরীক্ষায় আবার দেখুন`
        ),
        reason: stats.exam.accuracyPct !== null
          ? bnText(
            `${stats.exam.accuracyPct}% accuracy across ${stats.exam.answered} answered exam question${stats.exam.answered === 1 ? '' : 's'}; another timed pass checks whether that is settling.`,
            `${stats.exam.answered}টি উত্তর দেওয়া প্রশ্নে ${stats.exam.accuracyPct}% নির্ভুলতা; আরেকটি সময়বদ্ধ পরীক্ষা দেখবে তা স্থির হচ্ছে কি না।`
          )
          : bnText(
            'Another timed pass checks whether the cards are settling.',
            'আরেকটি সময়বদ্ধ পরীক্ষা দেখবে কার্ডের বিষয়গুলো স্থির হচ্ছে কি না।'
          ),
        href: `#/exams/brief/${encodeURIComponent('subject-' + subjectId)}`,
        cta: bnText('Open subject test', 'বিষয়ভিত্তিক পরীক্ষা খুলুন')
      };
    }
    return {
      id: `revision-${subjectId}`,
      title: bnText(
        `Scan the ${stats.title} Rapid Revision Shelf`,
        `${stats.title}-এর দ্রুত পুনরালোচনা তাক দেখুন`
      ),
      reason: bnText(
        'Cards and a subject test are in place; a quick print/skim keeps the facts warm.',
        'কার্ড ও বিষয়ভিত্তিক পরীক্ষা তৈরি আছে; দ্রুত প্রিন্ট বা চোখ বুলিয়ে তথ্য তাজা রাখুন।'
      ),
      href: `#/subjects/${encodeURIComponent(subjectId)}`,
      cta: bnText('Open command centre', 'কমান্ড সেন্টার খুলুন')
    };
  }

  function buildActions(content, state, todayKey, subjects, overall, openMistakes, langBn) {
    const actions = [];
    const b = (en, bnValue) => (langBn ? bnValue : en);
    const push = (action) => {
      if (!action) return;
      if (actions.some((existing) => existing.id === action.id || existing.href === action.href)) return;
      actions.push(action);
    };
    const fresh = overall.cards.done === 0 && overall.exam.attempts === 0;

    if (fresh) {
      push({
        id: 'today-first',
        title: b('Start today’s 15-minute card', 'আজকের ১৫ মিনিটের কার্ড শুরু করুন'),
        reason: b(
          'Today offers one main card and stops at your daily capacity. It is the calmest place to begin.',
          'আজ একটি মূল কার্ড দেয় এবং দৈনিক সীমায় থেমে যায়। শুরু করার সবচেয়ে শান্ত জায়গা এটিই।'
        ),
        href: '#/today',
        cta: b('Open Today', 'আজ খুলুন')
      });
      push({
        id: 'fresh-exam',
        title: b('Try a short 5-question custom paper', '৫ প্রশ্নের ছোট কাস্টম পত্র চেষ্টা করুন'),
        reason: b(
          'No exam attempts yet. A short timed paper shows how questions are asked without raising Today’s load.',
          'এখনো কোনো পরীক্ষার প্রচেষ্টা নেই। ছোট সময়বদ্ধ পত্র দেখায় প্রশ্ন কেমন আসে, আজকের চাপ না বাড়িয়ে।'
        ),
        href: '#/exams/custom',
        cta: b('Build a custom exam', 'কাস্টম পরীক্ষা তৈরি করুন')
      });
      push({
        id: 'fresh-shelf',
        title: b('Skim one Rapid Revision Shelf', 'একটি দ্রুত পুনরালোচনা তাক দেখুন'),
        reason: b(
          'Each subject has 20 hand-written revision facts if you want a quick overview before starting.',
          'প্রতিটি বিষয়ে ২০টি হাতে লেখা তথ্য আছে, শুরু করার আগে দ্রুত ঝলক পেতে।'
        ),
        href: '#/subjects',
        cta: b('Open subjects', 'বিষয়গুলো খুলুন')
      });
      return actions.slice(0, 3);
    }

    if (overall.cards.due > 0) {
      push({
        id: 'due-reviews',
        title: b(
          `Clear ${overall.cards.due} due review${overall.cards.due === 1 ? '' : 's'}`,
          `${overall.cards.due}টি পুনরালোচনা শেষ করুন`
        ),
        reason: b(
          'Cards marked “needs another pass” are due today. Today counts each review as one item.',
          '“আরেকবার দেখা দরকার” চিহ্নিত কার্ড আজ ফিরে আসছে। আজ প্রতিটি পুনরালোচনা একটি আইটেম হিসেবে ধরা হয়।'
        ),
        href: '#/today',
        cta: b('Open Today', 'আজ খুলুন')
      });
    }
    if (openMistakes > 0) {
      push({
        id: 'open-mistakes',
        title: b(
          `Reattempt ${openMistakes} open mistake${openMistakes === 1 ? '' : 's'}`,
          `${openMistakes}টি খোলা ভুল আবার করুন`
        ),
        reason: b(
          'Exam questions you got wrong or skipped and have not yet answered correctly in a later attempt.',
          'পরীক্ষায় ভুল বা বাদ দেওয়া এবং পরে সঠিকভাবে উত্তর না দেওয়া প্রশ্নগুলো।'
        ),
        href: '#/exams/mistakes',
        cta: b('Open Mistake Book', 'ভুলের খাতা খুলুন')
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
        title: b(
          `Start the next ${cardCandidate.title} card`,
          `${cardCandidate.title}-এর পরের কার্ড শুরু করুন`
        ),
        reason: b(
          `${cardCandidate.cards.done} of ${cardCandidate.cards.ready} cards done · next: ${cardCandidate.nextCard.title} (${cardCandidate.nextCard.minutes || 15} min).`,
          `${cardCandidate.cards.ready}টির মধ্যে ${cardCandidate.cards.done}টি কার্ড শেষ · পরেরটি: ${cardCandidate.nextCard.title} (${cardCandidate.nextCard.minutes || 15} মিনিট)।`
        ),
        href: `#/card/${encodeURIComponent(cardCandidate.nextCard.id)}`,
        cta: b('Start card', 'কার্ড শুরু করুন')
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
        title: b(
          `Take the ${subject.title} subject test`,
          `${subject.title} বিষয়ভিত্তিক পরীক্ষা দিন`
        ),
        reason: subject.exam.accuracyPct !== null
          ? b(
            `${subject.exam.accuracyPct}% accuracy from ${subject.exam.answered} answered question${subject.exam.answered === 1 ? '' : 's'} — a timed subject test adds a clearer sample.`,
            `${subject.exam.answered}টি উত্তর দেওয়া প্রশ্নে ${subject.exam.accuracyPct}% নির্ভুলতা — সময়বদ্ধ বিষয়ভিত্তিক পরীক্ষা আরও স্পষ্ট নমুনা দেবে।`
          )
          : b(
            `No subject test yet for ${subject.title} (${subject.cards.done}/${subject.cards.ready} cards done).`,
            `${subject.title}-এর বিষয়ভিত্তিক পরীক্ষা এখনো হয়নি (${subject.cards.ready}টির মধ্যে ${subject.cards.done}টি কার্ড শেষ)।`
          ),
        href: `#/exams/brief/${encodeURIComponent('subject-' + subject.subjectId)}`,
        cta: b('Open subject test', 'বিষয়ভিত্তিক পরীক্ষা খুলুন')
      });
    }

    if (overall.exam.attempts === 0) {
      push({
        id: 'first-exam',
        title: b('Try a short 5-question custom paper', '৫ প্রশ্নের ছোট কাস্টম পত্র চেষ্টা করুন'),
        reason: b(
          'No exam attempts yet. A short timed paper adds your first accuracy and pace sample.',
          'এখনো কোনো পরীক্ষার প্রচেষ্টা নেই। ছোট সময়বদ্ধ পত্র আপনার প্রথম নির্ভুলতা ও গতির নমুনা যোগ করবে।'
        ),
        href: '#/exams/custom',
        cta: b('Build a custom exam', 'কাস্টম পরীক্ষা তৈরি করুন')
      });
    } else if (overall.fullAttempts === 0 && overall.cards.done >= Math.ceil(overall.cards.ready * 0.5)) {
      push({
        id: 'first-full-mock',
        title: b('Sit Full Mock 01', 'পূর্ণ মক ০১ দিন'),
        reason: b(
          `You have finished ${overall.cards.done} of ${overall.cards.ready} cards and have not tried the 200-question timed paper yet.`,
          `আপনি ${overall.cards.ready}টির মধ্যে ${overall.cards.done}টি কার্ড শেষ করেছেন এবং এখনো ২০০ প্রশ্নের সময়বদ্ধ পত্র চেষ্টা করেননি।`
        ),
        href: '#/exams/brief/full-01',
        cta: b('Open Full Mock 01', 'পূর্ণ মক ০১ খুলুন')
      });
    }

    if (overall.cards.due === 0 && overall.cards.needsPass > 0) {
      push({
        id: 'shaky-cards',
        title: b(
          `Revisit ${overall.cards.needsPass} card${overall.cards.needsPass === 1 ? '' : 's'} marked “needs another pass”`,
          `“আরেকবার দেখা দরকার” চিহ্নিত ${overall.cards.needsPass}টি কার্ড আবার দেখুন`
        ),
        reason: b(
          'These come back automatically on their review date; you can also open one from the Full Map.',
          'এগুলো পুনরালোচনার তারিখে নিজে থেকেই ফিরে আসবে; পূর্ণ মানচিত্র থেকেও একটি খুলতে পারেন।'
        ),
        href: '#/map',
        cta: b('Open Full Map', 'পূর্ণ মানচিত্র খুলুন')
      });
    }

    const fallback = [
      {
        id: 'fallback-subjects',
        title: b('Skim a Rapid Revision Shelf', 'দ্রুত পুনরালোচনা তাক দেখুন'),
        reason: b(
          '20 hand-written facts per subject, printable for paper revision.',
          'প্রতিটি বিষয়ে ২০টি হাতে লেখা তথ্য, কাগজে পুনরালোচনার জন্য প্রিন্টযোগ্য।'
        ),
        href: '#/subjects',
        cta: b('Open subjects', 'বিষয়গুলো খুলুন')
      },
      {
        id: 'fallback-map',
        title: b('Browse the Full Map', 'পূর্ণ মানচিত্র দেখুন'),
        reason: b(
          'See all 237 cards and pick an optional card when you have more in you.',
          'সব ২৩৭টি কার্ড দেখুন এবং আরও সময় থাকলে ঐচ্ছিক কার্ড বেছে নিন।'
        ),
        href: '#/map',
        cta: b('Open Full Map', 'পূর্ণ মানচিত্র খুলুন')
      },
      {
        id: 'fallback-full-mock',
        title: b('Sit Full Mock 01', 'পূর্ণ মক ০১ দিন'),
        reason: b(
          'A 200-question timed paper at official marks and negative marking.',
          'সরকারি নম্বর ও নেগেটিভ মার্কিংসহ ২০০ প্রশ্নের সময়বদ্ধ পত্র।'
        ),
        href: '#/exams/brief/full-01',
        cta: b('Open Full Mock 01', 'পূর্ণ মক ০১ খুলুন')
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
    const langBn = isBnState(safeState);
    const mistakes = mistakeCountsBySubject(safeContent, safeState);
    let openMistakes = 0;
    for (const id of Object.keys(mistakes)) openMistakes += mistakes[id];

    const subjects = SUBJECT_ORDER.map((subjectId) => {
      const stats = buildSubject(safeContent, safeState, todayKey, subjectId, mistakes[subjectId] || 0, langBn);
      stats.nextCard = nextCardFor(safeContent, safeState, subjectId);
      stats.nextAction = subjectNextAction(stats, safeContent, safeState, langBn);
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
      trend: buildTrend(attemptRows, 10, langBn),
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
      confidence: sampleWording(examAnswered, langBn),
      tierCounts: subjects.reduce((counts, subject) => {
        counts[subject.tier] = (counts[subject.tier] || 0) + 1;
        return counts;
      }, {})
    };

    const actions = buildActions(safeContent, safeState, todayKey, subjects, overall, openMistakes, langBn);
    return {
      todayKey: isValidDay(todayKey) ? todayKey : '',
      subjects,
      overall,
      actions,
      tiers: tiersFor(langBn),
      tierOrder: TIER_ORDER.slice(),
      targetSecPerQuestion: targetSec
    };
  }

  function getSubjectReadiness(content, state, todayKey, subjectId) {
    if (!SUBJECT_ORDER.includes(subjectId)) return null;
    const safeContent = isObj(content) ? content : {};
    const safeState = isObj(state) ? state : {};
    const langBn = isBnState(safeState);
    const mistakes = mistakeCountsBySubject(safeContent, safeState);
    const stats = buildSubject(safeContent, safeState, todayKey, subjectId, mistakes[subjectId] || 0, langBn);
    stats.nextCard = nextCardFor(safeContent, safeState, subjectId);
    stats.nextAction = subjectNextAction(stats, safeContent, safeState, langBn);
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
