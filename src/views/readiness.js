(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function readinessApi() {
    return root.BCSReadiness || (Core && Core.Readiness) || null;
  }

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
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

  function formatDateTime(iso, bn) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(bn ? 'bn-BD' : undefined, { day: 'numeric', month: 'short', year: 'numeric' }).format(date);
    } catch (_error) {
      return String(iso || '');
    }
  }

  function accuracyText(exam, bn) {
    if (!exam || exam.accuracyPct === null || exam.accuracyPct === undefined) {
      return bn ? 'এখনো পরীক্ষার উত্তর নেই' : 'No exam answers yet';
    }
    if (bn) return `${exam.accuracyPct}% · ${exam.answered}টি উত্তরে`;
    const unit = exam.answered === 1 ? 'answer' : 'answers';
    return `${exam.accuracyPct}% from ${exam.answered} ${unit}`;
  }

  function paceText(exam, bn) {
    if (!exam || exam.paceSecPerAnswered === null || exam.paceSecPerAnswered === undefined || exam.answered < 5) {
      if (bn) return `কমপক্ষে ৫টি উত্তর দরকার (এখন ${exam ? exam.answered : 0}টি)`;
      return `Needs 5+ answered questions (${exam ? exam.answered : 0} so far)`;
    }
    const diff = exam.paceSecPerAnswered - exam.targetSecPerQuestion;
    if (bn) {
      const relation = Math.abs(diff) <= 3
        ? `${exam.targetSecPerQuestion}-সেকেন্ডের লক্ষ্যের কাছাকাছি`
        : diff > 0
          ? `${exam.targetSecPerQuestion}-সেকেন্ডের লক্ষ্যের চেয়ে ${Math.abs(diff)} সেকেন্ড ধীর`
          : `${exam.targetSecPerQuestion}-সেকেন্ডের লক্ষ্যের চেয়ে ${Math.abs(diff)} সেকেন্ড দ্রুত`;
      return `উত্তরপ্রতি ${exam.paceSecPerAnswered} সেকেন্ড — ${relation}`;
    }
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

  function confidenceBadge(confidence, bn) {
    const level = confidence && confidence.level ? confidence.level : 'none';
    const fallback = bn ? 'এখনো পরীক্ষার উত্তর নেই' : 'No exam answers yet';
    return `<span class="sample-badge sample-${esc(level)}">${esc((confidence && confidence.label) || fallback)}</span>`;
  }

  function actionsHtml(actions, headingId, bn) {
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
              <a class="btn btn-secondary btn-small" href="${esc(action.href)}">${esc(action.cta || (bn ? 'খুলুন' : 'Open'))}</a>
            </div>
          </li>`).join('')}
      </ol>`;
  }

  function heatmapHtml(readiness, options = {}) {
    const subjects = readiness && Array.isArray(readiness.subjects) ? readiness.subjects : [];
    const compact = Boolean(options.compact);
    const bn = Boolean(options.bn);
    const t = (en, bnText) => (bn ? bnText : en);
    const tiles = subjects.map((subject) => {
      const tone = subject.tierMeta ? subject.tierMeta.tone : 0;
      const cardPct = subject.cards.donePct === null ? 0 : subject.cards.donePct;
      const title = subject.title || subject.subjectId;
      const extra = compact ? '' : `
        <span class="heat-detail">${esc(t('Pace:', 'গতি:'))} ${esc(paceText(subject.exam, bn))}</span>
        <span class="heat-detail">${esc(t('Reviews:', 'পুনরালোচনা:'))} ${esc(subject.recalls.reviews)} · ${esc(t('Drills:', 'ড্রিল:'))} ${esc(subject.recalls.drills)}</span>`;
      return `
        <a class="heat-cell tone-${tone}" href="#/subjects/${encodeURIComponent(subject.subjectId)}" data-subject-id="${esc(subject.subjectId)}" data-tier="${esc(subject.tier)}" aria-label="${esc(bn
          ? `${title}: ${subject.tierMeta ? subject.tierMeta.label : ''}। ${subject.cards.ready}টির মধ্যে ${subject.cards.done}টি কার্ড শেষ।`
          : `${title}: ${subject.tierMeta ? subject.tierMeta.label : ''}. ${subject.cards.done} of ${subject.cards.ready} cards done.`)}">
          <span class="heat-top">
            <strong class="heat-title">${esc(title)}</strong>
            <span class="tier-pill tier-${tone}">${esc(subject.tierMeta ? subject.tierMeta.label : t('Not started', 'শুরু হয়নি'))}</span>
          </span>
          <span class="heat-bar" aria-hidden="true"><span style="width:${cardPct}%"></span></span>
          <span class="heat-meta">${esc(subject.cards.done)} / ${esc(subject.cards.ready)} ${esc(t('cards done', 'কার্ড শেষ'))}${subject.cards.due > 0 ? ` · ${esc(subject.cards.due)} ${esc(t('due', 'বাকি'))}` : ''}${subject.cards.needsPass > 0 && subject.cards.due === 0 ? ` · ${esc(subject.cards.needsPass)} ${esc(t('needs pass', 'আরেকবার দরকার'))}` : ''}</span>
          <span class="heat-exam">${esc(accuracyText(subject.exam, bn))}${subject.exam.trend && subject.exam.trend.direction !== 'insufficient' ? ` · <span class="trend ${trendClass(subject.exam.trend)}">${subject.exam.trend.direction === 'up' ? '↑' : subject.exam.trend.direction === 'down' ? '↓' : '→'} ${esc(String(subject.exam.trend.deltaPts > 0 ? '+' : '') + subject.exam.trend.deltaPts)} ${esc(t('pts', 'পয়েন্ট'))}</span>` : ''}</span>
          ${extra}
        </a>`;
    }).join('');
    return `<div class="heatmap${compact ? ' heatmap-compact' : ''}" role="list" aria-label="${esc(t('Subject readiness heatmap', 'বিষয়ভিত্তিক প্রস্তুতির হিটম্যাপ'))}">${tiles}</div>`;
  }

  function legendHtml(readiness, bn) {
    const tiers = readiness && readiness.tiers ? readiness.tiers : {};
    const order = readiness && Array.isArray(readiness.tierOrder) ? readiness.tierOrder : [];
    return `
      <ul class="heat-legend" aria-label="${esc(bn ? 'প্রস্তুতির স্তরের নিয়ম' : 'Readiness tier rules')}">
        ${order.map((id) => {
          const tier = tiers[id] || {};
          return `<li><span class="tier-pill tier-${esc(tier.tone)}">${esc(tier.label || id)}</span><span>${esc(tier.summary || '')}</span></li>`;
        }).join('')}
      </ul>`;
  }

  function honestyNote(bn) {
    if (bn) {
      return `
      <p class="readiness-honesty">এই পাতা শুধু আপনার নিজের কার্ড, পুনরালোচনা ও পরীক্ষার প্রচেষ্টা দেখায়। প্রতিটি নির্ভুলতা ও গতির সংখ্যার পাশে নমুনার আকার থাকে; ছোট নমুনাকে প্রাথমিক সংকেত বলা হয়। এটি আপনার ফলাফলের পূর্বাভাস দেয় না বা অন্য প্রার্থীর সঙ্গে তুলনা করে না।</p>`;
    }
    return `
      <p class="readiness-honesty">This page reports only your own cards, reviews and exam attempts. Every accuracy and pace figure shows its sample size; small samples are labelled as early signals. It does not forecast your result or compare you with other candidates.</p>`;
  }

  function subjectReadinessHtml(stats, options = {}) {
    if (!stats) return '';
    const bn = Boolean(options.bn);
    const t = (en, bnText) => (bn ? bnText : en);
    const tone = stats.tierMeta ? stats.tierMeta.tone : 0;
    const showAction = options.showAction !== false;
    const next = stats.nextAction || null;
    return `
      <div class="subject-readiness" data-subject-readiness="${esc(stats.subjectId)}">
        <div class="subject-readiness-head">
          <span class="tier-pill tier-${tone}">${esc(stats.tierMeta ? stats.tierMeta.label : t('Not started', 'শুরু হয়নি'))}</span>
          ${confidenceBadge(stats.confidence, bn)}
        </div>
        <p class="readiness-line"><strong>${esc(t('Exam accuracy:', 'পরীক্ষার নির্ভুলতা:'))}</strong> ${esc(accuracyText(stats.exam, bn))}${stats.exam.attempts > 0 ? esc(bn ? ` (${stats.exam.attempts}টি প্রচেষ্টায়)` : ` across ${stats.exam.attempts} attempt${stats.exam.attempts === 1 ? '' : 's'}`) : ''}</p>
        <p class="readiness-line"><strong>${esc(t('Pace:', 'গতি:'))}</strong> ${esc(paceText(stats.exam, bn))}</p>
        <p class="readiness-line"><strong>${esc(t('Trend:', 'প্রবণতা:'))}</strong> <span class="trend ${trendClass(stats.exam.trend)}">${esc(stats.exam.trend.label)}</span></p>
        <p class="readiness-line"><strong>${esc(t('Cards &amp; reviews:', 'কার্ড ও পুনরালোচনা:'))}</strong> ${esc(stats.cards.done)} / ${esc(stats.cards.ready)} ${esc(t('cards done', 'কার্ড শেষ'))} · ${esc(stats.cards.needsPass)} ${esc(t('need another pass', 'আরেকবার দেখা দরকার'))}${stats.cards.due > 0 ? ` (${esc(stats.cards.due)} ${esc(t('due', 'বাকি'))})` : ''} · ${esc(stats.recalls.reviews)} ${esc(t('review checks', 'পর্যালোচনা যাচাই'))} · ${esc(stats.recalls.drills)} ${esc(t('drills', 'ড্রিল'))}</p>
        ${next && showAction ? `
          <div class="next-action next-action-inline">
            <div class="next-action-body">
              <h3>${esc(t('Next best action', 'পরের সেরা কাজ'))}</h3>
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
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    if (!R || typeof R.buildReadiness !== 'function') {
      return `<section class="panel empty-panel"><h1>${esc(t('Readiness is unavailable.', 'প্রস্তুতি তথ্য এখন পাওয়া যাচ্ছে না।'))}</h1><p class="lede">${esc(t('Reload the cockpit so the readiness module can load.', 'প্রস্তুতির অংশটি লোড করতে ককপিট আবার খুলুন।'))}</p></section>`;
    }
    const readiness = R.buildReadiness(content, state, todayKey);
    const overall = readiness.overall;
    const exam = overall.exam;

    const recentHtml = exam.recent.length ? `
      <ul class="readiness-recent">
        ${exam.recent.slice().reverse().map((row) => `
          <li>
            <a class="attempt-row" href="#/exams/result/${encodeURIComponent(row.attemptId)}">
              <span class="attempt-title"${/[\u0980-\u09FF]/.test(String(row.title || '')) ? ' lang="bn"' : ''}>${esc(row.title)}</span>
              <span class="attempt-meta">${esc(formatDateTime(row.submittedAt, bn))} · ${esc(accuracyText(row, bn))} · ${row.score === null || row.maxScore === null ? '' : `${esc(formatScore(row.score))} / ${esc(row.maxScore)}`}</span>
            </a>
          </li>`).join('')}
      </ul>` : `<p class="empty-inline">${esc(t('No exam attempts yet. Your first result will add accuracy, pace and a trend point here.', 'এখনো কোনো পরীক্ষার প্রচেষ্টা নেই। প্রথম ফলাফল এখানে নির্ভুলতা, গতি ও প্রবণতার একটি বিন্দু যোগ করবে।'))}</p>`;

    const tierChips = readiness.tierOrder
      .filter((id) => overall.tierCounts[id] > 0)
      .map((id) => {
        const tier = readiness.tiers[id] || {};
        return `<span class="pill">${esc(tier.label || id)} · ${esc(overall.tierCounts[id])}</span>`;
      }).join('');

    return `
      <div class="readiness-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Readiness Dashboard', 'প্রস্তুতি ড্যাশবোর্ড'))}</p>
          <h1 class="page-title" id="readiness-heading">${esc(t('What your own work says so far.', 'আপনার নিজের কাজ এখন পর্যন্ত কী বলছে।'))}</h1>
          <p class="lede">${esc(t('A subject heatmap from card progress, review checks and exam attempts, with two or three next best actions. No guesswork scores.', 'কার্ডের অগ্রগতি, পর্যালোচনা যাচাই ও পরীক্ষার প্রচেষ্টা থেকে বিষয়ভিত্তিক হিটম্যাপ, সঙ্গে দুটি বা তিনটি পরের সেরা কাজ। কোনো অনুমানের নম্বর নেই।'))}</p>
        </div>

        ${honestyNote(bn)}

        <section class="panel readiness-actions-panel" aria-labelledby="readiness-actions-heading">
          <p class="kicker">${esc(t('Next best actions', 'পরের সেরা কাজ'))}</p>
          <h2 id="readiness-actions-heading">${esc(t('Do this next', 'এরপর এটি করুন'))}</h2>
          ${actionsHtml(readiness.actions, 'readiness-actions-heading', bn)}
        </section>

        <section class="readiness-overall" aria-label="${esc(t('Overall readiness at a glance', 'এক নজরে সামগ্রিক প্রস্তুতি'))}">
          <div class="plan-stat">
            <span class="plan-stat-label">${esc(t('Cards done', 'কার্ড শেষ'))}</span>
            <strong>${esc(overall.cards.done)} / ${esc(overall.cards.ready)}</strong>
            <small>${esc(overall.cards.solid)} ${esc(t('solid', 'স্থির'))} · ${esc(overall.cards.needsPass)} ${esc(t('need another pass', 'আরেকবার দেখা দরকার'))} · ${esc(overall.cards.due)} ${esc(t('due', 'বাকি'))}</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">${esc(t('Exam accuracy', 'পরীক্ষার নির্ভুলতা'))}</span>
            <strong>${exam.accuracyPct === null ? '—' : `${esc(exam.accuracyPct)}%`}</strong>
            <small>${esc(accuracyText(exam, bn))}${exam.attempts > 0 ? ` · ${esc(exam.attempts)} ${esc(t(`attempt${exam.attempts === 1 ? '' : 's'}`, 'প্রচেষ্টা'))}` : ''}</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">${esc(t('Pace', 'গতি'))}</span>
            <strong>${exam.answered >= 5 && exam.paceSecPerAnswered !== null ? `${esc(exam.paceSecPerAnswered)} ${esc(t('s', 'সে.'))}` : '—'}</strong>
            <small>${esc(paceText(exam, bn))}</small>
          </div>
          <div class="plan-stat">
            <span class="plan-stat-label">${esc(t('Review checks', 'পর্যালোচনা যাচাই'))}</span>
            <strong>${esc(overall.recalls.reviews)}</strong>
            <small>${esc(overall.recalls.solid)} ${esc(t('solid', 'স্থির'))} · ${esc(overall.recalls.shaky)} ${esc(t('shaky', 'অনিশ্চিত'))} · ${esc(overall.recalls.drills)} ${esc(t('drills', 'ড্রিল'))}</small>
          </div>
        </section>

        <section class="panel readiness-sample-panel">
          <p class="kicker">${esc(t('How much evidence is behind this', 'এর পেছনে কতটুকু প্রমাণ আছে'))}</p>
          <p class="readiness-sample-line">${confidenceBadge(overall.confidence, bn)}</p>
          <p class="readiness-line"><strong>${esc(t('Score trend:', 'নম্বরের প্রবণতা:'))}</strong> <span class="trend ${trendClass(exam.trend)}">${esc(exam.trend.label)}</span></p>
          <p class="readiness-line"><strong>${esc(t('Last Full Mock:', 'শেষ পূর্ণ মক:'))}</strong> ${exam.lastFull ? `${esc(formatScore(exam.lastFull.score))} / ${esc(exam.lastFull.maxScore)} · ${esc(formatDateTime(exam.lastFull.submittedAt, bn))}` : esc(t('Not attempted yet', 'এখনো দেওয়া হয়নি'))}</p>
          ${tierChips ? `<div class="meta-row readiness-tier-chips">${tierChips}</div>` : ''}
        </section>

        <section class="readiness-heatmap-section" aria-labelledby="heatmap-heading">
          <div class="lesson-head">
            <h2 id="heatmap-heading" class="section-label">${esc(t('Subject heatmap', 'বিষয়ভিত্তিক হিটম্যাপ'))}</h2>
            <span class="section-note">${esc(t('Tap a subject to open its command centre', 'কমান্ড সেন্টার খুলতে বিষয়ে ট্যাপ করুন'))}</span>
          </div>
          ${heatmapHtml(readiness, { bn })}
          <div class="panel readiness-legend-panel">
            <h3>${esc(t('What the colours mean', 'রঙগুলোর অর্থ'))}</h3>
            ${legendHtml(readiness, bn)}
          </div>
        </section>

        <section class="panel readiness-recent-panel" aria-labelledby="readiness-recent-heading">
          <h2 id="readiness-recent-heading">${esc(t('Recent exam attempts', 'সাম্প্রতিক পরীক্ষার প্রচেষ্টা'))}</h2>
          ${recentHtml}
          <p class="readiness-line"><a class="inline-link" href="#/exams">${esc(t('Open Exam Hall →', 'পরীক্ষা হল খুলুন →'))}</a> <a class="inline-link" href="#/exams/mistakes">${esc(t('Mistake Book →', 'ভুলের খাতা →'))}</a></p>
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
