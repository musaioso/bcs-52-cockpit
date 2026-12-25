(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const Exam = root.BCSExamCore;
  const esc = Core.escapeHtml;
  const ORDER = ['bangla', 'english', 'bangladesh', 'international', 'geography', 'science', 'ict', 'math', 'mental', 'ethics'];
  const BAND_RANK = { P0: 0, P1: 1, P2: 2, P3: 3 };

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function langFor(value) {
    return looksBangla(value) ? ' lang="bn"' : '';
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

  function accuracyShort(stats) {
    if (!stats) return '';
    const exam = stats.exam;
    if (exam.accuracyPct === null) return 'No exam answers yet';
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

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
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

  function backLink() {
    return '<a class="back-link" href="#/subjects">← All subjects</a>';
  }

  V.subjectList = function (ctx) {
    const { content, state } = ctx;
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
      return `
        <article class="subject-hub-card" data-tier="${esc(stat ? stat.tier : '')}">
          <div class="subject-hub-head">
            <p class="kicker">${esc(subject.marks)} marks · ${esc(ready.length)} cards · ${esc(factCount)} revision facts</p>
            <h2${langFor(subject.title)}>${esc(subject.title)}</h2>
            ${subject.titleBn ? `<p class="subject-hub-bn" lang="bn">${esc(subject.titleBn)}</p>` : ''}
          </div>
          <p class="subject-hub-tagline">${esc(guide ? guide.tagline : subject.intro)}</p>
          ${progressBar(done, ready.length, `${done} of ${ready.length} cards done in ${subject.title}`)}
          <p class="subject-hub-meta">${done} / ${ready.length} cards done${test.last ? ` · Subject test last: ${formatScore(test.last.result.score)} / ${test.last.result.maxScore}` : ' · Subject test not taken yet'}</p>
          ${stat ? `<p class="subject-hub-readiness">${tierPill(stat)} <span>${esc(accuracyShort(stat))}${stat.cards.due > 0 ? ` · ${esc(stat.cards.due)} due` : ''}</span></p>` : ''}
          <div class="exam-card-actions">
            <a class="btn btn-primary" href="#/subjects/${encodeURIComponent(id)}">Open command centre</a>
            <a class="btn btn-quiet" href="#/exams/brief/${encodeURIComponent('subject-' + id)}">Subject test</a>
          </div>
        </article>`;
    }).join('');

    return `
      <div class="subjects-view">
        <div class="view-heading">
          <p class="kicker">Subject Command Centres</p>
          <h1 class="page-title">Ten subjects. One page each.</h1>
          <p class="lede">Progress, next card, subject test, question bank, patterns and a rapid revision sheet for every subject.</p>
          <p><a class="btn btn-quiet btn-small" href="#/current-affairs">Open Current Affairs + 52nd Circular Watch</a></p>
        </div>
        <div class="subject-hub-grid">${cards}</div>
      </div>`;
  };

  V.subjectCentre = function (ctx) {
    const { content, state, params } = ctx;
    const subjectId = params.id;
    const subject = content.subjectsById && content.subjectsById[subjectId];
    if (!subject) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">Subject Command Centre</p>
          <h1>That subject is not here.</h1>
          <p class="lede">Choose one of the ten subjects from the command centre list.</p>
          <a class="btn btn-secondary" href="#/subjects">All subjects</a>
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

    const focusHtml = guide ? `
      <ul class="subject-focus">${guide.examFocus.map((item) => `<li${langFor(item)}>${esc(item)}</li>`).join('')}</ul>` : '';

    const recallBits = V.recallBits || null;
    const revisionHtml = guide ? guide.revision.map((group, index) => `
      <details class="revision-group"${index === 0 ? ' open' : ''}>
        <summary><span>${esc(group.title)}</span><small>${group.items.length} facts</small></summary>
        <ul class="revision-list">
          ${group.items.map((item, itemIndex) => {
            const key = `fact:${subjectId}:${index}:${itemIndex}`;
            const active = recallBits && typeof Core.isBookmarked === 'function' ? Core.isBookmarked(state, 'facts', key) : false;
            return `<li class="revision-item" data-fact-key="${esc(key)}"${langFor(item)}><span class="revision-text">${esc(item)}</span>${recallBits ? recallBits.bookmarkButton('facts', key, active, item.slice(0, 60)) : ''}</li>`;
          }).join('')}
        </ul>
      </details>`).join('') : '<p class="empty-inline">Revision sheet for this subject is being prepared.</p>';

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
                      const status = entry ? (entry.status === 'done-solid' ? 'Done — solid' : 'Needs another pass') : 'Not started';
                      const inner = `<span class="map-card-title"${langFor(card.title)}>${esc(card.title)}</span><span class="map-card-meta">${esc(card.band || '')} · ${esc(card.minutes || 15)} min · ${esc(status)}</span>`;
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
          ? `<li><a class="inline-link" href="#/patterns/${encodeURIComponent(pattern.id)}">${esc(pattern.title)}</a></li>`
          : `<li>${esc(pattern.title)} <span class="pill">In writing</span></li>`).join('')}
      </ul>` : '<p class="empty-inline">No patterns mapped yet.</p>';

    return `
      <div class="subject-centre" data-subject-id="${esc(subjectId)}">
        ${backLink()}
        <header class="subject-centre-head">
          <div>
            <p class="kicker">Subject Command Centre</p>
            <h1 class="page-title"${langFor(subject.title)}>${esc(subject.title)}</h1>
            ${subject.titleBn ? `<p class="subject-centre-bn" lang="bn">${esc(subject.titleBn)}</p>` : ''}
            <p class="lede"${langFor(subject.intro)}>${esc(subject.intro)}</p>
          </div>
          <div class="subject-centre-meta">
            <span class="pill">${esc(subject.marks)} marks</span>
            <span class="pill pill-soft">${ready.length} cards</span>
            <span class="pill pill-soft">${bankCount} exam questions</span>
          </div>
        </header>

        <section class="subject-actions" aria-label="Subject actions">
          ${nextCard
            ? `<a class="btn btn-primary" href="#/card/${encodeURIComponent(nextCard.id)}">Start next card · ${esc(nextCard.minutes || 15)} min</a>`
            : `<a class="btn btn-primary" href="#/map">All cards done · browse map</a>`}
          ${hasSubjectTest ? `<a class="btn btn-secondary" href="#/exams/brief/${encodeURIComponent(blueprintId)}">Subject test</a>` : ''}
          <a class="btn btn-quiet" href="#/exams/mistakes">Mistake Book</a>
          <a class="btn btn-quiet" href="#/coverage">Coverage map</a>
          <a class="btn btn-quiet" href="#/current-affairs">Current affairs</a>
        </section>

        <section class="subject-stat-grid" aria-label="Subject at a glance">
          <div class="subject-stat">
            <p class="kicker">Card progress</p>
            <strong>${done} / ${ready.length}</strong>
            ${progressBar(done, ready.length, `${done} of ${ready.length} cards done`)}
            <p>${nextCard ? `Next: ${esc(nextCard.title)}` : 'Every card in this subject is done. Keep them warm with reviews and tests.'}</p>
          </div>
          <div class="subject-stat">
            <p class="kicker">Exam readiness</p>
            ${test.last
              ? `<strong>${formatScore(test.last.result.score)} / ${test.last.result.maxScore}</strong><p>Last subject test · ${formatDateTime(test.last.submittedAt)}${test.best && test.best !== test.last ? ` · Best ${formatScore(test.best.result.score)} / ${test.best.result.maxScore}` : ''}</p>`
              : '<strong>No test yet</strong><p>Take the subject test to see your score and accuracy here.</p>'}
            <p>Question accuracy in exams: ${test.accuracy === null ? '—' : `${test.accuracy}%`} · ${test.correct} correct, ${test.wrong} wrong, ${test.unanswered} skipped</p>
            ${test.last ? `<a class="inline-link" href="#/exams/result/${encodeURIComponent(test.last.id)}">Open last result</a>` : ''}
            ${stat && bits ? bits.subjectReadinessHtml(stat, { showAction: false }) : ''}
          </div>
          <div class="subject-stat">
            <p class="kicker">Coverage</p>
            <strong>${lineCount} official lines</strong>
            <p>${ready.length} ready cards · ${bankCount} exam-bank questions · ${patterns.length} patterns mapped to this subject.</p>
            <p><a class="inline-link" href="#/map">Open Full Map</a></p>
          </div>
        </section>

        ${nextAction ? `
        <section class="panel subject-next-action" aria-labelledby="subject-next-heading">
          <p class="kicker">Readiness · next best action</p>
          <h2 id="subject-next-heading">${esc(nextAction.title)}</h2>
          <p class="plan-copy">${esc(nextAction.reason)}</p>
          <a class="btn btn-secondary btn-small" href="${esc(nextAction.href)}">${esc(nextAction.cta)}</a>
          <a class="inline-link subject-next-link" href="#/readiness">Open Readiness Dashboard →</a>
        </section>` : ''}

        ${guide ? `
        <section class="subject-focus-panel panel" aria-labelledby="subject-focus-heading">
          <h2 id="subject-focus-heading" class="section-label">Exam focus</h2>
          ${focusHtml}
        </section>` : ''}

        <section class="subject-revision" aria-labelledby="subject-revision-heading">
          <div class="lesson-head">
            <h2 id="subject-revision-heading">Rapid Revision Shelf</h2>
            <button type="button" class="btn btn-quiet btn-small no-print" data-action="print-sheet">Print sheet</button>
          </div>
          <p class="revision-note">One-page revision facts for this subject. Open a group to scan; print for paper revision.</p>
          <div class="revision-groups">${revisionHtml}</div>
        </section>

        <section class="subject-patterns panel" aria-labelledby="subject-patterns-heading">
          <h2 id="subject-patterns-heading" class="section-label">Question patterns</h2>
          ${patternHtml}
        </section>

        <section class="subject-map" aria-labelledby="subject-map-heading">
          <h2 id="subject-map-heading" class="section-label">Chapters and cards</h2>
          ${chapterHtml}
        </section>
      </div>`;
  };
})(window);
