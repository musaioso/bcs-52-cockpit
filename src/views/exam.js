(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const Exam = root.BCSExamCore;
  const esc = Core.escapeHtml;

  function subjectTitle(content, subjectId) {
    const subject = content.subjectsById && content.subjectsById[subjectId];
    return subject && subject.title ? subject.title : subjectId;
  }

  function durationMinutes(sec) {
    return Math.round(Number(sec) / 60);
  }

  function formatClock(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const mm = String(hours > 0 ? minutes : minutes).padStart(2, '0');
    return hours > 0
      ? `${String(hours).padStart(2, '0')}:${mm}:${String(seconds).padStart(2, '0')}`
      : `${mm}:${String(seconds).padStart(2, '0')}`;
  }

  function formatScore(value) {
    const number = Number(value) || 0;
    const absolute = Number.isInteger(number) ? String(Math.abs(number)) : Math.abs(number).toFixed(1);
    return number < 0 ? `−${absolute}` : absolute;
  }

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(undefined, {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }).format(date);
    } catch (_error) {
      return iso;
    }
  }

  function sourceLabel(question) {
    if (question.sourceType === 'actual-bcs') return `Actual BCS (${question.sourceYear})`;
    if (question.sourceType === 'recalled-bcs') return `Recalled BCS (${question.sourceYear})`;
    if (question.sourceType === 'compiled-bcs') {
      return `Compiled past paper — ${question.sourceYear}${question.sourceRef ? ` · ${question.sourceRef}` : ''} (independent bd3schools compilation, not official BPSC)`;
    }
    return 'BCS-style practice question';
  }

  function outcomeLabel(outcome) {
    if (outcome === 'correct') return 'Correct';
    if (outcome === 'wrong') return 'Wrong';
    return 'Skipped';
  }

  function latestForBlueprint(state, blueprintId) {
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    let latest = null;
    for (const attempt of attempts) {
      if (!attempt || attempt.blueprintId !== blueprintId) continue;
      if (!latest || Date.parse(attempt.submittedAt) >= Date.parse(latest.submittedAt)) latest = attempt;
    }
    return latest;
  }

  function attemptLink(attempt) {
    return `#/exams/result/${encodeURIComponent(attempt.id)}`;
  }

  function emptyPanel(kicker, title, body, href = '#/exams', linkLabel = 'Back to Exams') {
    return `
      <section class="panel empty-panel">
        <p class="kicker">${esc(kicker)}</p>
        <h1>${esc(title)}</h1>
        <p class="lede">${esc(body)}</p>
        <a class="btn btn-secondary" href="${href}">${esc(linkLabel)}</a>
      </section>`;
  }

  function sectionResultTable(attempt) {
    const rows = attempt.sections.map((section, index) => {
      const result = attempt.result.sections[index] || {};
      const answered = (result.correct || 0) + (result.wrong || 0);
      const accuracy = answered > 0 ? `${Math.round(((result.correct || 0) / answered) * 100)}%` : '—';
      return `
        <tr>
          <td>${esc(section.title)}</td>
          <td>${esc(formatScore(result.score))} / ${esc(result.maxScore)}</td>
          <td>${esc(result.correct)}</td>
          <td>${esc(result.wrong)}</td>
          <td>${esc(result.unanswered)}</td>
          <td>${esc(accuracy)}</td>
        </tr>`;
    }).join('');
    return `
      <div class="table-scroll">
        <table class="exam-table result-table">
          <thead><tr><th scope="col">Subject</th><th scope="col">Score</th><th scope="col">Correct</th><th scope="col">Wrong</th><th scope="col">Skipped</th><th scope="col">Accuracy</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  V.examList = function (ctx) {
    const { content, state } = ctx;
    const activeExam = ctx.activeExam || null;
    const blueprints = Exam.getExamBlueprints(content);
    const fullMocks = blueprints.filter((blueprint) => blueprint.kind === 'full');
    const subjectTests = blueprints.filter((blueprint) => blueprint.kind === 'subject');
    const topicTests = blueprints.filter((blueprint) => blueprint.kind === 'topic');
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    const recent = attempts.slice().reverse();
    const entries = Exam.getMistakeEntries(content, state);
    const openMistakes = entries.filter((entry) => entry.open).length;
    const bankCount = content.questionBank ? content.questionBank.list.length : 0;

    const resume = activeExam ? `
      <section class="panel exam-resume" aria-labelledby="exam-resume-title">
        <p class="kicker">Exam in progress</p>
        <h2 id="exam-resume-title">${esc(activeExam.title)}</h2>
        <p class="lede">You are on question ${activeExam.currentIndex + 1} of ${activeExam.questions.length}. The timer keeps running until you submit.</p>
        <div class="exam-card-actions">
          <a class="btn btn-primary" href="#/exams/take">Resume exam</a>
          <button type="button" class="btn btn-quiet" data-action="exam-discard">Discard exam</button>
        </div>
      </section>` : '';

    const fullCards = fullMocks.map((full) => {
      const fullLast = latestForBlueprint(state, full.id);
      const prefixNote = Array.isArray(full.paperPrefixes) && full.paperPrefixes.length
        ? ` · drawn from ${full.paperPrefixes.map((prefix) => `BD3-${prefix.replace(/^BD3-/, '')}`).join(' + ')} compiled questions`
        : '';
      return `
      <article class="panel exam-card exam-card-featured" data-full-mock="${esc(full.id)}">
        <div class="exam-card-body">
          <p class="kicker">Full length${esc(prefixNote)}</p>
          <h3>${esc(full.title)}</h3>
          <p>${esc(full.description)}</p>
          <p class="exam-meta">${esc(full.totalQuestions)} questions · ${esc(durationMinutes(full.durationSec))} minutes · ${esc(full.maxScore)} marks · −${esc(full.negativePerWrong)} per wrong</p>
          <p class="exam-meta">Compiled past-paper items — independent bd3schools compilation, not an official BPSC paper.</p>
          ${fullLast ? `<p class="exam-last">Last: <a class="inline-link" href="${attemptLink(fullLast)}">${esc(formatScore(fullLast.result.score))} / ${esc(fullLast.result.maxScore)}</a> · ${esc(formatDateTime(fullLast.submittedAt))}</p>` : ''}
        </div>
        <div class="exam-card-actions">
          <a class="btn btn-primary" href="#/exams/brief/${encodeURIComponent(full.id)}">Start exam</a>
          ${fullLast ? `<a class="btn btn-quiet" href="${attemptLink(fullLast)}">Review last</a>` : ''}
        </div>
      </article>`;
    }).join('');

    const subjectCards = subjectTests.map((blueprint) => {
      const last = latestForBlueprint(state, blueprint.id);
      const title = subjectTitle(content, blueprint.subjectId);
      return `
        <article class="exam-card">
          <div class="exam-card-body">
            <p class="kicker">Subject test</p>
            <h3>${esc(title)}</h3>
            <p class="exam-meta">${esc(blueprint.totalQuestions)} questions · ${esc(durationMinutes(blueprint.durationSec))} minutes</p>
            ${last ? `<p class="exam-last">Last: <a class="inline-link" href="${attemptLink(last)}">${esc(formatScore(last.result.score))} / ${esc(last.result.maxScore)}</a></p>` : ''}
          </div>
          <div class="exam-card-actions">
            <a class="btn btn-secondary" href="#/exams/brief/${encodeURIComponent(blueprint.id)}">Open paper</a>
          </div>
        </article>`;
    }).join('');

    const topicCards = topicTests.map((blueprint) => {
      const last = latestForBlueprint(state, blueprint.id);
      const subject = content.subjectsById && content.subjectsById[blueprint.subjectId];
      return `
        <article class="exam-card exam-card-topic">
          <div class="exam-card-body">
            <p class="kicker">Topic test · ${esc(subject ? subject.title : blueprint.subjectId)}</p>
            <h3>${esc(blueprint.title)}</h3>
            <p>${esc(blueprint.description || '')}</p>
            <p class="exam-meta">${esc(blueprint.totalQuestions)} questions · ${esc(durationMinutes(blueprint.durationSec))} minutes</p>
            ${last ? `<p class="exam-last">Last: <a class="inline-link" href="${attemptLink(last)}">${esc(formatScore(last.result.score))} / ${esc(last.result.maxScore)}</a></p>` : ''}
          </div>
          <div class="exam-card-actions">
            <a class="btn btn-secondary" href="#/exams/brief/${encodeURIComponent(blueprint.id)}">Open paper</a>
          </div>
        </article>`;
    }).join('');

    const recentHtml = recent.length ? `
      <ul class="attempt-list">
        ${recent.slice(0, 5).map((attempt) => `
          <li>
            <a class="attempt-row" href="${attemptLink(attempt)}">
              <span class="attempt-title">${esc(attempt.title)}</span>
              <span class="attempt-meta">${esc(formatDateTime(attempt.submittedAt))}${attempt.autoSubmitted ? ' · auto-submitted' : ''}</span>
              <span class="attempt-score">${esc(formatScore(attempt.result.score))} / ${esc(attempt.result.maxScore)}</span>
            </a>
          </li>`).join('')}
      </ul>` : '<p class="empty-inline">No exam attempts yet. Your first result will appear here.</p>';

    const bits = V.readinessBits;
    const readinessApi = root.BCSReadiness || (Core && Core.Readiness);
    let readinessPanel = '';
    if (bits && readinessApi && typeof readinessApi.buildReadiness === 'function') {
      const readiness = readinessApi.buildReadiness(content, state || {}, ctx.todayKey || '');
      readinessPanel = `
        <section class="panel exam-readiness-panel" aria-labelledby="exam-next-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">Readiness</p>
              <h2 id="exam-next-heading">Next best step from your practice</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/readiness">Readiness Dashboard</a>
          </div>
          <p class="readiness-line">${bits.confidenceBadge(readiness.overall.confidence)}</p>
          ${bits.actionsHtml(readiness.actions, 'exam-next-heading')}
        </section>`;
    }

    return `
      <div class="exams-view">
        <div class="view-heading">
          <p class="kicker">Exams</p>
          <h1 class="page-title">Exam Hall</h1>
          <p class="lede">Sit a full preliminary mock, a subject paper, or build a custom paper from the ${esc(Number(bankCount).toLocaleString('en-US'))} compiled past-paper questions in the exam bank. Every exam is timed, scored with negative marking and saved offline.</p>
        </div>
        ${resume}
        ${readinessPanel}
        <section class="exam-section" aria-labelledby="full-mock-heading">
          <h2 id="full-mock-heading" class="section-label">Full mock</h2>
          ${fullCards}
        </section>
        <section class="exam-section" aria-labelledby="subject-tests-heading">
          <h2 id="subject-tests-heading" class="section-label">Subject tests</h2>
          <div class="exam-grid">${subjectCards}</div>
        </section>
        ${topicTests.length ? `
        <section class="exam-section" aria-labelledby="topic-tests-heading">
          <h2 id="topic-tests-heading" class="section-label">Topic tests</h2>
          <p class="section-note">Focused papers from curated exam-bank questions, timed at the same exam pace.</p>
          <div class="exam-grid">${topicCards}</div>
        </section>` : ''}
        <section class="exam-section" aria-labelledby="custom-exam-heading">
          <h2 id="custom-exam-heading" class="section-label">Custom exam</h2>
          <article class="exam-card">
            <div class="exam-card-body">
              <p class="kicker">Your paper</p>
              <h3>Custom exam</h3>
              <p>Choose subjects and how many questions to take from each. Five to two hundred questions, timed at exam pace by default.</p>
            </div>
            <div class="exam-card-actions">
              <a class="btn btn-secondary" href="#/exams/custom">Build a custom exam</a>
            </div>
          </article>
        </section>
        <section class="exam-section" aria-labelledby="mistakes-heading">
          <h2 id="mistakes-heading" class="section-label">Review</h2>
          <article class="exam-card">
            <div class="exam-card-body">
              <p class="kicker">Mistake Book</p>
              <h3>${openMistakes === 0 ? 'No open mistakes' : `${openMistakes} open mistake${openMistakes === 1 ? '' : 's'}`}</h3>
              <p>Wrong and skipped exam questions come back here, with one-tap reattempts until you get them right.</p>
            </div>
            <div class="exam-card-actions">
              <a class="btn btn-secondary" href="#/exams/mistakes">Open Mistake Book</a>
            </div>
          </article>
        </section>
        <section class="exam-section" aria-labelledby="recent-attempts-heading">
          <h2 id="recent-attempts-heading" class="section-label">Recent attempts</h2>
          ${recentHtml}
        </section>
      </div>`;
  };

  V.examBrief = function (ctx) {
    const { content, state, params } = ctx;
    const blueprint = Exam.getExamBlueprint(content, params.id);
    if (!blueprint) {
      return emptyPanel('Exam Hall', 'That exam is not here.', 'The paper may have moved. Choose an exam from the Exam Hall.');
    }
    const minutes = durationMinutes(blueprint.durationSec);
    const rows = blueprint.sections.map((section) => `
      <tr>
        <td>${esc(section.title)}</td>
        <td>${esc(section.count)}</td>
        <td>${esc(section.count)}</td>
      </tr>`).join('');
    const activeNote = ctx.activeExam
      ? '<p class="notice notice-info">Another exam is in progress. <a class="inline-link" href="#/exams/take">Resume exam</a> — or start this one and confirm discarding it.</p>'
      : '';
    return `
      <div class="exam-brief">
        <a class="back-link" href="#/exams">← Exams</a>
        <div class="view-heading">
          <p class="kicker">Exam briefing</p>
          <h1 class="page-title">${esc(blueprint.title)}</h1>
          <p class="lede">${esc(blueprint.description || '')}</p>
        </div>
        <section class="panel exam-brief-panel">
          <h2 class="section-label">Before you begin</h2>
          <ul class="exam-rules">
            <li><strong>${esc(blueprint.totalQuestions)} questions</strong> in <strong>${esc(minutes)} minutes</strong>.</li>
            <li>Each correct answer earns 1 mark; each wrong answer costs ${esc(blueprint.negativePerWrong)}. Unanswered questions score 0.</li>
            <li>Your progress saves on this device after every answer. The timer keeps running if you leave this page.</li>
            <li>When the timer reaches 00:00, the exam submits your saved answers automatically.</li>
          </ul>
          ${activeNote}
          <div class="table-scroll">
            <table class="exam-table">
              <thead><tr><th scope="col">Subject</th><th scope="col">Questions</th><th scope="col">Marks</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="exam-card-actions">
            <button type="button" class="btn btn-primary" data-action="exam-start" data-blueprint-id="${esc(blueprint.id)}">${ctx.activeExam ? 'Start new exam' : 'Start exam'}</button>
            <a class="btn btn-quiet" href="#/exams">Cancel</a>
          </div>
        </section>
      </div>`;
  };

  V.examCustom = function (ctx) {
    const { content } = ctx;
    const order = Exam.SUBJECT_ORDER.filter((id) => content.subjectsById && content.subjectsById[id]);
    const pool = Exam.getExamPoolCounts(content);
    const rows = order.map((subjectId) => {
      const available = pool[subjectId] || 0;
      return `
        <div class="custom-row">
          <label for="count-${esc(subjectId)}">
            <span class="custom-subject">${esc(subjectTitle(content, subjectId))}</span>
            <span class="custom-available">${esc(available)} questions available</span>
          </label>
          <input id="count-${esc(subjectId)}" name="count-${esc(subjectId)}" type="number" inputmode="numeric" min="0" max="${esc(available)}" step="1" value="0"${available === 0 ? ' disabled' : ''}>
        </div>`;
    }).join('');
    return `
      <div class="exam-custom">
        <a class="back-link" href="#/exams">← Exams</a>
        <div class="view-heading">
          <p class="kicker">Custom exam</p>
          <h1 class="page-title">Build a paper for today.</h1>
          <p class="lede">Pick the subjects and how many questions you want. At least 5 questions, at most 200. Answers score +1, wrong answers cost 0.5, skipped score 0.</p>
        </div>
        <form class="panel exam-custom-form" data-role="exam-custom-form">
          <div class="custom-rows">${rows}</div>
          <div class="custom-footer">
            <p class="custom-summary"><strong id="custom-total">0 questions</strong> · auto time at 36 seconds per question</p>
            <label class="custom-time" for="durationMinutes">Time limit (minutes, optional)
              <input id="durationMinutes" name="durationMinutes" type="number" inputmode="numeric" min="1" max="120" step="1" placeholder="Auto">
            </label>
          </div>
          <div class="exam-card-actions">
            <button type="submit" class="btn btn-primary">Start custom exam</button>
            <a class="btn btn-quiet" href="#/exams">Cancel</a>
          </div>
        </form>
      </div>`;
  };

  V.examTake = function (ctx) {
    const active = ctx.activeExam;
    if (!active) {
      return emptyPanel('Exams', 'No exam is running right now.', 'Start a paper from the Exam Hall, or resume one from the catalogue.', '#/exams', 'Open Exam Hall');
    }
    const index = active.currentIndex;
    const question = active.questions[index];
    const answer = active.answers[index];
    const sectionFor = (qid) => active.sections.find((section) => section.questionIds.includes(qid)) || { title: subjectTitle(ctx.content, question.subjectId), subjectId: question.subjectId };
    const section = sectionFor(question.id);
    const selected = answer.selected;
    const flagged = answer.flagged;
    const remaining = Exam.remainingSeconds(active, Date.now());
    const last = index === active.questions.length - 1;
    const options = question.options.map((option, optionIndex) => {
      const isSelected = selected === optionIndex;
      return `
        <li>
          <button type="button" class="option-choice${isSelected ? ' is-selected' : ''}" data-action="exam-select" data-exam-index="${index}" data-option-index="${optionIndex}" aria-pressed="${isSelected}">
            <span class="opt-letter">${'ABCD'[optionIndex] || '?'}</span>
            <span class="opt-text">${esc(option)}</span>
          </button>
        </li>`;
    }).join('');

    const paletteButtons = active.questions.map((item, itemIndex) => {
      const itemAnswer = active.answers[itemIndex];
      const classes = ['palette-q'];
      if (itemIndex === index) classes.push('is-current');
      if (itemAnswer.selected !== null) classes.push('is-answered');
      if (itemAnswer.flagged) classes.push('is-flagged');
      const stateParts = [itemAnswer.selected !== null ? 'answered' : 'not answered'];
      if (itemAnswer.flagged) stateParts.push('flagged');
      if (itemIndex === index) stateParts.push('current');
      return `<button type="button" class="${classes.join(' ')}" data-action="exam-jump" data-index="${itemIndex}" aria-label="Question ${itemIndex + 1}, ${stateParts.join(', ')}">${itemIndex + 1}</button>`;
    }).join('');

    const answeredCount = active.answers.filter((item) => item.selected !== null).length;
    const flaggedCount = active.answers.filter((item) => item.flagged).length;
    const unansweredCount = active.answers.length - answeredCount;

    return `
      <div class="exam-take" data-exam-take data-exam-id="${esc(active.id)}">
        <div class="exam-take-head">
          <a class="back-link" href="#/exams">← Back to Exams</a>
          <p class="kicker">${esc(active.title)}</p>
        </div>
        <section class="panel exam-question" aria-labelledby="exam-question-heading">
          <header class="exam-q-head">
            <p class="kicker">Question ${index + 1} of ${active.questions.length} · ${esc(section.title)}</p>
            <span class="pill exam-flag-pill${flagged ? ' is-flagged' : ''}">${flagged ? 'Flagged' : 'Not flagged'}</span>
          </header>
          <h1 class="question exam-stem" id="exam-question-heading" tabindex="-1">${esc(question.q)}</h1>
          <ol class="options exam-options">${options}</ol>
          <div class="exam-question-tools">
            <button type="button" class="btn btn-quiet btn-small" data-action="exam-clear"${selected === null ? ' disabled' : ''}>Clear answer</button>
            <p class="exam-answer-status" aria-live="polite">${selected === null ? 'Not answered yet.' : `Selected: ${'ABCD'[selected]}. ${esc(question.options[selected])}`}</p>
          </div>
        </section>

        <div class="exam-action-bar" role="group" aria-label="Exam controls">
          <div class="exam-bar-meta">
            <span class="exam-timer" data-exam-timer>${esc(formatClock(remaining))}</span>
            <span class="exam-position">Q ${index + 1} / ${active.questions.length}</span>
            <button type="button" class="exam-flag-btn${flagged ? ' is-active' : ''}" data-action="exam-flag" aria-pressed="${flagged}">${flagged ? 'Flagged' : 'Flag'}</button>
          </div>
          <div class="exam-bar-actions">
            <button type="button" class="btn btn-quiet" data-action="exam-prev"${index === 0 ? ' disabled' : ''}>Previous</button>
            <button type="button" class="btn btn-secondary" data-action="exam-palette-open" aria-haspopup="dialog" aria-controls="exam-palette">Palette</button>
            <button type="button" class="btn btn-primary" data-action="exam-next"${last ? ' data-last="true"' : ''}>${last ? 'Submit' : 'Next'}</button>
          </div>
        </div>

        <dialog class="sheet exam-palette" id="exam-palette" aria-labelledby="exam-palette-title">
          <div class="sheet-head">
            <h2 id="exam-palette-title">Questions</h2>
            <button type="button" class="btn btn-quiet btn-small" data-action="exam-palette-close">Close</button>
          </div>
          <p class="palette-summary">${answeredCount} answered · ${unansweredCount} unanswered · ${flaggedCount} flagged</p>
          <div class="palette-legend" aria-hidden="true">
            <span><i class="legend-dot is-current"></i>Current</span>
            <span><i class="legend-dot is-answered"></i>Answered</span>
            <span><i class="legend-dot is-flagged"></i>Flagged</span>
          </div>
          <div class="palette-grid">${paletteButtons}</div>
          <div class="sheet-actions">
            <button type="button" class="btn btn-primary" data-action="exam-submit">Submit exam</button>
          </div>
        </dialog>
      </div>`;
  };

  function reviewUrl(attemptId, filter, subject) {
    const params = [];
    if (filter && filter !== 'all') params.push(`filter=${encodeURIComponent(filter)}`);
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    return `#/exams/result/${encodeURIComponent(attemptId)}${params.length ? `?${params.join('&')}` : ''}`;
  }

  function reviewFilterBar(attempt, filter, subject) {
    const filters = [['all', 'All'], ['wrong', 'Wrong'], ['skipped', 'Skipped'], ['flagged', 'Flagged']];
    const links = filters.map(([value, label]) => {
      const active = filter === value;
      return `<a class="toggle-link${active ? ' is-active' : ''}" href="${reviewUrl(attempt.id, value, subject)}"${active ? ' aria-current="true"' : ''}>${label}</a>`;
    }).join('');
    const filterGroup = `<div class="filter-group"><span class="filter-label">Show</span><div class="toggle-group">${links}</div></div>`;
    let subjectGroup = '';
    if (attempt.sections.length > 1) {
      const allActive = !subject;
      const allLink = `<a class="toggle-link${allActive ? ' is-active' : ''}" href="${reviewUrl(attempt.id, filter, '')}"${allActive ? ' aria-current="true"' : ''}>All</a>`;
      const subjectLinks = attempt.sections.map((section) => {
        const active = subject === section.subjectId;
        return `<a class="toggle-link${active ? ' is-active' : ''}" href="${reviewUrl(attempt.id, filter, section.subjectId)}"${active ? ' aria-current="true"' : ''}>${esc(section.title)}</a>`;
      }).join('');
      subjectGroup = `<div class="subject-filter"><span class="filter-label">Subject</span><div class="toggle-group">${allLink}${subjectLinks}</div></div>`;
    }
    return `
      <nav class="filter-row result-filters" aria-label="Filter answers">
        ${filterGroup}
        ${subjectGroup}
      </nav>`;
  }

  function questionTools(state, questionId) {
    const bits = V.recallBits;
    if (!bits || typeof Core.isBookmarked !== 'function') return '';
    const bookmarked = Core.isBookmarked(state, 'questions', questionId);
    const note = typeof Core.getNote === 'function' ? Core.getNote(state, `question:${questionId}`) : null;
    return `
      <div class="review-tools" data-question-tools="${esc(questionId)}">
        ${bits.bookmarkButton('questions', questionId, bookmarked, 'this question')}
        ${bits.noteEditor(`question:${questionId}`, note)}
      </div>`;
  }

  function renderReviewItem(content, state, attempt, section, number, current, answer) {
    const matches = Boolean(current) && Exam.questionHash(current) === answer.questionHash;
    const flags = [];
    if (answer.outcome === 'wrong') flags.push('Wrong');
    else if (answer.outcome === 'unanswered') flags.push('Skipped');
    else flags.push('Correct');
    if (answer.flagged) flags.push('Flagged');
    const header = `
      <header class="review-head">
        <p class="kicker">Question ${number} · ${esc(section.title)}</p>
        <span class="pill">${esc(flags.join(' · '))}</span>
      </header>`;
    if (!matches) {
      const same = current ? 'has changed since this attempt' : 'is no longer in the bank';
      return `
        <article class="exam-review-item is-frozen outcome-${esc(answer.outcome)}" data-question-id="${esc(answer.questionId)}">
          ${header}
          <p class="frozen-note">This question ${esc(same)} — showing your historical answer.</p>
          <dl class="frozen-answers">
            <div><dt>Your answer</dt><dd>${answer.selected === null ? 'Not answered' : esc(answer.selectedText)}</dd></div>
            <div><dt>Correct answer</dt><dd>${esc(answer.correctText)}</dd></div>
          </dl>
          <p class="source">${esc(section.title)} · about ${esc(answer.timeSec)} sec</p>
          ${current ? questionTools(state, answer.questionId) : ''}
        </article>`;
    }
    const answerIndex = current.answer;
    const options = current.options.map((option, optionIndex) => {
      const isCorrect = optionIndex === answerIndex;
      const isSelected = optionIndex === answer.selected;
      const classes = ['review-option'];
      if (isCorrect) classes.push('is-correct');
      if (isSelected) classes.push('is-selected');
      if (isSelected && !isCorrect) classes.push('is-wrong');
      let flag = '';
      if (isSelected && isCorrect) flag = 'Your answer · correct';
      else if (isCorrect && !isSelected) flag = 'Correct answer';
      else if (isSelected) flag = 'Your answer';
      else if (answer.outcome === 'unanswered') flag = 'Not answered';
      return `
        <li class="${classes.join(' ')}">
          <span class="opt-letter">${'ABCD'[optionIndex] || '?'}</span>
          <span class="opt-text">${esc(option)}</span>
          <span class="option-flag">${esc(flag)}</span>
        </li>`;
    }).join('');
    const linkBits = [];
    if (current.cardId && content.cardsById && content.cardsById[current.cardId]) {
      linkBits.push(`<a class="inline-link" href="#/card/${encodeURIComponent(current.cardId)}">Open card</a>`);
    }
    if (current.patternId && content.patternsById && content.patternsById[current.patternId]) {
      linkBits.push(`<a class="inline-link" href="#/patterns/${encodeURIComponent(current.patternId)}">Pattern Lab</a>`);
    }
    return `
      <article class="exam-review-item outcome-${esc(answer.outcome)}${answer.flagged ? ' is-flagged' : ''}" data-question-id="${esc(answer.questionId)}">
        ${header}
        <p class="question">${esc(current.q)}</p>
        <ol class="review-options">${options}</ol>
        <div class="review-explain">
          <p><strong>Correct answer: ${'ABCD'[answerIndex] || '?'}. ${esc(current.options[answerIndex] || '')}</strong></p>
          <p>${esc(current.explanation)}</p>
          <p class="source">${esc(sourceLabel(current))} · about ${esc(answer.timeSec)} sec${linkBits.length ? ` · ${linkBits.join(' · ')}` : ''}</p>
        </div>
        ${questionTools(state, answer.questionId)}
      </article>`;
  }

  V.examResult = function (ctx) {
    const { content, state, params } = ctx;
    const attempt = Exam.getExamAttempt(state, params.id);
    if (!attempt) {
      return emptyPanel('Exam result', 'That exam result is not here.', 'The attempt may belong to another device or an older backup. Choose an exam from the Exam Hall.');
    }
    const rawFilter = ctx.query && typeof ctx.query.filter === 'string' ? ctx.query.filter : 'all';
    const filter = ['all', 'wrong', 'skipped', 'flagged'].includes(rawFilter) ? rawFilter : 'all';
    const subject = ctx.query && typeof ctx.query.subject === 'string' && attempt.sections.some((s) => s.subjectId === ctx.query.subject)
      ? ctx.query.subject
      : '';
    const reattemptIds = Exam.getReattemptQuestionIds(content, attempt);
    const result = attempt.result;
    const accuracy = result.accuracy === null ? '—' : `${Math.round(result.accuracy * 100)}%`;

    let answerCursor = 0;
    let questionNumber = 0;
    const reviewItems = [];
    for (const section of attempt.sections) {
      const currentSection = section;
      for (const qid of section.questionIds) {
        questionNumber++;
        const answer = attempt.answers[answerCursor++];
        if (subject && currentSection.subjectId !== subject) continue;
        if (filter === 'wrong' && answer.outcome !== 'wrong') continue;
        if (filter === 'skipped' && answer.outcome !== 'unanswered') continue;
        if (filter === 'flagged' && !answer.flagged) continue;
        const current = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(qid) : null;
        reviewItems.push(renderReviewItem(content, state, attempt, currentSection, questionNumber, current, answer));
      }
    }

    return `
      <div class="exam-result" data-attempt-id="${esc(attempt.id)}">
        <a class="back-link" href="#/exams">← Exams</a>
        <div class="view-heading">
          <p class="kicker">Exam result</p>
          <h1 class="page-title">${esc(attempt.title)}</h1>
          <p class="lede">${esc(formatDateTime(attempt.submittedAt))} · ${esc(durationMinutes(attempt.durationSec))} minutes allowed${attempt.autoSubmitted ? ' · time ran out and the exam was submitted automatically' : ''}</p>
        </div>

        <section class="panel result-summary" aria-label="Result summary">
          <div class="result-score">
            <strong>${esc(formatScore(result.score))}</strong>
            <span>/ ${esc(result.maxScore)}</span>
          </div>
          <dl class="result-stats">
            <div><dt>Correct</dt><dd>${esc(result.correct)}</dd></div>
            <div><dt>Wrong</dt><dd>${esc(result.wrong)}</dd></div>
            <div><dt>Skipped</dt><dd>${esc(result.unanswered)}</dd></div>
            <div><dt>Accuracy</dt><dd>${esc(accuracy)}</dd></div>
            <div><dt>Time used</dt><dd>${esc(formatClock(attempt.timeUsedSec))}</dd></div>
          </dl>
          <div class="exam-card-actions result-actions">
            <button type="button" class="btn btn-primary" data-action="exam-scroll-review">Review answers</button>
            ${reattemptIds.length > 0 ? `<button type="button" class="btn btn-secondary" data-action="exam-reattempt-incorrect" data-attempt-id="${esc(attempt.id)}">Reattempt incorrect</button>` : ''}
            <button type="button" class="btn btn-quiet" data-action="exam-retake" data-attempt-id="${esc(attempt.id)}">Retake exam</button>
            <a class="btn btn-quiet" href="#/exams/mistakes">Mistake Book</a>
            <a class="btn btn-quiet" href="#/exams">Back to Exams</a>
          </div>
        </section>

        <section class="exam-section" aria-labelledby="section-results-heading">
          <h2 id="section-results-heading" class="section-label">By subject</h2>
          ${sectionResultTable(attempt)}
        </section>

        <section class="exam-review" id="review" aria-labelledby="review-heading">
          <div class="lesson-head">
            <h2 id="review-heading" tabindex="-1">Review answers</h2>
            <span class="lesson-time">${esc(attempt.answers.length)} questions</span>
          </div>
          ${reviewFilterBar(attempt, filter, subject)}
          <div class="review-list">${reviewItems.join('') || '<section class="panel empty-panel"><h2>No answers match this filter.</h2><p class="lede">Choose another filter to see the rest of this attempt.</p></section>'}</div>
        </section>
      </div>`;
  };

  function mistakeStem(content, entry) {
    const current = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(entry.questionId) : null;
    if (!current) {
      return '<p class="question">This question is no longer in the bank.</p>';
    }
    return `<p class="question">${esc(current.q)}</p>`;
  }

  function mistakeItem(content, state, entry) {
    const topic = entry.topicId ? (content.topics || []).find((item) => item.id === entry.topicId) : null;
    return `
      <article class="mistake-item" data-question-id="${esc(entry.questionId)}">
        <p class="kicker">${entry.occurrences} miss${entry.occurrences === 1 ? '' : 'es'}${topic && topic.title ? ` · ${esc(topic.title)}` : ''} · last ${esc(formatDateTime(entry.lastSubmittedAt))}</p>
        ${mistakeStem(content, entry)}
        <p class="mistake-meta">
          ${entry.lastOutcome === 'unanswered' ? 'Last time: skipped' : 'Last time: wrong'}.
          <a class="inline-link" href="${attemptLink({ id: entry.lastAttemptId })}">Open result</a>
        </p>
        <details class="mistake-answer">
          <summary>Last answer</summary>
          <dl class="frozen-answers">
            <div><dt>Your answer</dt><dd>${entry.selectedText ? esc(entry.selectedText) : 'Not answered'}</dd></div>
            <div><dt>Correct answer</dt><dd>${esc(entry.correctText)}</dd></div>
          </dl>
        </details>
        ${entry.available ? questionTools(state, entry.questionId) : ''}
      </article>`;
  }

  V.mistakes = function (ctx) {
    const { content, state } = ctx;
    const entries = Exam.getMistakeEntries(content, state);
    const open = entries.filter((entry) => entry.open);
    const openAvailable = open.filter((entry) => entry.available);
    const resolved = entries.filter((entry) => !entry.open);
    const subjectGroups = [];
    for (const subjectId of Exam.SUBJECT_ORDER) {
      const group = open.filter((entry) => entry.subjectId === subjectId);
      if (group.length === 0) continue;
      subjectGroups.push(`
        <section class="mistake-group" aria-labelledby="mistake-${esc(subjectId)}-heading">
          <h3 id="mistake-${esc(subjectId)}-heading">${esc(subjectTitle(content, subjectId))}</h3>
          ${group.map((entry) => mistakeItem(content, state, entry)).join('')}
        </section>`);
    }
    const empty = open.length === 0;
    const body = empty
      ? `<section class="panel empty-panel"><p class="kicker">Open mistakes</p><h2>No open mistakes yet.</h2><p class="lede">Miss a question in an exam and it will wait here for a reattempt.</p></section>`
      : `<div class="mistake-groups">${subjectGroups.join('')}</div>`;
    const unavailable = open.length - openAvailable.length;
    const resolvedHtml = resolved.length ? `
      <details class="mistake-resolved">
        <summary>Resolved mistakes (${esc(resolved.length)})</summary>
        ${resolved.map((entry) => mistakeItem(content, state, entry)).join('')}
      </details>` : '';
    return `
      <div class="mistakes-view">
        <a class="back-link" href="#/exams">← Exams</a>
        <div class="view-heading">
          <p class="kicker">Exam review</p>
          <h1 class="page-title">Mistake Book</h1>
          <p class="lede">Every wrong or skipped exam question stays here until a later attempt answers it correctly.</p>
        </div>
        <section class="mistake-summary">
          <p class="kicker">Open mistakes</p>
          <p><strong>${esc(open.length)} open mistake${open.length === 1 ? '' : 's'}</strong>${resolved.length ? ` · ${esc(resolved.length)} resolved` : ''}</p>
          <button type="button" class="btn btn-primary" data-action="mistakes-reattempt"${openAvailable.length === 0 ? ' disabled' : ''}>Reattempt open mistakes</button>
        </section>
        ${unavailable > 0 ? `<p class="notice notice-warn">${esc(unavailable)} open mistake${unavailable === 1 ? ' is' : 's are'} no longer in the question bank and will be skipped.</p>` : ''}
        ${body}
        ${resolvedHtml}
      </div>`;
  };
})(window);
