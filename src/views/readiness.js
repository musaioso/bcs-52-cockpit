(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function readinessApi() {
    return root.BCSReadiness || (Core && Core.Readiness) || null;
  }

  function formatNumber(value, digits = 0) {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return digits > 0 ? number.toFixed(digits) : String(Math.round(number));
  }

  function formatScore(value) {
    const number = Number(value);
    if (!Number.isFinite(number)) return '—';
    return Number.isInteger(number) ? String(number) : number.toFixed(1).replace(/\.0$/, '');
  }

  function formatDateTime(iso) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (_error) {
      return String(iso || '');
    }
  }

  function accuracyText(exam) {
    if (!exam || exam.accuracyPct === null || exam.accuracyPct === undefined) return 'No exam answers yet';
    const unit = exam.answered === 1 ? 'answer' : 'answers';
    return `${exam.accuracyPct}% from ${exam.answered} ${unit}`;
  }

  function paceText(exam) {
    if (!exam || exam.paceSecPerAnswered === null || exam.paceSecPerAnswered === undefined || exam.answered < 5) {
      return `Needs 5+ answered questions (${exam ? exam.answered : 0} so far)`;
    }
    const diff = exam.paceSecPerAnswered - exam.targetSecPerQuestion;
    const relation = Math.abs(diff) <= 3
      ? `about the ${exam.targetSecPerQuestion}-second target`
      : diff > 0
        ? `${Math.abs(diff)} s slower than the ${exam.targetSecPerQuestion}-second target`
        : `${Math.abs(diff)} s faster than the ${exam.targetSecPerQuestion}-second target`;
    return `${exam.paceSecPerAnswered} s per answered question — ${relation}`;
  }

  function trendClass(trend) {
    if (!trend) return 'is-flat';
    if (trend.direction === 'up') return 'is-up';
    if (trend.direction === 'down') return 'is-down';
    return 'is-flat';
  }

  function confidenceBadge(confidence) {
    const level = confidence && confidence.level ? confidence.level : 'none';
    return `<span class="sample-badge sample-${esc(level)}">${esc((confidence && confidence.label) || 'No exam answers yet')}</span>`;
  }

  function actionsHtml(actions, headingId) {
    const list = Array.isArray(actions) ? actions : [];
    if (list.length === 0) return '';
    return `
      <ol class="next-actions" aria-labelledby="${esc(headingId || 'next-actions-heading')}">
        ${list.map((action, index) => `
          <li class="next-action" data-action-id="${esc(action.id || '')}">
            <span class="next-action-number" aria-hidden="true">${index + 1}</span>
            <div class="next-action-body">
              <h3>${esc(action.title)}</h3>
              <p>${esc(action.reason)}</p>
              <a class="btn btn-secondary btn-small" href="${esc(action.href)}">${esc(action.cta || 'Open')}</a>
            </div>
          </li>`).join('')}
      </ol>`;
  }

  function heatmapHtml(readiness, options = {}) {
    const subjects = readiness && Array.isArray(readiness.subjects) ? readiness.subjects : [];
    const compact = Boolean(options.compact);
    const tiles = subjects.map((subject) => {
      const tone = subject.tierMeta ? subject.tierMeta.tone : 0;
      const cardPct = subject.cards.donePct === null ? 0 : subject.cards.donePct;
      const title = subject.title || subject.subjectId;
      const extra = compact ? '' : `
        <span class="heat-detail">Pace: ${esc(paceText(subject.exam))}</span>
        <span class="heat-detail">Reviews: ${esc(subject.recalls.reviews)} · Drills: ${esc(subject.recalls.drills)}</span>`;
      return `
        <a class="heat-cell tone-${tone}" href="#/subjects/${encodeURIComponent(subject.subjectId)}" data-subject-id="${esc(subject.subjectId)}" data-tier="${esc(subject.tier)}" aria-label="${esc(`${title}: ${subject.tierMeta ? subject.tierMeta.label : ''}. ${subject.cards.done} of ${subject.cards.ready} cards done.`)}">
          <span class="heat-top">
            <strong class="heat-title">${esc(title)}</strong>
            <span class="tier-pill tier-${tone}">${esc(subject.tierMeta ? subject.tierMeta.label : 'Not started')}</span>
          </span>
          <span class="heat-bar" aria-hidden="true"><span style="width:${cardPct}%"></span></span>
          <span class="heat-meta">${esc(subject.cards.done)} / ${esc(subject.cards.ready)} cards done${subject.cards.due > 0 ? ` · ${esc(subject.cards.due)} due` : ''}${subject.cards.needsPass > 0 && subject.cards.due === 0 ? ` · ${esc(subject.cards.needsPass)} needs pass` : ''}</span>
          <span class="heat-exam">${esc(accuracyText(subject.exam))}${subject.exam.trend && subject.exam.trend.direction !== 'insufficient' ? ` · <span class="trend ${trendClass(subject.exam.trend)}">${subject.exam.trend.direction === 'up' ? '↑' : subject.exam.trend.direction === 'down' ? '↓' : '→'} ${esc(String(subject.exam.trend.deltaPts > 0 ? '+' : '') + subject.exam.trend.deltaPts)} pts</span>` : ''}</span>
          ${extra}
        </a>`;
    }).join('');
    return `<div class="heatmap${compact ? ' heatmap-compact' : ''}" role="list" aria-label="Subject readiness heatmap">${tiles}</div>`;
  }

  function legendHtml(readiness) {
    const tiers = readiness && readiness.tiers ? readiness.tiers : {};
    const order = readiness && Array.isArray(readiness.tierOrder) ? readiness.tierOrder : [];
    return `
      <ul class="heat-legend" aria-label="Readiness tier rules">
        ${order.map((id) => {
          const tier = tiers[id] || {};
          return `<li><span class="tier-pill tier-${esc(tier.tone)}">${esc(tier.label || id)}</span><span>${esc(tier.summary || '')}</span></li>`;
        }).join('')}
      </ul>`;
  }

  function honestyNote() {
    return `
      <p class="readiness-honesty">This page reports only your own cards, reviews and exam attempts. Every accuracy and pace figure shows its sample size; small samples are labelled as early signals. It does not forecast your result or compare you with other candidates.</p>`;
  }

  function subjectReadinessHtml(stats, options = {}) {
    if (!stats) return '';
    const tone = stats.tierMeta ? stats.tierMeta.tone : 0;
    const showAction = options.showAction !== false;
    const next = stats.nextAction || null;
    return `
      <div class="subject-readiness" data-subject-readiness="${esc(stats.subjectId)}">
        <div class="subject-readiness-head">
          <span class="tier-pill tier-${tone}">${esc(stats.tierMeta ? stats.tierMeta.label : 'Not started')}</span>
          ${confidenceBadge(stats.confidence)}
        </div>
        <p class="readiness-line"><strong>Exam accuracy:</strong> ${esc(accuracyText(stats.exam))}${stats.exam.attempts > 0 ? ` across ${stats.exam.attempts} attempt${stats.exam.attempts === 1 ? '' : 's'}` : ''}</p>
        <p class="readiness-line"><strong>Pace:</strong> ${esc(paceText(stats.exam))}</p>
        <p class="readiness-line"><strong>Trend:</strong> <span class="trend ${trendClass(stats.exam.trend)}">${esc(stats.exam.trend.label)}</span></p>
        <p class="readiness-line"><strong>Cards &amp; reviews:</strong> ${esc(stats.cards.done)} / ${esc(stats.cards.ready)} cards done · ${esc(stats.cards.needsPass)} need another pass${stats.cards.due > 0 ? ` (${esc(stats.cards.due)} due)` : ''} · ${esc(stats.recalls.reviews)} review checks · ${esc(stats.recalls.drills)} drills</p>
        ${next && showAction ? `
          <div class="next-action next-action-inline">
            <div class="next-action-body">
              <h3>Next best action</h3>
              <p><strong>${esc(next.title)}</strong> — ${esc(next.reason)}</p>
              <a class="btn btn-secondary btn-small" href="${esc(next.href)}">${esc(next.cta)}</a>
            </div>
          </div>` : ''}
      </div>`;
  }

  V.readiness = function (ctx) {
    const R = readinessApi();
    const content = ctx.content || {};
    const state = ctx.state || {};
    const todayKey = ctx.todayKey || '';
    if (!R || typeof R.buildReadiness !== 'function') {
      return '<section class="panel empty-panel"><h1>Readiness is unavailable.</h1><p class="lede">Reload the cockpit so the readiness module can load.</p></section>';
    }
    const readiness = R.buildReadiness(content, state, todayKey);
    const overall = readiness.overall;
    const exam = overall.exam;

    const recentHtml = exam.recent.length ? `
      <ul class="readiness-recent">
        ${exam.recent.slice().reverse().map((row) => `
          <li>
            <a class="attempt-row" href="#/exams/result/${encodeURIComponent(row.attemptId)}">
              <span class="attempt-title">${esc(row.title)}</span>
              <span class="attempt-meta">${esc(formatDateTime(row.submittedAt))} · ${esc(accuracyText(row))} · ${row.score === null || row.maxScore === null ? '' : `${esc(formatScore(row.score))} / ${esc(row.maxScore)}`}</span>
            </a>
          </li>`).join('')}
      </ul>` : '<p class="empty-inline">No exam attempts yet. Your first result will add accuracy, pace and a trend point here.</p>';

    const tierChips = readiness.tierOrder
      .filter((id) => overall.tierCounts[id] > 0)
      .map((id) => {
        const tier = readiness.tiers[id] || {};
        return `<span class="pill">${esc(tier.label || id)} · ${esc(overall.tierCounts[id])}</span>`;
      }).join('');

    return `
      <div class="readiness-view">
        <div class="view-heading">
          <p class="kicker">Readiness Dashboard</p>
          <h1 class="page-title" id="readiness-heading">What your own work says so far.</h1>
          <p class="lede">A subject heatmap from card progress, review checks and exam attempts, with two or three next best actions. No guesswork scores.</p>
        </div>

        ${honestyNote()}

        <section class="panel readiness-actions-panel" aria-labelledby="readiness-actions-heading">
          <p class="kicker">Next best actions</p>
          <h2 id="readiness-actions-heading">Do this next</h2>
          ${actionsHtml(readiness.actions, 'readiness-actions-heading')}
        </section>

        <section class="readiness-overall" aria-label="Overall readiness at a glance">
          <div class="plan-stat">
            <span class="plan-stat-label">Cards done</span>
            <strong>${esc(overall.cards.done)} / ${esc(overall.cards.ready)}</strong>
            <small>${esc(overall.cards.solid)} solid · ${esc(overall.cards.needsPass)} need another pass · ${esc(overall.cards.due)} due</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">Exam accuracy</span>
            <strong>${exam.accuracyPct === null ? '—' : `${esc(exam.accuracyPct)}%`}</strong>
            <small>${esc(accuracyText(exam))}${exam.attempts > 0 ? ` · ${esc(exam.attempts)} attempt${exam.attempts === 1 ? '' : 's'}` : ''}</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">Pace</span>
            <strong>${exam.answered >= 5 && exam.paceSecPerAnswered !== null ? `${esc(exam.paceSecPerAnswered)} s` : '—'}</strong>
            <small>${esc(paceText(exam))}</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">Review checks</span>
            <strong>${esc(overall.recalls.reviews)}</strong>
            <small>${esc(overall.recalls.solid)} solid · ${esc(overall.recalls.shaky)} shaky · ${esc(overall.recalls.drills)} drills</small>
          </div>
        </section>

        <section class="panel readiness-sample-panel">
          <p class="kicker">How much evidence is behind this</p>
          <p class="readiness-sample-line">${confidenceBadge(overall.confidence)}</p>
          <p class="readiness-line"><strong>Score trend:</strong> <span class="trend ${trendClass(exam.trend)}">${esc(exam.trend.label)}</span></p>
          <p class="readiness-line"><strong>Last Full Mock:</strong> ${exam.lastFull ? `${esc(formatScore(exam.lastFull.score))} / ${esc(exam.lastFull.maxScore)} · ${esc(formatDateTime(exam.lastFull.submittedAt))}` : 'Not attempted yet'}</p>
          ${tierChips ? `<div class="meta-row readiness-tier-chips">${tierChips}</div>` : ''}
        </section>

        <section class="readiness-heatmap-section" aria-labelledby="heatmap-heading">
          <div class="lesson-head">
            <h2 id="heatmap-heading" class="section-label">Subject heatmap</h2>
            <span class="section-note">Tap a subject to open its command centre</span>
          </div>
          ${heatmapHtml(readiness)}
          <div class="panel readiness-legend-panel">
            <h3>What the colours mean</h3>
            ${legendHtml(readiness)}
          </div>
        </section>

        <section class="panel readiness-recent-panel" aria-labelledby="readiness-recent-heading">
          <h2 id="readiness-recent-heading">Recent exam attempts</h2>
          ${recentHtml}
          <p class="readiness-line"><a class="inline-link" href="#/exams">Open Exam Hall →</a> <a class="inline-link" href="#/exams/mistakes">Mistake Book →</a></p>
        </section>
      </div>`;
  };

  V.readinessBits = {
    readinessApi,
    accuracyText,
    paceText,
    heatmapHtml,
    actionsHtml,
    legendHtml,
    honestyNote,
    confidenceBadge,
    subjectReadinessHtml,
    trendClass
  };
})(window);
