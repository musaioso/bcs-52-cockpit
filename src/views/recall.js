(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function recallApi() {
    return root.BCSRecall || (Core && Core.Recall) || null;
  }

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function langFor(value, bn) {
    if (looksBangla(value)) return ' lang="bn"';
    return bn ? ' lang="en"' : '';
  }

  function factKey(subjectId, groupIndex, itemIndex) {
    return `fact:${subjectId}:${groupIndex}:${itemIndex}`;
  }

  function parseFactKey(content, key) {
    const match = /^fact:([a-z]+):(\d+):(\d+)$/.exec(String(key || ''));
    if (!match) return null;
    const subjectId = match[1];
    const groupIndex = Number(match[2]);
    const itemIndex = Number(match[3]);
    const guide = content && content.subjectGuides ? content.subjectGuides[subjectId] : null;
    if (!guide || !Array.isArray(guide.revision)) return null;
    const group = guide.revision[groupIndex];
    if (!group || !Array.isArray(group.items)) return null;
    const item = group.items[itemIndex];
    if (typeof item !== 'string') return null;
    const subject = content.subjectsById && content.subjectsById[subjectId];
    return {
      subjectId,
      groupIndex,
      itemIndex,
      groupTitle: group.title || '',
      item,
      subjectTitle: subject ? subject.title : subjectId,
      subjectTitleBn: subject ? (subject.titleBn || subject.title) : subjectId
    };
  }

  function bookmarkButton(kind, id, active, label, bn) {
    const prefix = active
      ? (bn ? 'বুকমার্ক সরান:' : 'Remove bookmark from')
      : (bn ? 'বুকমার্ক করুন:' : 'Bookmark');
    const text = active
      ? (bn ? '★ বুকমার্ক করা' : '★ Bookmarked')
      : (bn ? '☆ বুকমার্ক' : '☆ Bookmark');
    const cleanLabel = label || (bn ? 'আইটেম' : 'item');
    return `<button type="button" class="btn btn-quiet btn-small bookmark-btn${active ? ' is-active' : ''}" data-action="bookmark-toggle" data-kind="${esc(kind)}" data-id="${esc(id)}" aria-pressed="${active ? 'true' : 'false'}" aria-label="${esc(`${prefix} ${cleanLabel}`)}" data-label="${esc(cleanLabel)}">${text}</button>`;
  }

  function noteEditor(targetKey, note, bn) {
    const hasNote = Boolean(note && note.text);
    return `
      <div class="note-editor" data-role="note-editor" data-target="${esc(targetKey)}">
        <label class="note-label" for="note-${esc(targetKey.replace(/[^a-zA-Z0-9_-]/g, '-'))}">${esc(bn ? 'ব্যক্তিগত নোট' : 'Personal note')}</label>
        <textarea id="note-${esc(targetKey.replace(/[^a-zA-Z0-9_-]/g, '-'))}" class="note-input" data-role="note-input" rows="2" maxlength="${esc(Core.NOTE_MAX_LENGTH || 4000)}" placeholder="${esc(bn ? 'নিজের জন্য একটি গোপন নোট লিখুন…' : 'Write a private note for yourself…')}"${langFor(note && note.text ? note.text : '', bn)}>${esc(note && note.text ? note.text : '')}</textarea>
        <div class="note-actions">
          <button type="button" class="btn btn-secondary btn-small" data-action="note-save" data-target="${esc(targetKey)}">${esc(bn ? 'নোট সংরক্ষণ করুন' : 'Save note')}</button>
          ${hasNote ? `<button type="button" class="btn btn-quiet btn-small" data-action="note-delete" data-target="${esc(targetKey)}">${esc(bn ? 'নোট মুছুন' : 'Delete note')}</button>` : ''}
        </div>
      </div>`;
  }

  function deckCounts(deck, bn) {
    const parts = [];
    if (deck.dueCount > 0) parts.push(bn ? `${deck.dueCount}টি বাকি` : `${deck.dueCount} due`);
    if (deck.newCount > 0) parts.push(bn ? `${deck.newCount}টি নতুন` : `${deck.newCount} new`);
    if (deck.learningCount > 0) parts.push(bn ? `${deck.learningCount}টি পরে নির্ধারিত` : `${deck.learningCount} scheduled later`);
    return parts.join(' · ') || (bn ? 'এখনো কার্ড নেই' : 'No cards yet');
  }

  function deckCard(deck, options = {}) {
    const bn = Boolean(options.bn);
    const t = (en, bnText) => (bn ? bnText : en);
    const emptyReason = options.emptyReason || '';
    return `
      <article class="recall-deck-card${deck.available ? '' : ' is-empty'}" data-deck-id="${esc(deck.id)}">
        <div class="recall-deck-head">
          <p class="kicker">${esc(t(`${deck.itemCount} card${deck.itemCount === 1 ? '' : 's'}`, `${deck.itemCount}টি কার্ড`))}</p>
          <h3${langFor(deck.title, bn)}>${esc(deck.title)}</h3>
        </div>
        <p class="recall-deck-desc">${esc(deck.description)}</p>
        <p class="recall-deck-counts">${esc(deckCounts(deck, bn))}</p>
        ${deck.available
          ? `<button type="button" class="btn btn-secondary btn-small" data-action="recall-start" data-deck-id="${esc(deck.id)}">${esc(t('Start round', 'রাউন্ড শুরু করুন'))}</button>`
          : `<p class="empty-inline">${esc(emptyReason || t('Nothing in this deck yet.', 'এই ডেকে এখনো কিছু নেই।'))}</p>`}
      </article>`;
  }

  function hubBookmarks(content, state, R, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const active = (kind) => {
      const group = state.bookmarks && state.bookmarks[kind] ? state.bookmarks[kind] : {};
      return Object.keys(group).filter((id) => group[id] && group[id].removed !== true).sort();
    };
    const subjectTitle = (subjectId) => {
      const subject = content.subjectsById && content.subjectsById[subjectId];
      return subject ? (bn ? (subject.titleBn || subject.title) : subject.title) : subjectId;
    };
    const cardRows = active('cards').map((id) => {
      const card = content.cardsById && content.cardsById[id];
      if (!card) return '';
      return `
        <li class="bookmark-row" data-bookmark-kind="cards" data-bookmark-id="${esc(id)}">
          <div class="bookmark-body">
            <a class="inline-link" href="#/card/${encodeURIComponent(id)}"${langFor(card.title, bn)}>${esc(card.title)}</a>
            <small>${esc(t('Card', 'কার্ড'))} · ${esc(subjectTitle(card.subjectId))}</small>
          </div>
          ${bookmarkButton('cards', id, true, card.title, bn)}
        </li>`;
    }).filter(Boolean).join('');

    const questionRows = active('questions').map((id) => {
      const question = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(id) : null;
      if (!question) return '';
      const subject = content.subjectsById && content.subjectsById[question.subjectId];
      const snippet = String(question.q || '').slice(0, 220) + (String(question.q || '').length > 220 ? '…' : '');
      const answer = question.options && Number.isInteger(question.answer) ? question.options[question.answer] : '';
      return `
        <li class="bookmark-row" data-bookmark-kind="questions" data-bookmark-id="${esc(id)}">
          <div class="bookmark-body">
            <span class="bookmark-text"${langFor(snippet, bn)}>${esc(snippet)}</span>
            <small>${esc(subject ? (bn ? (subject.titleBn || subject.title) : subject.title) : question.subjectId)} · ${esc(t('Answer:', 'উত্তর:'))} ${esc(answer)}</small>
          </div>
          ${bookmarkButton('questions', id, true, t('this question', 'এই প্রশ্ন'), bn)}
        </li>`;
    }).filter(Boolean).join('');

    const factRows = active('facts').map((key) => {
      const fact = parseFactKey(content, key);
      if (!fact) return '';
      return `
        <li class="bookmark-row" data-bookmark-kind="facts" data-bookmark-id="${esc(key)}">
          <div class="bookmark-body">
            <span class="bookmark-text"${langFor(fact.item, bn)}>${esc(fact.item)}</span>
            <small><a class="inline-link" href="#/subjects/${encodeURIComponent(fact.subjectId)}">${esc(bn ? fact.subjectTitleBn : fact.subjectTitle)}</a> · ${esc(fact.groupTitle)}</small>
          </div>
          ${bookmarkButton('facts', key, true, t('this revision fact', 'এই পুনরালোচনা তথ্য'), bn)}
        </li>`;
    }).filter(Boolean).join('');

    const total = [cardRows, questionRows, factRows].filter(Boolean).length;
    if (total === 0) {
      return `<p class="empty-inline">${esc(t(
        'Nothing bookmarked yet. Use the Bookmark button on a card, an exam question in its review, or a revision fact in a Subject Command Centre.',
        'এখনো কিছু বুকমার্ক করা হয়নি। কার্ডে, পরীক্ষার ফলাফলের প্রশ্নে বা বিষয় কমান্ড সেন্টারের পুনরালোচনা তথ্যে বুকমার্ক বোতাম ব্যবহার করুন।'
      ))}</p>`;
    }
    return `
      ${cardRows ? `<h3 class="recall-subhead">${esc(t(`Cards (${active('cards').length})`, `কার্ড (${active('cards').length})`))}</h3><ul class="bookmark-list">${cardRows}</ul>` : ''}
      ${questionRows ? `<h3 class="recall-subhead">${esc(t(`Exam questions (${active('questions').length})`, `পরীক্ষার প্রশ্ন (${active('questions').length})`))}</h3><ul class="bookmark-list">${questionRows}</ul>` : ''}
      ${factRows ? `<h3 class="recall-subhead">${esc(t(`Revision facts (${active('facts').length})`, `পুনরালোচনা তথ্য (${active('facts').length})`))}</h3><ul class="bookmark-list">${factRows}</ul>` : ''}`;
  }

  function noteTargetOptions(content, state, bn) {
    const options = [];
    const bookmarks = state.bookmarks || {};
    const active = (kind) => Object.keys(bookmarks[kind] || {}).filter((id) => bookmarks[kind][id] && bookmarks[kind][id].removed !== true);
    for (const id of active('cards')) {
      const card = content.cardsById && content.cardsById[id];
      if (card) options.push({ value: `card:${id}`, label: `${bn ? 'কার্ড' : 'Card'} · ${card.title}` });
    }
    for (const id of active('questions')) {
      const question = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(id) : null;
      if (question) options.push({ value: `question:${id}`, label: `${bn ? 'প্রশ্ন' : 'Question'} · ${String(question.q || '').slice(0, 70)}` });
    }
    for (const key of active('facts')) {
      const fact = parseFactKey(content, key);
      if (fact) options.push({ value: key, label: `${bn ? 'তথ্য' : 'Fact'} · ${fact.item.slice(0, 70)}` });
    }
    return options;
  }

  function targetLabel(content, key, bn) {
    if (key.startsWith('card:')) {
      const card = content.cardsById && content.cardsById[key.slice(5)];
      if (!card) return { label: bn ? 'কার্ড (মানচিত্রে নেই)' : 'Card (not on the map)', href: '' };
      return { label: `${bn ? 'কার্ড' : 'Card'} · ${card.title}`, href: `#/card/${encodeURIComponent(card.id)}` };
    }
    if (key.startsWith('question:')) {
      const question = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(key.slice(9)) : null;
      return { label: question ? `${bn ? 'প্রশ্ন' : 'Question'} · ${String(question.q || '').slice(0, 80)}` : (bn ? 'পরীক্ষার প্রশ্ন' : 'Exam question'), href: '' };
    }
    if (key.startsWith('fact:')) {
      const fact = parseFactKey(content, key);
      if (!fact) return { label: bn ? 'পুনরালোচনা তথ্য' : 'Revision fact', href: '' };
      return { label: `${bn ? 'তথ্য' : 'Fact'} · ${fact.item.slice(0, 80)}`, href: `#/subjects/${encodeURIComponent(fact.subjectId)}` };
    }
    return { label: key, href: '' };
  }

  function hubNotes(content, state, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const notes = state.notes && typeof state.notes === 'object' ? state.notes : {};
    const activeKeys = Object.keys(notes)
      .filter((key) => notes[key] && typeof notes[key].text === 'string' && notes[key].text.trim().length > 0)
      .sort((a, b) => String(notes[b].updatedAt).localeCompare(String(notes[a].updatedAt)) || (a < b ? -1 : a > b ? 1 : 0));
    const rows = activeKeys.map((key) => {
      const target = targetLabel(content, key, bn);
      return `
        <li class="note-row" data-note-target="${esc(key)}">
          <div class="note-row-head">
            ${target.href ? `<a class="inline-link" href="${esc(target.href)}"${langFor(target.label, bn)}>${esc(target.label)}</a>` : `<span class="note-target"${langFor(target.label, bn)}>${esc(target.label)}</span>`}
            <small>${esc(t('Updated', 'হালনাগাদ'))} ${esc(String(notes[key].updatedAt || '').slice(0, 10))}</small>
          </div>
          ${noteEditor(key, notes[key], bn)}
        </li>`;
    }).join('');
    const options = noteTargetOptions(content, state, bn);
    const addForm = options.length ? `
      <div class="note-add" data-role="note-editor" data-target="">
        <h3>${esc(t('Add a note to a bookmark', 'বুকমার্কে একটি নোট যোগ করুন'))}</h3>
        <label class="note-label" for="note-new-target">${esc(t('Choose a bookmarked item', 'বুকমার্ক করা একটি আইটেম বাছুন'))}</label>
        <select id="note-new-target" data-role="note-target">${options.map((option) => `<option value="${esc(option.value)}">${esc(option.label)}</option>`).join('')}</select>
        <label class="note-label" for="note-new-text">${esc(t('Personal note', 'ব্যক্তিগত নোট'))}</label>
        <textarea id="note-new-text" class="note-input" data-role="note-input" rows="2" maxlength="${esc(Core.NOTE_MAX_LENGTH || 4000)}" placeholder="${esc(t('Write a private note for yourself…', 'নিজের জন্য একটি গোপন নোট লিখুন…'))}"></textarea>
        <div class="note-actions"><button type="button" class="btn btn-secondary btn-small" data-action="note-save">${esc(t('Save note', 'নোট সংরক্ষণ করুন'))}</button></div>
      </div>` : `<p class="empty-inline">${esc(t(
        'Bookmark a card, exam question or revision fact first, then you can attach a personal note to it here. You can also add a note directly on a card or an exam review.',
        'আগে একটি কার্ড, পরীক্ষার প্রশ্ন বা পুনরালোচনা তথ্য বুকমার্ক করুন, তারপর এখানে তার সঙ্গে ব্যক্তিগত নোট যুক্ত করতে পারবেন। কার্ড বা পরীক্ষার ফলাফলেও সরাসরি নোট লেখা যায়।'
      ))}</p>`;
    return `${rows ? `<ul class="note-list">${rows}</ul>` : ''}${addForm}`;
  }

  V.recall = function (ctx) {
    const { content, state, todayKey } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const R = recallApi();
    if (!R) return `<section class="panel empty-panel"><h1>${esc(t('Recall Gym is unavailable.', 'রিকল জিম এখন পাওয়া যাচ্ছে না।'))}</h1><p class="lede">${esc(t('Reload the cockpit so the recall module can load.', 'রিকল অংশটি লোড করতে ককপিট আবার খুলুন।'))}</p></section>`;
    const stats = R.getRecallStats(content, state, todayKey);
    const decks = R.buildDecks(content, state, todayKey);
    const byId = {};
    for (const deck of decks) byId[deck.id] = deck;
    const emptyReasons = {
      weak: t(
        'No weak items yet. Cards marked “need another pass” and items graded Again appear here.',
        'এখনো দুর্বল আইটেম নেই। “আরেকবার দেখা দরকার” চিহ্নিত কার্ড ও Again দেওয়া আইটেম এখানে আসবে।'
      ),
      due: t(
        'Nothing is due right now. Review a subject deck to schedule spaced-repetition cards.',
        'এখন কিছু বাকি নেই। ব্যবধানভিত্তিক পুনরালোচনা চালু করতে একটি বিষয় ডেক দেখুন।'
      ),
      bookmarked: t(
        'Bookmark a card and its checks and recalls appear here as a deck.',
        'একটি কার্ড বুকমার্ক করলে তার দ্রুত যাচাই ও রিকল এখানে একটি ডেক হিসেবে দেখা যাবে।'
      )
    };
    const featured = ['weak', 'due', 'bookmarked'].map((id) => deckCard(byId[id], { emptyReason: emptyReasons[id], bn })).join('');
    const subjectDecks = decks.filter((deck) => deck.subjectId).map((deck) => deckCard(deck, { bn })).join('');

    return `
      <div class="recall-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Recall Gym · Bookmarks · Notes', 'রিকল জিম · বুকমার্ক · নোট'))}</p>
          <h1 class="page-title">${esc(t('Pull one fact back at a time.', 'একবারে একটি তথ্য ফিরিয়ে আনুন।'))}</h1>
          <p class="lede">${esc(t(
            'Flashcards are built from the quick checks and final recalls already written in your cards. Recall rounds are optional and never count toward Today’s capacity.',
            'ফ্ল্যাশকার্ড তৈরি হয়েছে কার্ডের ভেতরে লেখা দ্রুত যাচাই ও চূড়ান্ত রিকল থেকে। রিকল রাউন্ড ঐচ্ছিক এবং আজকের সীমায় কখনো ধরা হয় না।'
          ))}</p>
        </div>

        <section class="recall-stats" aria-label="${esc(t('Recall at a glance', 'এক নজরে রিকল'))}">
          <div class="plan-stat"><span class="plan-stat-label">${esc(t('Deck cards', 'ডেকের কার্ড'))}</span><strong>${esc(stats.total)}</strong><small>${esc(t('Quick checks and final recalls from all ready cards', 'সব প্রস্তুত কার্ডের দ্রুত যাচাই ও চূড়ান্ত রিকল'))}</small></div>
          <div class="plan-stat"><span class="plan-stat-label">${esc(t('Seen', 'দেখা হয়েছে'))}</span><strong>${esc(stats.seen)}</strong><small>${esc(t(`${stats.newCount} not scheduled yet`, `${stats.newCount}টি এখনো তালিকাভুক্ত হয়নি`))}</small></div>
          <div class="plan-stat"><span class="plan-stat-label">${esc(t('Due now', 'এখন বাকি'))}</span><strong>${esc(stats.due)}</strong><small>${esc(t('Seen cards whose review date has arrived', 'যেসব দেখা কার্ডের পুনরালোচনার তারিখ এসেছে'))}</small></div>
          <div class="plan-stat"><span class="plan-stat-label">${esc(t('Weak items', 'দুর্বল আইটেম'))}</span><strong>${esc(stats.weak)}</strong><small>${esc(t('From shaky cards or items graded Again', 'অনিশ্চিত কার্ড বা Again দেওয়া আইটেম থেকে'))}</small></div>
        </section>

        <section class="recall-decks-section" aria-labelledby="recall-decks-heading">
          <h2 id="recall-decks-heading" class="section-label">${esc(t('Decks', 'ডেক'))}</h2>
          <div class="recall-deck-grid">${featured}</div>
          <h3 class="recall-subhead">${esc(t('By subject', 'বিষয় অনুযায়ী'))}</h3>
          <div class="recall-deck-grid">${subjectDecks}</div>
        </section>

        <section class="panel recall-bookmarks-section" id="bookmarks" aria-labelledby="recall-bookmarks-heading">
          <h2 id="recall-bookmarks-heading">${esc(t('Bookmarks', 'বুকমার্ক'))}</h2>
          ${hubBookmarks(content, state, R, bn)}
        </section>

        <section class="panel recall-notes-section" id="notes" aria-labelledby="recall-notes-heading">
          <h2 id="recall-notes-heading">${esc(t('Personal notes', 'ব্যক্তিগত নোট'))}</h2>
          ${hubNotes(content, state, bn)}
        </section>
      </div>`;
  };

  function intervalText(preview, bn) {
    if (!preview) return '';
    if (!bn) return preview.label;
    if (preview.days <= 0) return 'আজ';
    return `${preview.days} দিন`;
  }

  V.recallDeck = function (ctx) {
    const { content, state, todayKey, params } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const R = recallApi();
    const deckId = params.id;
    const deck = R ? R.getDeck(content, state, todayKey, deckId) : null;
    if (!R || !deck) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">${esc(t('Recall Gym', 'রিকল জিম'))}</p>
          <h1>${esc(t('That deck is not here.', 'এই ডেকটি এখানে নেই।'))}</h1>
          <p class="lede">${esc(t('Choose a weak, due, bookmarked or subject deck from the Recall Gym.', 'রিকল জিম থেকে দুর্বল, বাকি, বুকমার্ক করা বা বিষয়ভিত্তিক ডেক বাছুন।'))}</p>
          <a class="btn btn-secondary" href="#/recall">${esc(t('Back to Recall Gym', 'রিকল জিমে ফিরুন'))}</a>
        </section>`;
    }
    const back = `<a class="back-link" href="#/recall">${esc(t('← Recall Gym', '← রিকল জিম'))}</a>`;
    const session = ctx.recallSession && ctx.recallSession.deckId === deckId ? ctx.recallSession : null;

    if (session && session.complete) {
      const stats = session.stats || { again: 0, good: 0, easy: 0 };
      const total = stats.again + stats.good + stats.easy;
      return `
        <div class="recall-deck-view"${bn ? ' lang="bn"' : ''}>
          ${back}
          <section class="panel recall-summary" aria-labelledby="recall-summary-heading">
            <p class="kicker"${langFor(session.title, bn)}>${esc(session.title)}</p>
            <h1 id="recall-summary-heading">${esc(t('Round complete.', 'রাউন্ড সম্পন্ন।'))}</h1>
            <p class="lede">${esc(t(
              `You graded ${total} card${total === 1 ? '' : 's'}: ${stats.good} good, ${stats.easy} easy, ${stats.again} again.`,
              `আপনি ${total}টি কার্ড মূল্যায়ন করেছেন: ${stats.good}টি ভালো, ${stats.easy}টি সহজ, ${stats.again}টি আবার।`
            ))}</p>
            <p class="plan-copy">${esc(t(
              'Graded cards are scheduled automatically. “Again” cards stay in today’s due deck; good and easy cards return after 1 day or more.',
              'মূল্যায়িত কার্ড স্বয়ংক্রিয়ভাবে নির্ধারিত হয়। “আবার” কার্ড আজকের বাকি ডেকে থাকে; ভালো ও সহজ কার্ড ১ দিন বা পরে ফিরে আসে।'
            ))}</p>
            <div class="exam-card-actions">
              <button type="button" class="btn btn-primary" data-action="recall-start" data-deck-id="${esc(deckId)}">${esc(t('Another round', 'আরেকটি রাউন্ড'))}</button>
              <a class="btn btn-secondary" href="#/recall">${esc(t('Back to Recall Gym', 'রিকল জিমে ফিরুন'))}</a>
            </div>
          </section>
        </div>`;
    }

    if (!session) {
      const empty = deck.items.length === 0;
      return `
        <div class="recall-deck-view"${bn ? ' lang="bn"' : ''}>
          ${back}
          <section class="panel recall-deck-intro" aria-labelledby="recall-deck-heading">
            <p class="kicker">${esc(t('Recall deck', 'রিকল ডেক'))}</p>
            <h1 id="recall-deck-heading"${langFor(deck.meta.title, bn)}>${esc(deck.meta.title)}</h1>
            <p class="lede"${langFor(deck.meta.description, bn)}>${esc(deck.meta.description)}</p>
            <p class="plan-copy">${esc(t(
              `${deckCounts(deck.meta, false)} · ${deck.meta.itemCount} card${deck.meta.itemCount === 1 ? '' : 's'} in this deck. A round shows up to ${R.SESSION_LIMIT} cards; grade Again to see a card once more at the end of the round.`,
              `${deckCounts(deck.meta, true)} · এই ডেকে ${deck.meta.itemCount}টি কার্ড। এক রাউন্ডে সর্বোচ্চ ${R.SESSION_LIMIT}টি কার্ড আসে; আবার দিলে রাউন্ডের শেষে কার্ডটি আরেকবার দেখতে পাবেন।`
            ))}</p>
            ${empty
              ? `<p class="empty-inline">${esc(t('Nothing to review in this deck right now.', 'এই ডেকে এই মুহূর্তে পুনরালোচনার কিছু নেই।'))}</p>`
              : `<button type="button" class="btn btn-primary" data-action="recall-start" data-deck-id="${esc(deckId)}">${esc(t('Start round', 'রাউন্ড শুরু করুন'))}</button>`}
            <p class="field-note">${esc(t('Recall rounds are optional and separate from Today’s normal capacity.', 'রিকল রাউন্ড ঐচ্ছিক এবং আজকের সাধারণ সীমা থেকে আলাদা।'))}</p>
          </section>
        </div>`;
    }

    const itemId = session.itemIds[session.index];
    const item = R.catalogMap(R.buildCatalog(content)).get(itemId);
    if (!item) {
      return `
        <div class="recall-deck-view"${bn ? ' lang="bn"' : ''}>
          ${back}
          <section class="panel empty-panel">
            <h1>${esc(t('This card is not available.', 'এই কার্ডটি এখন পাওয়া যাচ্ছে না।'))}</h1>
            <p class="lede">${esc(t('It may have been removed from the content. Start the deck again.', 'বিষয়বস্তু থেকে এটি সরানো হতে পারে। ডেকটি আবার শুরু করুন।'))}</p>
            <a class="btn btn-secondary" href="#/recall/${encodeURIComponent(deckId)}">${esc(t('Back to deck', 'ডেকে ফিরুন'))}</a>
          </section>
        </div>`;
    }
    const entry = R.entryFor(state, itemId);
    const previews = R.previewIntervals(entry);
    const subject = content.subjectsById && content.subjectsById[item.subjectId];
    const subjectTitle = subject ? (bn ? (subject.titleBn || subject.title) : subject.title) : item.subjectId;
    const position = Math.min(session.index + 1, session.itemIds.length);
    return `
      <div class="recall-deck-view"${bn ? ' lang="bn"' : ''}>
        ${back}
        <section class="recall-card" aria-labelledby="recall-card-heading" data-item-id="${esc(item.id)}" data-kind="${esc(item.kind)}">
          <header class="recall-card-head">
            <p class="kicker">${esc(t(item.kind === 'check' ? 'Quick check' : 'Final recall', item.kind === 'check' ? 'দ্রুত যাচাই' : 'চূড়ান্ত রিকল'))} · ${esc(subjectTitle)}${item.clusterTitle ? ` · ${esc(item.clusterTitle)}` : ''}</p>
            <span class="pill pill-soft">${esc(position)} / ${esc(session.itemIds.length)}</span>
          </header>
          <h1 id="recall-card-heading"${langFor(item.prompt, bn)}>${esc(item.prompt)}</h1>
          <p class="recall-from"><a class="inline-link" href="#/card/${encodeURIComponent(item.cardId)}"${langFor(item.cardTitle, bn)}>${esc(item.cardTitle)}</a></p>
          ${session.revealed
            ? `<div class="recall-answer" data-role="recall-answer"${langFor(item.answer, bn)}>${esc(item.answer)}</div>
               <div class="recall-grades" role="group" aria-label="${esc(t('Grade this card', 'এই কার্ডের মূল্যায়ন দিন'))}">
                 <button type="button" class="btn btn-quiet recall-grade grade-again" data-action="recall-grade" data-grade="again">${esc(t('Again', 'আবার'))} <small>${esc(intervalText(previews.again, bn))}</small></button>
                 <button type="button" class="btn btn-primary recall-grade grade-good" data-action="recall-grade" data-grade="good">${esc(t('Good', 'ভালো'))} <small>${esc(intervalText(previews.good, bn))}</small></button>
                 <button type="button" class="btn btn-secondary recall-grade grade-easy" data-action="recall-grade" data-grade="easy">${esc(t('Easy', 'সহজ'))} <small>${esc(intervalText(previews.easy, bn))}</small></button>
               </div>`
            : `<button type="button" class="btn btn-primary" data-action="recall-reveal">${esc(t('Show answer', 'উত্তর দেখান'))}</button>
               <p class="field-note">${esc(t('Try to say the answer out loud first, then reveal it.', 'আগে জোরে উত্তরটি বলার চেষ্টা করুন, তারপর দেখুন।'))}</p>`}
        </section>
        <p class="plan-footnote">${esc(t('Recall rounds are optional and do not use Today’s capacity.', 'রিকল রাউন্ড ঐচ্ছিক এবং আজকের সীমা ব্যবহার করে না।'))}</p>
      </div>`;
  };

  V.recallBits = {
    recallApi,
    factKey,
    parseFactKey,
    bookmarkButton,
    noteEditor,
    deckCard,
    deckCounts
  };
})(window);
