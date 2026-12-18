(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  const OFFICIAL_ORDER = [
    'bangla', 'english', 'bangladesh', 'international', 'geography',
    'science', 'ict', 'math', 'mental', 'ethics'
  ];

  function subjectFor(content, card) {
    return (content.subjectsById && content.subjectsById[card.subjectId]) || {};
  }

  function topicFor(content, card) {
    return (content.topics || []).find((topic) => topic.id === card.topicId) || {};
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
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
      <span class="map-card-title">${esc(card.title)}</span>
      <span class="map-card-meta">${meta}</span>
      ${context}`;

    if (card.ready === true) {
      return `<a class="map-card status-${esc(status.key)}" href="#/card/${encodeURIComponent(card.id)}">${inner}</a>`;
    }
    return `<div class="map-card is-writing status-writing">${inner}</div>`;
  }

  function cardChip(content, state, card) {
    const status = statusOf(card, state);
    const title = `<span class="chip-title">${esc(card.title)}</span>`;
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
          <span><strong>${summary.cardsReadyTotal}</strong> ready cards</span>
          <span><strong>${summary.cardsInWriting}</strong> in writing</span>
        </div>
        ${sections}
      </div>`;
  };

  const placeholder = (title) => `
    <section class="panel empty-panel">
      <p class="kicker">Next build</p>
      <h1>${title}</h1>
      <p class="lede">Pattern Lab is wired in the next step. Today, Full Map and Coverage are ready now.</p>
      <a class="btn btn-secondary" href="#/today">Back to Today</a>
    </section>`;

  V.patternList = () => placeholder('Pattern Lab');
  V.patternDetail = () => placeholder('Pattern');
})(window);
