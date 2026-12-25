(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function caApi() {
    return root.BCSCurrentAffairs || (Core && Core.CurrentAffairs) || null;
  }

  function dayLabel(value) {
    const api = caApi();
    return api && typeof api.formatDayLabel === 'function' ? api.formatDayLabel(value) : String(value || '');
  }

  function sourceById(briefingOrWatch, id) {
    const sources = Array.isArray(briefingOrWatch && briefingOrWatch.sources) ? briefingOrWatch.sources : [];
    return sources.find((source) => source && source.id === id) || null;
  }

  function sourceLink(source, includeAccessed) {
    if (!source) return '';
    return `<a class="ca-source-link" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>${includeAccessed ? ` <span class="ca-source-accessed">(accessed ${esc(dayLabel(source.accessed))})</span>` : ''}`;
  }

  function circularWatchHtml(watch) {
    if (!watch || typeof watch !== 'object') return '';
    const findings = Array.isArray(watch.findings) ? watch.findings : [];
    const whatToWatch = Array.isArray(watch.whatToWatch) ? watch.whatToWatch : [];
    const sources = Array.isArray(watch.sources) ? watch.sources : [];
    const findingStatus = {
      'not-yet-published': 'Not yet published',
      'not-announced': 'Not announced',
      'no-change-announced': 'No change announced',
      'reported-unconfirmed': 'Reported — unconfirmed',
      published: 'Published'
    };
    return `
      <section class="circular-watch panel" aria-labelledby="circular-watch-heading" data-checked-on="${esc(watch.checkedOn)}">
        <div class="lesson-head">
          <div>
            <p class="kicker">52nd BCS · official watch</p>
            <h2 id="circular-watch-heading">52nd BCS Circular Watch</h2>
          </div>
          <span class="pill pill-warm">${esc(watch.statusLine)}</span>
        </div>
        <p class="ca-watch-checked"><strong>Last checked:</strong> ${esc(dayLabel(watch.checkedOn))}</p>
        <p class="plan-copy">${esc(watch.summary)}</p>

        <div class="ca-watch-findings">
          ${findings.map((finding) => {
            const sourceLinks = (finding.sourceIds || []).map((id) => sourceLink(sourceById(watch, id), true)).filter(Boolean).join(' · ');
            return `
              <article class="ca-watch-finding" data-finding-id="${esc(finding.id)}" data-status="${esc(finding.status)}">
                <div class="ca-watch-finding-head">
                  <h3>${esc(finding.label)}</h3>
                  <span class="pill pill-soft">${esc(findingStatus[finding.status] || finding.status)}</span>
                </div>
                <p>${esc(finding.detail)}</p>
                <p class="ca-watch-meta">Checked ${esc(dayLabel(finding.checkedOn))} · ${sourceLinks}</p>
              </article>`;
          }).join('')}
        </div>

        <div class="ca-watch-grid">
          <div>
            <h3 class="section-label">What to watch</h3>
            <ul class="ca-watch-list">
              ${whatToWatch.map((item) => `<li>${esc(item)}</li>`).join('')}
            </ul>
          </div>
          <div>
            <h3 class="section-label">Official sources &amp; last checked</h3>
            <ul class="ca-watch-sources">
              ${sources.map((source) => `<li>${sourceLink(source, false)} <span class="ca-source-meta">${esc(source.type === 'official' ? 'Official' : source.type === 'reputable-news' ? 'Reputable news' : 'Reference')} · checked ${esc(dayLabel(source.accessed))}</span></li>`).join('')}
            </ul>
            <p class="ca-safety-note">${esc(watch.safetyNote)}</p>
          </div>
        </div>
      </section>`;
  }

  function factHtml(item, briefing) {
    const sources = (item.sourceIds || []).map((id) => sourceLink(sourceById(briefing, id), true)).filter(Boolean).join(' · ');
    const volatile = item.volatile === true
      ? '<span class="pill pill-warm ca-volatile">Volatile — recheck before exam</span>'
      : '';
    return `
      <li class="ca-fact" id="ca-fact-${esc(item.id)}" data-fact-id="${esc(item.id)}">
        <p class="ca-fact-text">${esc(item.text)}</p>
        <div class="ca-fact-meta">
          <span class="pill pill-soft">Event: ${esc(dayLabel(item.date))}</span>
          <span class="pill pill-soft">Current through ${esc(dayLabel(item.currentThrough))}</span>
          ${volatile}
        </div>
        <p class="ca-fact-sources"><span class="ca-source-label">Sources:</span> ${sources}</p>
      </li>`;
  }

  function quizHtml(briefing) {
    const questions = Array.isArray(briefing.quiz) ? briefing.quiz : [];
    const factById = {};
    for (const section of briefing.sections || []) {
      for (const item of section.items || []) factById[item.id] = item;
    }
    return `
      <section class="ca-quiz" aria-labelledby="ca-quiz-heading">
        <div class="lesson-head">
          <div>
            <p class="kicker">Quick check · ${questions.length} MCQs</p>
            <h2 id="ca-quiz-heading">Briefing quiz</h2>
          </div>
          <span class="pill pill-soft">Grounded only in this briefing</span>
        </div>
        <p class="revision-note">Pick an option, then open “Show answer and explanation”. Each answer cites the briefing facts it comes from.</p>
        <div class="question-list">
          ${questions.map((question, index) => {
            const answerLetter = 'ABCD'[question.answer] || '?';
            const answerText = question.options[question.answer] || '';
            const grounded = (question.factIds || []).map((factId) => {
              const fact = factById[factId];
              return fact ? `<a class="inline-link" href="#ca-fact-${esc(factId)}">${esc(factId)}</a>` : esc(factId);
            }).join(', ');
            return `
              <section class="ca-quiz-question example-box question-block" id="ca-quiz-${esc(question.id)}" data-question-key="ca:${esc(briefing.month)}:${esc(question.id)}" data-answer-index="${esc(String(question.answer))}">
                <p class="kicker">Question ${index + 1} of ${questions.length}</p>
                <h3 class="question-title">${esc(question.id)}</h3>
                <p class="question">${esc(question.question)}</p>
                <ol class="options">
                  ${question.options.map((option, optionIndex) => `
                    <li>
                      <button type="button" class="option-choice" data-action="choose-option" data-option-index="${optionIndex}" aria-pressed="false">
                        <span class="opt-letter">${'ABCD'[optionIndex] || '?'}</span>
                        <span class="opt-text">${esc(option)}</span>
                        <span class="option-flag" aria-hidden="true"></span>
                      </button>
                    </li>`).join('')}
                </ol>
                <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
                <details class="reveal">
                  <summary>Show answer and explanation</summary>
                  <div class="answer">
                    <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
                    <p>${esc(question.explanation)}</p>
                    <p class="source">Grounded in briefing facts: ${grounded}</p>
                  </div>
                </details>
              </section>`;
          }).join('')}
        </div>
      </section>`;
  }

  function relatedHtml(briefing, content) {
    const cards = (briefing.relatedCardIds || []).map((cardId) => {
      const card = content.cardsById && content.cardsById[cardId];
      if (!card) return '';
      const subject = content.subjectsById && content.subjectsById[card.subjectId];
      return `<li><a class="inline-link" href="#/card/${encodeURIComponent(card.id)}">${esc(card.title)}</a><small> · ${esc(subject ? subject.title : card.subjectId)}</small></li>`;
    }).filter(Boolean).join('');
    const subjects = (briefing.subjectIds || []).map((subjectId) => {
      const subject = content.subjectsById && content.subjectsById[subjectId];
      if (!subject) return '';
      return `<a class="btn btn-quiet btn-small" href="#/subjects/${encodeURIComponent(subjectId)}">${esc(subject.title)}</a>`;
    }).filter(Boolean).join('');
    return `
      <section class="panel ca-related" aria-labelledby="ca-related-heading">
        <div class="ca-related-grid">
          <div>
            <h3 id="ca-related-heading" class="section-label">Related cards</h3>
            <ul class="ca-related-cards">${cards}</ul>
          </div>
          <div>
            <h3 class="section-label">Subject Command Centres</h3>
            <div class="ca-related-subjects">${subjects}</div>
          </div>
        </div>
      </section>`;
  }

  function publishedBriefingHtml(row, content) {
    const briefing = row.briefing;
    const sections = Array.isArray(briefing.sections) ? briefing.sections : [];
    return `
      <article class="ca-month ca-published panel" data-month="${esc(row.month)}" data-status="published">
        <header class="ca-month-head">
          <div>
            <p class="kicker">Published briefing · ${esc(row.label)}</p>
            <h2>${esc(briefing.title)}</h2>
          </div>
          <div class="ca-month-meta">
            <span class="pill">Current through ${esc(dayLabel(briefing.currentThrough))}</span>
            <span class="pill pill-soft">Sources accessed ${esc(dayLabel(briefing.accessedOn))}</span>
          </div>
        </header>
        <p class="lede">${esc(briefing.summary)}</p>
        <div class="ca-sections">
          ${sections.map((section) => `
            <section class="ca-section" data-section="${esc(section.id)}" aria-labelledby="ca-section-${esc(row.month)}-${esc(section.id)}">
              <h3 id="ca-section-${esc(row.month)}-${esc(section.id)}">${esc(section.title)}</h3>
              <ul class="ca-fact-list">
                ${(section.items || []).map((item) => factHtml(item, briefing)).join('')}
              </ul>
            </section>`).join('')}
        </div>
        ${quizHtml(briefing)}
        ${relatedHtml(briefing, content)}
      </article>`;
  }

  function awaitingMonthHtml(row) {
    const guide = row.guidance || {};
    const whatToCheck = Array.isArray(guide.whatToCheck) ? guide.whatToCheck : [];
    return `
      <article class="ca-month ca-future" data-month="${esc(row.month)}" data-status="awaiting">
        <div class="ca-month-head">
          <div>
            <p class="kicker">Monthly briefing · ${esc(row.label)}</p>
            <h2>${esc(row.label)}</h2>
          </div>
          <span class="pill pill-soft">Awaiting verified sources — not yet published</span>
        </div>
        <p class="ca-awaiting-copy">No facts, quiz or sources are shown for this month until a verified briefing is published. Check official and reputable sources before adding anything here.</p>
        <dl class="ca-awaiting-meta">
          <div><dt>Check when</dt><dd>${esc(guide.checkWhen || '')}</dd></div>
          <div><dt>Check from</dt><dd>${esc(dayLabel(guide.checkFrom))}</dd></div>
        </dl>
        <h3 class="section-label">What to check</h3>
        <ul class="ca-awaiting-list">
          ${whatToCheck.map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </article>`;
  }

  V.currentAffairs = function (ctx) {
    const { content, state } = ctx;
    const ca = content && content.currentAffairs;
    const api = caApi();
    const back = '<a class="back-link" href="#/today">← Today</a>';
    if (!ca || !api) {
      return `
        <div class="current-affairs-view">
          ${back}
          <section class="panel empty-panel">
            <p class="kicker">Current Affairs</p>
            <h1>Current-affairs data is not loaded.</h1>
            <p class="lede">Check that data/current-affairs.js and src/current-affairs.js are beside index.html.</p>
            <a class="btn btn-secondary" href="#/today">Back to Today</a>
          </section>
        </div>`;
    }
    const examDate = state && state.settings && state.settings.examDate ? state.settings.examDate : (content.meta && content.meta.examDateDefault) || '2027-03-01';
    const plan = api.buildMonthPlan(ca, examDate);
    const publishedCount = plan.months.filter((row) => row.status === 'published').length;
    const awaitingCount = plan.months.length - publishedCount;
    const factsCount = (ca.briefings || []).reduce((sum, briefing) => sum + (briefing.sections || []).reduce((inner, section) => inner + (section.items || []).length, 0), 0);
    const quizCount = (ca.briefings || []).reduce((sum, briefing) => sum + (briefing.quiz || []).length, 0);

    return `
      <div class="current-affairs-view">
        ${back}
        <div class="view-heading">
          <p class="kicker">Current Affairs + Circular Watch</p>
          <h1 class="page-title">Verified briefings only. Everything else stays clearly open.</h1>
          <p class="lede">Monthly current-affairs briefings with source links and a short quiz, plus an official watch for the 52nd BCS circular, exam date, application window and any marks or syllabus change. Dates are shown honestly; volatile facts are flagged for a pre-exam recheck.</p>
          <div class="meta-row ca-summary-pills">
            <span class="pill">${esc(publishedCount)} published month${publishedCount === 1 ? '' : 's'}</span>
            <span class="pill pill-soft">${esc(awaitingCount)} awaiting verified sources</span>
            <span class="pill pill-soft">${esc(factsCount)} facts · ${esc(quizCount)} quiz questions</span>
            <span class="pill pill-soft">Through ${esc(dayLabel(ca.currentThrough))}</span>
          </div>
        </div>

        ${circularWatchHtml(ca.circularWatch)}

        <section class="ca-months" aria-labelledby="ca-months-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">Monthly briefings · ${esc(plan.months[0].label)} to ${esc(plan.months[plan.months.length - 1].label)}</p>
              <h2 id="ca-months-heading">Through your target exam month</h2>
            </div>
          </div>
          ${plan.truncated ? `<p class="field-note">Showing the first ${esc(plan.cap)} months after ${esc(plan.startMonth)} up to the list cap.</p>` : ''}
          ${plan.months.map((row) => row.status === 'published' ? publishedBriefingHtml(row, content) : awaitingMonthHtml(row)).join('')}
        </section>
      </div>`;
  };
})(window);
