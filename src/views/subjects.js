(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const Exam = root.BCSExamCore;
  const esc = Core.escapeHtml;
  const ORDER = ['bangla', 'english', 'bangladesh', 'international', 'geography', 'science', 'ict', 'math', 'mental', 'ethics'];
  const BAND_RANK = { P0: 0, P1: 1, P2: 2, P3: 3 };

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function langFor(value, bn) {
    if (looksBangla(value)) return ' lang="bn"';
    return bn ? ' lang="en"' : '';
  }

  function subjectName(subject, bn) {
    if (!subject) return '';
    return bn ? (subject.titleBn || subject.title || '') : (subject.title || '');
  }

  function otherSubjectName(subject, bn) {
    if (!subject) return '';
    return bn ? (subject.title || '') : (subject.titleBn || '');
  }

  function guideFor(content, subjectId) {
    return (content.subjectGuides && content.subjectGuides[subjectId]) || null;
  }

  function readinessApi() {
    return root.BCSReadiness || (Core && Core.Readiness) || null;
  }

  function readinessBits() {
    return V.readinessBits || null;
  }

  function readinessFor(content, state, todayKey) {
    const R = readinessApi();
    if (!R || typeof R.buildReadiness !== 'function') return null;
    return R.buildReadiness(content, state || {}, todayKey || '');
  }

  function subjectReadinessFor(content, state, todayKey, subjectId) {
    const R = readinessApi();
    if (!R || typeof R.getSubjectReadiness !== 'function') return null;
    return R.getSubjectReadiness(content, state || {}, todayKey || '', subjectId);
  }

  function tierPill(stats) {
    if (!stats || !stats.tierMeta) return '';
    return `<span class="tier-pill tier-${esc(stats.tierMeta.tone)}">${esc(stats.tierMeta.label)}</span>`;
  }

  function accuracyShort(stats, bn) {
    if (!stats) return '';
    const exam = stats.exam;
    if (exam.accuracyPct === null) return bn ? 'এখনো পরীক্ষার উত্তর নেই' : 'No exam answers yet';
    if (bn) return `${exam.answered}টি উত্তরে ${exam.accuracyPct}% পরীক্ষার নির্ভুলতা`;
    return `${exam.accuracyPct}% exam accuracy from ${exam.answered} answer${exam.answered === 1 ? '' : 's'}`;
  }

  function cardsFor(content, subjectId) {
    return (content.cards || []).filter((card) => card.subjectId === subjectId);
  }

  function nextCardFor(content, state, subjectId) {
    const progress = (state && state.progress) || {};
    return cardsFor(content, subjectId)
      .filter((card) => card.ready === true && !Object.prototype.hasOwnProperty.call(progress, card.id))
      .sort((a, b) => (
        (BAND_RANK[a.band] == null ? 9 : BAND_RANK[a.band]) - (BAND_RANK[b.band] == null ? 9 : BAND_RANK[b.band]) ||
        (a.priorityRank || 0) - (b.priorityRank || 0)
      ))[0] || null;
  }

  function progressBar(done, total, label) {
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <div class="progress progress-small" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="${esc(label)}">
        <span style="width:${percent}%"></span>
      </div>`;
  }

  function formatDateTime(iso, bn) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(bn ? 'bn-BD' : undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (_error) {
      return iso;
    }
  }

  function formatScore(value) {
    const number = Number(value) || 0;
    return Number.isInteger(number) ? String(number) : number.toFixed(1);
  }

  function subjectTestStats(content, state, subjectId) {
    const blueprintId = `subject-${subjectId}`;
    const attempts = (state && Array.isArray(state.examAttempts) ? state.examAttempts : [])
      .filter((attempt) => attempt && attempt.blueprintId === blueprintId)
      .sort((a, b) => (a.submittedAt < b.submittedAt ? -1 : a.submittedAt > b.submittedAt ? 1 : 0));
    const last = attempts[attempts.length - 1] || null;
    const best = attempts.reduce((winner, attempt) => (!winner || attempt.result.score > winner.result.score ? attempt : winner), null);
    let correct = 0;
    let wrong = 0;
    let unanswered = 0;
    for (const attempt of state && Array.isArray(state.examAttempts) ? state.examAttempts : []) {
      if (!attempt || !Array.isArray(attempt.sections) || !Array.isArray(attempt.answers)) continue;
      let cursor = 0;
      for (const section of attempt.sections) {
        const count = section.questionIds.length;
        if (section.subjectId === subjectId) {
          for (const answer of attempt.answers.slice(cursor, cursor + count)) {
            if (answer.outcome === 'correct') correct++;
            else if (answer.outcome === 'wrong') wrong++;
            else unanswered++;
          }
        }
        cursor += count;
      }
    }
    const answered = correct + wrong;
    return {
      attempts: attempts.length,
      last,
      best,
      correct,
      wrong,
      unanswered,
      accuracy: answered > 0 ? Math.round((correct / answered) * 100) : null
    };
  }

  function backLink(bn) {
    return `<a class="back-link" href="#/subjects">${esc(bn ? '← সব বিষয়' : '← All subjects')}</a>`;
  }

  V.subjectList = function (ctx) {
    const { content, state } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const readiness = readinessFor(content, state, ctx.todayKey || '');
    const readinessById = {};
    if (readiness) {
      for (const stat of readiness.subjects) readinessById[stat.subjectId] = stat;
    }
    const cards = ORDER.filter((id) => content.subjectsById && content.subjectsById[id]).map((id) => {
      const subject = content.subjectsById[id];
      const guide = guideFor(content, id);
      const subjectCards = cardsFor(content, id);
      const ready = subjectCards.filter((card) => card.ready === true);
      const done = ready.filter((card) => state.progress && Object.prototype.hasOwnProperty.call(state.progress, card.id)).length;
      const factCount = guide ? guide.revision.reduce((sum, group) => sum + group.items.length, 0) : 0;
      const test = subjectTestStats(content, state, id);
      const stat = readinessById[id] || null;
      const primary = subjectName(subject, bn);
      const secondary = otherSubjectName(subject, bn);
      return `
        <article class="subject-hub-card" data-tier="${esc(stat ? stat.tier : '')}">
          <div class="subject-hub-head">
            <p class="kicker">${esc(t(`${subject.marks} marks · ${ready.length} cards · ${factCount} revision facts`, `${subject.marks} নম্বর · ${ready.length}টি কার্ড · ${factCount}টি পুনরালোচনা তথ্য`))}</p>
            <h2${langFor(primary, bn)}>${esc(primary)}</h2>
            ${secondary ? `<p class="subject-hub-bn" lang="${bn ? 'en' : 'bn'}">${esc(secondary)}</p>` : ''}
          </div>
          <p class="subject-hub-tagline">${esc(guide ? guide.tagline : subject.intro)}</p>
          ${progressBar(done, ready.length, bn ? `${primary}-এ ${ready.length}টির মধ্যে ${done}টি কার্ড শেষ` : `${done} of ${ready.length} cards done in ${primary}`)}
          <p class="subject-hub-meta">${esc(t(`${done} / ${ready.length} cards done`, `${ready.length}টির মধ্যে ${done}টি কার্ড শেষ`))}${test.last ? ` · ${esc(t(`Subject test last: ${formatScore(test.last.result.score)} / ${test.last.result.maxScore}`, `শেষ বিষয়ভিত্তিক পরীক্ষা: ${formatScore(test.last.result.score)} / ${test.last.result.maxScore}`))}` : ` · ${esc(t('Subject test not taken yet', 'বিষয়ভিত্তিক পরীক্ষা এখনো দেওয়া হয়নি'))}`}</p>
          ${stat ? `<p class="subject-hub-readiness">${tierPill(stat)} <span>${esc(accuracyShort(stat, bn))}${stat.cards.due > 0 ? ` · ${esc(stat.cards.due)} ${esc(t('due', 'বাকি'))}` : ''}</span></p>` : ''}
          <div class="exam-card-actions">
            <a class="btn btn-primary" href="#/subjects/${encodeURIComponent(id)}">${esc(t('Open command centre', 'কমান্ড সেন্টার খুলুন'))}</a>
            <a class="btn btn-quiet" href="#/exams/brief/${encodeURIComponent('subject-' + id)}">${esc(t('Subject test', 'বিষয়ভিত্তিক পরীক্ষা'))}</a>
          </div>
        </article>`;
    }).join('');

    return `
      <div class="subjects-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Subject Command Centres', 'বিষয় কমান্ড সেন্টার'))}</p>
          <h1 class="page-title">${esc(t('Ten subjects. One page each.', 'দশটি বিষয়। প্রতিটির জন্য একটি পাতা।'))}</h1>
          <p class="lede">${esc(t(
            'Progress, next card, subject test, question bank, patterns and a rapid revision sheet for every subject.',
            'প্রতিটি বিষয়ের অগ্রগতি, পরের কার্ড, বিষয়ভিত্তিক পরীক্ষা, প্রশ্নভাণ্ডার, ধরন এবং দ্রুত পুনরালোচনার তাক।'
          ))}</p>
          <p class="lede"><a class="inline-link" href="#/glossary">${esc(t('Open the bilingual glossary and subject key notes →', 'দ্বিভাষিক শব্দকোষ ও বিষয়ভিত্তিক মূল নোট খুলুন →'))}</a></p>
        </div>
        <div class="subject-hub-grid">${cards}</div>
      </div>`;
  };

  V.subjectCentre = function (ctx) {
    const { content, state, params } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const subjectId = params.id;
    const subject = content.subjectsById && content.subjectsById[subjectId];
    if (!subject) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">${esc(t('Subject Command Centre', 'বিষয় কমান্ড সেন্টার'))}</p>
          <h1>${esc(t('That subject is not here.', 'এই বিষয়টি এখানে নেই।'))}</h1>
          <p class="lede">${esc(t('Choose one of the ten subjects from the command centre list.', 'কমান্ড সেন্টারের তালিকা থেকে দশটি বিষয়ের একটি বাছুন।'))}</p>
          <a class="btn btn-secondary" href="#/subjects">${esc(t('All subjects', 'সব বিষয়'))}</a>
        </section>`;
    }
    const guide = guideFor(content, subjectId);
    const subjectCards = cardsFor(content, subjectId);
    const ready = subjectCards.filter((card) => card.ready === true);
    const done = ready.filter((card) => state.progress && Object.prototype.hasOwnProperty.call(state.progress, card.id)).length;
    const nextCard = nextCardFor(content, state, subjectId);
    const bankCount = (content.questionBank && content.questionBank.counts && content.questionBank.counts[subjectId]) || 0;
    const lineCount = (content.sourceLines || []).filter((line) => line.subjectId === subjectId).length;
    const patterns = (content.patterns || []).filter((pattern) => pattern.subjectId === subjectId);
    const test = subjectTestStats(content, state, subjectId);
    const blueprintId = `subject-${subjectId}`;
    const hasSubjectTest = Boolean(Exam.getExamBlueprint(content, blueprintId));
    const stat = subjectReadinessFor(content, state, ctx.todayKey || '', subjectId);
    const bits = readinessBits();
    const nextAction = stat && stat.nextAction ? stat.nextAction : null;
    const primary = subjectName(subject, bn);
    const secondary = otherSubjectName(subject, bn);
    const bilingual = content.bilingual || { glossary: [], subjects: {} };
    const subjectNote = bilingual.subjects && bilingual.subjects[subjectId] ? bilingual.subjects[subjectId] : null;
    const subjectTerms = Array.isArray(bilingual.glossary)
      ? bilingual.glossary.filter((entry) => entry.subjectId === subjectId)
      : [];

    const focusHtml = guide ? `
      <ul class="subject-focus">${guide.examFocus.map((item) => `<li${langFor(item, bn)}>${esc(item)}</li>`).join('')}</ul>` : '';

    const recallBits = V.recallBits || null;
    const revisionHtml = guide ? guide.revision.map((group, index) => `
      <details class="revision-group"${index === 0 ? ' open' : ''}>
        <summary><span>${esc(group.title)}</span><small>${esc(t(`${group.items.length} facts`, `${group.items.length}টি তথ্য`))}</small></summary>
        <ul class="revision-list">
          ${group.items.map((item, itemIndex) => {
            const key = `fact:${subjectId}:${index}:${itemIndex}`;
            const active = recallBits && typeof Core.isBookmarked === 'function' ? Core.isBookmarked(state, 'facts', key) : false;
            return `<li class="revision-item" data-fact-key="${esc(key)}"${langFor(item, bn)}><span class="revision-text">${esc(item)}</span>${recallBits ? recallBits.bookmarkButton('facts', key, active, item.slice(0, 60), bn) : ''}</li>`;
          }).join('')}
        </ul>
      </details>`).join('') : `<p class="empty-inline">${esc(t('Revision sheet for this subject is being prepared.', 'এই বিষয়ের পুনরালোচনা পাতা তৈরি হচ্ছে।'))}</p>`;

    const chapterHtml = (content.chapters || [])
      .filter((chapter) => chapter.subjectId === subjectId)
      .map((chapter) => {
        const topics = (content.topics || []).filter((topic) => topic.chapterId === chapter.id);
        return `
          <section class="subject-chapter">
            <h3>${esc(chapter.title)}</h3>
            ${topics.map((topic) => {
              const topicCards = subjectCards.filter((card) => card.topicId === topic.id)
                .sort((a, b) => ((BAND_RANK[a.band] == null ? 9 : BAND_RANK[a.band]) - (BAND_RANK[b.band] == null ? 9 : BAND_RANK[b.band])) || ((a.priorityRank || 0) - (b.priorityRank || 0)));
              return `
                <div class="subject-topic">
                  <h4>${esc(topic.title)}</h4>
                  <div class="map-card-list">
                    ${topicCards.map((card) => {
                      const entry = state.progress && state.progress[card.id];
                      const status = entry
                        ? (entry.status === 'done-solid' ? t('Done — solid', 'শেষ — স্থির') : t('Needs another pass', 'আরেকবার দেখা দরকার'))
                        : t('Not started', 'শুরু হয়নি');
                      const inner = `<span class="map-card-title"${langFor(card.title, bn)}>${esc(card.title)}</span><span class="map-card-meta">${esc(card.band || '')} · ${esc(t(`${card.minutes || 15} min`, `${card.minutes || 15} মিনিট`))} · ${esc(status)}</span>`;
                      return card.ready === true
                        ? `<a class="map-card status-${entry ? (entry.status === 'done-solid' ? 'solid' : 'needs-pass') : 'not-started'}" href="#/card/${encodeURIComponent(card.id)}">${inner}</a>`
                        : `<div class="map-card is-writing status-writing">${inner}</div>`;
                    }).join('')}
                  </div>
                </div>`;
            }).join('')}
          </section>`;
      }).join('');

    const patternHtml = patterns.length ? `
      <ul class="subject-pattern-list">
        ${patterns.map((pattern) => pattern.ready === true
          ? `<li><a class="inline-link" href="#/patterns/${encodeURIComponent(pattern.id)}"${langFor(pattern.title, bn)}>${esc(pattern.title)}</a></li>`
          : `<li${langFor(pattern.title, bn)}>${esc(pattern.title)} <span class="pill">${esc(t('In writing', 'লেখা চলছে'))}</span></li>`).join('')}
      </ul>` : `<p class="empty-inline">${esc(t('No patterns mapped yet.', 'এখনো কোনো ধরন যুক্ত হয়নি।'))}</p>`;

    const bilingualHtml = subjectNote ? `
        <section class="subject-bilingual panel" aria-labelledby="subject-bilingual-heading" data-bilingual-key-note="${esc(subjectId)}">
          <div class="lesson-head">
            <div>
              <p class="kicker">${esc(t('Bilingual key note', 'দ্বিভাষিক মূল নোট'))}</p>
              <h2 id="subject-bilingual-heading">${esc(t('Key terms and exam note', 'মূল পরিভাষা ও পরীক্ষার নোট'))}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/glossary?subject=${encodeURIComponent(subjectId)}">${esc(t('Glossary for this subject', 'এই বিষয়ের শব্দকোষ'))}</a>
          </div>
          <div class="bilingual-note-grid">
            <div class="bilingual-note" lang="en">
              <strong>${esc(subjectNote.keyEn)}</strong>
              <p>${esc(subjectNote.noteEn)}</p>
            </div>
            <div class="bilingual-note" lang="bn">
              <strong>${esc(subjectNote.keyBn)}</strong>
              <p>${esc(subjectNote.noteBn)}</p>
            </div>
          </div>
          ${subjectTerms.length ? `
          <ul class="subject-term-list">
            ${subjectTerms.map((entry) => `
              <li data-glossary-id="${esc(entry.id)}">
                <strong lang="en">${esc(entry.en)}</strong> <span class="glossary-sep" aria-hidden="true">/</span> <strong lang="bn">${esc(entry.bn)}</strong>
                <span class="subject-term-note" lang="en">${esc(entry.noteEn)}</span>
                <span class="subject-term-note" lang="bn">${esc(entry.noteBn)}</span>
              </li>`).join('')}
          </ul>` : ''}
        </section>` : '';

    return `
      <div class="subject-centre" data-subject-id="${esc(subjectId)}"${bn ? ' lang="bn"' : ''}>
        ${backLink(bn)}
        <header class="subject-centre-head">
          <div>
            <p class="kicker">${esc(t('Subject Command Centre', 'বিষয় কমান্ড সেন্টার'))}</p>
            <h1 class="page-title"${langFor(primary, bn)}>${esc(primary)}</h1>
            ${secondary ? `<p class="subject-centre-bn" lang="${bn ? 'en' : 'bn'}">${esc(secondary)}</p>` : ''}
            <p class="lede"${langFor(subject.intro, bn)}>${esc(subject.intro)}</p>
          </div>
          <div class="subject-centre-meta">
            <span class="pill">${esc(t(`${subject.marks} marks`, `${subject.marks} নম্বর`))}</span>
            <span class="pill pill-soft">${esc(t(`${ready.length} cards`, `${ready.length}টি কার্ড`))}</span>
            <span class="pill pill-soft">${esc(t(`${bankCount} exam questions`, `${bankCount}টি পরীক্ষার প্রশ্ন`))}</span>
          </div>
        </header>

        <section class="subject-actions" aria-label="${esc(t('Subject actions', 'বিষয়ের কাজ'))}">
          ${nextCard
            ? `<a class="btn btn-primary" href="#/card/${encodeURIComponent(nextCard.id)}">${esc(t(`Start next card · ${nextCard.minutes || 15} min`, `পরের কার্ড শুরু করুন · ${nextCard.minutes || 15} মিনিট`))}</a>`
            : `<a class="btn btn-primary" href="#/map">${esc(t('All cards done · browse map', 'সব কার্ড শেষ · মানচিত্র দেখুন'))}</a>`}
          ${hasSubjectTest ? `<a class="btn btn-secondary" href="#/exams/brief/${encodeURIComponent(blueprintId)}">${esc(t('Subject test', 'বিষয়ভিত্তিক পরীক্ষা'))}</a>` : ''}
          <a class="btn btn-quiet" href="#/exams/mistakes">${esc(t('Mistake Book', 'ভুলের খাতা'))}</a>
          <a class="btn btn-quiet" href="#/coverage">${esc(t('Coverage map', 'কভারেজ মানচিত্র'))}</a>
        </section>

        <section class="subject-stat-grid" aria-label="${esc(t('Subject at a glance', 'এক নজরে বিষয়'))}">
          <div class="subject-stat">
            <p class="kicker">${esc(t('Card progress', 'কার্ডের অগ্রগতি'))}</p>
            <strong>${done} / ${ready.length}</strong>
            ${progressBar(done, ready.length, t(`${done} of ${ready.length} cards done`, `${ready.length}টির মধ্যে ${done}টি কার্ড শেষ`))}
            <p>${nextCard ? `${esc(t('Next:', 'পরেরটি:'))} ${esc(nextCard.title)}` : esc(t('Every card in this subject is done. Keep them warm with reviews and tests.', 'এই বিষয়ের সব কার্ড শেষ। পুনরালোচনা ও পরীক্ষা দিয়ে ঝালিয়ে রাখুন।'))}</p>
          </div>
          <div class="subject-stat">
            <p class="kicker">${esc(t('Exam readiness', 'পরীক্ষার প্রস্তুতি'))}</p>
            ${test.last
              ? `<strong>${formatScore(test.last.result.score)} / ${test.last.result.maxScore}</strong><p>${esc(t('Last subject test', 'শেষ বিষয়ভিত্তিক পরীক্ষা'))} · ${esc(formatDateTime(test.last.submittedAt, bn))}${test.best && test.best !== test.last ? ` · ${esc(t(`Best ${formatScore(test.best.result.score)} / ${test.best.result.maxScore}`, `সেরা ${formatScore(test.best.result.score)} / ${test.best.result.maxScore}`))}` : ''}</p>`
              : `<strong>${esc(t('No test yet', 'এখনো পরীক্ষা হয়নি'))}</strong><p>${esc(t('Take the subject test to see your score and accuracy here.', 'নম্বর ও নির্ভুলতা এখানে দেখতে বিষয়ভিত্তিক পরীক্ষা দিন।'))}</p>`}
            <p>${esc(t('Question accuracy in exams:', 'পরীক্ষায় প্রশ্নের নির্ভুলতা:'))} ${test.accuracy === null ? '—' : `${test.accuracy}%`} · ${test.correct} ${esc(t('correct', 'সঠিক'))}, ${test.wrong} ${esc(t('wrong', 'ভুল'))}, ${test.unanswered} ${esc(t('skipped', 'বাদ'))}</p>
            ${test.last ? `<a class="inline-link" href="#/exams/result/${encodeURIComponent(test.last.id)}">${esc(t('Open last result', 'শেষ ফলাফল খুলুন'))}</a>` : ''}
            ${stat && bits ? bits.subjectReadinessHtml(stat, { showAction: false, bn }) : ''}
          </div>
          <div class="subject-stat">
            <p class="kicker">${esc(t('Coverage', 'কভারেজ'))}</p>
            <strong>${esc(t(`${lineCount} official lines`, `${lineCount}টি সরকারি লাইন`))}</strong>
            <p>${esc(t(
              `${ready.length} ready cards · ${bankCount} exam-bank questions · ${patterns.length} patterns mapped to this subject.`,
              `${ready.length}টি প্রস্তুত কার্ড · ${bankCount}টি পরীক্ষা-প্রশ্নভাণ্ডারের প্রশ্ন · ${patterns.length}টি ধরন এই বিষয়ে যুক্ত।`
            ))}</p>
            <p><a class="inline-link" href="#/map">${esc(t('Open Full Map', 'পূর্ণ মানচিত্র খুলুন'))}</a></p>
          </div>
        </section>

        ${nextAction ? `
        <section class="panel subject-next-action" aria-labelledby="subject-next-heading">
          <p class="kicker">${esc(t('Readiness · next best action', 'প্রস্তুতি · পরের সেরা কাজ'))}</p>
          <h2 id="subject-next-heading">${esc(nextAction.title)}</h2>
          <p class="plan-copy">${esc(nextAction.reason)}</p>
          <a class="btn btn-secondary btn-small" href="${esc(nextAction.href)}">${esc(nextAction.cta)}</a>
          <a class="inline-link subject-next-link" href="#/readiness">${esc(t('Open Readiness Dashboard →', 'প্রস্তুতি ড্যাশবোর্ড খুলুন →'))}</a>
        </section>` : ''}

        ${guide ? `
        <section class="subject-focus-panel panel" aria-labelledby="subject-focus-heading">
          <h2 id="subject-focus-heading" class="section-label">${esc(t('Exam focus', 'পরীক্ষার মূল ফোকাস'))}</h2>
          ${focusHtml}
        </section>` : ''}

        ${bilingualHtml}

        <section class="subject-revision" aria-labelledby="subject-revision-heading">
          <div class="lesson-head">
            <h2 id="subject-revision-heading">${esc(t('Rapid Revision Shelf', 'দ্রুত পুনরালোচনা তাক'))}</h2>
            <button type="button" class="btn btn-quiet btn-small no-print" data-action="print-sheet">${esc(t('Print sheet', 'শিট প্রিন্ট করুন'))}</button>
          </div>
          <p class="revision-note">${esc(t('One-page revision facts for this subject. Open a group to scan; print for paper revision.', 'এই বিষয়ের এক পাতার পুনরালোচনা তথ্য। দল খুলে চোখ বুলান; কাগজে পড়তে প্রিন্ট করুন।'))}</p>
          <div class="revision-groups">${revisionHtml}</div>
        </section>

        <section class="subject-patterns panel" aria-labelledby="subject-patterns-heading">
          <h2 id="subject-patterns-heading" class="section-label">${esc(t('Question patterns', 'প্রশ্নের ধরন'))}</h2>
          ${patternHtml}
        </section>

        <section class="subject-map" aria-labelledby="subject-map-heading">
          <h2 id="subject-map-heading" class="section-label">${esc(t('Chapters and cards', 'অধ্যায় ও কার্ড'))}</h2>
          ${chapterHtml}
        </section>
      </div>`;
  };
})(window);
