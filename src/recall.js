(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.BCSRecall = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const SUBJECT_ORDER = [
    'bangla',
    'english',
    'bangladesh',
    'international',
    'geography',
    'science',
    'ict',
    'math',
    'mental',
    'ethics'
  ];
  const BOX_INTERVALS = [0, 1, 3, 7, 16, 35];
  const MAX_BOX = BOX_INTERVALS.length - 1;
  const GRADES = ['again', 'good', 'easy'];
  const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
  const ITEM_ID_RE = /^(check|recall):[A-Za-z0-9_-]+:\d+$/;
  const SESSION_LIMIT = 20;

  function isObj(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function isText(value) {
    return typeof value === 'string' && value.trim().length > 0;
  }

  function isValidDay(value) {
    if (typeof value !== 'string' || !DAY_RE.test(value)) return false;
    const [y, m, d] = value.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    return date.getUTCFullYear() === y && date.getUTCMonth() === m - 1 && date.getUTCDate() === d;
  }

  function dayKey(date) {
    const value = date instanceof Date ? date : new Date(date);
    if (Number.isNaN(value.getTime())) throw new Error('Invalid date for dayKey.');
    const y = String(value.getFullYear()).padStart(4, '0');
    const m = String(value.getMonth() + 1).padStart(2, '0');
    const d = String(value.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function addDays(key, n) {
    if (!isValidDay(key)) throw new Error(`Invalid day key: ${key}`);
    const [y, m, d] = key.split('-').map(Number);
    const date = new Date(Date.UTC(y, m - 1, d));
    date.setUTCDate(date.getUTCDate() + n);
    const yy = String(date.getUTCFullYear()).padStart(4, '0');
    const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(date.getUTCDate()).padStart(2, '0');
    return `${yy}-${mm}-${dd}`;
  }

  function buildCatalog(content) {
    const items = [];
    const cards = content && Array.isArray(content.cards) ? content.cards : [];
    for (const card of cards) {
      if (!isObj(card) || card.ready !== true || !isText(card.id)) continue;
      const clusters = Array.isArray(card.clusters) ? card.clusters : [];
      clusters.forEach((cluster, index) => {
        const check = cluster && isObj(cluster.check) ? cluster.check : null;
        if (!check || !isText(check.prompt) || !isText(check.answer)) return;
        items.push({
          id: `check:${card.id}:${index}`,
          kind: 'check',
          cardId: card.id,
          subjectId: card.subjectId,
          cardTitle: card.title || card.id,
          clusterTitle: cluster.title || '',
          prompt: check.prompt,
          answer: check.answer
        });
      });
      const recalls = Array.isArray(card.recalls) ? card.recalls : [];
      recalls.forEach((recall, index) => {
        if (!isObj(recall) || !isText(recall.prompt) || !isText(recall.answer)) return;
        items.push({
          id: `recall:${card.id}:${index}`,
          kind: 'recall',
          cardId: card.id,
          subjectId: card.subjectId,
          cardTitle: card.title || card.id,
          clusterTitle: '',
          prompt: recall.prompt,
          answer: recall.answer
        });
      });
    }
    return items;
  }

  function catalogMap(items) {
    const map = new Map();
    for (const item of items) map.set(item.id, item);
    return map;
  }

  function recallEntries(state) {
    return state && isObj(state.recall) && isObj(state.recall.items) ? state.recall.items : {};
  }

  function entryFor(state, itemId) {
    const entries = recallEntries(state);
    return isObj(entries[itemId]) ? entries[itemId] : null;
  }

  function isDue(entry, todayKey) {
    return Boolean(entry && isValidDay(entry.due) && isValidDay(todayKey) && entry.due <= todayKey);
  }

  function weakCardIds(content, state) {
    const progress = state && isObj(state.progress) ? state.progress : {};
    const ids = new Set();
    for (const card of content && Array.isArray(content.cards) ? content.cards : []) {
      const entry = progress[card.id];
      if (isObj(entry) && entry.status === 'done-needs-pass') ids.add(card.id);
    }
    return ids;
  }

  function bookmarkedCardIds(state) {
    const cards = state && isObj(state.bookmarks) && isObj(state.bookmarks.cards) ? state.bookmarks.cards : {};
    const ids = new Set();
    for (const [id, entry] of Object.entries(cards)) {
      if (isObj(entry) && entry.removed !== true) ids.add(id);
    }
    return ids;
  }

  function deckItems(content, state, todayKey, deckId) {
    const catalog = buildCatalog(content);
    const entries = recallEntries(state);
    const weakCards = weakCardIds(content, state);
    if (deckId === 'weak') {
      return catalog.filter((item) => {
        const entry = entries[item.id];
        return weakCards.has(item.cardId) || (isObj(entry) && entry.lapses > 0);
      });
    }
    if (deckId === 'bookmarked') {
      const saved = bookmarkedCardIds(state);
      return catalog.filter((item) => saved.has(item.cardId));
    }
    if (deckId === 'due') {
      return catalog.filter((item) => isDue(entries[item.id], todayKey));
    }
    if (deckId.startsWith('subject-')) {
      const subjectId = deckId.slice('subject-'.length);
      if (!SUBJECT_ORDER.includes(subjectId)) return null;
      return catalog.filter((item) => item.subjectId === subjectId);
    }
    return null;
  }

  function deckMeta(content, state, todayKey, deckId, items) {
    const langBn = Boolean(state && isObj(state.settings) && state.settings.displayLanguage === 'bn-first');
    const entries = recallEntries(state);
    let fresh = 0;
    let due = 0;
    let learning = 0;
    for (const item of items) {
      const entry = entries[item.id];
      if (!isObj(entry)) fresh++;
      else if (isDue(entry, todayKey)) due++;
      else learning++;
    }
    const subject = deckId.startsWith('subject-')
      ? content.subjectsById && content.subjectsById[deckId.slice('subject-'.length)]
      : null;
    const subjectTitle = subject ? (langBn ? (subject.titleBn || subject.title) : subject.title) : '';
    const titlesEn = {
      weak: 'Weak items',
      due: 'Due now',
      bookmarked: 'Bookmarked cards'
    };
    const titlesBn = {
      weak: 'দুর্বল আইটেম',
      due: 'এখন বাকি',
      bookmarked: 'বুকমার্ক করা কার্ড'
    };
    const descriptionsEn = {
      weak: 'Flashcards from cards marked “needs another pass”, plus any item you graded Again before.',
      due: 'Seen cards whose spaced-repetition date has arrived.',
      bookmarked: 'Checks and recalls from the cards you bookmarked.'
    };
    const descriptionsBn = {
      weak: '“আরেকবার দেখা দরকার” চিহ্নিত কার্ডের ফ্ল্যাশকার্ড, সঙ্গে আগে Again দেওয়া যেকোনো আইটেম।',
      due: 'যেসব দেখে নেওয়া কার্ডের ব্যবধানভিত্তিক পুনরালোচনার তারিখ এসেছে।',
      bookmarked: 'আপনি বুকমার্ক করা কার্ডের দ্রুত যাচাই ও চূড়ান্ত রিকল।'
    };
    const titles = langBn ? titlesBn : titlesEn;
    const descriptions = langBn ? descriptionsBn : descriptionsEn;
    return {
      id: deckId,
      title: titles[deckId] || (subject ? subjectTitle : deckId),
      description: descriptions[deckId] || (subject
        ? (langBn
          ? `${subjectTitle}-এর সব দ্রুত যাচাই ও চূড়ান্ত রিকল।`
          : `All quick checks and final recalls in ${subjectTitle}.`)
        : ''),
      subjectId: subject ? subject.id : null,
      itemCount: items.length,
      newCount: fresh,
      dueCount: due,
      learningCount: learning,
      available: items.length > 0
    };
  }

  function buildDecks(content, state, todayKey) {
    const decks = [];
    for (const id of ['weak', 'due', 'bookmarked']) {
      const items = deckItems(content, state, todayKey, id) || [];
      decks.push(deckMeta(content, state, todayKey, id, items));
    }
    for (const subjectId of SUBJECT_ORDER) {
      if (!content || !content.subjectsById || !content.subjectsById[subjectId]) continue;
      const id = `subject-${subjectId}`;
      const items = deckItems(content, state, todayKey, id) || [];
      decks.push(deckMeta(content, state, todayKey, id, items));
    }
    return decks;
  }

  function getDeck(content, state, todayKey, deckId) {
    if (typeof deckId !== 'string' || !deckId) return null;
    const items = deckItems(content, state, todayKey, deckId);
    if (!items) return null;
    return { meta: deckMeta(content, state, todayKey, deckId, items), items };
  }

  function getRecallStats(content, state, todayKey) {
    const catalog = buildCatalog(content);
    const entries = recallEntries(state);
    let seen = 0;
    let due = 0;
    let weak = 0;
    const weakCards = weakCardIds(content, state);
    for (const item of catalog) {
      const entry = entries[item.id];
      if (isObj(entry)) {
        seen++;
        if (isDue(entry, todayKey)) due++;
      }
      if (weakCards.has(item.cardId) || (isObj(entry) && entry.lapses > 0)) weak++;
    }
    return {
      total: catalog.length,
      seen,
      newCount: catalog.length - seen,
      due,
      weak,
      dueDeck: catalog.filter((item) => isDue(entries[item.id], todayKey)).length,
      weakDeck: (deckItems(content, state, todayKey, 'weak') || []).length
    };
  }

  function scheduleFor(entry, grade, todayKey, nowIso) {
    if (!GRADES.includes(grade)) throw new Error('Grade must be "again", "good" or "easy".');
    if (!isValidDay(todayKey)) throw new Error('Invalid day key.');
    const prev = isObj(entry) ? entry : null;
    const box = prev && Number.isInteger(prev.box) ? Math.min(MAX_BOX, Math.max(0, prev.box)) : 0;
    const reps = prev && Number.isInteger(prev.reps) && prev.reps >= 0 ? prev.reps : 0;
    const lapses = prev && Number.isInteger(prev.lapses) && prev.lapses >= 0 ? prev.lapses : 0;
    if (grade === 'again') {
      return { box: 0, reps: reps + 1, lapses: lapses + 1, due: todayKey, lastReviewedAt: nowIso };
    }
    const nextBox = Math.min(MAX_BOX, grade === 'good' ? box + 1 : box + 2);
    return {
      box: nextBox,
      reps: reps + 1,
      lapses,
      due: addDays(todayKey, BOX_INTERVALS[nextBox]),
      lastReviewedAt: nowIso
    };
  }

  function intervalDaysFor(entry, grade) {
    if (grade === 'again') return 0;
    const box = isObj(entry) && Number.isInteger(entry.box) ? Math.min(MAX_BOX, Math.max(0, entry.box)) : 0;
    const nextBox = Math.min(MAX_BOX, grade === 'good' ? box + 1 : box + 2);
    return BOX_INTERVALS[nextBox];
  }

  function intervalLabel(days) {
    if (days <= 0) return 'today';
    return `${days} day${days === 1 ? '' : 's'}`;
  }

  function recordRecall(state, itemId, grade, nowIso) {
    if (typeof itemId !== 'string' || !ITEM_ID_RE.test(itemId)) {
      throw new Error('Unknown recall item.');
    }
    if (!GRADES.includes(grade)) throw new Error('Grade must be "again", "good" or "easy".');
    const date = new Date(nowIso);
    if (typeof nowIso !== 'string' || Number.isNaN(date.getTime())) throw new Error('Invalid timestamp.');
    const todayKey = dayKey(date);
    const next = JSON.parse(JSON.stringify(isObj(state) ? state : {}));
    if (!isObj(next.recall)) next.recall = { items: {} };
    if (!isObj(next.recall.items)) next.recall.items = {};
    const entry = isObj(next.recall.items[itemId]) ? next.recall.items[itemId] : null;
    next.recall.items[itemId] = scheduleFor(entry, grade, todayKey, nowIso);
    return next;
  }

  function buildSession(content, state, todayKey, deckId, limit = SESSION_LIMIT) {
    const deck = getDeck(content, state, todayKey, deckId);
    if (!deck) return null;
    const entries = recallEntries(state);
    const cap = Number.isInteger(limit) && limit > 0 ? limit : SESSION_LIMIT;
    const due = [];
    const weakFirst = [];
    const fresh = [];
    deck.items.forEach((item, order) => {
      const entry = entries[item.id];
      const lapsed = isObj(entry) && entry.lapses > 0;
      if (isObj(entry) && isDue(entry, todayKey)) {
        due.push({ item, order, entry });
      } else if (!isObj(entry)) {
        fresh.push({ item, order });
      } else if (deckId === 'weak' && (lapsed || entry.lapses > 0)) {
        weakFirst.push({ item, order, entry });
      }
    });
    due.sort((a, b) => (
      String(a.entry.due).localeCompare(String(b.entry.due)) ||
      (b.entry.lapses || 0) - (a.entry.lapses || 0) ||
      a.order - b.order
    ));
    weakFirst.sort((a, b) => (
      (b.entry.lapses || 0) - (a.entry.lapses || 0) ||
      a.order - b.order
    ));
    const chosen = [...due, ...weakFirst, ...fresh].slice(0, cap).map((row) => row.item.id);
    return {
      deckId,
      title: deck.meta.title,
      itemIds: chosen,
      deckSize: deck.items.length,
      dueCount: deck.meta.dueCount,
      newCount: deck.meta.newCount
    };
  }

  function validateRecallShape(candidate) {
    if (!isObj(candidate) || !isObj(candidate.items)) return 'Progress file has an invalid recall block.';
    for (const [itemId, entry] of Object.entries(candidate.items)) {
      if (!ITEM_ID_RE.test(itemId)) return 'Progress file has an invalid recall item id.';
      if (!isObj(entry)) return 'Progress file has an invalid recall entry.';
      if (!Number.isInteger(entry.box) || entry.box < 0 || entry.box > MAX_BOX) return 'Progress file has an invalid recall box.';
      if (!Number.isInteger(entry.reps) || entry.reps < 0) return 'Progress file has an invalid recall count.';
      if (!Number.isInteger(entry.lapses) || entry.lapses < 0) return 'Progress file has an invalid recall lapse count.';
      if (!isValidDay(entry.due)) return 'Progress file has an invalid recall due date.';
      if (!isText(entry.lastReviewedAt)) return 'Progress file has an invalid recall timestamp.';
    }
    return '';
  }

  function sanitizeRecall(candidate) {
    const items = {};
    if (!isObj(candidate) || !isObj(candidate.items)) return { items };
    for (const [itemId, entry] of Object.entries(candidate.items)) {
      if (!ITEM_ID_RE.test(itemId) || !isObj(entry)) continue;
      if (!Number.isInteger(entry.box) || entry.box < 0 || entry.box > MAX_BOX) continue;
      if (!Number.isInteger(entry.reps) || entry.reps < 0) continue;
      if (!Number.isInteger(entry.lapses) || entry.lapses < 0) continue;
      if (!isValidDay(entry.due) || !isText(entry.lastReviewedAt)) continue;
      items[itemId] = {
        box: entry.box,
        reps: entry.reps,
        lapses: entry.lapses,
        due: entry.due,
        lastReviewedAt: entry.lastReviewedAt
      };
    }
    return { items };
  }

  // Clock-based schedule helpers shared with the UI (no state mutation).
  function previewIntervals(entry) {
    const result = {};
    for (const grade of GRADES) {
      result[grade] = {
        days: intervalDaysFor(entry, grade),
        label: intervalLabel(intervalDaysFor(entry, grade))
      };
    }
    return result;
  }

  return {
    SUBJECT_ORDER,
    BOX_INTERVALS,
    MAX_BOX,
    GRADES,
    SESSION_LIMIT,
    ITEM_ID_RE,
    isValidDay,
    dayKey,
    addDays,
    buildCatalog,
    catalogMap,
    recallEntries,
    entryFor,
    isDue,
    buildDecks,
    getDeck,
    getRecallStats,
    scheduleFor,
    recordRecall,
    intervalDaysFor,
    intervalLabel,
    previewIntervals,
    buildSession,
    validateRecallShape,
    sanitizeRecall
  };
});
