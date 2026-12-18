(function () {
  'use strict';

  const Core = window.BCSCore;
  const Storage = window.BCSStorage;
  const Views = window.BCSViews || {};
  const raw = window.BCS_RAW;
  const appEl = document.getElementById('app');

  let content = null;
  let store = null;
  let state = null;
  let todayKey = '';
  let notice = '';
  let noticeKind = 'info';
  let firstRender = true;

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
    return saved;
  }

  function render() {
    todayKey = Core.dayKey(new Date());
    const route = parseRoute();
    const summary = Core.getPlanSummary(content, state, todayKey);
    const ctx = {
      content,
      state,
      summary,
      todayKey,
      query: route.query,
      params: route.params,
      notice,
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
    }
  }

  function init() {
    if (!appEl) return;
    if (!raw || !Core || !Storage) {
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

    if (bootWarning) setNotice(bootWarning, 'warn');
    else if (!store.persistent) setNotice('Progress here lasts only for this browser session. Use Export in Settings before closing if you want to keep it.', 'warn');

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
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
