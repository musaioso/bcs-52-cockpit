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

  function isBnUi() {
    return Boolean(state && state.settings && state.settings.displayLanguage === 'bn-first');
  }

  function T(en, bnText) {
    return isBnUi() ? bnText : en;
  }

  const NAV = [
    { id: 'today', label: 'Today', labelBn: 'আজ', href: '#/today', active: ['today', 'card', 'drill'] },
    { id: 'exams', label: 'Exams', labelBn: 'পরীক্ষা', href: '#/exams', active: ['exams'] },
    { id: 'map', label: 'Full Map', labelBn: 'পূর্ণ মানচিত্র', href: '#/map', active: ['map', 'coverage', 'more', 'subjects', 'glossary'] },
    { id: 'patterns', label: 'Pattern Lab', labelBn: 'প্যাটার্ন ল্যাব', href: '#/patterns', active: ['patterns'] },
    { id: 'plan', label: 'Plan', labelBn: 'পরিকল্পনা', href: '#/plan', active: ['plan'] },
    { id: 'settings', label: 'Settings', labelBn: 'সেটিংস', href: '#/settings', active: ['settings'] }
  ];

  const MOBILE_TABS = [
    { id: 'today', label: 'Today', labelBn: 'আজ', href: '#/today', active: ['today', 'card', 'drill'], icon: 'today' },
    { id: 'exams', label: 'Exams', labelBn: 'পরীক্ষা', href: '#/exams', active: ['exams'], icon: 'exams' },
    { id: 'map', label: 'Map', labelBn: 'মানচিত্র', href: '#/map', active: ['map', 'subjects'], icon: 'map' },
    { id: 'patterns', label: 'Lab', labelBn: 'ল্যাব', href: '#/patterns', active: ['patterns'], icon: 'patterns' },
    { id: 'plan', label: 'Plan', labelBn: 'পরিকল্পনা', href: '#/plan', active: ['plan'], icon: 'plan' }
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
    if (first === 'glossary') return { name: 'glossary', params: {}, query, key: 'more' };
    if (first === 'recall') {
      if (segments[1]) return { name: 'recallDeck', params: { id: segments[1] }, query, key: 'recall' };
      return { name: 'recall', params: {}, query, key: 'recall' };
    }
    if (first === 'plan') return { name: 'plan', params: {}, query, key: 'plan' };
    if (first === 'settings') return { name: 'settings', params: {}, query, key: 'settings' };
    if (first === 'drill') return { name: 'drill', params: {}, query, key: 'today' };
    return { name: 'notFound', params: { segments }, query, key: 'notFound' };
  }

  function notFoundView() {
    return `
      <section class="panel empty-panel"${isBnUi() ? ' lang="bn"' : ''}>
        <p class="kicker">${esc(T('Page not found', 'পাতা পাওয়া যায়নি'))}</p>
        <h1>${esc(T('That page is not here.', 'এই পাতাটি এখানে নেই।'))}</h1>
        <p class="lede">${esc(T('The link may be old or mistyped. Today is always one tap away.', 'লিংকটি পুরোনো বা ভুল হতে পারে। আজ সবসময় এক ট্যাপ দূরে।'))}</p>
        <a class="btn btn-secondary" href="#/today">${esc(T('Back to Today', 'আজ-এ ফিরুন'))}</a>
      </section>`;
  }

  function navigation(routeKey) {
    return NAV.map((item) => {
      const active = item.active.includes(routeKey);
      return `<a class="nav-link${active ? ' is-active' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${esc(T(item.label, item.labelBn))}</a>`;
    }).join('');
  }

  function tabIcon(name) {
    return `<svg class="tab-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${TAB_ICONS[name] || ''}</svg>`;
  }

  function mobileNavigation(routeKey) {
    const tabs = MOBILE_TABS.map((item) => {
      const active = item.active.includes(routeKey);
      return `<a class="nav-link tab-link${active ? ' is-active' : ''}" href="${item.href}"${active ? ' aria-current="page"' : ''}>${tabIcon(item.icon)}<span>${esc(T(item.label, item.labelBn))}</span></a>`;
    });
    const moreActive = routeKey === 'more' || routeKey === 'settings' || routeKey === 'recall' || routeKey === 'glossary';
    tabs.push(`<button type="button" class="nav-link tab-link tab-more${moreActive ? ' is-active' : ''}" data-action="more-open" aria-haspopup="dialog" aria-controls="more-sheet"${moreActive ? ' aria-current="page"' : ''}>${tabIcon('more')}<span>${esc(T('More', 'আরও'))}</span></button>`);
    return tabs.join('');
  }

  function moreSheet() {
    return `
      <dialog class="sheet more-sheet" id="more-sheet" aria-labelledby="more-sheet-title"${isBnUi() ? ' lang="bn"' : ''}>
        <div class="sheet-head">
          <h2 id="more-sheet-title">${esc(T('More', 'আরও'))}</h2>
          <button type="button" class="btn btn-quiet btn-small" data-action="more-close">${esc(T('Close', 'বন্ধ করুন'))}</button>
        </div>
        <nav class="more-links" aria-label="${esc(T('More destinations', 'আরও গন্তব্য'))}">
          <a class="more-link" href="#/readiness"><strong>${esc(T('Readiness Dashboard', 'প্রস্তুতি ড্যাশবোর্ড'))}</strong><span>${esc(T('Subject heatmap, accuracy, pace, trends and next best actions', 'বিষয়ভিত্তিক হিটম্যাপ, নির্ভুলতা, গতি, প্রবণতা ও পরের সেরা কাজ'))}</span></a>
          <a class="more-link" href="#/recall"><strong>${esc(T('Recall Gym · Bookmarks · Notes', 'রিকল জিম · বুকমার্ক · নোট'))}</strong><span>${esc(T('Flashcard decks with spaced repetition, saved cards/questions/facts and personal notes', 'ব্যবধানভিত্তিক পুনরালোচনার ফ্ল্যাশকার্ড ডেক, সংরক্ষিত কার্ড/প্রশ্ন/তথ্য ও ব্যক্তিগত নোট'))}</span></a>
          <a class="more-link" href="#/subjects"><strong>${esc(T('Subject Command Centres', 'বিষয় কমান্ড সেন্টার'))}</strong><span>${esc(T('Progress, tests, patterns and a rapid revision sheet for each subject', 'প্রতিটি বিষয়ের অগ্রগতি, পরীক্ষা, ধরন ও দ্রুত পুনরালোচনার শিট'))}</span></a>
          <a class="more-link" href="#/glossary"><strong>${esc(T('Bilingual Glossary', 'দ্বিভাষিক শব্দকোষ'))}</strong><span>${esc(T('Key exam terms and per-subject notes in English and Bangla', 'পরীক্ষার গুরুত্বপূর্ণ পরিভাষা ও বিষয়ভিত্তিক নোট ইংরেজি ও বাংলায়'))}</span></a>
          <a class="more-link" href="#/coverage"><strong>${esc(T('Coverage', 'কভারেজ'))}</strong><span>${esc(T('Every official syllabus line, mapped to your cards', 'সরকারি সিলেবাসের প্রতিটি লাইন, আপনার কার্ডের সঙ্গে যুক্ত'))}</span></a>
          <a class="more-link" href="#/settings"><strong>${esc(T('Settings', 'সেটিংস'))}</strong><span>${esc(T('Exam date, daily capacity, sync, export and reset', 'পরীক্ষার তারিখ, দৈনিক সীমা, সিঙ্ক, এক্সপোর্ট ও রিসেট'))}</span></a>
        </nav>
      </dialog>`;
  }

  function languageToggle() {
    const bn = isBnUi();
    const label = bn ? 'English' : 'বাংলা';
    const desc = bn
      ? 'Switch interface language to English'
      : 'Switch interface language to Bangla-first bilingual mode';
    return `<button type="button" class="btn btn-quiet btn-small lang-toggle" data-action="language-toggle" aria-label="${esc(desc)}" title="${esc(desc)}"><span lang="${bn ? 'en' : 'bn'}" aria-hidden="true">${esc(label)}</span></button>`;
  }

  function shell(route, viewHtml) {
    const meta = (content && content.meta) || {};
    const bn = isBnUi();
    const noticeHtml = notice ? `
      <div class="notice notice-${esc(noticeKind)}" role="status">
        <span>${esc(notice)}</span>
        <button type="button" class="notice-close" data-action="dismiss-notice" aria-label="${esc(T('Dismiss notice', 'বার্তা সরান'))}">×</button>
      </div>` : '';
    const sourceLine = [
      meta.syllabusBasis ? `${T('Syllabus basis:', 'সিলেবাসের ভিত্তি:')} ${meta.syllabusBasis}.` : '',
      meta.circularStatus ? (bn ? `৫২তম বিজ্ঞপ্তি: ${meta.circularStatus}.` : `${meta.circularStatus}.`) : '',
      meta.contentCurrentThrough ? `${T('Content current through', 'কনটেন্ট হালনাগাদ')} ${meta.contentCurrentThrough}.` : ''
    ].filter(Boolean).join(' ');
    const focusFlow = route.name === 'card' || route.name === 'examTake';

    return `
      <div class="app-shell${focusFlow ? ' is-focus-flow' : ''}"${bn ? ' lang="bn"' : ' lang="en"'}>
        <header class="site-header">
          <div class="header-inner">
            <a class="brand" href="#/today" aria-label="${esc(T('BCS 52 Cockpit home', 'বিসিএস ৫২ ককপিট হোম'))}">
              <span class="brand-mark" aria-hidden="true">52</span>
              <span class="brand-text"><strong>${esc(T('BCS 52 Cockpit', 'বিসিএস ৫২ ককপিট'))}</strong><small>${esc(T('one card at a time', 'একবারে একটি কার্ড'))}</small></span>
            </a>
            <div class="header-tools">
              <nav class="site-nav site-nav-desktop" aria-label="${esc(T('Main navigation', 'প্রধান নেভিগেশন'))}">${navigation(route.key)}</nav>
              ${languageToggle()}
            </div>
          </div>
        </header>
        <main id="main" class="site-main" tabindex="-1">
          ${noticeHtml}
          ${viewHtml}
        </main>
        <footer class="site-footer">
          ${sourceLine ? `<p>${esc(sourceLine)}</p>` : ''}
          <p>${esc(T('Personal study cockpit. Not an official BPSC publication.', 'ব্যক্তিগত স্টাডি ককপিট। এটি বিসিএস পিএসসি-র সরকারি প্রকাশনা নয়।'))}</p>
          <p><a class="inline-link" href="#/glossary">${esc(T('Bilingual glossary · শব্দকোষ', 'দ্বিভাষিক শব্দকোষ · Glossary'))}</a></p>
        </footer>
        <nav class="site-nav site-nav-mobile" aria-label="${esc(T('Mobile navigation', 'মোবাইল নেভিগেশন'))}">${mobileNavigation(route.key)}</nav>
        ${moreSheet()}
      </div>`;
  }

  function persist() {
    const saved = store.save(Core.exportState(state));
    if (!saved) {
      setNotice(T('Could not save progress to this browser. Use Export in Settings before closing if you want a backup.', 'এই ব্রাউজারে অগ্রগতি সংরক্ষণ করা যায়নি। বন্ধ করার আগে ব্যাকআপ নিতে সেটিংসে এক্সপোর্ট করুন।'), 'warn');
    }
    if (sync && sync.isConfigured()) sync.requestSync(600);
    return saved;
  }

  function localizeSyncUi(ui) {
    if (!isBnUi()) return ui;
    let statusText = ui.statusText;
    if (ui.status === 'off') statusText = 'বন্ধ — অগ্রগতি শুধু এই ব্রাউজারে সংরক্ষিত।';
    else if (ui.status === 'syncing') statusText = 'চালু — এই মুহূর্তে সিঙ্ক হচ্ছে…';
    else if (ui.status === 'offline') statusText = 'চালু — এখন অফলাইন। পরিবর্তন এই ডিভাইসে থাকবে এবং সংযোগ ফিরলে সিঙ্ক হবে।';
    else if (ui.status === 'error') statusText = 'চালু — সিঙ্ক শেষ করা যায়নি। স্থানীয় অগ্রগতি নিরাপদ; আবার চেষ্টা হবে।';
    else if (ui.status === 'synced' || ui.status === 'idle') {
      if (ui.lastSyncedAt) {
        let time = '';
        try { time = new Date(ui.lastSyncedAt).toLocaleTimeString('bn-BD', { hour: '2-digit', minute: '2-digit' }); } catch (_error) { time = ''; }
        statusText = time
          ? `চালু — স্বয়ংক্রিয় সিঙ্ক সক্রিয়। শেষ সিঙ্ক ${time}।`
          : 'চালু — স্বয়ংক্রিয় সিঙ্ক সক্রিয়।';
      } else {
        statusText = 'চালু — স্বয়ংক্রিয় সিঙ্ক সক্রিয়। প্রথম সিঙ্কের অপেক্ষায়।';
      }
    }
    return { ...ui, statusText };
  }

  function getSyncUi() {
    if (!sync) {
      return {
        configured: false,
        status: 'off',
        statusText: T('Off — progress is saved in this browser only.', 'বন্ধ — অগ্রগতি শুধু এই ব্রাউজারে সংরক্ষিত।'),
        link: ''
      };
    }
    const ui = localizeSyncUi(sync.getUi());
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
        setNotice(T('Synced progress could not be saved to this browser. Use Export before closing if you want a backup.', 'সিঙ্ক করা অগ্রগতি এই ব্রাউজারে সংরক্ষণ করা যায়নি। বন্ধ করার আগে ব্যাকআপ নিতে এক্সপোর্ট করুন।'), 'warn');
      }
    } catch (_error) {
      setNotice(T('Synced progress could not be saved to this browser. Use Export before closing if you want a backup.', 'সিঙ্ক করা অগ্রগতি এই ব্রাউজারে সংরক্ষণ করা যায়নি। বন্ধ করার আগে ব্যাকআপ নিতে এক্সপোর্ট করুন।'), 'warn');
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
      setNotice(T(`An exam in progress could not be submitted: ${submitted.error}`, `চলমান পরীক্ষাটি জমা দেওয়া যায়নি: ${submitted.error}`), 'warn');
      return null;
    }
    state = submitted.state;
    const saved = persist();
    setNotice(
      saved
        ? T('Time ran out. Your answers were submitted.', 'সময় শেষ হয়েছে। আপনার উত্তর জমা দেওয়া হয়েছে।')
        : T(
          'Time ran out and the exam was scored, but it could not be saved to this browser. Keep this tab open and export your progress from Settings.',
          'সময় শেষ হয়েছে এবং পরীক্ষার নম্বর দেওয়া হয়েছে, তবে এই ব্রাউজারে তা সংরক্ষণ করা যায়নি। ট্যাবটি খোলা রাখুন এবং সেটিংস থেকে অগ্রগতি এক্সপোর্ট করুন।'
        ),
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
      setNotice(T(`The exam could not be submitted: ${submitted.error}`, `পরীক্ষাটি জমা দেওয়া যায়নি: ${submitted.error}`), 'warn');
      render();
      return;
    }
    state = submitted.state;
    const saved = persist();
    setNotice(
      saved
        ? T('Time ran out. Your answers were submitted.', 'সময় শেষ হয়েছে। আপনার উত্তর জমা দেওয়া হয়েছে।')
        : T(
          'Time ran out and the exam was scored, but it could not be saved to this browser. Keep this tab open and export your progress from Settings.',
          'সময় শেষ হয়েছে এবং পরীক্ষার নম্বর দেওয়া হয়েছে, তবে এই ব্রাউজারে তা সংরক্ষণ করা যায়নি। ট্যাবটি খোলা রাখুন এবং সেটিংস থেকে অগ্রগতি এক্সপোর্ট করুন।'
        ),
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
    const bn = isBnUi();
    try {
      document.documentElement.lang = bn ? 'bn' : 'en';
      document.title = bn ? 'বিসিএস ৫২ ককপিট — একবারে একটি কার্ড' : 'BCS 52 Cockpit — one card at a time';
      const skip = document.querySelector('.skip-link');
      if (skip) skip.textContent = bn ? 'মূল বিষয়বস্তুতে যান' : 'Skip to content';
    } catch (_error) {}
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
          <p class="kicker">${esc(T('Something went wrong', 'কিছু একটা ভুল হয়েছে'))}</p>
          <h1>${esc(T('This view could not be drawn.', 'এই দৃশ্যটি আঁকা যায়নি।'))}</h1>
          <p class="lede">${esc(error && error.message ? error.message : String(error))}</p>
          <a class="btn btn-secondary" href="#/today">${esc(T('Back to Today', 'আজ-এ ফিরুন'))}</a>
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
      setNotice(T('That exam is not available.', 'এই পরীক্ষাটি পাওয়া যাচ্ছে না।'), 'warn');
      render();
      return;
    }
    if (activeExam) {
      const ok = window.confirm(T('An exam is already in progress. Discard it and start this exam?', 'আরেকটি পরীক্ষা চলছে। সেটি বাতিল করে এই পরীক্ষা শুরু করবেন?'));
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
      setNotice(started.error || T('Could not start that exam.', 'এই পরীক্ষা শুরু করা যায়নি।'), 'warn');
      render();
      return;
    }
    activeExam = started.activeExam;
    if (!persistActiveExam()) {
      setNotice(T('This browser could not save the exam in progress. Answers will last only for this session.', 'এই ব্রাউজারে চলমান পরীক্ষা সংরক্ষণ করা যায়নি। উত্তর শুধু এই সেশনে থাকবে।'), 'warn');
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
        ? T('Time ran out. Your answers were submitted.', 'সময় শেষ হয়েছে। আপনার উত্তর জমা দেওয়া হয়েছে।')
        : (saved
          ? T('Exam submitted. Your result is ready.', 'পরীক্ষা জমা হয়েছে। আপনার ফলাফল তৈরি।')
          : T('Exam scored, but it could not be saved to this browser. Use Export in Settings.', 'পরীক্ষার নম্বর হয়েছে, তবে এই ব্রাউজারে সংরক্ষণ করা যায়নি। সেটিংসে এক্সপোর্ট করুন।')),
      saved ? 'info' : 'warn'
    );
    go(`#/exams/result/${encodeURIComponent(submitted.attempt.id)}`);
  }

  function requestSubmitActiveExam() {
    if (!activeExam) return;
    const answered = activeExam.answers.filter((answer) => answer.selected !== null).length;
    const unanswered = activeExam.answers.length - answered;
    const flagged = activeExam.answers.filter((answer) => answer.flagged).length;
    const ok = window.confirm(T(
      `Submit exam? ${unanswered} unanswered and ${flagged} flagged of ${activeExam.answers.length} questions. You cannot change answers after submitting.`,
      `পরীক্ষা জমা দেবেন? ${activeExam.answers.length}টি প্রশ্নের মধ্যে ${unanswered}টি উত্তরহীন ও ${flagged}টি চিহ্নিত। জমা দেওয়ার পর উত্তর বদলানো যাবে না।`
    ));
    if (!ok) return;
    submitActiveExam(false);
  }

  function handleExamReattemptIncorrect(attemptId) {
    const attempt = ExamCore.getExamAttempt(state, attemptId);
    if (!attempt) {
      setNotice(T('That attempt is no longer saved.', 'এই প্রচেষ্টাটি আর সংরক্ষিত নেই।'), 'warn');
      render();
      return;
    }
    const ids = ExamCore.getReattemptQuestionIds(content, attempt);
    if (ids.length === 0) {
      setNotice(T('There are no missed questions from this attempt left to reattempt.', 'এই প্রচেষ্টায় আর আবার করার মতো ভুল প্রশ্ন নেই।'), 'info');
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
      setNotice(T('There are no open mistakes available to reattempt.', 'আবার করার মতো খোলা ভুল নেই।'), 'info');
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
      setNotice(T('That attempt is no longer saved.', 'এই প্রচেষ্টাটি আর সংরক্ষিত নেই।'), 'warn');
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
      setNotice(T('That paper is no longer in the Exam Hall. Choose another from Exams.', 'এই পত্রটি আর পরীক্ষা হলে নেই। পরীক্ষা থেকে অন্যটি বাছুন।'), 'warn');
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
    if (el) el.textContent = isBnUi() ? `${total}টি প্রশ্ন` : `${total} question${total === 1 ? '' : 's'}`;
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
      setNotice(T(`Could not record that card: ${error && error.message ? error.message : String(error)}`, `কার্ডটি সংরক্ষণ করা যায়নি: ${error && error.message ? error.message : String(error)}`), 'warn');
      render();
      return;
    }

    const saved = persist();
    const success = isReview
      ? (result === 'solid'
        ? T('Review done — solid.', 'পুনরালোচনা শেষ — স্থির।')
        : T('Still shaky. This card will return in 2 days.', 'এখনো অনিশ্চিত। কার্ডটি ২ দিন পর ফিরে আসবে।'))
      : (result === 'solid'
        ? T('Card done. That is enough for today unless you choose more.', 'কার্ড শেষ। আরও না চাইলে আজকের জন্য এটুকুই যথেষ্ট।')
        : T('Card done. It will come back for a quick review in 2 days.', 'কার্ড শেষ। দ্রুত পুনরালোচনার জন্য ২ দিন পর ফিরে আসবে।'));
    setNotice(saved
      ? success
      : T('Card done in this session, but progress could not be saved. Use Export in Settings before closing.', 'এই সেশনে কার্ড শেষ হয়েছে, তবে অগ্রগতি সংরক্ষণ করা যায়নি। বন্ধ করার আগে সেটিংসে এক্সপোর্ট করুন।'), saved ? 'info' : 'warn');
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
    const displayLanguage = data.get('displayLanguage');
    if (displayLanguage === 'en' || displayLanguage === 'bn-first') {
      candidate.settings.displayLanguage = displayLanguage;
    }
    state = Core.sanitizeState(content.meta, candidate);
    if (sync) sync.noteSettingsChanged();
    if (persist()) setNotice(T('Settings saved.', 'সেটিংস সংরক্ষিত হয়েছে।'), 'info');
    render();
  }

  function toggleDisplayLanguage() {
    if (!state || !state.settings) return;
    const nextLanguage = isBnUi() ? 'en' : 'bn-first';
    const candidate = JSON.parse(JSON.stringify(state));
    candidate.settings.displayLanguage = nextLanguage;
    state = Core.sanitizeState(content.meta, candidate);
    if (sync) sync.noteSettingsChanged();
    if (persist()) {
      setNotice(
        nextLanguage === 'bn-first'
          ? 'ইন্টারফেস ভাষা বাংলা-প্রথম (দ্বিভাষিক) করা হয়েছে। কার্ড ও পাঠের বিষয়বস্তু নিজের ভাষাতেই থাকবে।'
          : 'Interface language switched to English.',
        'info'
      );
    }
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
      setNotice(T('Mark each question Got it or Missed before finishing.', 'শেষ করার আগে প্রতিটি প্রশ্নে পেরেছি বা মিস চিহ্নিত করুন।'), 'warn');
      go('#/drill');
      return;
    }
    try {
      state = Core.recordDrill(state, content, results, new Date().toISOString());
    } catch (error) {
      setNotice(T(`Could not record the drill: ${error && error.message ? error.message : String(error)}`, `ড্রিল সংরক্ষণ করা যায়নি: ${error && error.message ? error.message : String(error)}`), 'warn');
      render();
      return;
    }
    if (persist()) setNotice(T('Mixed drill done. That counts for today.', 'মিশ্র ড্রিল শেষ। এটি আজকের কাজ হিসেবে গণ্য হলো।'), 'info');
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
    setNotice(T('Export started. Keep the JSON file somewhere safe.', 'এক্সপোর্ট শুরু হয়েছে। JSON ফাইলটি নিরাপদ কোথাও রাখুন।'), 'info');
    render();
  }

  function resetProgress() {
    recallSession = null;
    if (!window.confirm(T('Reset all progress, exam history and settings? This cannot be undone.', 'সব অগ্রগতি, পরীক্ষার ইতিহাস ও সেটিংস রিসেট করবেন? এটি ফেরানো যাবে না।'))) return;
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
      setNotice(T('Progress reset. A fresh start is loaded.', 'অগ্রগতি রিসেট হয়েছে। নতুন শুরু লোড হয়েছে।'), 'info');
    } else {
      setNotice(T('Progress reset for this session, but the browser copy could not be cleared.', 'এই সেশনে অগ্রগতি রিসেট হয়েছে, তবে ব্রাউজারের কপি মোছা যায়নি।'), 'warn');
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
        setNotice(T(`Import failed: ${imported.error}`, `ইমপোর্ট ব্যর্থ: ${imported.error}`), 'warn');
        render();
        return;
      }
      state = imported.state;
      if (sync) sync.noteSettingsChanged();
      if (persist()) setNotice(T('Progress imported.', 'অগ্রগতি ইমপোর্ট হয়েছে।'), 'info');
      render();
    };
    reader.onerror = () => {
      setNotice(T('Import failed: the file could not be read.', 'ইমপোর্ট ব্যর্থ: ফাইলটি পড়া যায়নি।'), 'warn');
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
    if (role === 'glossary-search') {
      event.preventDefault();
      const data = new FormData(form);
      const query = String(data.get('q') || '').trim();
      const subject = String(data.get('subject') || '').trim();
      const params = new URLSearchParams();
      if (query) params.set('q', query);
      if (subject) params.set('subject', subject);
      const qs = params.toString();
      go(qs ? `#/glossary?${qs}` : '#/glossary');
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
        if (isCorrect) flag.textContent = selectedNow ? T('Your choice · correct', 'আপনার পছন্দ · সঠিক') : T('Correct answer', 'সঠিক উত্তর');
        else if (isWrong) flag.textContent = T('Your choice', 'আপনার পছন্দ');
        else flag.textContent = '';
      }
    }
    const hint = container.querySelector('[data-role="choice-hint"]');
    if (hint) {
      const selectedLetter = selected >= 0 ? ('ABCD'[selected] || '?') : '';
      const answerLetter = Number.isInteger(answerIndex) && answerIndex >= 0 && answerIndex <= 3 ? 'ABCD'[answerIndex] : '?';
      if (!revealed) {
        hint.textContent = selected >= 0
          ? T(`You picked ${selectedLetter}. Open "Show answer and explanation" to check.`, `আপনি ${selectedLetter} বেছেছেন। যাচাই করতে “উত্তর ও ব্যাখ্যা দেখুন” খুলুন।`)
          : T('Pick an option you think is right, then reveal the answer.', 'সঠিক মনে হয় এমন একটি বিকল্প বাছুন, তারপর উত্তর দেখুন।');
      } else if (selected < 0) {
        hint.textContent = T(`The answer is ${answerLetter}. You can pick an option to test yourself next time.`, `উত্তর ${answerLetter}। পরেরবার নিজেকে যাচাই করতে একটি বিকল্প বাছুন।`);
      } else if (selected === answerIndex) {
        hint.textContent = T(`You picked ${selectedLetter} — correct.`, `আপনি ${selectedLetter} বেছেছেন — সঠিক।`);
      } else {
        hint.textContent = T(`You picked ${selectedLetter} — not quite. The answer is ${answerLetter}.`, `আপনি ${selectedLetter} বেছেছেন — ঠিক হয়নি। উত্তর ${answerLetter}।`);
      }
    }
  }

  async function handleSyncEnable() {
    if (!sync) return;
    setNotice(T('Creating automatic sync…', 'স্বয়ংক্রিয় সিঙ্ক তৈরি হচ্ছে…'), 'info');
    render();
    try {
      await sync.enable();
      const result = await sync.syncNow();
      if (result && result.ok) {
        setNotice(T('Automatic sync is on for this device. Use the sync link in Settings to connect your other devices.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক চালু হয়েছে। অন্য ডিভাইস যুক্ত করতে সেটিংসের সিঙ্ক লিংক ব্যবহার করুন।'), 'info');
      } else {
        setNotice(T('Automatic sync is on for this device. It will sync when the connection is available.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক চালু হয়েছে। সংযোগ থাকলে সিঙ্ক হবে।'), 'warn');
      }
    } catch (error) {
      setNotice(T(`Could not turn on automatic sync: ${error && error.message ? error.message : 'check your connection and try again.'}`, `স্বয়ংক্রিয় সিঙ্ক চালু করা যায়নি: ${error && error.message ? error.message : 'সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।'}`), 'warn');
    }
    render();
  }

  async function handleSyncNow() {
    if (!sync) return;
    setNotice(T('Syncing…', 'সিঙ্ক হচ্ছে…'), 'info');
    render();
    const result = await sync.syncNow();
    if (result && result.ok) setNotice(T('Sync complete. Progress is up to date.', 'সিঙ্ক সম্পন্ন। অগ্রগতি হালনাগাদ আছে।'), 'info');
    else if (result && result.reason === 'off') setNotice(T('Automatic sync is off on this device.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক বন্ধ।'), 'warn');
    else setNotice(T('Sync could not finish right now. Local progress is safe and will retry automatically.', 'এই মুহূর্তে সিঙ্ক শেষ করা যায়নি। স্থানীয় অগ্রগতি নিরাপদ এবং আবার স্বয়ংক্রিয়ভাবে চেষ্টা হবে।'), 'warn');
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
      setNotice(T('That sync link is not valid. Paste the full link or token from your other device.', 'সিঙ্ক লিংকটি বৈধ নয়। অন্য ডিভাইসের পূর্ণ লিংক বা টোকেন পেস্ট করুন।'), 'warn');
      render();
      return;
    }
    try {
      sync.adoptToken(token);
      setNotice(T('Automatic sync is on for this device. Progress will merge automatically when online.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক চালু হয়েছে। অনলাইনে থাকলে অগ্রগতি স্বয়ংক্রিয়ভাবে মিলবে।'), 'info');
      render();
      const result = await sync.syncNow();
      if (result && result.ok) setNotice(T('Sync complete. Progress is up to date.', 'সিঙ্ক সম্পন্ন। অগ্রগতি হালনাগাদ আছে।'), 'info');
      else setNotice(T('Automatic sync is on for this device. It will sync when the connection is available.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক চালু হয়েছে। সংযোগ থাকলে সিঙ্ক হবে।'), 'warn');
    } catch (error) {
      setNotice(T(`Could not connect sync: ${error && error.message ? error.message : 'check the link and try again.'}`, `সিঙ্ক যুক্ত করা যায়নি: ${error && error.message ? error.message : 'লিংক পরীক্ষা করে আবার চেষ্টা করুন।'}`), 'warn');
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
    setNotice(copied
      ? T('Sync link copied. Open it on your other device once.', 'সিঙ্ক লিংক কপি হয়েছে। অন্য ডিভাইসে এটি একবার খুলুন।')
      : T('Select the sync link and copy it to your other device once.', 'সিঙ্ক লিংকটি নির্বাচন করে অন্য ডিভাইসে একবার কপি করুন।'), copied ? 'info' : 'warn');
    render();
  }

  function handleSyncOff() {
    if (!sync) return;
    if (!window.confirm(T('Turn off automatic sync on this device? Progress stays here; other devices keep syncing.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক বন্ধ করবেন? অগ্রগতি এখানেই থাকবে; অন্য ডিভাইস সিঙ্ক করতে থাকবে।'))) return;
    sync.disconnect();
    setNotice(T('Automatic sync is off on this device. Local progress is unchanged.', 'এই ডিভাইসে স্বয়ংক্রিয় সিঙ্ক বন্ধ হয়েছে। স্থানীয় অগ্রগতি অপরিবর্তিত।'), 'info');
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
      const label = button.dataset.label || (isBnUi() ? 'আইটেম' : 'item');
      const prefix = active
        ? T('Remove bookmark from', 'বুকমার্ক সরান:')
        : T('Bookmark', 'বুকমার্ক করুন:');
      button.setAttribute('aria-label', `${prefix} ${label}`);
      button.textContent = active ? T('★ Bookmarked', '★ বুকমার্ক করা') : T('☆ Bookmark', '☆ বুকমার্ক');
    }
  }

  function handleBookmarkToggle(target) {
    const kind = target.dataset.kind;
    const id = target.dataset.id;
    try {
      state = Core.toggleBookmark(state, kind, id, new Date().toISOString());
    } catch (error) {
      setNotice(error && error.message ? error.message : T('That bookmark could not be saved.', 'বুকমার্কটি সংরক্ষণ করা যায়নি।'), 'warn');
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
      setNotice(error && error.message ? error.message : T('That note could not be saved.', 'নোটটি সংরক্ষণ করা যায়নি।'), 'warn');
      render();
      return;
    }
    state = next;
    persist();
    const empty = remove || !text.trim();
    if (renderedRouteName === 'recall') {
      setNotice(empty ? T('Note removed.', 'নোট মুছে ফেলা হয়েছে।') : T('Note saved.', 'নোট সংরক্ষিত হয়েছে।'), 'info');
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
    status.textContent = empty ? T('Note removed.', 'নোট মুছে ফেলা হয়েছে।') : T('Note saved.', 'নোট সংরক্ষিত হয়েছে।');
  }

  function handleRecallStart(target) {
    if (!Recall) return;
    const deckId = target.dataset.deckId || '';
    todayKey = Core.dayKey(new Date());
    const session = Recall.buildSession(content, state, todayKey, deckId);
    if (!session) {
      setNotice(T('That recall deck is not available.', 'এই রিকল ডেকটি পাওয়া যাচ্ছে না।'), 'warn');
      render();
      return;
    }
    if (session.itemIds.length === 0) {
      setNotice(T('Nothing is due in this deck right now. Try a subject deck or come back later.', 'এই ডেকে এই মুহূর্তে কিছু বাকি নেই। একটি বিষয় ডেক দেখুন বা পরে ফিরে আসুন।'), 'info');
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
      setNotice(error && error.message ? error.message : T('That grade could not be saved.', 'মূল্যায়নটি সংরক্ষণ করা যায়নি।'), 'warn');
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
    if (action === 'language-toggle') {
      toggleDisplayLanguage();
      return;
    }
    if (action === 'toggle-more') {
      const more = document.getElementById('more-cards');
      if (!more) return;
      const showing = more.hidden;
      more.hidden = !showing;
      target.setAttribute('aria-expanded', String(showing));
      target.textContent = showing ? T('Show less', 'কম দেখান') : T('I have more in me', 'আরও করতে পারব');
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
      if (!window.confirm(T('Discard the exam in progress? Nothing will be recorded.', 'চলমান পরীক্ষা বাতিল করবেন? কিছুই সংরক্ষিত হবে না।'))) return;
      stopExamTimer();
      activeExam = null;
      if (activeStore) activeStore.clear();
      setNotice(T('Exam discarded. Nothing was recorded.', 'পরীক্ষা বাতিল হয়েছে। কিছুই সংরক্ষিত হয়নি।'), 'info');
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
