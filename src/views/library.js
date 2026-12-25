(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  const OFFICIAL_ORDER = [
    'bangla', 'english', 'bangladesh', 'international', 'geography',
    'science', 'ict', 'math', 'mental', 'ethics'
  ];
  const BANGLA_MEDIUM_SUBJECTS = new Set(['bangla', 'bangladesh', 'international', 'geography', 'math']);

  function subjectFor(content, card) {
    return (content.subjectsById && content.subjectsById[card.subjectId]) || {};
  }

  function topicFor(content, card) {
    return (content.topics || []).find((topic) => topic.id === card.topicId) || {};
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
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

  function bandRank(a, b) {
    const order = { P0: 0, P1: 1, P2: 2, P3: 3 };
    const ba = a.band in order ? order[a.band] : 9;
    const bb = b.band in order ? order[b.band] : 9;
    return ba - bb || (a.priorityRank || 0) - (b.priorityRank || 0);
  }

  function statusOf(card, state) {
    if (card.ready !== true) return { key: 'writing', label: 'In writing' };
    const progress = state.progress && state.progress[card.id];
    if (!progress) return { key: 'not-started', label: 'Not started' };
    if (progress.status === 'done-solid') return { key: 'solid', label: 'Done — solid' };
    if (progress.status === 'done-needs-pass') return { key: 'needs-pass', label: 'Needs another pass' };
    return { key: 'not-started', label: 'Not started' };
  }

  function mapUrl(q, sort) {
    const params = [];
    if (q) params.push(`q=${encodeURIComponent(q)}`);
    if (sort === 'official') params.push('sort=official');
    return `#/map${params.length ? `?${params.join('&')}` : ''}`;
  }

  function progressBar(done, total) {
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    return `
      <div class="progress progress-small" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="${done} of ${total} ready cards done">
        <span style="width:${percent}%"></span>
      </div>`;
  }

  function statusPill(status) {
    return `<span class="status-pill status-${esc(status.key)}">${esc(status.label)}</span>`;
  }

  function cardRow(content, state, card, { showContext = false } = {}) {
    const status = statusOf(card, state);
    const meta = `${esc(card.band || '')} · ${esc(card.minutes || 15)} min · ${esc(status.label)}`;
    let context = '';
    if (showContext) {
      const subject = subjectFor(content, card);
      const topic = topicFor(content, card);
      context = `<span class="map-card-context">${esc(subject.title || '')}${topic.title ? ` · ${esc(topic.title)}` : ''}</span>`;
    }
    const inner = `
      <span class="map-card-title"${looksBangla(card.title) ? ' lang="bn"' : ''}>${esc(card.title)}</span>
      <span class="map-card-meta">${meta}</span>
      ${context}`;

    if (card.ready === true) {
      return `<a class="map-card status-${esc(status.key)}" href="#/card/${encodeURIComponent(card.id)}">${inner}</a>`;
    }
    return `<div class="map-card is-writing status-writing">${inner}</div>`;
  }

  function cardChip(content, state, card) {
    const status = statusOf(card, state);
    const title = `<span class="chip-title"${looksBangla(card.title) ? ' lang="bn"' : ''}>${esc(card.title)}</span>`;
    const label = `<span class="chip-status">${esc(status.label)}</span>`;
    if (card.ready === true) {
      return `<a class="map-chip status-${esc(status.key)}" href="#/card/${encodeURIComponent(card.id)}">${title}${label}</a>`;
    }
    return `<span class="map-chip is-writing status-writing">${title}${label}</span>`;
  }

  function mapHeader(ctx, q, sort) {
    const { content, summary } = ctx;
    const clear = q ? `<a class="btn btn-quiet btn-small" href="${esc(mapUrl('', sort))}">Clear</a>` : '';
    const sortLink = (value, label) => {
      const active = sort === value;
      return `<a class="toggle-link${active ? ' is-active' : ''}" href="${esc(mapUrl(q, value))}"${active ? ' aria-current="true"' : ''}>${label}</a>`;
    };
    return `
      <div class="view-heading map-heading">
        <div>
          <p class="kicker">Full Map</p>
          <h1 class="page-title">The whole syllabus, on your terms.</h1>
          <p class="lede">Everything is mapped. Open a subject when you want to look ahead; Today still offers only your next card.</p>
        </div>
        <div class="map-summary">
          <strong>${summary.cardsDone} of ${summary.cardsReadyTotal} ready cards done</strong>
          ${summary.cardsInWriting > 0 ? `<span>${summary.cardsInWriting} in writing</span>` : '<span>All cards ready</span>'}
          <a class="inline-link" href="#/coverage">Official coverage map →</a>
        </div>
      </div>

      <section class="map-tools" aria-label="Map search and sorting">
        <form class="search-form" data-role="map-search" role="search">
          <label class="sr-only" for="map-q">Search cards</label>
          <input id="map-q" name="q" type="search" value="${esc(q)}" placeholder="Search a subject, topic or card — English or বাংলা" autocomplete="off">
          <input type="hidden" name="sort" value="${esc(sort)}">
          <button class="btn btn-secondary" type="submit">Search</button>
          ${clear}
        </form>
        <div class="sort-row" aria-label="Map order">
          <span>Show in</span>
          <div class="toggle-group">
            ${sortLink('priority', 'Priority order')}
            ${sortLink('official', 'Official order')}
          </div>
        </div>
      </section>`;
  }

  function searchResults(ctx, q) {
    const { content, state } = ctx;
    const matches = Core.searchCards(content, q);
    if (matches.length === 0) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">Search</p>
          <h1>Nothing found for “${esc(q)}”.</h1>
          <p class="lede">Try a shorter English or Bangla word, such as “sandhi”, “clause” or “সন্ধি”.</p>
          <a class="btn btn-secondary" href="${esc(mapUrl('', 'priority'))}">Show all subjects</a>
        </section>`;
    }
    return `
      <section class="search-results" aria-label="Search results">
        <div class="results-head">
          <h2>${matches.length} result${matches.length === 1 ? '' : 's'} for “${esc(q)}”</h2>
          <span>Priority order</span>
        </div>
        <div class="map-card-list">
          ${matches.map((card) => cardRow(content, state, card, { showContext: true })).join('')}
        </div>
      </section>`;
  }

  function subjectSection(ctx, row, index) {
    const { content, state } = ctx;
    const chapters = (content.chapters || [])
      .filter((chapter) => chapter.subjectId === row.subjectId)
      .map((chapter) => {
        const topics = (content.topics || [])
          .filter((topic) => topic.chapterId === chapter.id)
          .sort((a, b) => {
            const aFirst = (content.cards || []).filter((c) => c.topicId === a.id).sort(bandRank)[0];
            const bFirst = (content.cards || []).filter((c) => c.topicId === b.id).sort(bandRank)[0];
            if (!aFirst || !bFirst) return 0;
            return bandRank(aFirst, bFirst);
          })
          .map((topic) => {
            const cards = (content.cards || [])
              .filter((card) => card.topicId === topic.id)
              .sort(bandRank);
            return `
              <div class="map-topic">
                <div class="map-topic-head">
                  <h4>${esc(topic.title)}</h4>
                  <p>${esc(topic.overview)}</p>
                </div>
                <div class="map-card-list">${cards.map((card) => cardRow(content, state, card)).join('')}</div>
              </div>`;
          }).join('');
        return `
          <section class="map-chapter">
            <h3>${esc(chapter.title)}</h3>
            ${topics}
          </section>`;
      }).join('');

    const open = index === 0 ? ' open' : '';
    return `
      <details class="subject-section"${open}>
        <summary class="subject-summary">
          <span class="subject-summary-main">
            <strong>${esc(row.title)}</strong>
            <span class="subject-bn" lang="bn">${esc(row.titleBn || '')}</span>
          </span>
          <span class="subject-summary-meta">${esc(row.marks)} marks · ${row.done}/${row.readyTotal} ready done${row.inWriting > 0 ? ` · ${row.inWriting} in writing` : ''}</span>
        </summary>
        <div class="subject-body">
          <p class="subject-centre-link"><a class="inline-link" href="#/subjects/${encodeURIComponent(row.subjectId)}">Open subject command centre →</a></p>
          ${progressBar(row.done, row.readyTotal)}
          ${!chapters ? '<p class="lede">No cards are mapped yet.</p>' : chapters}
        </div>
      </details>`;
  }

  V.map = function (ctx) {
    const q = typeof ctx.query.q === 'string' ? ctx.query.q.trim() : '';
    const sort = ctx.query.sort === 'official' ? 'official' : 'priority';
    const rows = Core.getSubjectRows(ctx.content, ctx.state);
    const rowById = new Map(rows.map((row) => [row.subjectId, row]));
    const orderedRows = sort === 'official'
      ? OFFICIAL_ORDER.map((id) => rowById.get(id)).filter(Boolean)
      : rows;

    return `
      <div class="map-view">
        ${mapHeader(ctx, q, sort)}
        ${q ? searchResults(ctx, q) : `<div class="subject-list">${orderedRows.map((row, index) => subjectSection(ctx, row, index)).join('')}</div>`}
      </div>`;
  };

  V.coverage = function (ctx) {
    const { content, state, summary } = ctx;
    const lines = content.sourceLines || [];
    const bySubject = new Map(OFFICIAL_ORDER.map((id) => [id, []]));
    for (const line of lines) {
      if (bySubject.has(line.subjectId)) bySubject.get(line.subjectId).push(line);
    }

    const sections = OFFICIAL_ORDER.map((subjectId) => {
      const subject = content.subjectsById[subjectId];
      const subjectLines = bySubject.get(subjectId) || [];
      if (!subject || subjectLines.length === 0) return '';
      const items = subjectLines.map((line) => {
        const chips = (line.cardIds || [])
          .map((cardId) => content.cardsById[cardId])
          .filter(Boolean)
          .map((card) => cardChip(content, state, card))
          .join('');
        const lang = looksBangla(line.text) ? ' lang="bn"' : '';
        return `
          <li class="coverage-line">
            <p class="coverage-text"${lang}>${esc(line.text)}</p>
            <div class="coverage-cards">${chips}</div>
          </li>`;
      }).join('');
      return `
        <section class="coverage-subject">
          <header class="coverage-subject-head">
            <h2>${esc(subject.title)}</h2>
            <span class="subject-bn" lang="bn">${esc(subject.titleBn || '')}</span>
            <span class="coverage-count">${subjectLines.length} official line${subjectLines.length === 1 ? '' : 's'}</span>
          </header>
          <ul class="coverage-lines">${items}</ul>
        </section>`;
    }).join('');

    return `
      <div class="coverage-view">
        <a class="back-link" href="#/map">← Full Map</a>
        <div class="view-heading">
          <p class="kicker">Official coverage map</p>
          <h1 class="page-title">Nothing is left off the map.</h1>
          <p class="lede">Each line of the official preliminary syllabus is shown with the cards mapped to it. Ready cards open; cards still being written stay visibly marked “In writing”.</p>
        </div>
        <div class="coverage-summary">
          <span><strong>${lines.length}</strong> official lines</span>
          <span><strong>${summary.cardsReadyTotal + summary.cardsInWriting}</strong> planned cards</span>
          <span><strong>${summary.cardsReadyTotal}</strong> ready cards</span>
          <span><strong>${summary.cardsInWriting}</strong> in writing</span>
        </div>
        ${sections}
      </div>`;
  };

  function patternSourceLabel(example) {
    if (example.sourceType === 'actual-bcs') return `Actual BCS (${example.sourceYear})`;
    if (example.sourceType === 'recalled-bcs') return `Recalled BCS (${example.sourceYear})`;
    return 'BCS-style practice question';
  }

  V.patternList = function (ctx) {
    const { content } = ctx;
    const requested = (ctx.params && ctx.params.subject) || (ctx.query && ctx.query.subject) || '';
    const activeSubject = content.subjectsById && content.subjectsById[requested] ? requested : '';
    const allPatterns = content.patterns || [];
    const readyCount = allPatterns.filter((p) => p.ready === true).length;

    const filterLink = (subjectId, label, count) => {
      const active = activeSubject === subjectId;
      const href = subjectId ? `#/patterns?subject=${encodeURIComponent(subjectId)}` : '#/patterns';
      return `<a class="filter-chip${active ? ' is-active' : ''}" href="${href}"${active ? ' aria-current="true"' : ''}>${esc(label)} <span>${count}</span></a>`;
    };

    const filters = [
      filterLink('', 'All subjects', allPatterns.length),
      ...OFFICIAL_ORDER.map((id) => {
        const subject = content.subjectsById[id];
        if (!subject) return '';
        const count = allPatterns.filter((p) => p.subjectId === id).length;
        return filterLink(id, subject.title, count);
      })
    ].join('');

    const groups = OFFICIAL_ORDER.map((subjectId) => {
      if (activeSubject && activeSubject !== subjectId) return '';
      const subject = content.subjectsById[subjectId];
      if (!subject) return '';
      const patterns = allPatterns.filter((p) => p.subjectId === subjectId);
      if (patterns.length === 0) return '';
      const subjectReady = patterns.filter((p) => p.ready === true).length;
      const cards = patterns.map((pattern) => {
        if (pattern.ready === true) {
          return `
            <a class="pattern-card is-ready" href="#/patterns/${encodeURIComponent(pattern.id)}">
              <span class="pattern-card-top"><span class="pill pill-soft">Pattern</span><span class="pattern-state">Ready</span></span>
              <h3>${esc(pattern.title)}</h3>
              <p>${esc(pattern.howAsked || '')}</p>
              <span class="pattern-open">Open pattern →</span>
            </a>`;
        }
        return `
          <div class="pattern-card is-writing" aria-disabled="true">
            <span class="pattern-card-top"><span class="pill pill-soft">Pattern</span><span class="pattern-state">In writing</span></span>
            <h3>${esc(pattern.title)}</h3>
            <p>This pattern is still being written. It will open once its cards are ready.</p>
          </div>`;
      }).join('');

      return `
        <section class="pattern-group">
          <header class="pattern-group-head">
            <div>
              <h2>${esc(subject.title)}</h2>
              <p class="subject-bn" lang="bn">${esc(subject.titleBn || '')}</p>
            </div>
            <span class="coverage-count">${subjectReady}/${patterns.length} ready</span>
          </header>
          <div class="pattern-grid">${cards}</div>
        </section>`;
    }).join('');

    return `
      <div class="patterns-view">
        <div class="view-heading">
          <p class="kicker">Pattern Lab</p>
          <h1 class="page-title">Learn the shape of the question.</h1>
          <p class="lede">Each pattern shows how BCS asks it, the trap to expect, and worked examples with explanations. Use it to recognise the question type, then return to the card for practice.</p>
        </div>
        <div class="coverage-summary">
          <span><strong>${readyCount}</strong> ready patterns</span>
          <span><strong>${allPatterns.length - readyCount}</strong> in writing</span>
          <a class="inline-link" href="#/map">Browse the Full Map →</a>
        </div>
        <nav class="filter-row" aria-label="Filter patterns by subject">${filters}</nav>
        ${groups || '<section class="panel empty-panel"><h1>No patterns here yet.</h1><p class="lede">Choose another subject or return to all patterns.</p><a class="btn btn-secondary" href="#/patterns">All patterns</a></section>'}
      </div>`;
  };

  V.patternDetail = function (ctx) {
    const { content } = ctx;
    const pattern = content.patternsById && content.patternsById[ctx.params.id];
    if (!pattern) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">Pattern not found</p>
          <h1>That pattern is not on the map.</h1>
          <p class="lede">The link may be mistyped. Pattern Lab lists every pattern in the syllabus map.</p>
          <a class="btn btn-secondary" href="#/patterns">Back to Pattern Lab</a>
        </section>`;
    }

    const subject = content.subjectsById[pattern.subjectId] || {};
    const backHref = `#/patterns${subject.id ? `?subject=${encodeURIComponent(subject.id)}` : ''}`;
    const exampleCards = (pattern.exampleCardIds || [])
      .map((cardId) => content.cardsById[cardId])
      .filter(Boolean);

    if (pattern.ready !== true) {
      return `
        <div class="pattern-view">
          <a class="back-link" href="${esc(backHref)}">← Pattern Lab</a>
          <article class="panel empty-panel">
            <p class="kicker">Pattern Lab · ${esc(subject.title || '')}</p>
            <h1>${esc(pattern.title)}</h1>
            <p><span class="pill">In writing</span></p>
            <p class="lede">This pattern is still being written. It will open here once its cards and examples are ready.</p>
            <a class="btn btn-secondary" href="${esc(backHref)}">Back to Pattern Lab</a>
          </article>
        </div>`;
    }

    const examples = exampleCards.map((card, index) => {
      const example = Core.getCardExample(card) || { q: '', options: [], answer: -1, explanation: '', sourceType: 'bcs-style' };
      const options = optionList(example.options);
      const answerIndex = example.answer;
      const answerLetter = 'ABCD'[answerIndex] || '?';
      const answerText = example.options[answerIndex] || '';
      return `
        <article class="pattern-example" data-question-key="pattern:${esc(pattern.id)}:${esc(card.id)}" data-answer-index="${answerIndex}">
          <header class="pattern-example-head">
            <p class="kicker">Worked example ${index + 1}</p>
            <h3${looksBangla(card.title) ? ' lang="bn"' : ''}>${esc(card.title)}</h3>
          </header>
          <p class="question">${esc(example.q)}</p>
          <ol class="options">${options}</ol>
          <p class="choice-hint" data-role="choice-hint" aria-live="polite">Pick an option you think is right, then reveal the answer.</p>
          <details class="reveal">
            <summary>Show answer and explanation</summary>
            <div class="answer">
              <p><strong>Answer: ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
              <p>${esc(example.explanation)}</p>
              <p class="source">${esc(patternSourceLabel(example))}</p>
            </div>
          </details>
          <div class="pattern-example-foot">
            <a class="btn btn-secondary btn-small" href="#/card/${encodeURIComponent(card.id)}">Open card →</a>
          </div>
        </article>`;
    }).join('');

    const goDeeperHtml = V.renderEnrichment
      ? V.renderEnrichment(pattern.enrichment, {
        kind: 'pattern',
        id: pattern.id,
        langAttr: BANGLA_MEDIUM_SUBJECTS.has(pattern.subjectId) ? ' lang="bn"' : ''
      })
      : '';

    return `
      <div class="pattern-view">
        <a class="back-link" href="${esc(backHref)}">← Pattern Lab</a>
        <header class="pattern-head">
          <p class="kicker">Pattern Lab · ${esc(subject.title || '')}</p>
          <h1>${esc(pattern.title)}</h1>
          <div class="meta-row">
            <span class="pill">${exampleCards.length} worked example${exampleCards.length === 1 ? '' : 's'}</span>
            <a class="pill" href="${esc(backHref)}">${esc(subject.title || 'Subject')}</a>
          </div>
        </header>

        <section class="pattern-detail-box">
          <h2>How BCS asks it</h2>
          <p>${esc(pattern.howAsked || '')}</p>
        </section>
        <section class="pattern-detail-box trap-box">
          <h2>Trap / strategy</h2>
          <p>${esc(pattern.trap || '')}</p>
        </section>

        <section class="pattern-examples" aria-label="Worked examples">
          <h2 class="section-label">Worked examples</h2>
          ${examples || '<p class="lede">No worked examples are attached to this pattern yet.</p>'}
        </section>

        ${goDeeperHtml}
      </div>`;
  };
})(window);
