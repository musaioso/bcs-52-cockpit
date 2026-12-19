(function () {
  'use strict';

  const Core = window.BCSCore;
  const Storage = window.BCSStorage;
  const Sync = window.BCSSync;
  const Views = window.BCSViews || {};
  const raw = window.BCS_RAW;
  const appEl = document.getElementById('app');

  let content = null;
  let store = null;
  let syncStore = null;
  let sync = null;
  let state = null;
  let todayKey = '';
  let notice = '';
  let noticeKind = 'info';
  let firstRender = true;
  let renderedRouteName = 'today';
  let syncPollTimer = null;

  const NAV = [
    { id: 'today', label: 'Today', href: '#/today', active: ['today', 'card', 'drill'] },
    { id: 'map', label: 'Full Map', href: '#/map', active: ['map', 'coverage'] },
    { id: 'patterns', label: 'Pattern Lab', href: '#/patterns', active: ['patterns'] },
    { id: 'plan', label: 'Plan', href: '#/plan', active: ['plan'] },
    { id: 'settings', label: 'Settings', href: '#/settings', active: ['settings'] }
  ];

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
    if (first === 'map') return { name: 'map', params: {}, query, key: 'map' };
    if (first === 'coverage') return { name: 'coverage', params: {}, query, key: 'map' };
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

    return `
      <div class="app-shell">
        <header class="site-header">
          <div class="header-inner">
            <a class="brand" href="#/today" aria-label="BCS 52 Cockpit home">
              <span class="brand-mark" aria-hidden="true">52</span>
              <span class="brand-text"><strong>BCS 52 Cockpit</strong><small>one card at a time</small></span>
            </a>
            <nav class="site-nav" aria-label="Main navigation">${navigation(route.key)}</nav>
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
    if (renderedRouteName !== 'settings' && renderedRouteName !== 'card' && renderedRouteName !== 'drill') {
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

  function render() {
    todayKey = Core.dayKey(new Date());
    const route = parseRoute();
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
      const main = document.getElementById('main');
      if (main) main.focus({ preventScroll: true });
    }
    firstRender = false;
  }

  function go(hash) {
    if (window.location.hash === hash) render();
    else window.location.hash = hash;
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
    if (!window.confirm('Reset all progress and settings? This cannot be undone.')) return;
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

  function handleClick(event) {
    const target = event.target && event.target.closest ? event.target.closest('[data-action]') : null;
    if (!target) return;
    const action = target.dataset.action;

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
    if (!raw || !Core || !Storage || !Sync) {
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
    } else if (!store.persistent) {
      setNotice('Progress here lasts only for this browser session. Use Export in Settings before closing if you want to keep it.', 'warn');
    } else if (tokenNotice) {
      setNotice(tokenNotice, tokenNoticeKind);
    }

    document.addEventListener('click', handleClick);
    document.addEventListener('submit', handleSubmit);
    document.addEventListener('change', handleFileChange);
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
    syncPollTimer = window.setInterval(maybeSync, 120000);

    render();
    if (sync.isConfigured()) sync.requestSync(120);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
