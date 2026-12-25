(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;
  const ORDER = ['bangla', 'english', 'bangladesh', 'international', 'geography', 'science', 'ict', 'math', 'mental', 'ethics'];

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function subjectName(content, subjectId, bn) {
    if (subjectId === 'general') return bn ? 'সাধারণ পরিভাষা' : 'General exam terms';
    const subject = content.subjectsById && content.subjectsById[subjectId];
    if (!subject) return subjectId;
    return bn ? (subject.titleBn || subject.title) : subject.title;
  }

  function matches(entry, needle) {
    if (!needle) return true;
    const haystack = [entry.en, entry.bn, entry.noteEn, entry.noteBn, entry.subjectId]
      .join(' ')
      .normalize('NFC')
      .toLowerCase();
    return haystack.includes(needle);
  }

  V.glossary = function (ctx) {
    const { content } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const bilingual = (content && content.bilingual) || { glossary: [], subjects: {} };
    const glossary = Array.isArray(bilingual.glossary) ? bilingual.glossary : [];
    const subjectNotes = bilingual.subjects && typeof bilingual.subjects === 'object' ? bilingual.subjects : {};
    const query = ctx.query && typeof ctx.query.q === 'string' ? ctx.query.q.trim() : '';
    const requested = ctx.query && typeof ctx.query.subject === 'string' ? ctx.query.subject : '';
    const activeSubject = requested === 'general' || ORDER.includes(requested) ? requested : '';
    const needle = query ? query.normalize('NFC').toLowerCase() : '';

    const filterLink = (subjectId, label, count) => {
      const active = activeSubject === subjectId;
      const params = [];
      if (subjectId) params.push(`subject=${encodeURIComponent(subjectId)}`);
      if (query) params.push(`q=${encodeURIComponent(query)}`);
      const href = `#/glossary${params.length ? `?${params.join('&')}` : ''}`;
      return `<a class="filter-chip${active ? ' is-active' : ''}" href="${href}"${active ? ' aria-current="true"' : ''}>${esc(label)} <span>${esc(count)}</span></a>`;
    };

    const terms = glossary.filter((entry) => (
      (!activeSubject || entry.subjectId === activeSubject) && matches(entry, needle)
    ));

    const termHtml = terms.map((entry) => `
      <article class="glossary-term panel" data-glossary-id="${esc(entry.id)}" data-subject-id="${esc(entry.subjectId)}">
        <p class="kicker">${esc(subjectName(content, entry.subjectId, bn))}</p>
        <div class="glossary-term-head">
          <h2 lang="en">${esc(entry.en)}</h2>
          <span class="glossary-sep" aria-hidden="true">/</span>
          <h2 lang="bn">${esc(entry.bn)}</h2>
        </div>
        <p class="glossary-note" lang="en">${esc(entry.noteEn)}</p>
        <p class="glossary-note" lang="bn">${esc(entry.noteBn)}</p>
      </article>`).join('');

    const subjectNoteHtml = ORDER.map((subjectId) => {
      const note = subjectNotes[subjectId];
      const subject = content.subjectsById && content.subjectsById[subjectId];
      if (!note || !subject) return '';
      return `
        <article class="glossary-subject-note panel">
          <p class="kicker"><a class="inline-link" href="#/subjects/${encodeURIComponent(subjectId)}">${esc(subjectName(content, subjectId, bn))}</a></p>
          <h3 lang="en">${esc(note.keyEn)}</h3>
          <h3 lang="bn">${esc(note.keyBn)}</h3>
          <p lang="en">${esc(note.noteEn)}</p>
          <p lang="bn">${esc(note.noteBn)}</p>
        </article>`;
    }).join('');

    const filters = [
      filterLink('', t('All terms', 'সব পরিভাষা'), glossary.length),
      ...ORDER.map((subjectId) => filterLink(
        subjectId,
        subjectName(content, subjectId, bn),
        glossary.filter((entry) => entry.subjectId === subjectId).length
      )),
      filterLink('general', subjectName(content, 'general', bn), glossary.filter((entry) => entry.subjectId === 'general').length)
    ].join('');

    return `
      <div class="glossary-view">
        <div class="view-heading">
          <p class="kicker">${esc(t('Bilingual glossary', 'দ্বিভাষিক শব্দকোষ'))}</p>
          <h1 class="page-title">${esc(t('Key exam terms, in English and Bangla.', 'পরীক্ষার গুরুত্বপূর্ণ পরিভাষা, ইংরেজি ও বাংলায়।'))}</h1>
          <p class="lede">${esc(t(
            'Reviewed glossary terms and per-subject key notes stay available in both languages. UI labels switch with the language toggle; card and lesson content keeps its original language.',
            'যাচাই করা শব্দকোষ ও প্রতিটি বিষয়ের মূল নোট দুটি ভাষাতেই পাওয়া যাবে। ভাষা টগল করলে ইন্টারফেসের লেখা বদলায়; কার্ড ও পাঠের বিষয়বস্তু নিজের মূল ভাষাতেই থাকে।'
          ))}</p>
        </div>
        <form class="search-form glossary-search" data-role="glossary-search" role="search">
          <label class="sr-only" for="glossary-q">${esc(t('Search the glossary', 'শব্দকোষে খুঁজুন'))}</label>
          <input id="glossary-q" name="q" type="search" value="${esc(query)}" placeholder="${esc(t('Search a term or note — English or বাংলা', 'পরিভাষা বা নোট খুঁজুন — English বা বাংলা'))}" autocomplete="off">
          <input type="hidden" name="subject" value="${esc(activeSubject)}">
          <button class="btn btn-secondary" type="submit">${esc(t('Search', 'খুঁজুন'))}</button>
          ${query || activeSubject ? `<a class="btn btn-quiet btn-small" href="#/glossary">${esc(t('Clear', 'মুছুন'))}</a>` : ''}
        </form>
        <nav class="filter-row" aria-label="${esc(t('Filter glossary by subject', 'বিষয় অনুযায়ী শব্দকোষ ছাঁকুন'))}">${filters}</nav>
        <section class="glossary-terms" aria-label="${esc(t('Glossary terms', 'শব্দকোষের পরিভাষা'))}">
          <h2 class="section-label">${esc(t(`${terms.length} term${terms.length === 1 ? '' : 's'}`, `${terms.length}টি পরিভাষা`))}</h2>
          <div class="glossary-grid">${termHtml || `<section class="panel empty-panel"><h2>${esc(t('No terms match this search.', 'এই খোঁজে কোনো পরিভাষা মেলেনি।'))}</h2><p class="lede">${esc(t('Try a shorter word or clear the filter.', 'ছোট শব্দ দিয়ে খুঁজুন বা ছাঁকনি মুছে দিন।'))}</p></section>`}</div>
        </section>
        <section class="glossary-subjects" aria-labelledby="glossary-subjects-heading">
          <h2 id="glossary-subjects-heading" class="section-label">${esc(t('Per-subject key notes', 'বিষয়ভিত্তিক মূল নোট'))}</h2>
          <div class="glossary-subject-grid">${subjectNoteHtml}</div>
        </section>
      </div>`;
  };
})(window);
