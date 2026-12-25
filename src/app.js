(function () {
  'use strict';

  const Core = window.BCSCore;
  const ExamCore = window.BCSExamCore;
  const Recall = window.BCSRecall || (Core && Core.Recall) || null;
  const Storage = window.BCSStorage;
  const Sync = window.BCSSync;
  const Views = window.BCSViews || {};
  const raw = window.BCS_RAW;
  const appEl = document.getElementById('app');
  const ACTIVE_EXAM_KEY = 'bcs52-cockpit-active-exam-v1';

  let content = null;
  let store = null;
  let activeStore = null;
  let activeExam = null;
  let examTimer = null;
  let syncStore = null;
  let sync = null;
  let state = null;
  let todayKey = '';
  let notice = '';
  let noticeKind = 'info';
  let firstRender = true;
  let renderedRouteName = 'today';
  let syncPollTimer = null;
  let recallSession = null;

  const NAV = [
    { id: 'today', label: 'Today', href: '#/today', active: ['today', 'card', 'drill'] },
    { id: 'exams', label: 'Exams', href: '#/exams', active: ['exams'] },
    { id: 'map', label: 'Full Map', href: '#/map', active: ['map', 'coverage', 'more', 'subjects'] },
    { id: 'patterns', label: 'Pattern Lab', href: '#/patterns', active: ['patterns'] },
    { id: 'plan', label: 'Plan', href: '#/plan', active: ['plan'] },
    { id: 'settings', label: 'Settings', href: '#/settings', active: ['settings'] }
  ];

  const MOBILE_TABS = [
    { id: 'today', label: 'Today', href: '#/today', active: ['today', 'card', 'drill'], icon: 'today' },
    { id: 'exams', label: 'Exams', href: '#/exams', active: ['exams'], icon: 'exams' },
    { id: 'map', label: 'Map', href: '#/map', active: ['map', 'subjects'], icon: 'map' },
    { id: 'patterns', label: 'Lab', href: '#/patterns', active: ['patterns'], icon: 'patterns' },
    { id: 'plan', label: 'Plan', href: '#/plan', active: ['plan'], icon: 'plan' }
  ];

  const TAB_ICONS = {
    today: '<rect x="4" y="5" width="16" height="14" rx="3"/><path d="M8 10h8M8 14h5"/>',
    exams: '<path d="M8 4h8v3H8z"/><path d="M6 6h12v13H6z"/><path d="m9 13 2 2 4-4"/>',
    map: '<path d="M4 6l5-2 6 2 5-2v14l-5 2-6-2-5 2z"/><path d="M9 4v14M15 6v14"/>',
    patterns: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    plan: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    more: '<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>'
  };

  function esc(value) {
    return Core && Core.escapeHtml ? Core.escapeHtml(value) : String(value == null ? '' : value);
  }

  function setNotice(text, kind = 'info') {
    notice = text || '';
    noticeKind = kind;
  }

  function browserBackend() {
    try {
      const storage = window.localStorage;
      if (!storage) return null;
      const probe = '__bcs52_probe__';
      storage.setItem(probe, '1');
      const ok = storage.getItem(probe) === '1';
      storage.removeItem(probe);
      return ok ? storage : null;
    } catch (_error) {
      return null;
    }
  }

  function parseRoute() {
    const hash = (window.location.hash || '').replace(/^#\/?/, '');
    const split = hash.split('?');
    const pathPart = split[0] || '';
    const queryPart = split.slice(1).join('?');
    const segments = pathPart.split('/').filter(Boolean).map((segment) => {
      try {
        return decodeURIComponent(segment);
      } catch (_error) {
        return segment;
      }
    });
    const query = {};
    try {
      const params = new URLSearchParams(queryPart);
      for (const [key, value] of params.entries()) query[key] = value;
    } catch (_error) {
      // Ignore malformed query strings; the route still works without filters.
    }

    const first = segments[0] || 'today';
    if (first === 'today') return { name: 'today', params: {}, query, key: 'today' };
    if (first === 'card' && segments[1]) {
      return { name: 'card', params: { id: segments[1] }, query, key: 'today' };
    }
    if (first === 'exams') {
      if (!segments[1]) return { name: 'examList', params: {}, query, key: 'exams' };
      if (segments[1] === 'brief' && segments[2]) {
        return { name: 'examBrief', params: { id: segments[2] }, query, key: 'exams' };
      }
      if (segments[1] === 'custom') return { name: 'examCustom', params: {}, query, key: 'exams' };
      if (segments[1] === 'take') return { name: 'examTake', params: {}, query, key: 'exams' };
      if (segments[1] === 'result' && segments[2]) {
        return { name: 'examResult', params: { id: segments[2] }, query, key: 'exams' };
      }
      if (segments[1] === 'mistakes') return { name: 'mistakes', params: {}, query, key: 'exams' };
      return { name: 'notFound', params: { segments }, query, key: 'notFound' };
    }
    if (first === 'subjects') {
      if (segments[1]) return { name: 'subjectCentre', params: { id: segments[1] }, query, key: 'subjects' };
      return { name: 'subjectList', params: {}, query, key: 'subjects' };
    }
    if (first === 'map') return { name: 'map', params: {}, query, key: 'map' };
    if (first === 'coverage') return { name: 'coverage', params: {}, query, key: 'more' };
    if (first === 'patterns') {
      if (segments[1]) {
        return {
          name: 'patternDetail',
          params: { id: segments[1], subject: query.subject || '' },
          query,
          key: 'patterns'
        };
      }
      return { name: 'patternList', params: { subject: query.subject || '' }, query, key: 'patterns' };
    }
    if (first === 'readiness') return { name: 'readiness', params: {}, query, key: 'plan' };
    if (first === 'recall') {
      if (segments[1]) return { name: 'recallDeck', params: { id: segments[1] }, query, key: 'recall' };
      return { name: 'recall', params: {}, query, key: 'recall' };
    }
    if (first === 'current-affairs') return { name: 'currentAffairs', params: {}, query, key: 'more' };
    if (first === 'plan') return { name: 'plan', params: {}, query, key: 'plan' };
    if (first === 'settings') return { name: 'settings', params: {}, query, key: 'settings' };
    if (first === 'drill') return { name: 'drill', params: {}, query, key: 'today' };
    return { name: 'notFound', params: { segments }, query, key: 'notFound' };
  }

  function notFoundView() {
    return `
      <section class="panel empty-panel">
        <p class="kicker">Page not found</p>
        <h1>That page is not here.</h1>
        <p class="lede">The link may be old or mistyped. Today is always one tap away.</p>
        <a class="btn btn-secondary" href="#/today">Back to Today</a>
      </section>`;
  }

  function navigation(routeKey) {
    return NAV.map((item) => {
      const active = item.active.includes(routeKey);
      return `<a class="nav-link${active ? ' is-active' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${esc(item.label)}</a>`;
    }).join('');
  }

  function tabIcon(name) {
    return `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${TAB_ICONS[name] || ''}</svg>`;
  }

  function mobileNavigation(routeKey) {
    const tabs = MOBILE_TABS.map((item) => {
      const active = item.active.includes(routeKey);
      return `<a class="nav-link tab-link${active ? ' is-active' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${tabIcon(item.icon)}<span>${esc(item.label)}</span></a>`;
    });
    const moreActive = routeKey === 'more' || routeKey === 'settings' || routeKey === 'recall';
    tabs.push(`<button type="button" class="nav-link tab-link tab-more${moreActive ? ' is-active' : ''}" data-action="more-open" aria-haspopup="dialog" aria-controls="more-sheet"${moreActive ? ' aria-current="page"' : ''}>${tabIcon('more')}<span>More</span></button>`);
    return tabs.join('');
  }

  function moreSheet() {
    return `
      <dialog class="sheet more-sheet" id="more-sheet" aria-labelledby="more-sheet-title">
        <div class="sheet-head">
          <h2 id="more-sheet-title">More</h2>
          <button type="button" class="btn btn-quiet btn-small" data-action="more-close">Close</button>
        </div>
        <nav class="more-links" aria-label="More destinations">
          <a class="more-link" href="#/current-affairs"><strong>Current Affairs + 52nd Circular Watch</strong><span>Verified monthly briefings with sources and quiz, plus the official circular watch</span></a>
          <a class="more-link" href="#/readiness"><strong>Readiness Dashboard</strong><span>Subject heatmap, accuracy, pace, trends and next best actions</span></a>
          <a class="more-link" href="#/recall"><strong>Recall Gym · Bookmarks · Notes</strong><span>Flashcard decks with spaced repetition, saved cards/questions/facts and personal notes</span></a>
          <a class="more-link" href="#/subjects"><strong>Subject Command Centres</strong><span>Progress, tests, patterns and a rapid revision sheet for each subject</span></a>
          <a class="more-link" href="#/coverage"><strong>Coverage</strong><span>Every official syllabus line, mapped to your cards</span></a>
          <a class="more-link" href="#/settings"><strong>Settings</strong><span>Exam date, daily capacity, sync, export and reset</span></a>
        </nav>
      </dialog>`;
  }

  function shell(route, viewHtml) {
    const meta = (content && content.meta) || {};
    const noticeHtml = notice ? `
      <div class="notice notice-${esc(noticeKind)}" role="status">
        <span>${esc(notice)}</span>
        <button type="button" class="notice-close" data-action="dismiss-notice" aria-label="Dismiss notice">×</button>
      </div>` : '';
    const sourceLine = [
      meta.syllabusBasis ? `Syllabus basis: ${meta.syllabusBasis}.` : '',
      meta.circularStatus ? `${meta.circularStatus}.` : '',
      meta.contentCurrentThrough ? `Content current through ${meta.contentCurrentThrough}.` : ''
    ].filter(Boolean).join(' ');
    const focusFlow = route.name === 'card' || route.name === 'examTake';

    return `
      <div class="app-shell${focusFlow ? ' is-focus-flow' : ''}">
        <header class="site-header">
          <div class="header-inner">
            <a class="brand" href="#/today" aria-label="BCS 52 Cockpit home">
              <span class="brand-mark" aria-hidden="true">52</span>
              <span class="brand-text"><strong>BCS 52 Cockpit</strong><small>one card at a time</small></span>
            </a>
            <nav class="site-nav site-nav-desktop" aria-label="Main navigation">${navigation(route.key)}</nav>
          </div>
        </header>
        <main id="main" class="site-main" tabindex="-1">
          ${noticeHtml}
          ${viewHtml}
        </main>
        <footer class="site-footer">
          ${sourceLine ? `<p>${esc(sourceLine)}</p>` : ''}
          <p>Personal study cockpit. Not an official BPSC publication.</p>
        </footer>
        <nav class="site-nav site-nav-mobile" aria-label="Mobile navigation">${mobileNavigation(route.key)}</nav>
        ${moreSheet()}
      </div>`;
  }

  function persist() {
    const saved = store.save(Core.exportState(state));
    if (!saved) {
      setNotice('Could not save progress to this browser. Use Export in Settings before closing if you want a backup.', 'warn');
    }
    if (sync && sync.isConfigured()) sync.requestSync(600);
    return saved;
  }

  function getSyncUi() {
    if (!sync) {
      return {
        configured: false,
        status: 'off',
        statusText: 'Off — progress is saved in this browser only.',
        link: ''
      };
    }
    const ui = sync.getUi();
    const token = ui.token || '';
    return {
      configured: ui.configured,
      status: ui.status,
      statusText: ui.statusText,
      link: token ? Sync.buildSyncLink(window.location.href, token) : ''
    };
  }

  function applyMergedState(nextState) {
    state = nextState;
    try {
      const saved = store.save(Core.exportState(state));
      if (!saved) {
        setNotice('Synced progress could not be saved to this browser. Use Export before closing if you want a backup.', 'warn');
      }
    } catch (_error) {
      setNotice('Synced progress could not be saved to this browser. Use Export before closing if you want a backup.', 'warn');
    }
    if (!['settings', 'card', 'drill', 'examTake', 'recallDeck'].includes(renderedRouteName)) {
      render();
    }
  }

  function updateSyncStatusDom(ui) {
    const el = document.getElementById('sync-status-line');
    if (el && ui && typeof ui.statusText === 'string') el.textContent = ui.statusText;
  }

  function consumeSyncTokenFromUrl() {
    const rawHash = window.location.hash || '';
    let token = null;
    let cleanedHash = null;
    const direct = rawHash.match(/^#sync=(.*)$/);
    if (direct) {
      try { token = decodeURIComponent(direct[1]); } catch (_error) { token = direct[1]; }
      cleanedHash = '#/settings';
    } else {
      const queryIndex = rawHash.indexOf('?');
      if (queryIndex >= 0) {
        const pathPart = rawHash.slice(0, queryIndex);
        if (pathPart === '#/settings' || pathPart === '#settings' || pathPart === '#/settings/') {
          try {
            const params = new URLSearchParams(rawHash.slice(queryIndex + 1));
            if (params.has('sync')) {
              token = params.get('sync') || '';
              params.delete('sync');
              const rest = params.toString();
              cleanedHash = `#/settings${rest ? `?${rest}` : ''}`;
            }
          } catch (_error) {
            token = null;
          }
        }
      }
    }
    if (token === null) return { token: null };
    const targetHash = cleanedHash || '#/settings';
    try {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${targetHash}`);
    } catch (_error) {
      try { window.location.hash = targetHash; } catch (_inner) {}
    }
    return { token };
  }

  function formatTimer(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    return hours > 0
      ? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  }

  function persistActiveExam() {
    if (!activeStore) return false;
    if (!activeExam) return activeStore.clear();
    return activeStore.save(JSON.stringify(activeExam));
  }

  function stopExamTimer() {
    if (examTimer) {
      window.clearInterval(examTimer);
      examTimer = null;
    }
  }

  function settleExpiredActiveExam() {
    if (!activeExam || !ExamCore.isExamExpired(activeExam, Date.now())) return null;
    const submitted = ExamCore.submitExam(activeExam, state, {
      nowIso: new Date().toISOString(),
      autoSubmitted: true
    });
    activeExam = null;
    if (activeStore) activeStore.clear();
    if (submitted.error) {
      setNotice(`An exam in progress could not be submitted: ${submitted.error}`, 'warn');
      return null;
    }
    state = submitted.state;
    const saved = persist();
    setNotice(
      saved
        ? 'Time ran out. Your answers were submitted.'
        : 'Time ran out and the exam was scored, but it could not be saved to this browser. Keep this tab open and export your progress from Settings.',
      saved ? 'info' : 'warn'
    );
    return submitted.attempt.id;
  }

  function expireActiveExamInRunner() {
    stopExamTimer();
    if (!activeExam) return;
    const submitted = ExamCore.submitExam(activeExam, state, {
      nowIso: new Date().toISOString(),
      autoSubmitted: true
    });
    activeExam = null;
    if (activeStore) activeStore.clear();
    if (submitted.error) {
      setNotice(`The exam could not be submitted: ${submitted.error}`, 'warn');
      render();
      return;
    }
    state = submitted.state;
    const saved = persist();
    setNotice(
      saved
        ? 'Time ran out. Your answers were submitted.'
        : 'Time ran out and the exam was scored, but it could not be saved to this browser. Keep this tab open and export your progress from Settings.',
      saved ? 'info' : 'warn'
    );
    go(`#/exams/result/${encodeURIComponent(submitted.attempt.id)}`);
  }

  function startExamTimer() {
    stopExamTimer();
    if (renderedRouteName !== 'examTake' || !activeExam) return;
    let ticks = 0;
    examTimer = window.setInterval(() => {
      if (!activeExam || renderedRouteName !== 'examTake') return;
      const now = Date.now();
      if (ExamCore.isExamExpired(activeExam, now)) {
        expireActiveExamInRunner();
        return;
      }
      if (document.visibilityState !== 'hidden') {
        const answer = activeExam.answers[activeExam.currentIndex];
        if (answer) answer.timeSec = (answer.timeSec || 0) + 1;
        activeExam.updatedAt = new Date(now).toISOString();
        ticks++;
        if (ticks % 5 === 0) persistActiveExam();
      }
      const timerEl = document.querySelector('[data-exam-timer]');
      if (timerEl) timerEl.textContent = formatTimer(ExamCore.remainingSeconds(activeExam, now));
    }, 1000);
  }

  function checkExpiredOutsideRunner() {
    if (!activeExam || renderedRouteName === 'examTake') return;
    if (document.visibilityState === 'hidden') return;
    if (!ExamCore.isExamExpired(activeExam, Date.now())) return;
    const attemptId = settleExpiredActiveExam();
    if (attemptId) render();
  }

  function render() {
    todayKey = Core.dayKey(new Date());
    stopExamTimer();
    const route = parseRoute();
    const expiredAttemptId = settleExpiredActiveExam();
    if (expiredAttemptId && route.name === 'examTake') {
      window.location.hash = `#/exams/result/${encodeURIComponent(expiredAttemptId)}`;
      return;
    }
    renderedRouteName = route.name;
    const summary = Core.getPlanSummary(content, state, todayKey);
    const ctx = {
      content,
      state,
      summary,
      todayKey,
      query: route.query,
      params: route.params,
      notice,
      sync: getSyncUi(),
      activeExam,
      recallSession,
      ui: { persistent: Boolean(store && store.persistent) }
    };
    let viewHtml;
    const view = Views[route.name];
    try {
      viewHtml = typeof view === 'function' ? view(ctx) : notFoundView();
    } catch (error) {
      viewHtml = `
        <section class="panel empty-panel">
          <p class="kicker">Something went wrong</p>
          <h1>This view could not be drawn.</h1>
          <p class="lede">${esc(error && error.message ? error.message : String(error))}</p>
          <a class="btn btn-secondary" href="#/today">Back to Today</a>
        </section>`;
    }
    appEl.innerHTML = shell(route, viewHtml);
    if (!firstRender) {
      if (route.name === 'examTake' && activeExam) {
        const focusTarget = document.querySelector('.exam-options .option-choice.is-selected')
          || document.getElementById('exam-question-heading');
        if (focusTarget) focusTarget.focus({ preventScroll: true });
      } else {
        const main = document.getElementById('main');
        if (main) main.focus({ preventScroll: true });
      }
    }
    firstRender = false;
    startExamTimer();
  }

  function go(hash) {
    if (window.location.hash === hash) render();
    else window.location.hash = hash;
  }

  function startExamFromBlueprint(blueprint, retryOf) {
    if (!blueprint) {
      setNotice('That exam is not available.', 'warn');
      render();
      return;
    }
    if (activeExam) {
      const ok = window.confirm('An exam is already in progress. Discard it and start this exam?');
      if (!ok) return;
      activeExam = null;
      stopExamTimer();
      if (activeStore) activeStore.clear();
    }
    const nowIso = new Date().toISOString();
    const id = ExamCore.createAttemptId(nowIso);
    const started = ExamCore.startExam(content, state, blueprint, {
      nowIso,
      id,
      seed: ExamCore.selectionSeed(blueprint, state),
      retryOf: retryOf || null
    });
    if (!started.ok) {
      setNotice(started.error || 'Could not start that exam.', 'warn');
      render();
      return;
    }
    activeExam = started.activeExam;
    if (!persistActiveExam()) {
      setNotice('This browser could not save the exam in progress. Answers will last only for this session.', 'warn');
    }
    go('#/exams/take');
  }

  function handleExamStart(blueprintId) {
    startExamFromBlueprint(ExamCore.getExamBlueprint(content, blueprintId), null);
  }

  function handleCustomExamSubmit(form) {
    const data = new FormData(form);
    const counts = {};
    for (const subjectId of ExamCore.SUBJECT_ORDER) {
      const rawCount = data.get(`count-${subjectId}`);
      if (rawCount === null || String(rawCount).trim() === '') continue;
      counts[subjectId] = Number(rawCount);
    }
    const rawDuration = data.get('durationMinutes');
    const duration = rawDuration === null || String(rawDuration).trim() === '' ? undefined : Number(rawDuration);
    const built = ExamCore.buildCustomBlueprint(content, counts, duration);
    if (!built.ok) {
      setNotice(built.error, 'warn');
      render();
      return;
    }
    startExamFromBlueprint(built.blueprint, null);
  }

  function submitActiveExam(autoSubmitted) {
    if (!activeExam) return;
    stopExamTimer();
    const submitted = ExamCore.submitExam(activeExam, state, {
      nowIso: new Date().toISOString(),
      autoSubmitted: Boolean(autoSubmitted)
    });
    activeExam = null;
    if (activeStore) activeStore.clear();
    if (submitted.error) {
      setNotice(submitted.error, 'warn');
      render();
      return;
    }
    state = submitted.state;
    const saved = persist();
    setNotice(
      autoSubmitted
        ? 'Time ran out. Your answers were submitted.'
        : (saved ? 'Exam submitted. Your result is ready.' : 'Exam scored, but it could not be saved to this browser. Use Export in Settings.'),
      saved ? 'info' : 'warn'
    );
    go(`#/exams/result/${encodeURIComponent(submitted.attempt.id)}`);
  }

  function requestSubmitActiveExam() {
    if (!activeExam) return;
    const answered = activeExam.answers.filter((answer) => answer.selected !== null).length;
    const unanswered = activeExam.answers.length - answered;
    const flagged = activeExam.answers.filter((answer) => answer.flagged).length;
    const ok = window.confirm(`Submit exam? ${unanswered} unanswered and ${flagged} flagged of ${activeExam.answers.length} questions. You cannot change answers after submitting.`);
    if (!ok) return;
    submitActiveExam(false);
  }

  function handleExamReattemptIncorrect(attemptId) {
    const attempt = ExamCore.getExamAttempt(state, attemptId);
    if (!attempt) {
      setNotice('That attempt is no longer saved.', 'warn');
      render();
      return;
    }
    const ids = ExamCore.getReattemptQuestionIds(content, attempt);
    if (ids.length === 0) {
      setNotice('There are no missed questions from this attempt left to reattempt.', 'info');
      render();
      return;
    }
    const built = ExamCore.buildMistakeBlueprint(content, ids, 'Reattempt incorrect');
    if (!built.ok) {
      setNotice(built.error, 'warn');
      render();
      return;
    }
    startExamFromBlueprint(built.blueprint, attempt.id);
  }

  function handleMistakesReattempt() {
    const ids = ExamCore.getOpenMistakeQuestionIds(content, state);
    if (ids.length === 0) {
      setNotice('There are no open mistakes available to reattempt.', 'info');
      render();
      return;
    }
    const built = ExamCore.buildMistakeBlueprint(content, ids, 'Mistake reattempt');
    if (!built.ok) {
      setNotice(built.error, 'warn');
      render();
      return;
    }
    startExamFromBlueprint(built.blueprint, null);
  }

  function handleExamRetake(attemptId) {
    const attempt = ExamCore.getExamAttempt(state, attemptId);
    if (!attempt) {
      setNotice('That attempt is no longer saved.', 'warn');
      render();
      return;
    }
    if (attempt.kind === 'mistake') {
      handleMistakesReattempt();
      return;
    }
    if (attempt.kind === 'custom') {
      const counts = {};
      for (const section of attempt.sections) counts[section.subjectId] = section.questionIds.length;
      const built = ExamCore.buildCustomBlueprint(content, counts, Math.round(attempt.durationSec / 60));
      if (!built.ok) {
        setNotice(built.error, 'warn');
        render();
        return;
      }
      startExamFromBlueprint(built.blueprint, null);
      return;
    }
    const blueprint = ExamCore.getExamBlueprint(content, attempt.blueprintId);
    if (!blueprint) {
      setNotice('That paper is no longer in the Exam Hall. Choose another from Exams.', 'warn');
      render();
      return;
    }
    startExamFromBlueprint(blueprint, null);
  }

  function moveExamTo(index) {
    if (!activeExam) return;
    const next = Number(index);
    if (!Number.isInteger(next) || next < 0 || next >= activeExam.questions.length) return;
    if (!ExamCore.updateActiveExam(activeExam, 0, { currentIndex: next })) return;
    persistActiveExam();
    render();
    window.scrollTo(0, 0);
  }

  function updateCustomSummary() {
    const form = document.querySelector('[data-role="exam-custom-form"]');
    if (!form) return;
    let total = 0;
    for (const input of form.querySelectorAll('input[name^="count-"]')) {
      const value = Number(input.value);
      if (Number.isFinite(value) && value > 0) total += value;
    }
    const el = document.getElementById('custom-total');
    if (el) el.textContent = `${total} question${total === 1 ? '' : 's'}`;
  }

  function finishCard(target, isReview) {
    const cardId = target.dataset.cardId;
    const result = target.dataset.result;
    if (!cardId || (result !== 'solid' && result !== 'shaky')) return;

    try {
      const nowIso = new Date().toISOString();
      state = isReview
        ? Core.recordReview(state, content, cardId, result, nowIso)
        : Core.completeCard(state, content, cardId, result, nowIso);
    } catch (error) {
      setNotice(`Could not record that card: ${error && error.message ? error.message : String(error)}`, 'warn');
      render();
      return;
    }

    const saved = persist();
    const success = isReview
      ? (result === 'solid' ? 'Review done — solid.' : 'Still shaky. This card will return in 2 days.')
      : (result === 'solid'
        ? 'Card done. That is enough for today unless you choose more.'
        : 'Card done. It will come back for a quick review in 2 days.');
    setNotice(saved ? success : 'Card done in this session, but progress could not be saved. Use Export in Settings before closing.', saved ? 'info' : 'warn');
    go('#/today');
  }

  function handleSettingsSubmit(form) {
    const data = new FormData(form);
    const candidate = JSON.parse(JSON.stringify(state));
    candidate.settings.examDate = String(data.get('examDate') || '');
    const capacity = Number(data.get('normalCapacity'));
    if (Number.isFinite(capacity)) candidate.settings.normalCapacity = capacity;
    const bufferDays = Number(data.get('bufferDays'));
    if (Number.isFinite(bufferDays)) candidate.settings.bufferDays = bufferDays;
    candidate.settings.profileTags = data.getAll('profileTags').map(String);
    state = Core.sanitizeState(content.meta, candidate);
    if (sync) sync.noteSettingsChanged();
    if (persist()) setNotice('Settings saved.', 'info');
    render();
  }

  function handleDrillSubmit(form) {
    const blocks = Array.from(form.querySelectorAll('.drill-question'));
    const results = [];
    let missing = false;
    for (const block of blocks) {
      const cardId = block.dataset.cardId;
      const checked = block.querySelector('input[type="radio"]:checked');
      if (!cardId || !checked) {
        missing = true;
        break;
      }
      results.push({ cardId, correct: checked.value === 'correct' });
    }
    if (missing || results.length < 2) {
      setNotice('Mark each question Got it or Missed before finishing.', 'warn');
      go('#/drill');
      return;
    }
    try {
      state = Core.recordDrill(state, content, results, new Date().toISOString());
    } catch (error) {
      setNotice(`Could not record the drill: ${error && error.message ? error.message : String(error)}`, 'warn');
      render();
      return;
    }
    if (persist()) setNotice('Mixed drill done. That counts for today.', 'info');
    go('#/today');
  }

  function exportProgress() {
    todayKey = Core.dayKey(new Date());
    const text = Core.exportState(state);
    const blob = new Blob([text], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `bcs52-progress-${todayKey}.json`;
    anchor.style.display = 'none';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 4000);
    setNotice('Export started. Keep the JSON file somewhere safe.', 'info');
    render();
  }

  function resetProgress() {
    recallSession = null;
    if (!window.confirm('Reset all progress, exam history and settings? This cannot be undone.')) return;
    stopExamTimer();
    activeExam = null;
    if (activeStore) activeStore.clear();
    const cleared = store.clear();
    state = Core.createInitialState(content.meta, todayKey);
    if (sync && sync.isConfigured()) {
      sync.noteReset();
      sync.requestSync(0);
    }
    if (cleared) {
      setNotice('Progress reset. A fresh start is loaded.', 'info');
    } else {
      setNotice('Progress reset for this session, but the browser copy could not be cleared.', 'warn');
    }
    render();
  }

  function handleFileChange(event) {
    const input = event.target;
    if (!input || input.id !== 'import-file') return;
    const file = input.files && input.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const imported = Core.importState(content.meta, String(reader.result || ''));
      if (!imported.ok) {
        setNotice(`Import failed: ${imported.error}`, 'warn');
        render();
        return;
      }
      state = imported.state;
      if (sync) sync.noteSettingsChanged();
      if (persist()) setNotice('Progress imported.', 'info');
      render();
    };
    reader.onerror = () => {
      setNotice('Import failed: the file could not be read.', 'warn');
      render();
    };
    reader.readAsText(file);
  }

  function handleSubmit(event) {
    const form = event.target;
    if (!form) return;
    const role = form.getAttribute('data-role');
    if (role === 'map-search') {
      event.preventDefault();
      const data = new FormData(form);
      const query = String(data.get('q') || '').trim();
      const sort = String(data.get('sort') || 'priority') === 'official' ? 'official' : 'priority';
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (sort === 'official') params.set('sort', 'official');
      const qs = params.toString();
      go(qs ? `#/map?${qs}` : '#/map');
      return;
    }
    if (role === 'settings-form') {
      event.preventDefault();
      handleSettingsSubmit(form);
      return;
    }
    if (role === 'drill-form') {
      event.preventDefault();
      handleDrillSubmit(form);
      return;
    }
    if (role === 'exam-custom-form') {
      event.preventDefault();
      handleCustomExamSubmit(form);
    }
  }

  function updateOptionState(container) {
    if (!container) return;
    const buttons = Array.from(container.querySelectorAll('.option-choice'));
    if (!buttons.length) return;
    const answerIndex = Number(container.dataset.answerIndex);
    const reveal = container.querySelector('details.reveal');
    const revealed = Boolean(reveal && reveal.open);
    let selected = -1;
    for (const btn of buttons) {
      if (btn.getAttribute('aria-pressed') === 'true') {
        selected = Number(btn.dataset.optionIndex);
        break;
      }
    }
    for (const btn of buttons) {
      const idx = Number(btn.dataset.optionIndex);
      const selectedNow = idx === selected;
      const isCorrect = revealed && idx === answerIndex;
      const isWrong = revealed && selectedNow && idx !== answerIndex;
      btn.classList.toggle('is-selected', selectedNow);
      btn.classList.toggle('is-correct', isCorrect);
      btn.classList.toggle('is-wrong', isWrong);
      const flag = btn.querySelector('.option-flag');
      if (flag) {
        if (isCorrect) flag.textContent = selectedNow ? 'Your choice · correct' : 'Correct answer';
        else if (isWrong) flag.textContent = 'Your choice';
        else flag.textContent = '';
      }
    }
    const hint = container.querySelector('[data-role="choice-hint"]');
    if (hint) {
      const selectedLetter = selected >= 0 ? ('ABCD'[selected] || '?') : '';
      const answerLetter = Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex <= 3 ? 'ABCD'[answerIndex] : '?';
      if (!revealed) {
        hint.textContent = selected >= 0
          ? `You picked ${selectedLetter}. Open "Show answer and explanation" to check.`
          : 'Pick an option you think is right, then reveal the answer.';
      } else if (selected < 0) {
        hint.textContent = `The answer is ${answerLetter}. You can pick an option to test yourself next time.`;
      } else if (selected === answerIndex) {
        hint.textContent = `You picked ${selectedLetter} — correct.`;
      } else {
        hint.textContent = `You picked ${selectedLetter} — not quite. The answer is ${answerLetter}.`;
      }
    }
  }

  async function handleSyncEnable() {
    if (!sync) return;
    setNotice('Creating automatic sync…', 'info');
    render();
    try {
      await sync.enable();
      const result = await sync.syncNow();
      if (result && result.ok) {
        setNotice('Automatic sync is on for this device. Use the sync link in Settings to connect your other devices.', 'info');
      } else {
        setNotice('Automatic sync is on for this device. It will sync when the connection is available.', 'warn');
      }
    } catch (error) {
      setNotice(`Could not turn on automatic sync: ${error && error.message ? error.message : 'check your connection and try again.'}`, 'warn');
    }
    render();
  }

  async function handleSyncNow() {
    if (!sync) return;
    setNotice('Syncing…', 'info');
    render();
    const result = await sync.syncNow();
    if (result && result.ok) setNotice('Sync complete. Progress is up to date.', 'info');
    else if (result && result.reason === 'off') setNotice('Automatic sync is off on this device.', 'warn');
    else setNotice('Sync could not finish right now. Local progress is safe and will retry automatically.', 'warn');
    render();
  }

  function extractSyncToken(rawValue) {
    const text = String(rawValue || '').trim();
    if (!text) return '';
    const match = text.match(/[?&]sync=([^&#\s]+)/);
    if (match) {
      try { return decodeURIComponent(match[1]); } catch (_error) { return match[1]; }
    }
    const direct = text.match(/^#sync=(.+)$/);
    if (direct) {
      try { return decodeURIComponent(direct[1]); } catch (_error) { return direct[1]; }
    }
    return text;
  }

  async function handleSyncConnect() {
    if (!sync) return;
    const input = document.getElementById('sync-connect-input');
    const token = extractSyncToken(input ? input.value : '');
    if (!token || !Sync.parseToken(token)) {
      setNotice('That sync link is not valid. Paste the full link or token from your other device.', 'warn');
      render();
      return;
    }
    try {
      sync.adoptToken(token);
      setNotice('Automatic sync is on for this device. Progress will merge automatically when online.', 'info');
      render();
      const result = await sync.syncNow();
      if (result && result.ok) setNotice('Sync complete. Progress is up to date.', 'info');
      else setNotice('Automatic sync is on for this device. It will sync when the connection is available.', 'warn');
    } catch (error) {
      setNotice(`Could not connect sync: ${error && error.message ? error.message : 'check the link and try again.'}`, 'warn');
    }
    render();
  }

  async function handleSyncCopy() {
    if (!sync || !sync.isConfigured()) return;
    const link = sync.getSyncLink(window.location.href);
    if (!link) return;
    let copied = false;
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(link);
        copied = true;
      }
    } catch (_error) {
      copied = false;
    }
    if (!copied) {
      const input = document.getElementById('sync-link');
      if (input) {
        try {
          input.focus();
          input.select();
          copied = document.execCommand('copy');
        } catch (_error) {
          copied = false;
        }
      }
    }
    setNotice(copied ? 'Sync link copied. Open it on your other device once.' : 'Select the sync link and copy it to your other device once.', copied ? 'info' : 'warn');
    render();
  }

  function handleSyncOff() {
    if (!sync) return;
    if (!window.confirm('Turn off automatic sync on this device? Progress stays here; other devices keep syncing.')) return;
    sync.disconnect();
    setNotice('Automatic sync is off on this device. Local progress is unchanged.', 'info');
    render();
  }

  function handleSheetBackdrop(event) {
    const dialog = event.target;
    if (!dialog || dialog.tagName !== 'DIALOG' || !dialog.classList || !dialog.classList.contains('sheet')) return;
    const rect = dialog.getBoundingClientRect();
    const inside = event.clientX >= rect.left && event.clientX <= rect.right
      && event.clientY >= rect.top && event.clientY <= rect.bottom;
    if (!inside && typeof dialog.close === 'function') dialog.close();
  }

  function updateBookmarkButtons(kind, id, active) {
    const buttons = document.querySelectorAll(`[data-action="bookmark-toggle"][data-kind="${kind}"]`);
    for (const button of buttons) {
      if (button.dataset.id !== id) continue;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
      const label = (button.getAttribute('aria-label') || '').replace(/^Remove bookmark from /, '').replace(/^Bookmark /, '');
      button.setAttribute('aria-label', `${active ? 'Remove bookmark from' : 'Bookmark'} ${label}`);
      button.textContent = active ? '★ Bookmarked' : '☆ Bookmark';
    }
  }

  function handleBookmarkToggle(target) {
    const kind = target.dataset.kind;
    const id = target.dataset.id;
    try {
      state = Core.toggleBookmark(state, kind, id, new Date().toISOString());
    } catch (error) {
      setNotice(error && error.message ? error.message : 'That bookmark could not be saved.', 'warn');
      render();
      return;
    }
    persist();
    if (renderedRouteName === 'recall') {
      render();
      return;
    }
    updateBookmarkButtons(kind, id, Core.isBookmarked(state, kind, id));
  }

  function handleNoteSave(target, editor, remove) {
    if (!editor) return;
    const select = editor.querySelector('[data-role="note-target"]');
    const targetKey = target.dataset.target || editor.dataset.target || (select ? select.value : '');
    const textarea = editor.querySelector('[data-role="note-input"]');
    const text = remove ? '' : (textarea ? textarea.value : '');
    let next;
    try {
      next = Core.setNote(state, targetKey, text, new Date().toISOString());
    } catch (error) {
      setNotice(error && error.message ? error.message : 'That note could not be saved.', 'warn');
      render();
      return;
    }
    state = next;
    persist();
    const empty = remove || !text.trim();
    if (renderedRouteName === 'recall') {
      setNotice(empty ? 'Note removed.' : 'Note saved.', 'info');
      render();
      return;
    }
    if (empty && textarea) textarea.value = '';
    let status = editor.querySelector('.note-status');
    if (!status) {
      status = document.createElement('span');
      status.className = 'note-status';
      status.setAttribute('role', 'status');
      editor.appendChild(status);
    }
    status.textContent = empty ? 'Note removed.' : 'Note saved.';
  }

  function handleRecallStart(target) {
    if (!Recall) return;
    const deckId = target.dataset.deckId || '';
    todayKey = Core.dayKey(new Date());
    const session = Recall.buildSession(content, state, todayKey, deckId);
    if (!session) {
      setNotice('That recall deck is not available.', 'warn');
      render();
      return;
    }
    if (session.itemIds.length === 0) {
      setNotice('Nothing is due in this deck right now. Try a subject deck or come back later.', 'info');
      render();
      return;
    }
    recallSession = {
      deckId,
      title: session.title,
      itemIds: session.itemIds,
      index: 0,
      revealed: false,
      complete: false,
      stats: { again: 0, good: 0, easy: 0 }
    };
    go(`#/recall/${encodeURIComponent(deckId)}`);
  }

  function handleRecallGrade(grade) {
    if (!Recall || !recallSession || recallSession.complete || !recallSession.revealed) return;
    if (!Recall.GRADES.includes(grade)) return;
    const itemId = recallSession.itemIds[recallSession.index];
    if (!itemId) return;
    try {
      state = Recall.recordRecall(state, itemId, grade, new Date().toISOString());
    } catch (error) {
      setNotice(error && error.message ? error.message : 'That grade could not be saved.', 'warn');
      render();
      return;
    }
    persist();
    recallSession.stats[grade] = (recallSession.stats[grade] || 0) + 1;
    if (grade === 'again') recallSession.itemIds.push(itemId);
    recallSession.index += 1;
    recallSession.revealed = false;
    if (recallSession.index >= recallSession.itemIds.length) {
      recallSession.index = recallSession.itemIds.length;
      recallSession.complete = true;
    }
    render();
  }

  function handleClick(event) {
    const target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
    if (!target) return;
    const action = target.dataset.action;
    if (action === 'bookmark-toggle') {
      handleBookmarkToggle(target);
      return;
    }
    if (action === 'note-save' || action === 'note-delete') {
      handleNoteSave(target, target.closest('[data-role="note-editor"]'), action === 'note-delete');
      return;
    }
    if (action === 'recall-start') {
      handleRecallStart(target);
      return;
    }
    if (action === 'recall-reveal') {
      if (recallSession && !recallSession.complete) {
        recallSession.revealed = true;
        render();
      }
      return;
    }
    if (action === 'recall-grade') {
      handleRecallGrade(target.dataset.grade);
      return;
    }

    if (action === 'choose-option') {
      const container = target.closest('[data-answer-index]');
      if (!container) return;
      const buttons = Array.from(container.querySelectorAll('.option-choice'));
      if (!buttons.includes(target)) return;
      for (const btn of buttons) {
        const active = btn === target;
        btn.setAttribute('aria-pressed', String(active));
      }
      updateOptionState(container);
      return;
    }
    if (action === 'toggle-more') {
      const more = document.getElementById('more-cards');
      if (!more) return;
      const showing = more.hidden;
      more.hidden = !showing;
      target.setAttribute('aria-expanded', String(showing));
      target.textContent = showing ? 'Show less' : 'I have more in me';
      return;
    }
    if (action === 'dismiss-notice') {
      notice = '';
      render();
      return;
    }
    if (action === 'more-open') {
      const dialog = document.getElementById('more-sheet');
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      return;
    }
    if (action === 'more-close' || action === 'exam-palette-close') {
      const dialog = target.closest('dialog');
      if (dialog && typeof dialog.close === 'function') dialog.close();
      return;
    }
    if (action === 'exam-palette-open') {
      const dialog = document.getElementById('exam-palette');
      if (dialog && typeof dialog.showModal === 'function') dialog.showModal();
      return;
    }
    if (action === 'exam-start') {
      handleExamStart(target.dataset.blueprintId);
      return;
    }
    if (action === 'exam-discard') {
      if (!activeExam) return;
      if (!window.confirm('Discard the exam in progress? Nothing will be recorded.')) return;
      stopExamTimer();
      activeExam = null;
      if (activeStore) activeStore.clear();
      setNotice('Exam discarded. Nothing was recorded.', 'info');
      render();
      return;
    }
    if (action === 'exam-select') {
      if (!activeExam) return;
      const index = Number(target.dataset.examIndex);
      const option = Number(target.dataset.optionIndex);
      if (!Number.isInteger(index) || index !== activeExam.currentIndex) return;
      if (!ExamCore.updateActiveExam(activeExam, index, { selected: option })) return;
      persistActiveExam();
      render();
      return;
    }
    if (action === 'exam-clear') {
      if (!activeExam) return;
      if (!ExamCore.updateActiveExam(activeExam, activeExam.currentIndex, { selected: null })) return;
      persistActiveExam();
      render();
      return;
    }
    if (action === 'exam-flag') {
      if (!activeExam) return;
      const index = activeExam.currentIndex;
      const current = activeExam.answers[index];
      if (!current) return;
      if (!ExamCore.updateActiveExam(activeExam, index, { flagged: !current.flagged })) return;
      persistActiveExam();
      render();
      return;
    }
    if (action === 'exam-prev') {
      if (!activeExam || activeExam.currentIndex <= 0) return;
      moveExamTo(activeExam.currentIndex - 1);
      return;
    }
    if (action === 'exam-next') {
      if (!activeExam) return;
      if (activeExam.currentIndex >= activeExam.questions.length - 1) {
        requestSubmitActiveExam();
      } else {
        moveExamTo(activeExam.currentIndex + 1);
      }
      return;
    }
    if (action === 'exam-jump') {
      moveExamTo(Number(target.dataset.index));
      return;
    }
    if (action === 'exam-submit') {
      requestSubmitActiveExam();
      return;
    }
    if (action === 'print-sheet') {
      const groups = document.querySelectorAll('.subject-revision details.revision-group');
      groups.forEach((group) => { group.open = true; });
      window.print();
      return;
    }
    if (action === 'exam-scroll-review') {
      const review = document.getElementById('review');
      if (review) {
        const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        review.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
        const heading = document.getElementById('review-heading');
        if (heading) heading.focus({ preventScroll: true });
      }
      return;
    }
    if (action === 'exam-reattempt-incorrect') {
      handleExamReattemptIncorrect(target.dataset.attemptId);
      return;
    }
    if (action === 'mistakes-reattempt') {
      handleMistakesReattempt();
      return;
    }
    if (action === 'exam-retake') {
      handleExamRetake(target.dataset.attemptId);
      return;
    }
    if (action === 'finish-new') {
      finishCard(target, false);
      return;
    }
    if (action === 'finish-review') {
      finishCard(target, true);
      return;
    }
    if (action === 'export') {
      exportProgress();
      return;
    }
    if (action === 'reset') {
      resetProgress();
      return;
    }
    if (action === 'sync-enable') {
      handleSyncEnable();
      return;
    }
    if (action === 'sync-now') {
      handleSyncNow();
      return;
    }
    if (action === 'sync-copy') {
      handleSyncCopy();
      return;
    }
    if (action === 'sync-connect') {
      handleSyncConnect();
      return;
    }
    if (action === 'sync-off') {
      handleSyncOff();
    }
  }

  function init() {
    if (!appEl) return;
    if (!raw || !Core || !ExamCore || !Storage || !Sync || !Recall) {
      appEl.innerHTML = '<main class="site-main"><section class="panel empty-panel"><h1>The cockpit could not load.</h1><p class="lede">Check that the data and source files are beside index.html.</p></section></main>';
      return;
    }

    content = Core.flattenContent(raw);
    todayKey = Core.dayKey(new Date());
    const backend = browserBackend();
    store = Storage.createStore(backend, Storage.KEY);
    const savedRaw = store.load();
    let bootWarning = '';

    if (savedRaw !== null) {
      const imported = Core.importState(content.meta, savedRaw);
      if (imported.ok) {
        state = imported.state;
      } else {
        store.backupCorrupt(savedRaw);
        state = Core.createInitialState(content.meta, todayKey);
        bootWarning = 'Saved progress could not be read, so a fresh start was loaded. The unreadable copy was backed up.';
      }
    } else {
      state = Core.createInitialState(content.meta, todayKey);
    }
    state = Core.sanitizeState(content.meta, state);

    activeStore = Storage.createStore(backend, ACTIVE_EXAM_KEY);
    let activeWarning = '';
    const savedActive = activeStore.load();
    if (savedActive) {
      try {
        activeExam = ExamCore.sanitizeActiveExam(JSON.parse(savedActive));
        if (!activeExam) {
          activeStore.clear();
          activeWarning = 'That saved exam could not be resumed. Nothing was recorded.';
        }
      } catch (_error) {
        activeExam = null;
        activeStore.clear();
        activeWarning = 'That saved exam could not be resumed. Nothing was recorded.';
      }
    }

    syncStore = Storage.createStore(backend, Sync.CONFIG_KEY);
    const apiBaseOverride = typeof window.BCS_SYNC_API_BASE === 'string' && window.BCS_SYNC_API_BASE
      ? window.BCS_SYNC_API_BASE
      : undefined;
    sync = Sync.createManager({
      store: syncStore,
      meta: content.meta,
      getState: () => state,
      applyState: applyMergedState,
      apiBase: apiBaseOverride,
      onStatus: (ui) => updateSyncStatusDom(ui)
    });

    let tokenNotice = '';
    let tokenNoticeKind = 'info';
    const tokenInfo = consumeSyncTokenFromUrl();
    if (tokenInfo.token !== null) {
      try {
        sync.adoptToken(tokenInfo.token);
        tokenNotice = 'Automatic sync is on for this device. Progress will merge automatically when online.';
      } catch (_error) {
        tokenNotice = 'That sync link is not valid. Automatic sync is off.';
        tokenNoticeKind = 'warn';
      }
    }

    if (bootWarning) {
      setNotice(bootWarning + (tokenNoticeKind === 'warn' && tokenNotice ? ` ${tokenNotice}` : ''), 'warn');
    } else if (activeWarning) {
      setNotice(activeWarning, 'warn');
    } else if (!store.persistent) {
      setNotice('Progress here lasts only for this browser session. Use Export in Settings before closing if you want to keep it.', 'warn');
    } else if (tokenNotice) {
      setNotice(tokenNotice, tokenNoticeKind);
    }

    document.addEventListener('click', handleClick);
    document.addEventListener('click', handleSheetBackdrop);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('change', handleFileChange);
    document.addEventListener('input', (event) => {
      const target = event.target;
      if (target && target.closest && target.closest('[data-role="exam-custom-form"]')) updateCustomSummary();
    });
    document.addEventListener('toggle', (event) => {
      const details = event.target;
      if (!details || typeof details.matches !== 'function' || !details.matches('details.reveal')) return;
      const container = details.closest ? details.closest('[data-answer-index]') : null;
      if (container) updateOptionState(container);
    }, true);
    window.addEventListener('hashchange', render);

    const maybeSync = () => {
      if (!sync || !sync.isConfigured()) return;
      if (document.visibilityState === 'hidden') return;
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return;
      sync.requestSync(0);
    };
    window.addEventListener('online', maybeSync);
    window.addEventListener('focus', maybeSync);
    document.addEventListener('visibilitychange', maybeSync);
    document.addEventListener('visibilitychange', checkExpiredOutsideRunner);
    window.addEventListener('focus', checkExpiredOutsideRunner);
    syncPollTimer = window.setInterval(maybeSync, 120000);
    window.setInterval(checkExpiredOutsideRunner, 15000);

    render();
    if (sync.isConfigured()) sync.requestSync(120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
