'use strict';

// Offline headless Chrome audit for Plan 9: Current Affairs + 52nd Circular Watch.
// Run with: node scripts/browser-check-current-affairs.js
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');
const assert = require('assert');
const Core = require('../src/core.js');
const { loadRealRaw } = require('../tests/helpers.js');

const ROOT = path.resolve(__dirname, '..');
const CHROME = process.env.CHROME_PATH || 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const PORT = Number(process.env.CHROME_PORT || 9375);
const PROFILE = path.join(ROOT, '.superpowers', 'chrome-profile-current-affairs');
const OUT_DIR = path.join(ROOT, '.superpowers', 'sdd', '2026-12-26-current-affairs');
const APP_URL = pathToFileURL(path.join(ROOT, 'index.html')).href;
const KEY = 'bcs52-cockpit-v1';
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.rmSync(PROFILE, { recursive: true, force: true });

const results = [];
function report(ok, label) {
  const line = `${ok ? 'PASS' : 'FAIL'} ${label}`;
  results.push(line);
  console.log(line);
  assert.equal(Boolean(ok), true, label);
}

function laterExamState() {
  const raw = loadRealRaw();
  const content = Core.flattenContent(raw);
  const state = Core.createInitialState(content.meta, '2026-12-26');
  state.settings.examDate = '2027-08-15';
  return state;
}

async function main() {
  if (!fs.existsSync(CHROME)) throw new Error(`Chrome not found at ${CHROME}`);
  const chrome = spawn(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run',
    '--no-default-browser-check', '--allow-file-access-from-files',
    `--remote-debugging-port=${PORT}`, `--user-data-dir=${PROFILE}`,
    '--window-size=1280,1000', 'about:blank'
  ], { stdio: 'ignore' });

  let ws;
  try {
    let page;
    for (let i = 0; i < 100; i++) {
      try {
        const res = await fetch(`http://127.0.0.1:${PORT}/json/list`);
        if (res.ok) page = (await res.json()).find((target) => target.type === 'page');
        if (page) break;
      } catch (_error) {}
      await sleep(150);
    }
    if (!page) throw new Error('Chrome debugging endpoint did not come up');
    ws = new WebSocket(page.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });

    let seq = 0;
    const pending = new Map();
    const network = [];
    const exceptions = [];
    const consoleErrors = [];
    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      if (msg.id && pending.has(msg.id)) {
        const { resolve, reject } = pending.get(msg.id);
        pending.delete(msg.id);
        if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
      } else if (msg.method === 'Network.requestWillBeSent') {
        network.push(msg.params.request.url);
      } else if (msg.method === 'Runtime.exceptionThrown') {
        exceptions.push(msg.params.exceptionDetails.text || 'exception');
      } else if (msg.method === 'Runtime.consoleAPICalled' && msg.params.type === 'error') {
        consoleErrors.push(msg.params.args.map((arg) => arg.value || arg.description || '').join(' '));
      }
    };
    const send = (method, params = {}) => new Promise((resolve, reject) => {
      const id = ++seq;
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params }));
    });
    await send('Page.enable');
    await send('Runtime.enable');
    await send('Network.enable');

    const evaluate = async (expression) => {
      const result = await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
      if (result.exceptionDetails) throw new Error(`Evaluation failed: ${JSON.stringify(result.exceptionDetails)}`);
      return result.result.value;
    };
    const waitFor = async (expression, timeout = 8000, label = expression) => {
      const start = Date.now();
      while (Date.now() - start < timeout) {
        try { if (await evaluate(`Boolean(${expression})`)) return; } catch (_error) {}
        await sleep(60);
      }
      throw new Error(`Timed out waiting for ${label}`);
    };
    const navigate = async (url, readyExpr) => {
      await send('Page.navigate', { url });
      await sleep(250);
      await waitFor(`document.readyState === 'complete' && ${readyExpr}`, 10000, url);
      await sleep(80);
    };
    const goHash = async (hash, readyExpr) => {
      await evaluate(`location.hash = ${JSON.stringify(hash)}`);
      await sleep(60);
      await waitFor(readyExpr, 8000, hash);
      await sleep(50);
    };
    const click = async (selector) => {
      const clicked = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); if (!el) return false; el.click(); return true; })()`);
      assert.equal(clicked, true, `selector not found: ${selector}`);
    };
    const count = async (selector) => evaluate(`document.querySelectorAll(${JSON.stringify(selector)}).length`);
    const text = async (selector) => evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)}); return el ? el.innerText : ''; })()`);
    const hasOverflow = () => evaluate('Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) > window.innerWidth + 1');
    const setViewport = async (width, height, mobile = true) => {
      await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile });
      await sleep(120);
    };
    const shot = async (name) => {
      const result = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
      fs.writeFileSync(path.join(OUT_DIR, name), Buffer.from(result.data, 'base64'));
    };

    console.log('=== PLAN 9 CURRENT AFFAIRS + CIRCULAR WATCH OFFLINE BROWSER AUDIT ===');
    await setViewport(390, 844, true);
    await navigate(`${APP_URL}#/current-affairs`, "document.querySelector('.current-affairs-view')");
    assert.equal(await evaluate('window.innerWidth'), 390, '390px emulation is active');
    await evaluate('window.confirm = () => true;');

    // Route, circular watch and honest labels
    const route = await evaluate(`({
      heading: document.querySelector('.current-affairs-view .page-title')?.innerText || '',
      kicker: document.querySelector('.current-affairs-view .kicker')?.innerText || '',
      watch: Boolean(document.querySelector('.circular-watch')),
      watchText: document.querySelector('.circular-watch')?.innerText || '',
      findings: document.querySelectorAll('.ca-watch-finding').length,
      official: Array.from(document.querySelectorAll('.circular-watch a.ca-source-link')).filter((a) => /bpsc\\.gov\\.bd/.test(a.href)).length,
      sourceLinks: document.querySelectorAll('.circular-watch a.ca-source-link').length,
      safety: document.querySelector('.ca-safety-note')?.innerText || '',
      activeTab: document.querySelector('.site-nav-mobile .tab-link.is-active')?.innerText.trim() || '',
      body: document.body.innerText
    })`);
    report(route.heading.includes('Verified briefings only') && /current affairs \+ circular watch/i.test(route.kicker), 'route #/current-affairs renders the Current Affairs + Circular Watch view');
    report(route.watch && route.watchText.includes('not yet published as of 2026-12-26') && route.watchText.includes('Last checked'), 'circular watch shows honest not-yet-published status and last-checked date');
    report(route.findings === 5 && route.official >= 2 && route.sourceLinks >= 4, `circular watch shows 5 verified findings and official BPSC sources (${route.findings} findings, ${route.official} official links)`);
    report(route.safety.includes('not an official BPSC publication') && route.safety.includes('bpsc.gov.bd'), 'circular watch shows the non-official safety note and bpsc.gov.bd direction');
    report(route.activeTab === 'More', `Current Affairs route highlights the mobile More tab (${route.activeTab})`);

    // Published briefing shape, facts, sources, volatile flags
    const briefing = await evaluate(`({
      month: Boolean(document.querySelector('.ca-month.ca-published[data-month="2026-12"]')),
      sections: document.querySelectorAll('.ca-month.ca-published .ca-section').length,
      facts: document.querySelectorAll('.ca-month.ca-published .ca-fact').length,
      volatile: document.querySelectorAll('.ca-month.ca-published .ca-fact .ca-volatile').length,
      sourceLinks: document.querySelectorAll('.ca-month.ca-published .ca-fact a.ca-source-link').length,
      accessed: Array.from(document.querySelectorAll('.ca-month.ca-published .ca-fact .ca-source-accessed')).every((el) => /accessed 26 December 2026/.test(el.innerText)),
      currentThrough: Array.from(document.querySelectorAll('.ca-month.ca-published .ca-fact .pill')).some((el) => /Current through 26 December 2026/.test(el.innerText)),
      future: Array.from(document.querySelectorAll('.ca-month.ca-future')).map((el) => ({ month: el.dataset.month, text: el.innerText, facts: el.querySelectorAll('.ca-fact').length, quiz: el.querySelectorAll('.ca-quiz-question').length })),
      relatedCards: document.querySelectorAll('.ca-related-cards a[href^="#/card/"]').length,
      subjectLinks: document.querySelectorAll('.ca-related-subjects a[href^="#/subjects/"]').length,
      quizCount: document.querySelectorAll('.ca-quiz-question').length,
      hiddenReveals: Array.from(document.querySelectorAll('.ca-quiz-question details.reveal')).filter((d) => d.open).length
    })`);
    report(briefing.month && briefing.sections === 7 && briefing.facts === 15, `published 2026-12 briefing renders 7 groups and 15 facts (${briefing.sections}/${briefing.facts})`);
    report(briefing.sourceLinks >= 15 && briefing.accessed && briefing.currentThrough && briefing.volatile > 0, `facts carry source links, accessed dates, current-through labels and volatile flags (${briefing.sourceLinks} links, ${briefing.volatile} volatile)`);
    report(briefing.future.length === 3 && briefing.future.map((row) => row.month).join(',') === '2027-01,2027-02,2027-03', 'future months 2027-01..2027-03 are rendered from the target exam month');
    report(briefing.future.every((row) => /awaiting verified sources — not yet published/i.test(row.text) && /what to check/i.test(row.text) && /check when/i.test(row.text) && row.facts === 0 && row.quiz === 0), 'future months show awaiting placeholders with what/when and carry no facts or quiz');
    report(briefing.relatedCards >= 6 && briefing.subjectLinks >= 4, `related cards and subject command centre links are present (${briefing.relatedCards} cards, ${briefing.subjectLinks} subjects)`);
    report(briefing.quizCount === 8 && briefing.hiddenReveals === 0, `quiz renders 8 questions with answers initially hidden (${briefing.quizCount})`);

    // Quiz interaction: choose an option, open reveal, see explanation and correctness flags
    await click('.ca-quiz-question .option-choice');
    const picked = await evaluate(`({
      pressed: document.querySelector('.ca-quiz-question .option-choice')?.getAttribute('aria-pressed'),
      hint: document.querySelector('.ca-quiz-question [data-role="choice-hint"]')?.innerText || ''
    })`);
    report(picked.pressed === 'true' && picked.hint.includes('You picked A'), `quiz option selection works before reveal (${picked.hint})`);
    await click('.ca-quiz-question details.reveal summary');
    await waitFor("document.querySelector('.ca-quiz-question details.reveal')?.open === true", 3000, 'quiz reveal open');
    const revealed = await evaluate(`({
      answer: document.querySelector('.ca-quiz-question .answer')?.innerText || '',
      hint: document.querySelector('.ca-quiz-question [data-role="choice-hint"]')?.innerText || '',
      correctMarks: document.querySelectorAll('.ca-quiz-question .option-choice.is-correct').length,
      wrongMarks: document.querySelectorAll('.ca-quiz-question .option-choice.is-wrong').length
    })`);
    report(revealed.answer.includes('Answer: B. 1,879 candidates') && revealed.answer.includes('1,434 for cadre posts') && revealed.answer.includes('Grounded in briefing facts'), 'quiz reveal shows the correct answer, explanation and briefing grounding');
    report(revealed.hint.includes('not quite') && revealed.correctMarks === 1 && revealed.wrongMarks === 1, `quiz reveal marks the wrong pick and the correct option (${revealed.correctMarks} correct / ${revealed.wrongMarks} wrong)`);

    // Links: related card, subject command centre, More sheet, Today, Plan, Subjects
    await click('.ca-related-cards a[href^="#/card/"]');
    await waitFor("document.querySelector('.card-view')", 8000, 'related card view');
    const cardTitle = await text('.card-view h1');
    report(cardTitle.length > 0, `related card link opens a real card (${cardTitle})`);
    await goHash('#/current-affairs', "document.querySelector('.current-affairs-view')");

    await click('.ca-related-subjects a[href^="#/subjects/"]');
    await waitFor("document.querySelector('.subject-centre')", 8000, 'subject command centre');
    const subjectCentre = await evaluate(`({
      title: document.querySelector('.subject-centre h1')?.innerText || '',
      link: Boolean(document.querySelector('.subject-actions a[href="#/current-affairs"]'))
    })`);
    report(subjectCentre.title.length > 0 && subjectCentre.link, `related subject link opens a command centre that links back to Current Affairs (${subjectCentre.title})`);
    await goHash('#/current-affairs', "document.querySelector('.current-affairs-view')");

    await click('.tab-more');
    await waitFor('document.querySelector("#more-sheet")?.open === true', 3000, 'more sheet open');
    const moreLink = await evaluate(`Boolean(document.querySelector('#more-sheet a.more-link[href="#/current-affairs"]'))`);
    report(moreLink, 'More sheet links to Current Affairs + 52nd Circular Watch');
    await click('[data-action="more-close"]');
    await waitFor('document.querySelector("#more-sheet")?.open === false', 3000, 'more sheet closed');

    await goHash('#/today', "document.querySelector('.today-view')");
    const today = await evaluate(`({
      panel: Boolean(document.querySelector('.today-current-affairs-optional')),
      text: document.querySelector('.today-current-affairs-optional')?.innerText || '',
      link: Boolean(document.querySelector('.today-current-affairs-optional a[href="#/current-affairs"]')),
      heroes: document.querySelectorAll('.hero-card').length
    })`);
    report(today.panel && today.link && /optional · not counted in today/i.test(today.text) && today.heroes === 1, 'Today links to Current Affairs as optional and keeps one hero card');
    await click('.today-current-affairs-optional a[href="#/current-affairs"]');
    await waitFor("document.querySelector('.current-affairs-view')", 8000, 'current affairs from Today');

    await goHash('#/plan', "document.querySelector('.plan-view')");
    const plan = await evaluate(`({
      link: Boolean(document.querySelector('.plan-view a[href="#/current-affairs"]')),
      panel: document.querySelector('.plan-current-affairs-panel')?.innerText || ''
    })`);
    report(plan.link && plan.panel.includes('not yet published as of 2026-12-26'), 'Plan links to Current Affairs and shows the honest circular status');

    await goHash('#/subjects', "document.querySelector('.subjects-view')");
    const subjectListLink = await evaluate(`Boolean(document.querySelector('.subjects-view a[href="#/current-affairs"]'))`);
    await goHash('#/subjects/bangladesh', "document.querySelector('.subject-centre')");
    const centreLink = await evaluate(`Boolean(document.querySelector('.subject-actions a[href="#/current-affairs"]'))`);
    report(subjectListLink && centreLink, 'Subjects list and subject command centre link to Current Affairs');

    // Mobile 390 + 320 and desktop 1280 overflow
    await goHash('#/current-affairs', "document.querySelector('.current-affairs-view')");
    report(!(await hasOverflow()), '390px Current Affairs has no horizontal overflow');
    await shot('current-affairs-390.png');

    await setViewport(320, 700, true);
    await shot('current-affairs-320.png');
    const compact = await evaluate(`({
      viewport: window.innerWidth,
      bodyWidth: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth),
      factWidthsOk: Array.from(document.querySelectorAll('.ca-fact, .ca-watch-finding, .ca-future, .circular-watch .pill, .ca-month .pill')).every((el) => {
        const rect = el.getBoundingClientRect();
        return rect.right <= window.innerWidth + 1 && rect.left >= -1;
      })
    })`);
    report(compact.viewport === 320 && compact.bodyWidth <= 320, `320px Current Affairs has no horizontal overflow (${compact.bodyWidth}/${compact.viewport})`);
    report(compact.factWidthsOk, '320px cards, source links and status pills stay inside the viewport');

    await setViewport(1280, 1000, false);
    const desktop = await evaluate(`({
      overflow: Math.max(document.documentElement.scrollWidth, document.body.scrollWidth) > window.innerWidth + 1,
      desktopNav: getComputedStyle(document.querySelector('.site-nav-desktop')).display,
      mobileNav: getComputedStyle(document.querySelector('.site-nav-mobile')).display
    })`);
    report(!desktop.overflow && desktop.desktopNav !== 'none' && desktop.mobileNav === 'none', '1280px desktop has no overflow and keeps desktop navigation / hides mobile bar');
    await shot('current-affairs-1280.png');

    // Dynamic exam month: later exam date shows additional honest placeholders.
    const later = laterExamState();
    await setViewport(390, 844, true);
    await evaluate(`localStorage.setItem(${JSON.stringify(KEY)}, ${JSON.stringify(JSON.stringify(later))})`);
    await send('Page.reload');
    await sleep(300);
    await waitFor("document.readyState === 'complete' && document.querySelector('.current-affairs-view')", 10000, 'later exam-date reload');
    const dynamic = await evaluate(`({
      future: Array.from(document.querySelectorAll('.ca-month.ca-future')).map((el) => el.dataset.month),
      hasAugust: Boolean(document.querySelector('.ca-month[data-month="2027-08"]')),
      text: document.querySelector('.ca-month[data-month="2027-08"]')?.innerText || ''
    })`);
    report(dynamic.future.length === 8 && dynamic.hasAugust && /awaiting verified sources — not yet published/i.test(dynamic.text), 'a later exam date (Aug 2027) dynamically adds honest awaiting months through the exam month');
    report(!(await hasOverflow()), '390px Current Affairs with a later exam date has no overflow');

    // No external requests, exceptions or console errors.
    const external = network.filter((url) => !url.startsWith('file://') && !url.startsWith('data:') && !url.startsWith('blob:') && !url.startsWith('about:') && !url.startsWith('chrome'));
    const externalTags = await evaluate(`document.querySelectorAll('script[src^="http"], link[href^="http"]').length`);
    report(external.length === 0 && externalTags === 0, `no external network requests (${external.length} observed)`);
    report(exceptions.length === 0, `no uncaught runtime exceptions (${exceptions.length})`);
    report(consoleErrors.length === 0, `no console errors (${consoleErrors.length})`);

    console.log(`\nSUMMARY ${results.filter((line) => line.startsWith('PASS')).length}/${results.length} checks passed`);
  } finally {
    try { if (ws) ws.close(); } catch (_error) {}
    try { chrome.kill(); } catch (_error) {}
  }
}

main().catch((error) => {
  console.error(error && error.stack ? error.stack : String(error));
  process.exit(1);
});
