(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;
  const BANGLA_SUBJECTS = new Set(['bangla', 'bangladesh', 'international', 'geography', 'math']);

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function langFor(value) {
    return looksBangla(value) ? ' lang="bn"' : '';
  }

  function subjectFor(content, card) {
    return (content.subjectsById && content.subjectsById[card.subjectId]) || {};
  }

  function topicFor(content, card) {
    return (content.topics || []).find((topic) => topic.id === card.topicId) || {};
  }

  function formatDay(dayKey) {
    try {
      const [year, month, day] = dayKey.split('-').map(Number);
      return new Intl.DateTimeFormat(undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      }).format(new Date(year, month - 1, day));
    } catch (_error) {
      return dayKey;
    }
  }

  function sourceLabel(example) {
    if (example.sourceType === 'actual-bcs') return `Actual BCS (${example.sourceYear})`;
    if (example.sourceType === 'recalled-bcs') return `Recalled BCS (${example.sourceYear})`;
    return 'BCS-style practice question';
  }

  function quoteExamples(escapedText) {
    return escapedText.replace(/‘[^‘’]{1,120}’|“[^“”]{1,160}”/g, '<span class="point-example">$&</span>');
  }

  function formatPointText(text) {
    const raw = String(text == null ? '' : text);
    const colon = raw.indexOf(':');
    let lead = '';
    let body = raw;
    if (colon > 0) {
      const prefix = raw.slice(0, colon);
      const letterCount = (prefix.match(/\p{L}/gu) || []).length;
      const digitFlanked = /\p{Nd}/u.test(raw[colon - 1] || '') && /\p{Nd}/u.test(raw[colon + 1] || '');
      const openParens = (prefix.match(/\(/g) || []).length;
      const closeParens = (prefix.match(/\)/g) || []).length;
      if (
        prefix.length >= 2 &&
        prefix.length <= 64 &&
        !/[.।?!]/.test(prefix) &&
        !/^[‘“'"]/.test(prefix) &&
        letterCount >= 2 &&
        !digitFlanked &&
        openParens <= closeParens
      ) {
        lead = prefix;
        body = raw.slice(colon + 1);
      }
    }
    if (lead) {
      return `<strong class="point-lead">${esc(lead)}</strong>:${quoteExamples(esc(body))}`;
    }
    return quoteExamples(esc(raw));
  }

  function stripHtml(block) {
    const steps = (block.steps || []).map((step) => `
          <li class="strip-step">
            <span class="strip-step-label">${esc(step.label)}</span>
            ${step.example ? `<span class="strip-step-example">${esc(step.example)}</span>` : ''}
          </li>`).join('');
    const exampleHtml = block.example
      ? `<p class="strip-example"><span class="strip-caption">Full example</span>${esc(block.example)}</p>`
      : '';
    let contrastHtml = '';
    if (block.contrast) {
      const contrast = block.contrast;
      contrastHtml = `
        <div class="strip-contrast">
          <span class="strip-good"><span aria-hidden="true">✓</span><span class="sr-only">Correct: </span>${esc(contrast.good)}</span>
          <span class="strip-bad"><span aria-hidden="true">✗</span><span class="sr-only">Incorrect: </span>${esc(contrast.bad)}</span>
          ${contrast.note ? `<span class="strip-note">${esc(contrast.note)}</span>` : ''}
        </div>`;
    }
    return `
      <div class="rule-strip">
        <h4 class="strip-title">${esc(block.title)}</h4>
        <ol class="strip-steps">${steps}
        </ol>${exampleHtml}${contrastHtml}
      </div>`;
  }

  function questionBlock(question, { kicker, keyPrefix, index }) {
    const options = optionList(question.options);
    const answerIndex = question.answer;
    const answerLetter = 'ABCD'[answerIndex] || '?';
    const answerText = question.options[answerIndex] || '';
    const headingId = `${keyPrefix}-heading-${index}`;
    return `
      <section class="example-box question-block" aria-labelledby="${esc(headingId)}" data-question-key="${esc(keyPrefix)}:${index}" data-answer-index="${answerIndex}">
        <p class="kicker">${esc(kicker)}</p>
        <h3 class="question-title" id="${esc(headingId)}">Question ${index + 1}</h3>
        <p class="question">${esc(question.q)}</p>
        <ol class="options">${options}</ol>
        <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
        <details class="reveal">
          <summary>Show answer and explanation</summary>
          <div class="answer">
            <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
            <p>${esc(question.explanation)}</p>
            <p class="source">${esc(sourceLabel(question))}</p>
          </div>
        </details>
      </section>`;
  }

  function clusteredLesson(card, langAttr, patternHtml) {
    const clusters = card.clusters;
    const clusterHtml = clusters.map((cluster, index) => `
      <section class="cluster-card" aria-labelledby="cluster-${esc(card.id)}-${index}"${langAttr}>
        <p class="cluster-kicker">Cluster ${index + 1} of ${clusters.length} <span aria-hidden="true">·</span> ~${esc(cluster.minutes)} min</p>
        <h3 id="cluster-${esc(card.id)}-${index}">${esc(cluster.title)}</h3>
        <ul class="cluster-points">
          ${cluster.points.map((point) => (
            typeof point === 'string'
              ? `<li>${formatPointText(point)}</li>`
              : `<li class="cluster-point-strip">${stripHtml(point)}</li>`
          )).join('')}
        </ul>
        <div class="cluster-check">
          <p class="cluster-check-label">Quick check</p>
          <p class="question">${esc(cluster.check.prompt)}</p>
          <details class="reveal">
            <summary>Show quick answer</summary>
            <div class="answer"><p>${esc(cluster.check.answer)}</p></div>
          </details>
        </div>
      </section>`).join('');

    const drillHtml = card.drill.map((question, index) => questionBlock(question, {
      kicker: `Exam drill · ${index + 1} of ${card.drill.length}`,
      keyPrefix: `card:${card.id}`,
      index
    })).join('');

    const recallHtml = card.recalls.map((recall, index) => `
      <div class="recall-item">
        <p class="recall-prompt"><span class="recall-number">${index + 1}.</span> ${esc(recall.prompt)}</p>
        <details class="reveal">
          <summary>Show recall answer</summary>
          <div class="answer"><p>${esc(recall.answer)}</p></div>
        </details>
      </div>`).join('');

    return `
      <section class="lesson-section clustered-lesson" aria-labelledby="clusters-heading">
        <div class="lesson-head">
          <h2 id="clusters-heading">Learning clusters</h2>
          <span class="lesson-time">${clusters.length} clusters · about ${esc(card.minutes)} min total</span>
        </div>
        <div class="cluster-list">${clusterHtml}</div>
      </section>

      ${patternHtml}

      <section class="drill-section" aria-labelledby="drill-heading">
        <div class="lesson-head">
          <h2 id="drill-heading">Exam drill</h2>
          <span class="lesson-time">${card.drill.length} questions</span>
        </div>
        <div class="question-list">${drillHtml}</div>
      </section>

      <section class="recall-box final-recall" aria-labelledby="final-recall-heading">
        <div class="lesson-head">
          <h2 id="final-recall-heading">Final recall</h2>
          <span class="lesson-time">${card.recalls.length} prompts</span>
        </div>
        ${recallHtml}
      </section>`;
  }

  function renderEnrichment(enrichment, { kind = 'card', id = '', langAttr = '' } = {}) {
    if (!enrichment || typeof enrichment !== 'object') return '';
    const facts = Array.isArray(enrichment.keyFacts)
      ? enrichment.keyFacts.filter((fact) => typeof fact === 'string' && fact.trim())
      : [];
    const examples = Array.isArray(enrichment.examples)
      ? enrichment.examples.filter((example) => example && Array.isArray(example.options))
      : [];
    if (!facts.length && !enrichment.trap && !enrichment.mnemonic && !examples.length) return '';
    const kindLabel = kind === 'pattern' ? 'pattern' : 'card';
    const subCopy = kind === 'pattern'
      ? 'Extra traps, takeaways and practice · optional, adds no study time'
      : 'Extra facts, traps and practice · not required for the 15-minute card';
    const factsHtml = facts.length
      ? `<ul class="enrichment-facts">${facts.map((fact) => `<li>${esc(fact)}</li>`).join('')}</ul>`
      : '';
    const trapHtml = typeof enrichment.trap === 'string' && enrichment.trap.trim()
      ? `<section class="enrichment-section enrichment-trap" aria-label="Common trap">
            <h3>Common trap</h3>
            <p>${esc(enrichment.trap)}</p>
          </section>`
      : '';
    const mnemonicHtml = typeof enrichment.mnemonic === 'string' && enrichment.mnemonic.trim()
      ? `<section class="enrichment-section enrichment-mnemonic" aria-label="Mnemonic">
            <h3>Mnemonic</h3>
            <p>${esc(enrichment.mnemonic)}</p>
          </section>`
      : '';
    const examplesHtml = examples.map((example, index) => {
      const answerIndex = Number.isInteger(example.answer) ? example.answer : -1;
      const answerLetter = 'ABCD'[answerIndex] || '?';
      const answerText = example.options[answerIndex] || '';
      return `
        <article class="enrichment-example" data-question-key="enrichment:${esc(kind)}:${esc(id)}:${index}" data-answer-index="${answerIndex}">
          <p class="enrichment-example-kicker">Extra practice ${index + 1}</p>
          <p class="question">${esc(example.q || '')}</p>
          <ol class="options">${optionList(example.options)}</ol>
          <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
          <details class="reveal">
            <summary>Show answer and explanation</summary>
            <div class="answer">
              <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
              <p>${esc(example.explanation || '')}</p>
              <p class="source">BCS-style practice question</p>
            </div>
          </details>
        </article>`;
    }).join('');
    return `
      <details class="go-deeper" data-role="go-deeper" data-enrichment-kind="${esc(kindLabel)}" data-enrichment-id="${esc(id)}"${langAttr}>
        <summary>
          <span class="go-deeper-title">Go deeper <span class="go-deeper-optional">optional</span></span>
          <span class="go-deeper-sub">${esc(subCopy)}</span>
        </summary>
        <div class="go-deeper-body">
          ${factsHtml ? `<section class="enrichment-section" aria-label="Key facts">
            <h3>Key facts</h3>
            ${factsHtml}
          </section>` : ''}
          ${trapHtml}
          ${mnemonicHtml}
          ${examplesHtml ? `<section class="enrichment-section enrichment-practice" aria-label="Extra practice">
            <h3>Extra practice</h3>
            ${examplesHtml}
          </section>` : ''}
        </div>
      </details>`;
  }

  V.renderEnrichment = renderEnrichment;

  function itemHref(item) {
    if (item.kind === 'drill') return '#/drill';
    return `#/card/${encodeURIComponent(item.cardId)}`;
  }

  function optionList(options) {
    return (options || []).map((option, index) => `
      <li>
        <button type="button" class="option-choice" data-action="choose-option" data-option-index="${index}" aria-pressed="false">
          <span class="opt-letter">${'ABCD'[index] || '?'}</span>
          <span class="opt-text">${esc(option)}</span>
          <span class="option-flag" aria-hidden="true"></span>
        </button>
      </li>`).join('');
  }

  function itemInfo(content, item) {
    if (item.kind === 'drill') {
      return {
        kind: 'drill',
        kicker: 'Mixed drill',
        title: 'Mixed drill',
        subject: 'Across subjects',
        time: '15–20 min',
        band: '',
        why: 'Eight quick questions from cards you have already met. Mark each Got it or Missed, then see the explanation.',
        href: '#/drill',
        cta: 'Start mixed drill'
      };
    }

    const card = (content.cardsById && content.cardsById[item.cardId]) || {};
    const subject = subjectFor(content, card);
    const topic = topicFor(content, card);
    if (item.kind === 'review') {
      return {
        kind: 'review',
        kicker: 'Review',
        title: card.title || 'Review card',
        subject: subject.title || 'Review',
        topic: topic.title || '',
        time: '10 min',
        band: card.band || '',
        why: card.why || 'A quick revisit of a card that needs another pass.',
        href: itemHref(item),
        cta: 'Start 10-minute review'
      };
    }

    return {
      kind: 'new',
      kicker: 'New card',
      title: card.title || 'Card',
      subject: subject.title || '',
      topic: topic.title || '',
      time: `${card.minutes || 15} min`,
      band: card.band || '',
      why: card.why || '',
      href: itemHref(item),
      cta: `Start ${card.minutes || 15}-minute card`
    };
  }

  function compactItem(content, item) {
    const info = itemInfo(content, item);
    return `
      <a class="queue-item" href="${esc(info.href)}">
        <span class="queue-item-main">
          <span class="queue-item-kicker">${esc(info.kicker)}</span>
          <span class="queue-item-title">${esc(info.title)}</span>
        </span>
        <span class="queue-item-time">${esc(info.time)}</span>
      </a>`;
  }

  function emptyState(ctx) {
    const { summary, state, todayKey } = ctx;
    const counts = Core.getCompletionCounts(state, todayKey);
    let title = 'Nothing is due right now.';
    let body = 'You are caught up. Rest is allowed. The Full Map is there if you want to look ahead.';

    if (summary.cardsReadyTotal === 0) {
      title = 'No ready cards yet.';
      body = 'The first cards are still being written. Check the Full Map to see the syllabus map.';
    } else if (counts.doneToday >= summary.capacity) {
      title = 'Today is done.';
      body = 'You have finished today’s cards. Everything else can wait; optional extra study is in the Full Map.';
    } else if (summary.phase === 'final-sprint') {
      title = 'Final Sprint review is complete for now.';
      body = 'Every completed card has already been touched today. Come back tomorrow for a fresh review set.';
    }

    return `
      <section class="panel empty-panel">
        <p class="kicker">Today</p>
        <h1>${esc(title)}</h1>
        <p class="lede">${esc(body)}</p>
        <a class="btn btn-secondary" href="#/map">Open the Full Map</a>
      </section>`;
  }

  V.today = function (ctx) {
    const { content, state, summary, todayKey } = ctx;
    const queue = Core.buildTodayQueue(content, state, todayKey);
    const counts = Core.getCompletionCounts(state, todayKey);
    const dueCount = Core.getDueReviewCardIds(content, state, todayKey).length;
    const primary = queue.items[0];
    const historyEmpty = !state.history || state.history.length === 0;
    const donePercent = summary.cardsReadyTotal > 0
      ? Math.round((summary.cardsDone / summary.cardsReadyTotal) * 100)
      : 0;

    const intro = historyEmpty ? `
      <section class="intro-panel" aria-label="How this works">
        <strong>How this works</strong>
        <p>One card takes 15–20 minutes. Finish one and you are done for today unless you choose more. Everything else can wait.</p>
      </section>` : '';

    const hero = primary ? (() => {
      const info = itemInfo(content, primary);
      const meta = [];
      if (info.band) meta.push(`<span class="pill band-${esc(info.band.toLowerCase())}">${esc(info.band)}</span>`);
      meta.push(`<span class="pill">${esc(info.time)}</span>`);
      return `
        <section class="hero-card" aria-labelledby="today-card-title">
          <div class="hero-topline">
            <p class="kicker">${esc(info.kicker)}</p>
            <span class="hero-count">${esc(info.subject)}</span>
          </div>
          <h1 id="today-card-title"${langFor(info.title)}>${esc(info.title)}</h1>
          <div class="meta-row">${meta.join('')}</div>
          <p class="lede">${esc(info.why)}</p>
          <div class="hero-action">
            <a class="btn btn-primary" href="${esc(info.href)}">${esc(info.cta)}</a>
          </div>
        </section>`;
    })() : '';

    const moreItems = queue.items.slice(1, 3);
    const more = primary && moreItems.length > 0 ? `
      <div class="more-wrap">
        <button type="button" class="btn btn-quiet" data-action="toggle-more" aria-expanded="false" aria-controls="more-cards">I have more in me</button>
        <div id="more-cards" class="more-list" hidden>
          ${moreItems.map((item) => compactItem(content, item)).join('')}
        </div>
      </div>` : '';

    const progress = `
      <section class="progress-panel" aria-label="Progress">
        <div class="progress-head">
          <span>${summary.cardsDone} of ${summary.cardsReadyTotal} ready cards done</span>
          <span>${donePercent}%</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${donePercent}" aria-label="Ready card progress">
          <span style="width:${donePercent}%"></span>
        </div>
      </section>`;

    const stats = `
      <section class="stats-grid" aria-label="Today at a glance">
        <div class="stat-card"><span>Done today</span><strong>${counts.doneToday} / ${summary.capacity}</strong></div>
        <div class="stat-card"><span>Last 7 days</span><strong>${counts.last7Days}</strong></div>
        <div class="stat-card"><span>Due reviews</span><strong>${esc(String(dueCount))}</strong></div>
      </section>`;

    const bits = V.recallBits;
    const recallApi = root.BCSRecall || (Core && Core.Recall);
    let optionalRecall = '';
    if (bits && recallApi && typeof recallApi.getRecallStats === 'function') {
      const recallStats = recallApi.getRecallStats(content, state, todayKey);
      const dueCopy = recallStats.due > 0
        ? `${recallStats.due} flashcard${recallStats.due === 1 ? ' is' : 's are'} due for a quick recall.`
        : 'Short flashcards from the quick checks and final recalls inside your cards.';
      optionalRecall = `
        <section class="panel today-recall-optional" aria-labelledby="today-recall-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">Optional · not counted in Today</p>
              <h2 id="today-recall-heading">Recall Gym</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/recall">Open Recall Gym</a>
          </div>
          <p class="recall-optional-copy">${esc(dueCopy)} It never changes your daily capacity or adds items to Today’s queue.</p>
        </section>`;
    }

    return `
      <div class="today-view">
        <div class="view-heading">
          <p class="eyebrow">${esc(formatDay(todayKey))}</p>
          <h1 class="page-title">One card is enough for today.</h1>
        </div>
        ${intro}
        ${primary ? hero : emptyState(ctx)}
        ${more}
        ${progress}
        ${stats}
        ${optionalRecall}
      </div>`;
  };

  V.card = function (ctx) {
    const { content, state, params } = ctx;
    const card = content.cardsById && content.cardsById[params.id];
    if (!card) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">Card not found</p>
          <h1>That card is not on the map.</h1>
          <p class="lede">The link may be mistyped. Head back to Today and start from there.</p>
          <a class="btn btn-secondary" href="#/today">Back to Today</a>
        </section>`;
    }

    const subject = subjectFor(content, card);
    const topic = topicFor(content, card);
    const pattern = (content.patternsById && content.patternsById[card.patternId]) || {};
    const started = Boolean(state.progress && state.progress[card.id]);
    const isBangla = BANGLA_SUBJECTS.has(card.subjectId);
    const langAttr = isBangla ? ' lang="bn"' : '';

    if (card.ready !== true) {
      return `
        <div class="card-view">
          <a class="back-link" href="#/today">← Today</a>
          <article class="panel empty-panel"${langAttr}>
            <p class="kicker">${esc(subject.title || 'Card')} · ${esc(topic.title || '')}</p>
            <h1>${esc(card.title)}</h1>
            <p class="pill">In writing</p>
            <p class="lede">This card is still being written. It is on the map, but it is not ready to study yet and will not be scheduled.</p>
            <a class="btn btn-secondary" href="#/today">Back to Today</a>
          </article>
        </div>`;
    }

    const clustered = Array.isArray(card.clusters) && card.clusters.length > 0;
    const example = Core.getCardExample(card);
    const options = !clustered && example ? optionList(example.options) : '';
    const answerIndex = example ? example.answer : -1;
    const answerLetter = 'ABCD'[answerIndex] || '?';
    const answerText = example ? (example.options[answerIndex] || '') : '';
    const action = started ? 'finish-review' : 'finish-new';
    const solidLabel = started ? 'Review done — solid' : 'Done — felt solid';
    const shakyLabel = started ? 'Still shaky' : 'Done — need another pass';
    const bits = V.recallBits;
    const bookmarked = typeof Core.isBookmarked === 'function' ? Core.isBookmarked(state, 'cards', card.id) : false;
    const cardNote = typeof Core.getNote === 'function' ? Core.getNote(state, `card:${card.id}`) : null;
    const cardTools = bits ? `
      <div class="card-tools">
        ${bits.bookmarkButton('cards', card.id, bookmarked, card.title)}
        <a class="inline-link" href="#/recall">Recall Gym &amp; notes →</a>
      </div>` : '';
    const cardNoteHtml = bits ? `
      <section class="card-note" aria-label="Personal note">
        ${bits.noteEditor(`card:${card.id}`, cardNote)}
      </section>` : '';

    const patternHtml = `
      <section class="pattern-box" aria-labelledby="pattern-heading">
        <h2 id="pattern-heading">How BCS asks it</h2>
        <p>${esc(pattern.howAsked || '')}</p>
        ${pattern.trap ? `<p class="trap"><strong>Trap:</strong> ${esc(pattern.trap)}</p>` : ''}
      </section>`;

    const goDeeperHtml = renderEnrichment(card.enrichment, { kind: 'card', id: card.id, langAttr });

    const legacyLesson = `
      <section class="lesson-section" aria-labelledby="learn-heading">
        <h2 id="learn-heading">Learn</h2>
        <ul class="learn-list">
          ${(card.learn || []).map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      ${patternHtml}

      <section class="example-box" aria-labelledby="example-heading" data-question-key="card:${esc(card.id)}" data-answer-index="${answerIndex}">
        <h2 id="example-heading">Worked example</h2>
        <p class="question">${esc(example ? example.q : '')}</p>
        <ol class="options">${options}</ol>
        <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
        <details class="reveal">
          <summary>Show answer and explanation</summary>
          <div class="answer">
            <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
            <p>${esc(example ? example.explanation : '')}</p>
            <p class="source">${esc(example ? sourceLabel(example) : '')}</p>
          </div>
        </details>
      </section>

      <section class="recall-box" aria-labelledby="recall-heading">
        <h2 id="recall-heading">60-second recall</h2>
        <p>${esc(card.recall ? card.recall.prompt : '')}</p>
        <details class="reveal">
          <summary>Show recall answer</summary>
          <div class="answer"><p>${esc(card.recall ? card.recall.answer : '')}</p></div>
        </details>
      </section>`;

    return `
      <div class="card-view">
        <a class="back-link" href="#/today">← Today</a>
        <article class="card-sheet${isBangla ? ' bn' : ''}"${langAttr}>
          <header class="card-head">
            <p class="kicker">${started ? 'Review' : 'Card'} · ${esc(subject.title || '')}</p>
            <h1>${esc(card.title)}</h1>
            <p class="card-topic">${esc(topic.title || '')}</p>
            <div class="meta-row">
              <span class="pill band-${esc((card.band || '').toLowerCase())}">${esc(card.band || '')}</span>
              <span class="pill">${esc(card.minutes)} min</span>
              ${clustered ? `<span class="pill pill-soft">${card.clusters.length} clusters</span>` : ''}
              ${started ? '<span class="pill pill-soft">Already started</span>' : ''}
            </div>
          </header>

          <p class="lede">${esc(card.why || '')}</p>

          ${cardTools}

          ${clustered ? clusteredLesson(card, langAttr, patternHtml) : legacyLesson}

          ${goDeeperHtml}

          ${cardNoteHtml}

          <footer class="finish card-action-bar">
            <a class="btn btn-quiet action-back" href="#/today" aria-label="Back to Today">←</a>
            <div class="card-action-buttons">
              <button type="button" class="btn btn-primary" data-action="${action}" data-card-id="${esc(card.id)}" data-result="solid">${esc(solidLabel)}</button>
              <button type="button" class="btn btn-quiet" data-action="${action}" data-card-id="${esc(card.id)}" data-result="shaky">${esc(shakyLabel)}</button>
            </div>
          </footer>
        </article>
      </div>`;
  };

  V.drill = function (ctx) {
    const { content, state, todayKey } = ctx;
    const ids = Core.selectDrillCardIds(content, state, todayKey, 8);
    if (ids.length < 2) {
      return `
        <div class="drill-view">
          <a class="back-link" href="#/today">← Today</a>
          <section class="panel empty-panel">
            <p class="kicker">Mixed drill</p>
            <h1>A mixed drill needs at least two completed cards.</h1>
            <p class="lede">Finish a couple of cards first, then come back in the Final Sprint window. One card is still enough for today.</p>
            <a class="btn btn-secondary" href="#/today">Back to Today</a>
          </section>
        </div>`;
    }

    const cards = ids.map((id) => content.cardsById[id]).filter(Boolean);
    const questions = cards.map((card, index) => {
      const subject = subjectFor(content, card);
      const example = Core.getCardExample(card) || { q: '', options: [], answer: -1, explanation: '', sourceType: 'bcs-style' };
      const options = optionList(example.options);
      const answerIndex = example.answer;
      const answerLetter = 'ABCD'[answerIndex] || '?';
      const answerText = example.options[answerIndex] || '';
      return `
        <article class="pattern-example drill-question" data-card-id="${esc(card.id)}" data-question-key="drill:${esc(card.id)}" data-answer-index="${answerIndex}">
          <header class="pattern-example-head">
            <p class="kicker">Question ${index + 1} of ${cards.length} · ${esc(subject.title || '')}</p>
          </header>
          <p class="question">${esc(example.q)}</p>
          <ol class="options">${options}</ol>
          <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
          <details class="reveal">
            <summary>Show answer and explanation</summary>
            <div class="answer">
              <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
              <p>${esc(example.explanation)}</p>
              <p class="source">${esc(sourceLabel(example))}</p>
            </div>
          </details>
          <fieldset class="drill-mark">
            <legend>Did you get it?</legend>
            <label class="drill-choice"><input type="radio" name="result-${esc(card.id)}" value="correct"> Got it</label>
            <label class="drill-choice"><input type="radio" name="result-${esc(card.id)}" value="missed"> Missed</label>
          </fieldset>
        </article>`;
    }).join('');

    return `
      <div class="drill-view">
        <a class="back-link" href="#/today">← Today</a>
        <div class="view-heading">
          <p class="kicker">Final Sprint · Mixed drill</p>
          <h1 class="page-title">${cards.length} quick questions, one sitting.</h1>
          <p class="lede">Answer first, then open each explanation. Mark each question Got it or Missed; Finish drill counts as today’s one card.</p>
        </div>
        <form id="drill-form" class="drill-form" data-role="drill-form">
          ${questions}
          <div class="drill-submit">
            <button type="submit" class="btn btn-primary">Finish drill</button>
            <a class="btn btn-quiet" href="#/today">Cancel</a>
          </div>
        </form>
      </div>`;
  };
})(window);
