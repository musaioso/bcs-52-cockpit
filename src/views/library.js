(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  const OFFICIAL_ORDER = [
    'bangla', 'english', 'bangladesh', 'international', 'geography',
    'science', 'ict', 'math', 'mental', 'ethics'
  ];

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function subjectFor(content, card) {
    return (content.subjectsById && content.subjectsById[card.subjectId]) || {};
  }

  function topicFor(content, card) {
    return (content.topics || []).find((topic) => topic.id === card.topicId) || {};
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function subjectName(subject, bn) {
    if (!subject) return '';
    return bn ? (subject.titleBn || subject.title || '') : (subject.title || '');
  }

  function otherSubjectName(subject, bn) {
    if (!subject) return '';
    return bn ? (subject.title || '') : (subject.titleBn || '');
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

  function statusOf(card, state, bn) {
    if (card.ready !== true) return { key: 'writing', label: bn ? 'লেখা চলছে' : 'In writing' };
    const progress = state.progress && state.progress[card.id];
    if (!progress) return { key: 'not-started', label: bn ? 'শুরু হয়নি' : 'Not started' };
    if (progress.status === 'done-solid') return { key: 'solid', label: bn ? 'শেষ — স্থির' : 'Done — solid' };
    if (progress.status === 'done-needs-pass') return { key: 'needs-pass', label: bn ? 'আরেকবার দেখা দরকার' : 'Needs another pass' };
    return { key: 'not-started', label: bn ? 'শুরু হয়নি' : 'Not started' };
  }

  function mapUrl(q, sort) {
    const params = [];
    if (q) params.push(`q=${encodeURIComponent(q)}`);
    if (sort === 'official') params.push('sort=official');
    return `#/map${params.length ? `?${params.join('&')}` : ''}`;
  }

  function progressBar(done, total, bn) {
    const percent = total > 0 ? Math.round((done / total) * 100) : 0;
    const label = bn ? `${total}টির মধ্যে ${done}টি প্রস্তুত কার্ড শেষ` : `${done} of ${total} ready cards done`;
    return `
      <div class="progress progress-small" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-label="${esc(label)}">
        <span style="width:${percent}%"></span>
      </div>`;
  }

  function statusPill(status) {
    return `<span class="status-pill status-${esc(status.key)}">${esc(status.label)}</span>`;
  }

  function cardRow(content, state, card, { showContext = false, bn = false } = {}) {
    const status = statusOf(card, state, bn);
    const minutes = bn ? `${card.minutes || 15} মিনিট` : `${card.minutes || 15} min`;
    const meta = `${esc(card.band || '')} · ${esc(minutes)} · ${esc(status.label)}`;
    let context = '';
    if (showContext) {
      const subject = subjectFor(content, card);
      const topic = topicFor(content, card);
      context = `<span class="map-card-context">${esc(subjectName(subject, bn))}${topic.title ? ` · ${esc(topic.title)}` : ''}</span>`;
    }
    const inner = `
      <span class="map-card-title"${looksBangla(card.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(card.title)}</span>
      <span class="map-card-meta">${meta}</span>
      ${context}`;

    if (card.ready === true) {
      return `<a class="map-card status-${esc(status.key)}" href="#/card/${encodeURIComponent(card.id)}">${inner}</a>`;
    }
    return `<div class="map-card is-writing status-writing">${inner}</div>`;
  }

  function cardChip(content, state, card, bn) {
    const status = statusOf(card, state, bn);
    const title = `<span class="chip-title"${looksBangla(card.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(card.title)}</span>`;
    const label = `<span class="chip-status">${esc(status.label)}</span>`;
    if (card.ready === true) {
      return `<a class="map-chip status-${esc(status.key)}" href="#/card/${encodeURIComponent(card.id)}">${title}${label}</a>`;
    }
    return `<span class="map-chip is-writing status-writing">${title}${label}</span>`;
  }

  function mapHeader(ctx, q, sort, bn) {
    const { content, summary } = ctx;
    const t = (en, bnText) => (bn ? bnText : en);
    const clear = q ? `<a class="btn btn-quiet btn-small" href="${esc(mapUrl('', sort))}">${esc(t('Clear', 'মুছুন'))}</a>` : '';
    const sortLink = (value, label) => {
      const active = sort === value;
      return `<a class="toggle-link${active ? ' is-active' : ''}" href="${esc(mapUrl(q, value))}"${active ? ' aria-current="true"' : ''}>${esc(label)}</a>`;
    };
    return `
      <div class="view-heading map-heading">
        <div>
          <p class="kicker">${esc(t('Full Map', 'পূর্ণ মানচিত্র'))}</p>
          <h1 class="page-title">${esc(t('The whole syllabus, on your terms.', 'পুরো সিলেবাস, আপনার নিজের মতো করে।'))}</h1>
          <p class="lede">${esc(t(
            'Everything is mapped. Open a subject when you want to look ahead; Today still offers only your next card.',
            'সবকিছু মানচিত্রে সাজানো। সামনে কী আছে দেখতে চাইলে বিষয় খুলুন; আজ শুধু আপনার পরের কার্ডই দেয়।'
          ))}</p>
        </div>
        <div class="map-summary">
          <strong>${esc(t(`${summary.cardsDone} of ${summary.cardsReadyTotal} ready cards done`, `${summary.cardsReadyTotal}টির মধ্যে ${summary.cardsDone}টি প্রস্তুত কার্ড শেষ`))}</strong>
          ${summary.cardsInWriting > 0 ? `<span>${esc(t(`${summary.cardsInWriting} in writing`, `${summary.cardsInWriting}টি লেখা চলছে`))}</span>` : `<span>${esc(t('All cards ready', 'সব কার্ড প্রস্তুত'))}</span>`}
          <a class="inline-link" href="#/coverage">${esc(t('Official coverage map →', 'সরকারি কভারেজ মানচিত্র →'))}</a>
          <a class="inline-link" href="#/glossary">${esc(t('Bilingual glossary →', 'দ্বিভাষিক শব্দকোষ →'))}</a>
        </div>
      </div>

      <section class="map-tools" aria-label="${esc(t('Map search and sorting', 'মানচিত্র খোঁজা ও সাজানো'))}">
        <form class="search-form" data-role="map-search" role="search">
          <label class="sr-only" for="map-q">${esc(t('Search cards', 'কার্ড খুঁজুন'))}</label>
          <input id="map-q" name="q" type="search" value="${esc(q)}" placeholder="${esc(t('Search a subject, topic or card — English or বাংলা', 'বিষয়, টপিক বা কার্ড খুঁজুন — English বা বাংলা'))}" autocomplete="off">
          <input type="hidden" name="sort" value="${esc(sort)}">
          <button class="btn btn-secondary" type="submit">${esc(t('Search', 'খুঁজুন'))}</button>
          ${clear}
        </form>
        <div class="sort-row" aria-label="${esc(t('Map order', 'মানচিত্রের ক্রম'))}">
          <span>${esc(t('Show in', 'সাজান'))}</span>
          <div class="toggle-group">
            ${sortLink('priority', t('Priority order', 'অগ্রাধিকার ক্রম'))}
            ${sortLink('official', t('Official order', 'সরকারি ক্রম'))}
          </div>
        </div>
      </section>`;
  }

  function searchResults(ctx, q, bn) {
    const { content, state } = ctx;
    const t = (en, bnText) => (bn ? bnText : en);
    const matches = Core.searchCards(content, q);
    if (matches.length === 0) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">${esc(t('Search', 'খোঁজ'))}</p>
          <h1>${esc(t(`Nothing found for “${q}”.`, `“${q}” খুঁজে কিছু পাওয়া যায়নি।`))}</h1>
          <p class="lede">${esc(t('Try a shorter English or Bangla word, such as “sandhi”, “clause” or “সন্ধি”.', 'ছোট ইংরেজি বা বাংলা শব্দ দিয়ে খুঁজুন, যেমন “sandhi”, “clause” বা “সন্ধি”।'))}</p>
          <a class="btn btn-secondary" href="${esc(mapUrl('', 'priority'))}">${esc(t('Show all subjects', 'সব বিষয় দেখান'))}</a>
        </section>`;
    }
    return `
      <section class="search-results" aria-label="${esc(t('Search results', 'খোঁজের ফলাফল'))}">
        <div class="results-head">
          <h2>${esc(t(`${matches.length} result${matches.length === 1 ? '' : 's'} for “${q}”`, `“${q}”-এর জন্য ${matches.length}টি ফলাফল`))}</h2>
          <span>${esc(t('Priority order', 'অগ্রাধিকার ক্রম'))}</span>
        </div>
        <div class="map-card-list">
          ${matches.map((card) => cardRow(content, state, card, { showContext: true, bn })).join('')}
        </div>
      </section>`;
  }

  function subjectSection(ctx, row, index, bn) {
    const { content, state } = ctx;
    const t = (en, bnText) => (bn ? bnText : en);
    const subject = content.subjectsById && content.subjectsById[row.subjectId];
    const primary = bn ? (row.titleBn || row.title) : row.title;
    const secondary = bn ? row.title : (row.titleBn || '');
    const primaryLang = bn ? 'bn' : (looksBangla(primary) ? 'bn' : 'en');
    const secondaryLang = bn ? 'en' : 'bn';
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
                <div class="map-card-list">${cards.map((card) => cardRow(content, state, card, { bn })).join('')}</div>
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
            <strong lang="${primaryLang}">${esc(primary)}</strong>
            ${secondary ? `<span class="subject-bn" lang="${secondaryLang}">${esc(secondary)}</span>` : ''}
          </span>
          <span class="subject-summary-meta">${esc(t(`${row.marks} marks · ${row.done}/${row.readyTotal} ready done`, `${row.marks} নম্বর · ${row.readyTotal}টির মধ্যে ${row.done}টি প্রস্তুত কার্ড শেষ`))}${row.inWriting > 0 ? ` · ${esc(t(`${row.inWriting} in writing`, `${row.inWriting}টি লেখা চলছে`))}` : ''}</span>
        </summary>
        <div class="subject-body">
          <p class="subject-centre-link"><a class="inline-link" href="#/subjects/${encodeURIComponent(row.subjectId)}">${esc(t('Open subject command centre →', 'বিষয় কমান্ড সেন্টার খুলুন →'))}</a></p>
          ${progressBar(row.done, row.readyTotal, bn)}
          ${!chapters ? `<p class="lede">${esc(t('No cards are mapped yet.', 'এখনো কোনো কার্ড যুক্ত হয়নি।'))}</p>` : chapters}
        </div>
      </details>`;
  }

  V.map = function (ctx) {
    const bn = isBn(ctx);
    const q = typeof ctx.query.q === 'string' ? ctx.query.q.trim() : '';
    const sort = ctx.query.sort === 'official' ? 'official' : 'priority';
    const rows = Core.getSubjectRows(ctx.content, ctx.state);
    const rowById = new Map(rows.map((row) => [row.subjectId, row]));
    const orderedRows = sort === 'official'
      ? OFFICIAL_ORDER.map((id) => rowById.get(id)).filter(Boolean)
      : rows;

    return `
      <div class="map-view"${bn ? ' lang="bn"' : ''}>
        ${mapHeader(ctx, q, sort, bn)}
        ${q ? searchResults(ctx, q, bn) : `<div class="subject-list">${orderedRows.map((row, index) => subjectSection(ctx, row, index, bn)).join('')}</div>`}
      </div>`;
  };

  V.coverage = function (ctx) {
    const { content, state, summary } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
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
          .map((card) => cardChip(content, state, card, bn))
          .join('');
        const lang = looksBangla(line.text) ? ' lang="bn"' : ' lang="en"';
        return `
          <li class="coverage-line">
            <p class="coverage-text"${lang}>${esc(line.text)}</p>
            <div class="coverage-cards">${chips}</div>
          </li>`;
      }).join('');
      return `
        <section class="coverage-subject">
          <header class="coverage-subject-head">
            <h2>${esc(subjectName(subject, bn))}</h2>
            <span class="subject-bn" lang="${bn ? 'en' : 'bn'}">${esc(otherSubjectName(subject, bn))}</span>
            <span class="coverage-count">${esc(t(`${subjectLines.length} official line${subjectLines.length === 1 ? '' : 's'}`, `${subjectLines.length}টি সরকারি লাইন`))}</span>
          </header>
          <ul class="coverage-lines">${items}</ul>
        </section>`;
    }).join('');

    return `
      <div class="coverage-view"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/map">${esc(t('← Full Map', '← পূর্ণ মানচিত্র'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Official coverage map', 'সরকারি কভারেজ মানচিত্র'))}</p>
          <h1 class="page-title">${esc(t('Nothing is left off the map.', 'মানচিত্রে কিছুই বাদ নেই।'))}</h1>
          <p class="lede">${esc(t(
            'Each line of the official preliminary syllabus is shown with the cards mapped to it. Ready cards open; cards still being written stay visibly marked “In writing”.',
            'সরকারি প্রিলিমিনারি সিলেবাসের প্রতিটি লাইন তার সঙ্গে যুক্ত কার্ডসহ দেখানো হয়েছে। প্রস্তুত কার্ড খোলে; লেখা চলছে এমন কার্ডে স্পষ্টভাবে “লেখা চলছে” লেখা থাকে।'
          ))}</p>
        </div>
        <div class="coverage-summary">
          <span><strong>${lines.length}</strong> ${esc(t('official lines', 'সরকারি লাইন'))}</span>
          <span><strong>${summary.cardsReadyTotal + summary.cardsInWriting}</strong> ${esc(t('planned cards', 'পরিকল্পিত কার্ড'))}</span>
          <span><strong>${summary.cardsReadyTotal}</strong> ${esc(t('ready cards', 'প্রস্তুত কার্ড'))}</span>
          <span><strong>${summary.cardsInWriting}</strong> ${esc(t('in writing', 'লেখা চলছে'))}</span>
        </div>
        ${sections}
      </div>`;
  };

  function patternSourceLabel(example, bn) {
    if (example.sourceType === 'actual-bcs') {
      return bn ? `প্রকৃত বিসিএস (${example.sourceYear})` : `Actual BCS (${example.sourceYear})`;
    }
    if (example.sourceType === 'recalled-bcs') {
      return bn ? `মনে রাখা বিসিএস (${example.sourceYear})` : `Recalled BCS (${example.sourceYear})`;
    }
    if (example.sourceType === 'compiled-bcs') {
      return bn
        ? `সংকলিত বিগত প্রশ্নপত্র — ${example.sourceYear}${example.sourceRef ? ` · ${example.sourceRef}` : ''} (স্বতন্ত্র bd3schools সংকলন, বিসিএস পিএসসি-র সরকারি নয়)`
        : `Compiled past paper — ${example.sourceYear}${example.sourceRef ? ` · ${example.sourceRef}` : ''} (independent bd3schools compilation, not official BPSC)`;
    }
    return bn ? 'বিসিএস-ধাঁচের অনুশীলনী প্রশ্ন' : 'BCS-style practice question';
  }

  V.patternList = function (ctx) {
    const { content } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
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
      filterLink('', t('All subjects', 'সব বিষয়'), allPatterns.length),
      ...OFFICIAL_ORDER.map((id) => {
        const subject = content.subjectsById[id];
        if (!subject) return '';
        const count = allPatterns.filter((p) => p.subjectId === id).length;
        return filterLink(id, subjectName(subject, bn), count);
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
              <span class="pattern-card-top"><span class="pill pill-soft">${esc(t('Pattern', 'ধরন'))}</span><span class="pattern-state">${esc(t('Ready', 'প্রস্তুত'))}</span></span>
              <h3${looksBangla(pattern.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(pattern.title)}</h3>
              <p>${esc(pattern.howAsked || '')}</p>
              <span class="pattern-open">${esc(t('Open pattern →', 'ধরন খুলুন →'))}</span>
            </a>`;
        }
        return `
          <div class="pattern-card is-writing" aria-disabled="true">
            <span class="pattern-card-top"><span class="pill pill-soft">${esc(t('Pattern', 'ধরন'))}</span><span class="pattern-state">${esc(t('In writing', 'লেখা চলছে'))}</span></span>
            <h3${looksBangla(pattern.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(pattern.title)}</h3>
            <p>${esc(t('This pattern is still being written. It will open once its cards are ready.', 'এই ধরনটি এখনো লেখা হচ্ছে। এর কার্ড প্রস্তুত হলে খুলবে।'))}</p>
          </div>`;
      }).join('');

      return `
        <section class="pattern-group">
          <header class="pattern-group-head">
            <div>
              <h2>${esc(subjectName(subject, bn))}</h2>
              <p class="subject-bn" lang="${bn ? 'en' : 'bn'}">${esc(otherSubjectName(subject, bn))}</p>
            </div>
            <span class="coverage-count">${esc(t(`${subjectReady}/${patterns.length} ready`, `${patterns.length}টির মধ্যে ${subjectReady}টি প্রস্তুত`))}</span>
          </header>
          <div class="pattern-grid">${cards}</div>
        </section>`;
    }).join('');

    return `
      <div class="patterns-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Pattern Lab', 'প্যাটার্ন ল্যাব'))}</p>
          <h1 class="page-title">${esc(t('Learn the shape of the question.', 'প্রশ্নের ধরন চিনে নিন।'))}</h1>
          <p class="lede">${esc(t(
            'Each pattern shows how BCS asks it, the trap to expect, and worked examples with explanations. Use it to recognise the question type, then return to the card for practice.',
            'প্রতিটি ধরনে দেখানো আছে বিসিএস কীভাবে প্রশ্ন করে, কী ফাঁদ থাকে এবং ব্যাখ্যাসহ সমাধান করা উদাহরণ। প্রশ্নের ধরন চিনতে এটি ব্যবহার করুন, তারপর অনুশীলনের জন্য কার্ডে ফিরুন।'
          ))}</p>
        </div>
        <div class="coverage-summary">
          <span><strong>${readyCount}</strong> ${esc(t('ready patterns', 'প্রস্তুত ধরন'))}</span>
          <span><strong>${allPatterns.length - readyCount}</strong> ${esc(t('in writing', 'লেখা চলছে'))}</span>
          <a class="inline-link" href="#/map">${esc(t('Browse the Full Map →', 'পূর্ণ মানচিত্র দেখুন →'))}</a>
        </div>
        <nav class="filter-row" aria-label="${esc(t('Filter patterns by subject', 'বিষয় অনুযায়ী ধরন ছাঁকুন'))}">${filters}</nav>
        ${groups || `<section class="panel empty-panel"><h1>${esc(t('No patterns here yet.', 'এখানে এখনো কোনো ধরন নেই।'))}</h1><p class="lede">${esc(t('Choose another subject or return to all patterns.', 'অন্য বিষয় বাছুন বা সব ধরনে ফিরুন।'))}</p><a class="btn btn-secondary" href="#/patterns">${esc(t('All patterns', 'সব ধরন'))}</a></section>`}
      </div>`;
  };

  V.patternDetail = function (ctx) {
    const { content } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const pattern = content.patternsById && content.patternsById[ctx.params.id];
    if (!pattern) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">${esc(t('Pattern not found', 'ধরন পাওয়া যায়নি'))}</p>
          <h1>${esc(t('That pattern is not on the map.', 'এই ধরনটি মানচিত্রে নেই।'))}</h1>
          <p class="lede">${esc(t('The link may be mistyped. Pattern Lab lists every pattern in the syllabus map.', 'লিংকটি ভুল হতে পারে। প্যাটার্ন ল্যাবে সিলেবাস মানচিত্রের প্রতিটি ধরন আছে।'))}</p>
          <a class="btn btn-secondary" href="#/patterns">${esc(t('Back to Pattern Lab', 'প্যাটার্ন ল্যাবে ফিরুন'))}</a>
        </section>`;
    }

    const subject = content.subjectsById[pattern.subjectId] || {};
    const backHref = `#/patterns${subject.id ? `?subject=${encodeURIComponent(subject.id)}` : ''}`;
    const exampleCards = (pattern.exampleCardIds || [])
      .map((cardId) => content.cardsById[cardId])
      .filter(Boolean);

    if (pattern.ready !== true) {
      return `
        <div class="pattern-view"${bn ? ' lang="bn"' : ''}>
          <a class="back-link" href="${esc(backHref)}">${esc(t('← Pattern Lab', '← প্যাটার্ন ল্যাব'))}</a>
          <article class="panel empty-panel">
            <p class="kicker">${esc(t(`Pattern Lab · ${subjectName(subject, bn)}`, `প্যাটার্ন ল্যাব · ${subjectName(subject, bn)}`))}</p>
            <h1${looksBangla(pattern.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(pattern.title)}</h1>
            <p><span class="pill">${esc(t('In writing', 'লেখা চলছে'))}</span></p>
            <p class="lede">${esc(t('This pattern is still being written. It will open here once its cards and examples are ready.', 'এই ধরনটি এখনো লেখা হচ্ছে। এর কার্ড ও উদাহরণ প্রস্তুত হলে এখানে খুলবে।'))}</p>
            <a class="btn btn-secondary" href="${esc(backHref)}">${esc(t('Back to Pattern Lab', 'প্যাটার্ন ল্যাবে ফিরুন'))}</a>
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
            <p class="kicker">${esc(t(`Worked example ${index + 1}`, `সমাধান করা উদাহরণ ${index + 1}`))}</p>
            <h3${looksBangla(card.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(card.title)}</h3>
          </header>
          <p class="question">${esc(example.q)}</p>
          <ol class="options">${options}</ol>
          <p class="choice-hint" data-role="choice-hint" aria-live="polite">${esc(t('Pick an option you think is right, then reveal the answer.', 'সঠিক মনে হয় এমন একটি বিকল্প বাছুন, তারপর উত্তর দেখুন।'))}</p>
          <details class="reveal">
            <summary>${esc(t('Show answer and explanation', 'উত্তর ও ব্যাখ্যা দেখুন'))}</summary>
            <div class="answer">
              <p><strong>${esc(t('Answer:', 'উত্তর:'))} ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
              <p>${esc(example.explanation)}</p>
              <p class="source">${esc(patternSourceLabel(example, bn))}</p>
            </div>
          </details>
          <div class="pattern-example-foot">
            <a class="btn btn-secondary btn-small" href="#/card/${encodeURIComponent(card.id)}">${esc(t('Open card →', 'কার্ড খুলুন →'))}</a>
          </div>
        </article>`;
    }).join('');

    return `
      <div class="pattern-view"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="${esc(backHref)}">${esc(t('← Pattern Lab', '← প্যাটার্ন ল্যাব'))}</a>
        <header class="pattern-head">
          <p class="kicker">${esc(t(`Pattern Lab · ${subjectName(subject, bn)}`, `প্যাটার্ন ল্যাব · ${subjectName(subject, bn)}`))}</p>
          <h1${looksBangla(pattern.title) ? ' lang="bn"' : (bn ? ' lang="en"' : '')}>${esc(pattern.title)}</h1>
          <div class="meta-row">
            <span class="pill">${esc(t(`${exampleCards.length} worked example${exampleCards.length === 1 ? '' : 's'}`, `${exampleCards.length}টি সমাধান করা উদাহরণ`))}</span>
            <a class="pill" href="${esc(backHref)}"${looksBangla(subjectName(subject, bn)) ? ' lang="bn"' : ''}>${esc(subjectName(subject, bn) || t('Subject', 'বিষয়'))}</a>
          </div>
        </header>

        <section class="pattern-detail-box">
          <h2>${esc(t('How BCS asks it', 'বিসিএস যেভাবে প্রশ্ন করে'))}</h2>
          <p>${esc(pattern.howAsked || '')}</p>
        </section>
        <section class="pattern-detail-box trap-box">
          <h2>${esc(t('Trap / strategy', 'ফাঁদ / কৌশল'))}</h2>
          <p>${esc(pattern.trap || '')}</p>
        </section>

        <section class="pattern-examples" aria-label="${esc(t('Worked examples', 'সমাধান করা উদাহরণ'))}">
          <h2 class="section-label">${esc(t('Worked examples', 'সমাধান করা উদাহরণ'))}</h2>
          ${examples || `<p class="lede">${esc(t('No worked examples are attached to this pattern yet.', 'এই ধরনের সঙ্গে এখনো কোনো উদাহরণ যুক্ত হয়নি।'))}</p>`}
        </section>
      </div>`;
  };
})(window);
