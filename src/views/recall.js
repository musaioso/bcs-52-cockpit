(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function recallApi() {
    return root.BCSRecall || (Core && Core.Recall) || null;
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function langFor(value) {
    return looksBangla(value) ? ' lang="bn"' : '';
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
      subjectTitle: subject ? subject.title : subjectId
    };
  }

  function bookmarkButton(kind, id, active, label) {
    return `<button type="button" class="btn btn-quiet btn-small bookmark-btn${active ? ' is-active' : ''}" data-action="bookmark-toggle" data-kind="${esc(kind)}" data-id="${esc(id)}" aria-pressed="${active ? 'true' : 'false'}" aria-label="${esc(`${active ? 'Remove bookmark from' : 'Bookmark'} ${label || 'item'}`)}">${active ? '★ Bookmarked' : '☆ Bookmark'}</button>`;
  }

  function noteEditor(targetKey, note) {
    const hasNote = Boolean(note && note.text);
    return `
      <div class="note-editor" data-role="note-editor" data-target="${esc(targetKey)}">
        <label class="note-label" for="note-${esc(targetKey.replace(/[^a-zA-Z0-9_-]/g, '-'))}">Personal note</label>
        <textarea id="note-${esc(targetKey.replace(/[^a-zA-Z0-9_-]/g, '-'))}" class="note-input" data-role="note-input" rows="2" maxlength="${esc(Core.NOTE_MAX_LENGTH || 4000)}" placeholder="Write a private note for yourself…"${langFor(note && note.text ? note.text : '')}>${esc(note && note.text ? note.text : '')}</textarea>
        <div class="note-actions">
          <button type="button" class="btn btn-secondary btn-small" data-action="note-save" data-target="${esc(targetKey)}">Save note</button>
          ${hasNote ? `<button type="button" class="btn btn-quiet btn-small" data-action="note-delete" data-target="${esc(targetKey)}">Delete note</button>` : ''}
        </div>
      </div>`;
  }

  function deckCounts(deck) {
    const parts = [];
    if (deck.dueCount > 0) parts.push(`${deck.dueCount} due`);
    if (deck.newCount > 0) parts.push(`${deck.newCount} new`);
    if (deck.learningCount > 0) parts.push(`${deck.learningCount} scheduled later`);
    return parts.join(' · ') || 'No cards yet';
  }

  function deckCard(deck, options = {}) {
    const emptyReason = options.emptyReason || '';
    return `
      <article class="recall-deck-card${deck.available ? '' : ' is-empty'}" data-deck-id="${esc(deck.id)}">
        <div class="recall-deck-head">
          <p class="kicker">${esc(deck.itemCount)} card${deck.itemCount === 1 ? '' : 's'}</p>
          <h3${langFor(deck.title)}>${esc(deck.title)}</h3>
        </div>
        <p class="recall-deck-desc">${esc(deck.description)}</p>
        <p class="recall-deck-counts">${esc(deckCounts(deck))}</p>
        ${deck.available
          ? `<button type="button" class="btn btn-secondary btn-small" data-action="recall-start" data-deck-id="${esc(deck.id)}">Start round</button>`
          : `<p class="empty-inline">${esc(emptyReason || 'Nothing in this deck yet.')}</p>`}
      </article>`;
  }

  function hubBookmarks(content, state, R) {
    const active = (kind) => {
      const group = state.bookmarks && state.bookmarks[kind] ? state.bookmarks[kind] : {};
      return Object.keys(group).filter((id) => group[id] && group[id].removed !== true).sort();
    };
    const cardRows = active('cards').map((id) => {
      const card = content.cardsById && content.cardsById[id];
      if (!card) return '';
      return `
        <li class="bookmark-row" data-bookmark-kind="cards" data-bookmark-id="${esc(id)}">
          <div class="bookmark-body">
            <a class="inline-link" href="#/card/${encodeURIComponent(id)}"${langFor(card.title)}>${esc(card.title)}</a>
            <small>Card · ${esc((content.subjectsById && content.subjectsById[card.subjectId] && content.subjectsById[card.subjectId].title) || card.subjectId)}</small>
          </div>
          ${bookmarkButton('cards', id, true, card.title)}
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
            <span class="bookmark-text"${langFor(snippet)}>${esc(snippet)}</span>
            <small>${esc(subject ? subject.title : question.subjectId)} · Answer: ${esc(answer)}</small>
          </div>
          ${bookmarkButton('questions', id, true, 'this question')}
        </li>`;
    }).filter(Boolean).join('');

    const factRows = active('facts').map((key) => {
      const fact = parseFactKey(content, key);
      if (!fact) return '';
      return `
        <li class="bookmark-row" data-bookmark-kind="facts" data-bookmark-id="${esc(key)}">
          <div class="bookmark-body">
            <span class="bookmark-text"${langFor(fact.item)}>${esc(fact.item)}</span>
            <small><a class="inline-link" href="#/subjects/${encodeURIComponent(fact.subjectId)}">${esc(fact.subjectTitle)}</a> · ${esc(fact.groupTitle)}</small>
          </div>
          ${bookmarkButton('facts', key, true, 'this revision fact')}
        </li>`;
    }).filter(Boolean).join('');

    const total = [cardRows, questionRows, factRows].filter(Boolean).length;
    if (total === 0) {
      return '<p class="empty-inline">Nothing bookmarked yet. Use the Bookmark button on a card, an exam question in its review, or a revision fact in a Subject Command Centre.</p>';
    }
    return `
      ${cardRows ? `<h3 class="recall-subhead">Cards (${active('cards').length})</h3><ul class="bookmark-list">${cardRows}</ul>` : ''}
      ${questionRows ? `<h3 class="recall-subhead">Exam questions (${active('questions').length})</h3><ul class="bookmark-list">${questionRows}</ul>` : ''}
      ${factRows ? `<h3 class="recall-subhead">Revision facts (${active('facts').length})</h3><ul class="bookmark-list">${factRows}</ul>` : ''}`;
  }

  function noteTargetOptions(content, state) {
    const options = [];
    const bookmarks = state.bookmarks || {};
    const active = (kind) => Object.keys(bookmarks[kind] || {}).filter((id) => bookmarks[kind][id] && bookmarks[kind][id].removed !== true);
    for (const id of active('cards')) {
      const card = content.cardsById && content.cardsById[id];
      if (card) options.push({ value: `card:${id}`, label: `Card · ${card.title}` });
    }
    for (const id of active('questions')) {
      const question = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(id) : null;
      if (question) options.push({ value: `question:${id}`, label: `Question · ${String(question.q || '').slice(0, 70)}` });
    }
    for (const key of active('facts')) {
      const fact = parseFactKey(content, key);
      if (fact) options.push({ value: key, label: `Fact · ${fact.item.slice(0, 70)}` });
    }
    return options;
  }

  function targetLabel(content, key) {
    if (key.startsWith('card:')) {
      const card = content.cardsById && content.cardsById[key.slice(5)];
      if (!card) return { label: 'Card (not on the map)', href: '' };
      return { label: `Card · ${card.title}`, href: `#/card/${encodeURIComponent(card.id)}` };
    }
    if (key.startsWith('question:')) {
      const question = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(key.slice(9)) : null;
      return { label: question ? `Question · ${String(question.q || '').slice(0, 80)}` : 'Exam question', href: '' };
    }
    if (key.startsWith('fact:')) {
      const fact = parseFactKey(content, key);
      if (!fact) return { label: 'Revision fact', href: '' };
      return { label: `Fact · ${fact.item.slice(0, 80)}`, href: `#/subjects/${encodeURIComponent(fact.subjectId)}` };
    }
    return { label: key, href: '' };
  }

  function hubNotes(content, state) {
    const notes = state.notes && typeof state.notes === 'object' ? state.notes : {};
    const activeKeys = Object.keys(notes)
      .filter((key) => notes[key] && typeof notes[key].text === 'string' && notes[key].text.trim().length > 0)
      .sort((a, b) => String(notes[b].updatedAt).localeCompare(String(notes[a].updatedAt)) || (a < b ? -1 : a > b ? 1 : 0));
    const rows = activeKeys.map((key) => {
      const target = targetLabel(content, key);
      return `
        <li class="note-row" data-note-target="${esc(key)}">
          <div class="note-row-head">
            ${target.href ? `<a class="inline-link" href="${esc(target.href)}"${langFor(target.label)}>${esc(target.label)}</a>` : `<span class="note-target"${langFor(target.label)}>${esc(target.label)}</span>`}
            <small>Updated ${esc(String(notes[key].updatedAt || '').slice(0, 10))}</small>
          </div>
          ${noteEditor(key, notes[key])}
        </li>`;
    }).join('');
    const options = noteTargetOptions(content, state);
    const addForm = options.length ? `
      <div class="note-add" data-role="note-editor" data-target="">
        <h3>Add a note to a bookmark</h3>
        <label class="note-label" for="note-new-target">Choose a bookmarked item</label>
        <select id="note-new-target" data-role="note-target">${options.map((option) => `<option value="${esc(option.value)}">${esc(option.label)}</option>`).join('')}</select>
        <label class="note-label" for="note-new-text">Personal note</label>
        <textarea id="note-new-text" class="note-input" data-role="note-input" rows="2" maxlength="${esc(Core.NOTE_MAX_LENGTH || 4000)}" placeholder="Write a private note for yourself…"></textarea>
        <div class="note-actions"><button type="button" class="btn btn-secondary btn-small" data-action="note-save">Save note</button></div>
      </div>` : '<p class="empty-inline">Bookmark a card, exam question or revision fact first, then you can attach a personal note to it here. You can also add a note directly on a card or an exam review.</p>';
    return `${rows ? `<ul class="note-list">${rows}</ul>` : ''}${addForm}`;
  }

  V.recall = function (ctx) {
    const { content, state, todayKey } = ctx;
    const R = recallApi();
    if (!R) return '<section class="panel empty-panel"><h1>Recall Gym is unavailable.</h1><p class="lede">Reload the cockpit so the recall module can load.</p></section>';
    const stats = R.getRecallStats(content, state, todayKey);
    const decks = R.buildDecks(content, state, todayKey);
    const byId = {};
    for (const deck of decks) byId[deck.id] = deck;
    const emptyReasons = {
      weak: 'No weak items yet. Cards marked “need another pass” and items graded Again appear here.',
      due: 'Nothing is due right now. Review a subject deck to schedule spaced-repetition cards.',
      bookmarked: 'Bookmark a card and its checks and recalls appear here as a deck.'
    };
    const featured = ['weak', 'due', 'bookmarked'].map((id) => deckCard(byId[id], { emptyReason: emptyReasons[id] })).join('');
    const subjectDecks = decks.filter((deck) => deck.subjectId).map((deck) => deckCard(deck)).join('');

    return `
      <div class="recall-view">
        <div class="view-heading">
          <p class="kicker">Recall Gym · Bookmarks · Notes</p>
          <h1 class="page-title">Pull one fact back at a time.</h1>
          <p class="lede">Flashcards are built from the quick checks and final recalls already written in your cards. Recall rounds are optional and never count toward Today’s capacity.</p>
        </div>

        <section class="recall-stats" aria-label="Recall at a glance">
          <div class="plan-stat"><span class="plan-stat-label">Deck cards</span><strong>${esc(stats.total)}</strong><small>Quick checks and final recalls from all ready cards</small></div>
          <div class="plan-stat"><span class="plan-stat-label">Seen</span><strong>${esc(stats.seen)}</strong><small>${esc(stats.newCount)} not scheduled yet</small></div>
          <div class="plan-stat"><span class="plan-stat-label">Due now</span><strong>${esc(stats.due)}</strong><small>Seen cards whose review date has arrived</small></div>
          <div class="plan-stat"><span class="plan-stat-label">Weak items</span><strong>${esc(stats.weak)}</strong><small>From shaky cards or items graded Again</small></div>
        </section>

        <section class="recall-decks-section" aria-labelledby="recall-decks-heading">
          <h2 id="recall-decks-heading" class="section-label">Decks</h2>
          <div class="recall-deck-grid">${featured}</div>
          <h3 class="recall-subhead">By subject</h3>
          <div class="recall-deck-grid">${subjectDecks}</div>
        </section>

        <section class="panel recall-bookmarks-section" id="bookmarks" aria-labelledby="recall-bookmarks-heading">
          <h2 id="recall-bookmarks-heading">Bookmarks</h2>
          ${hubBookmarks(content, state, R)}
        </section>

        <section class="panel recall-notes-section" id="notes" aria-labelledby="recall-notes-heading">
          <h2 id="recall-notes-heading">Personal notes</h2>
          ${hubNotes(content, state)}
        </section>
      </div>`;
  };

  V.recallDeck = function (ctx) {
    const { content, state, todayKey, params } = ctx;
    const R = recallApi();
    const deckId = params.id;
    const deck = R ? R.getDeck(content, state, todayKey, deckId) : null;
    if (!R || !deck) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">Recall Gym</p>
          <h1>That deck is not here.</h1>
          <p class="lede">Choose a weak, due, bookmarked or subject deck from the Recall Gym.</p>
          <a class="btn btn-secondary" href="#/recall">Back to Recall Gym</a>
        </section>`;
    }
    const back = '<a class="back-link" href="#/recall">← Recall Gym</a>';
    const session = ctx.recallSession && ctx.recallSession.deckId === deckId ? ctx.recallSession : null;

    if (session && session.complete) {
      const stats = session.stats || { again: 0, good: 0, easy: 0 };
      return `
        <div class="recall-deck-view">
          ${back}
          <section class="panel recall-summary" aria-labelledby="recall-summary-heading">
            <p class="kicker">${esc(session.title)}</p>
            <h1 id="recall-summary-heading">Round complete.</h1>
            <p class="lede">You graded ${esc(stats.again + stats.good + stats.easy)} card${stats.again + stats.good + stats.easy === 1 ? '' : 's'}: ${esc(stats.good)} good, ${esc(stats.easy)} easy, ${esc(stats.again)} again.</p>
            <p class="plan-copy">Graded cards are scheduled automatically. “Again” cards stay in today’s due deck; good and easy cards return after 1 day or more.</p>
            <div class="exam-card-actions">
              <button type="button" class="btn btn-primary" data-action="recall-start" data-deck-id="${esc(deckId)}">Another round</button>
              <a class="btn btn-secondary" href="#/recall">Back to Recall Gym</a>
            </div>
          </section>
        </div>`;
    }

    if (!session) {
      const empty = deck.items.length === 0;
      return `
        <div class="recall-deck-view">
          ${back}
          <section class="panel recall-deck-intro" aria-labelledby="recall-deck-heading">
            <p class="kicker">Recall deck</p>
            <h1 id="recall-deck-heading"${langFor(deck.meta.title)}>${esc(deck.meta.title)}</h1>
            <p class="lede">${esc(deck.meta.description)}</p>
            <p class="plan-copy">${esc(deckCounts(deck.meta))} · ${esc(deck.meta.itemCount)} card${deck.meta.itemCount === 1 ? '' : 's'} in this deck. A round shows up to ${esc(R.SESSION_LIMIT)} cards; grade Again to see a card once more at the end of the round.</p>
            ${empty
              ? '<p class="empty-inline">Nothing to review in this deck right now.</p>'
              : `<button type="button" class="btn btn-primary" data-action="recall-start" data-deck-id="${esc(deckId)}">Start round</button>`}
            <p class="field-note">Recall rounds are optional and separate from Today’s normal capacity.</p>
          </section>
        </div>`;
    }

    const itemId = session.itemIds[session.index];
    const item = R.catalogMap(R.buildCatalog(content)).get(itemId);
    if (!item) {
      return `
        <div class="recall-deck-view">
          ${back}
          <section class="panel empty-panel">
            <h1>This card is not available.</h1>
            <p class="lede">It may have been removed from the content. Start the deck again.</p>
            <a class="btn btn-secondary" href="#/recall/${encodeURIComponent(deckId)}">Back to deck</a>
          </section>
        </div>`;
    }
    const entry = R.entryFor(state, itemId);
    const previews = R.previewIntervals(entry);
    const subject = content.subjectsById && content.subjectsById[item.subjectId];
    const position = Math.min(session.index + 1, session.itemIds.length);
    return `
      <div class="recall-deck-view">
        ${back}
        <section class="recall-card" aria-labelledby="recall-card-heading" data-item-id="${esc(item.id)}" data-kind="${esc(item.kind)}">
          <header class="recall-card-head">
            <p class="kicker">${esc(item.kind === 'check' ? 'Quick check' : 'Final recall')} · ${esc(subject ? subject.title : item.subjectId)}${item.clusterTitle ? ` · ${esc(item.clusterTitle)}` : ''}</p>
            <span class="pill pill-soft">${esc(position)} / ${esc(session.itemIds.length)}</span>
          </header>
          <h1 id="recall-card-heading"${langFor(item.prompt)}>${esc(item.prompt)}</h1>
          <p class="recall-from"><a class="inline-link" href="#/card/${encodeURIComponent(item.cardId)}"${langFor(item.cardTitle)}>${esc(item.cardTitle)}</a></p>
          ${session.revealed
            ? `<div class="recall-answer" data-role="recall-answer"${langFor(item.answer)}>${esc(item.answer)}</div>
               <div class="recall-grades" role="group" aria-label="Grade this card">
                 <button type="button" class="btn btn-quiet recall-grade grade-again" data-action="recall-grade" data-grade="again">Again <small>${esc(previews.again.label)}</small></button>
                 <button type="button" class="btn btn-primary recall-grade grade-good" data-action="recall-grade" data-grade="good">Good <small>${esc(previews.good.label)}</small></button>
                 <button type="button" class="btn btn-secondary recall-grade grade-easy" data-action="recall-grade" data-grade="easy">Easy <small>${esc(previews.easy.label)}</small></button>
               </div>`
            : `<button type="button" class="btn btn-primary" data-action="recall-reveal">Show answer</button>
               <p class="field-note">Try to say the answer out loud first, then reveal it.</p>`}
        </section>
        <p class="plan-footnote">Recall rounds are optional and do not use Today’s capacity.</p>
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
