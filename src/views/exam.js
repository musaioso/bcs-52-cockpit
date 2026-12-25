(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const Exam = root.BCSExamCore;
  const esc = Core.escapeHtml;

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function looksBangla(value) {
    return /[\u0980-\u09FF]/.test(String(value || ''));
  }

  function subjectTitle(content, subjectId, bn) {
    const subject = content.subjectsById && content.subjectsById[subjectId];
    if (!subject) return subjectId;
    return bn ? (subject.titleBn || subject.title || subjectId) : (subject.title || subjectId);
  }

  function blueprintTitle(content, blueprint, bn) {
    if (!bn || !blueprint) return blueprint && blueprint.title ? blueprint.title : '';
    if (blueprint.kind === 'full' || blueprint.id === 'full-01') return 'পূর্ণ মক ০১';
    if (blueprint.kind === 'subject' && blueprint.subjectId) {
      return `${subjectTitle(content, blueprint.subjectId, true)} — বিষয়ভিত্তিক পরীক্ষা`;
    }
    if (blueprint.kind === 'custom') return 'কাস্টম পরীক্ষা';
    return blueprint.title || '';
  }

  function durationMinutes(sec) {
    return Math.round(Number(sec) / 60);
  }

  function formatClock(sec) {
    const total = Math.max(0, Math.floor(Number(sec) || 0));
    const hours = Math.floor(total / 3600);
    const minutes = Math.floor((total % 3600) / 60);
    const seconds = total % 60;
    const mm = String(hours > 0 ? minutes : minutes).padStart(2, '0');
    return hours > 0
      ? `${String(hours).padStart(2, '0')}:${mm}:${String(seconds).padStart(2, '0')}`
      : `${mm}:${String(seconds).padStart(2, '0')}`;
  }

  function formatScore(value) {
    const number = Number(value) || 0;
    const absolute = Number.isInteger(number) ? String(Math.abs(number)) : Math.abs(number).toFixed(1);
    return number < 0 ? `−${absolute}` : absolute;
  }

  function formatDateTime(iso, bn) {
    const date = new Date(iso);
    if (Number.isNaN(date.getTime())) return '';
    try {
      return new Intl.DateTimeFormat(bn ? 'bn-BD' : undefined, {
        day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit'
      }).format(date);
    } catch (_error) {
      return iso;
    }
  }

  function sourceLabel(question, bn) {
    if (question.sourceType === 'actual-bcs') {
      return bn ? `প্রকৃত বিসিএস (${question.sourceYear})` : `Actual BCS (${question.sourceYear})`;
    }
    if (question.sourceType === 'recalled-bcs') {
      return bn ? `মনে রাখা বিসিএস (${question.sourceYear})` : `Recalled BCS (${question.sourceYear})`;
    }
    if (question.sourceType === 'compiled-bcs') {
      return bn
        ? `সংকলিত বিগত প্রশ্নপত্র — ${question.sourceYear}${question.sourceRef ? ` · ${question.sourceRef}` : ''} (স্বতন্ত্র bd3schools সংকলন, বিসিএস পিএসসি-র সরকারি নয়)`
        : `Compiled past paper — ${question.sourceYear}${question.sourceRef ? ` · ${question.sourceRef}` : ''} (independent bd3schools compilation, not official BPSC)`;
    }
    return bn ? 'বিসিএস-ধাঁচের অনুশীলনী প্রশ্ন' : 'BCS-style practice question';
  }

  function outcomeLabel(outcome, bn) {
    if (outcome === 'correct') return bn ? 'সঠিক' : 'Correct';
    if (outcome === 'wrong') return bn ? 'ভুল' : 'Wrong';
    return bn ? 'বাদ দেওয়া' : 'Skipped';
  }

  function latestForBlueprint(state, blueprintId) {
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    let latest = null;
    for (const attempt of attempts) {
      if (!attempt || attempt.blueprintId !== blueprintId) continue;
      if (!latest || Date.parse(attempt.submittedAt) >= Date.parse(latest.submittedAt)) latest = attempt;
    }
    return latest;
  }

  function attemptLink(attempt) {
    return `#/exams/result/${encodeURIComponent(attempt.id)}`;
  }

  function emptyPanel(kicker, title, body, href = '#/exams', linkLabel = 'Back to Exams') {
    return `
      <section class="panel empty-panel">
        <p class="kicker">${esc(kicker)}</p>
        <h1>${esc(title)}</h1>
        <p class="lede">${esc(body)}</p>
        <a class="btn btn-secondary" href="${href}">${esc(linkLabel)}</a>
      </section>`;
  }

  function sectionResultTable(attempt, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const rows = attempt.sections.map((section, index) => {
      const result = attempt.result.sections[index] || {};
      const answered = (result.correct || 0) + (result.wrong || 0);
      const accuracy = answered > 0 ? `${Math.round(((result.correct || 0) / answered) * 100)}%` : '—';
      return `
        <tr>
          <td${langForAttr(section.title, bn)}>${esc(section.title)}</td>
          <td>${esc(formatScore(result.score))} / ${esc(result.maxScore)}</td>
          <td>${esc(result.correct)}</td>
          <td>${esc(result.wrong)}</td>
          <td>${esc(result.unanswered)}</td>
          <td>${esc(accuracy)}</td>
        </tr>`;
    }).join('');
    return `
      <div class="table-scroll">
        <table class="exam-table result-table">
          <thead><tr><th scope="col">${esc(t('Subject', 'বিষয়'))}</th><th scope="col">${esc(t('Score', 'নম্বর'))}</th><th scope="col">${esc(t('Correct', 'সঠিক'))}</th><th scope="col">${esc(t('Wrong', 'ভুল'))}</th><th scope="col">${esc(t('Skipped', 'বাদ'))}</th><th scope="col">${esc(t('Accuracy', 'নির্ভুলতা'))}</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
      </div>`;
  }

  function langForAttr(value, bn) {
    if (looksBangla(value)) return ' lang="bn"';
    return bn ? ' lang="en"' : '';
  }

  V.examList = function (ctx) {
    const { content, state } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const activeExam = ctx.activeExam || null;
    const blueprints = Exam.getExamBlueprints(content);
    const full = blueprints.find((blueprint) => blueprint.kind === 'full');
    const subjectTests = blueprints.filter((blueprint) => blueprint.kind === 'subject');
    const attempts = state && Array.isArray(state.examAttempts) ? state.examAttempts : [];
    const recent = attempts.slice().reverse();
    const entries = Exam.getMistakeEntries(content, state);
    const openMistakes = entries.filter((entry) => entry.open).length;
    const bankCount = content.questionBank ? content.questionBank.list.length : 0;
    const fullLast = full ? latestForBlueprint(state, full.id) : null;
    const fullTitle = full ? blueprintTitle(content, full, bn) : '';
    const fullDescription = bn
      ? 'সরকারি নম্বরবণ্টন ও নেগেটিভ মার্কিংসহ সম্পূর্ণ ২০০ প্রশ্নের প্রিলিমিনারি পত্র।'
      : (full ? full.description : '');

    const resume = activeExam ? `
      <section class="panel exam-resume" aria-labelledby="exam-resume-title">
        <p class="kicker">${esc(t('Exam in progress', 'পরীক্ষা চলছে'))}</p>
        <h2 id="exam-resume-title"${langForAttr(activeExam.title, bn)}>${esc(activeExam.title)}</h2>
        <p class="lede">${esc(t(
          `You are on question ${activeExam.currentIndex + 1} of ${activeExam.questions.length}. The timer keeps running until you submit.`,
          `আপনি ${activeExam.questions.length}টির মধ্যে ${activeExam.currentIndex + 1} নম্বর প্রশ্নে আছেন। জমা না দেওয়া পর্যন্ত ঘড়ি চলতেই থাকবে।`
        ))}</p>
        <div class="exam-card-actions">
          <a class="btn btn-primary" href="#/exams/take">${esc(t('Resume exam', 'পরীক্ষা চালিয়ে যান'))}</a>
          <button type="button" class="btn btn-quiet" data-action="exam-discard">${esc(t('Discard exam', 'পরীক্ষা বাতিল করুন'))}</button>
        </div>
      </section>` : '';

    const fullCard = full ? `
      <article class="panel exam-card exam-card-featured">
        <div class="exam-card-body">
          <p class="kicker">${esc(t('Full length', 'পূর্ণ দৈর্ঘ্য'))}</p>
          <h3>${esc(fullTitle)}</h3>
          <p>${esc(fullDescription)}</p>
          <p class="exam-meta">${esc(t(
            `${full.totalQuestions} questions · ${durationMinutes(full.durationSec)} minutes · ${full.maxScore} marks · −${full.negativePerWrong} per wrong`,
            `${full.totalQuestions}টি প্রশ্ন · ${durationMinutes(full.durationSec)} মিনিট · ${full.maxScore} নম্বর · ভুলে −${full.negativePerWrong}`
          ))}</p>
          ${fullLast ? `<p class="exam-last">${esc(t('Last:', 'শেষ:'))} <a class="inline-link" href="${attemptLink(fullLast)}">${esc(formatScore(fullLast.result.score))} / ${esc(fullLast.result.maxScore)}</a> · ${esc(formatDateTime(fullLast.submittedAt, bn))}</p>` : ''}
        </div>
        <div class="exam-card-actions">
          <a class="btn btn-primary" href="#/exams/brief/${encodeURIComponent(full.id)}">${esc(t('Start exam', 'পরীক্ষা শুরু করুন'))}</a>
          ${fullLast ? `<a class="btn btn-quiet" href="${attemptLink(fullLast)}">${esc(t('Review last', 'শেষটি দেখুন'))}</a>` : ''}
        </div>
      </article>` : '';

    const subjectCards = subjectTests.map((blueprint) => {
      const last = latestForBlueprint(state, blueprint.id);
      const title = subjectTitle(content, blueprint.subjectId, bn);
      return `
        <article class="exam-card">
          <div class="exam-card-body">
            <p class="kicker">${esc(t('Subject test', 'বিষয়ভিত্তিক পরীক্ষা'))}</p>
            <h3>${esc(title)}</h3>
            <p class="exam-meta">${esc(t(
              `${blueprint.totalQuestions} questions · ${durationMinutes(blueprint.durationSec)} minutes`,
              `${blueprint.totalQuestions}টি প্রশ্ন · ${durationMinutes(blueprint.durationSec)} মিনিট`
            ))}</p>
            ${last ? `<p class="exam-last">${esc(t('Last:', 'শেষ:'))} <a class="inline-link" href="${attemptLink(last)}">${esc(formatScore(last.result.score))} / ${esc(last.result.maxScore)}</a></p>` : ''}
          </div>
          <div class="exam-card-actions">
            <a class="btn btn-secondary" href="#/exams/brief/${encodeURIComponent(blueprint.id)}">${esc(t('Open paper', 'পত্র খুলুন'))}</a>
          </div>
        </article>`;
    }).join('');

    const recentHtml = recent.length ? `
      <ul class="attempt-list">
        ${recent.slice(0, 5).map((attempt) => `
          <li>
            <a class="attempt-row" href="${attemptLink(attempt)}">
              <span class="attempt-title"${langForAttr(attempt.title, bn)}>${esc(attempt.title)}</span>
              <span class="attempt-meta">${esc(formatDateTime(attempt.submittedAt, bn))}${attempt.autoSubmitted ? esc(t(' · auto-submitted', ' · স্বয়ংক্রিয়ভাবে জমা')) : ''}</span>
              <span class="attempt-score">${esc(formatScore(attempt.result.score))} / ${esc(attempt.result.maxScore)}</span>
            </a>
          </li>`).join('')}
      </ul>` : `<p class="empty-inline">${esc(t('No exam attempts yet. Your first result will appear here.', 'এখনো কোনো পরীক্ষার প্রচেষ্টা নেই। প্রথম ফলাফল এখানে দেখা যাবে।'))}</p>`;

    const bits = V.readinessBits;
    const readinessApi = root.BCSReadiness || (Core && Core.Readiness);
    let readinessPanel = '';
    if (bits && readinessApi && typeof readinessApi.buildReadiness === 'function') {
      const readiness = readinessApi.buildReadiness(content, state || {}, ctx.todayKey || '');
      readinessPanel = `
        <section class="panel exam-readiness-panel" aria-labelledby="exam-next-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">${esc(t('Readiness', 'প্রস্তুতি'))}</p>
              <h2 id="exam-next-heading">${esc(t('Next best step from your practice', 'আপনার অনুশীলন থেকে পরের সেরা ধাপ'))}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/readiness">${esc(t('Readiness Dashboard', 'প্রস্তুতি ড্যাশবোর্ড'))}</a>
          </div>
          <p class="readiness-line">${bits.confidenceBadge(readiness.overall.confidence, bn)}</p>
          ${bits.actionsHtml(readiness.actions, 'exam-next-heading', bn)}
        </section>`;
    }

    return `
      <div class="exams-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Exams', 'পরীক্ষা'))}</p>
          <h1 class="page-title">${esc(t('Exam Hall', 'পরীক্ষা হল'))}</h1>
          <p class="lede">${esc(t(
            `Sit a full preliminary mock, a subject paper, or build a custom paper from the ${esc(Number(bankCount).toLocaleString('en-US'))} compiled past-paper questions in the exam bank. Every exam is timed, scored with negative marking and saved offline.`,
            `প্রশ্নভাণ্ডারের ${Number(bankCount).toLocaleString('en-US')}টি সংকলিত বিগত প্রশ্ন থেকে পূর্ণ প্রিলিমিনারি মক, বিষয়ভিত্তিক পত্র দিন বা কাস্টম পত্র তৈরি করুন। প্রতিটি পরীক্ষা সময়বদ্ধ, নেগেটিভ মার্কিংসহ নম্বর দেওয়া এবং অফলাইনে সংরক্ষিত হয়।`
          ))}</p>
        </div>
        ${resume}
        ${readinessPanel}
        <section class="exam-section" aria-labelledby="full-mock-heading">
          <h2 id="full-mock-heading" class="section-label">${esc(t('Full mock', 'পূর্ণ মক'))}</h2>
          ${fullCard}
        </section>
        <section class="exam-section" aria-labelledby="subject-tests-heading">
          <h2 id="subject-tests-heading" class="section-label">${esc(t('Subject tests', 'বিষয়ভিত্তিক পরীক্ষা'))}</h2>
          <div class="exam-grid">${subjectCards}</div>
        </section>
        <section class="exam-section" aria-labelledby="custom-exam-heading">
          <h2 id="custom-exam-heading" class="section-label">${esc(t('Custom exam', 'কাস্টম পরীক্ষা'))}</h2>
          <article class="exam-card">
            <div class="exam-card-body">
              <p class="kicker">${esc(t('Your paper', 'আপনার পত্র'))}</p>
              <h3>${esc(t('Custom exam', 'কাস্টম পরীক্ষা'))}</h3>
              <p>${esc(t(
                'Choose subjects and how many questions to take from each. Five to two hundred questions, timed at exam pace by default.',
                'বিষয় বাছুন এবং প্রতিটি থেকে কতটি প্রশ্ন নেবেন ঠিক করুন। পাঁচ থেকে দুইশ প্রশ্ন, ডিফল্টে পরীক্ষার গতিতে সময়বদ্ধ।'
              ))}</p>
            </div>
            <div class="exam-card-actions">
              <a class="btn btn-secondary" href="#/exams/custom">${esc(t('Build a custom exam', 'কাস্টম পরীক্ষা তৈরি করুন'))}</a>
            </div>
          </article>
        </section>
        <section class="exam-section" aria-labelledby="mistakes-heading">
          <h2 id="mistakes-heading" class="section-label">${esc(t('Review', 'পুনরালোচনা'))}</h2>
          <article class="exam-card">
            <div class="exam-card-body">
              <p class="kicker">${esc(t('Mistake Book', 'ভুলের খাতা'))}</p>
              <h3>${esc(openMistakes === 0
                ? t('No open mistakes', 'কোনো খোলা ভুল নেই')
                : t(`${openMistakes} open mistake${openMistakes === 1 ? '' : 's'}`, `${openMistakes}টি খোলা ভুল`))}</h3>
              <p>${esc(t(
                'Wrong and skipped exam questions come back here, with one-tap reattempts until you get them right.',
                'ভুল ও বাদ দেওয়া পরীক্ষার প্রশ্ন এখানে ফিরে আসে, সঠিক না হওয়া পর্যন্ত এক ট্যাপে আবার করার সুবিধাসহ।'
              ))}</p>
            </div>
            <div class="exam-card-actions">
              <a class="btn btn-secondary" href="#/exams/mistakes">${esc(t('Open Mistake Book', 'ভুলের খাতা খুলুন'))}</a>
            </div>
          </article>
        </section>
        <section class="exam-section" aria-labelledby="recent-attempts-heading">
          <h2 id="recent-attempts-heading" class="section-label">${esc(t('Recent attempts', 'সাম্প্রতিক প্রচেষ্টা'))}</h2>
          ${recentHtml}
        </section>
      </div>`;
  };

  V.examBrief = function (ctx) {
    const { content, state, params } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const blueprint = Exam.getExamBlueprint(content, params.id);
    if (!blueprint) {
      return emptyPanel(
        t('Exam Hall', 'পরীক্ষা হল'),
        t('That exam is not here.', 'এই পরীক্ষাটি এখানে নেই।'),
        t('The paper may have moved. Choose an exam from the Exam Hall.', 'পত্রটি সরানো হতে পারে। পরীক্ষা হল থেকে একটি পরীক্ষা বাছুন।'),
        '#/exams',
        t('Back to Exams', 'পরীক্ষায় ফিরুন')
      );
    }
    const minutes = durationMinutes(blueprint.durationSec);
    const rows = blueprint.sections.map((section) => `
      <tr>
        <td${langForAttr(section.title, bn)}>${esc(section.title)}</td>
        <td>${esc(section.count)}</td>
        <td>${esc(section.count)}</td>
      </tr>`).join('');
    const activeNote = ctx.activeExam
      ? `<p class="notice notice-info">${esc(t('Another exam is in progress.', 'আরেকটি পরীক্ষা চলছে।'))} <a class="inline-link" href="#/exams/take">${esc(t('Resume exam', 'পরীক্ষা চালিয়ে যান'))}</a> ${esc(t('— or start this one and confirm discarding it.', '— অথবা এটি শুরু করে আগেরটি বাতিলের নিশ্চিতকরণ দিন।'))}</p>`
      : '';
    const description = bn && blueprint.kind === 'subject'
      ? `${blueprint.totalQuestions}টি প্রশ্ন, সরকারি পরীক্ষার গতিতে।`
      : bn && blueprint.kind === 'full'
        ? 'সরকারি নম্বরবণ্টন ও নেগেটিভ মার্কিংসহ সম্পূর্ণ ২০০ প্রশ্নের প্রিলিমিনারি পত্র।'
        : (blueprint.description || '');
    return `
      <div class="exam-brief"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/exams">${esc(t('← Exams', '← পরীক্ষা'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Exam briefing', 'পরীক্ষার নির্দেশনা'))}</p>
          <h1 class="page-title">${esc(blueprintTitle(content, blueprint, bn))}</h1>
          <p class="lede">${esc(description)}</p>
        </div>
        <section class="panel exam-brief-panel">
          <h2 class="section-label">${esc(t('Before you begin', 'শুরু করার আগে'))}</h2>
          <ul class="exam-rules">
            <li>${esc(t(
              `${blueprint.totalQuestions} questions in ${minutes} minutes.`,
              `${minutes} মিনিটে ${blueprint.totalQuestions}টি প্রশ্ন।`
            ))}</li>
            <li>${esc(t(
              `Each correct answer earns 1 mark; each wrong answer costs ${blueprint.negativePerWrong}. Unanswered questions score 0.`,
              `প্রতিটি সঠিক উত্তরে ১ নম্বর; প্রতিটি ভুল উত্তরে ${blueprint.negativePerWrong} নম্বর কাটা হয়। উত্তর না দেওয়া প্রশ্নে ০ নম্বর।`
            ))}</li>
            <li>${esc(t(
              'Your progress saves on this device after every answer. The timer keeps running if you leave this page.',
              'প্রতিটি উত্তর দেওয়ার পর আপনার অগ্রগতি এই ডিভাইসে সংরক্ষিত হয়। পাতা ছেড়ে গেলেও ঘড়ি চলতে থাকে।'
            ))}</li>
            <li>${esc(t(
              'When the timer reaches 00:00, the exam submits your saved answers automatically.',
              'ঘড়ি ০০:০০-এ পৌঁছালে পরীক্ষা আপনার সংরক্ষিত উত্তর স্বয়ংক্রিয়ভাবে জমা দেবে।'
            ))}</li>
          </ul>
          ${activeNote}
          <div class="table-scroll">
            <table class="exam-table">
              <thead><tr><th scope="col">${esc(t('Subject', 'বিষয়'))}</th><th scope="col">${esc(t('Questions', 'প্রশ্ন'))}</th><th scope="col">${esc(t('Marks', 'নম্বর'))}</th></tr></thead>
              <tbody>${rows}</tbody>
            </table>
          </div>
          <div class="exam-card-actions">
            <button type="button" class="btn btn-primary" data-action="exam-start" data-blueprint-id="${esc(blueprint.id)}">${esc(ctx.activeExam ? t('Start new exam', 'নতুন পরীক্ষা শুরু করুন') : t('Start exam', 'পরীক্ষা শুরু করুন'))}</button>
            <a class="btn btn-quiet" href="#/exams">${esc(t('Cancel', 'বাতিল'))}</a>
          </div>
        </section>
      </div>`;
  };

  V.examCustom = function (ctx) {
    const { content } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const order = Exam.SUBJECT_ORDER.filter((id) => content.subjectsById && content.subjectsById[id]);
    const pool = Exam.getExamPoolCounts(content);
    const rows = order.map((subjectId) => {
      const available = pool[subjectId] || 0;
      return `
        <div class="custom-row">
          <label for="count-${esc(subjectId)}">
            <span class="custom-subject">${esc(subjectTitle(content, subjectId, bn))}</span>
            <span class="custom-available">${esc(t(`${available} questions available`, `${available}টি প্রশ্ন পাওয়া যাচ্ছে`))}</span>
          </label>
          <input id="count-${esc(subjectId)}" name="count-${esc(subjectId)}" type="number" inputmode="numeric" min="0" max="${esc(available)}" step="1" value="0"${available === 0 ? ' disabled' : ''}>
        </div>`;
    }).join('');
    return `
      <div class="exam-custom"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/exams">${esc(t('← Exams', '← পরীক্ষা'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Custom exam', 'কাস্টম পরীক্ষা'))}</p>
          <h1 class="page-title">${esc(t('Build a paper for today.', 'আজকের জন্য একটি পত্র তৈরি করুন।'))}</h1>
          <p class="lede">${esc(t(
            'Pick the subjects and how many questions you want. At least 5 questions, at most 200. Answers score +1, wrong answers cost 0.5, skipped score 0.',
            'বিষয় ও প্রশ্নের সংখ্যা বাছুন। কমপক্ষে ৫টি, সর্বোচ্চ ২০০টি প্রশ্ন। সঠিক উত্তরে +১, ভুল উত্তরে ০.৫ কাটা, বাদ দিলে ০।'
          ))}</p>
        </div>
        <form class="panel exam-custom-form" data-role="exam-custom-form">
          <div class="custom-rows">${rows}</div>
          <div class="custom-footer">
            <p class="custom-summary"><strong id="custom-total">${esc(t('0 questions', '০টি প্রশ্ন'))}</strong> · ${esc(t('auto time at 36 seconds per question', 'প্রতি প্রশ্নে ৩৬ সেকেন্ড হিসেবে স্বয়ংক্রিয় সময়'))}</p>
            <label class="custom-time" for="durationMinutes">${esc(t('Time limit (minutes, optional)', 'সময়সীমা (মিনিট, ঐচ্ছিক)'))}
              <input id="durationMinutes" name="durationMinutes" type="number" inputmode="numeric" min="1" max="120" step="1" placeholder="${esc(t('Auto', 'স্বয়ংক্রিয়'))}">
            </label>
          </div>
          <div class="exam-card-actions">
            <button type="submit" class="btn btn-primary">${esc(t('Start custom exam', 'কাস্টম পরীক্ষা শুরু করুন'))}</button>
            <a class="btn btn-quiet" href="#/exams">${esc(t('Cancel', 'বাতিল'))}</a>
          </div>
        </form>
      </div>`;
  };

  V.examTake = function (ctx) {
    const active = ctx.activeExam;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    if (!active) {
      return emptyPanel(
        t('Exams', 'পরীক্ষা'),
        t('No exam is running right now.', 'এই মুহূর্তে কোনো পরীক্ষা চলছে না।'),
        t('Start a paper from the Exam Hall, or resume one from the catalogue.', 'পরীক্ষা হল থেকে একটি পত্র শুরু করুন, বা তালিকা থেকে চলমান পরীক্ষা চালিয়ে যান।'),
        '#/exams',
        t('Open Exam Hall', 'পরীক্ষা হল খুলুন')
      );
    }
    const index = active.currentIndex;
    const question = active.questions[index];
    const answer = active.answers[index];
    const sectionFor = (qid) => active.sections.find((section) => section.questionIds.includes(qid)) || { title: subjectTitle(ctx.content, question.subjectId, bn), subjectId: question.subjectId };
    const section = sectionFor(question.id);
    const selected = answer.selected;
    const flagged = answer.flagged;
    const remaining = Exam.remainingSeconds(active, Date.now());
    const last = index === active.questions.length - 1;
    const options = question.options.map((option, optionIndex) => {
      const isSelected = selected === optionIndex;
      return `
        <li>
          <button type="button" class="option-choice${isSelected ? ' is-selected' : ''}" data-action="exam-select" data-exam-index="${index}" data-option-index="${optionIndex}" aria-pressed="${isSelected}">
            <span class="opt-letter">${'ABCD'[optionIndex] || '?'}</span>
            <span class="opt-text">${esc(option)}</span>
          </button>
        </li>`;
    }).join('');

    const paletteButtons = active.questions.map((item, itemIndex) => {
      const itemAnswer = active.answers[itemIndex];
      const classes = ['palette-q'];
      if (itemIndex === index) classes.push('is-current');
      if (itemAnswer.selected !== null) classes.push('is-answered');
      if (itemAnswer.flagged) classes.push('is-flagged');
      const stateParts = [
        itemAnswer.selected !== null ? t('answered', 'উত্তর দেওয়া') : t('not answered', 'উত্তর দেওয়া হয়নি')
      ];
      if (itemAnswer.flagged) stateParts.push(t('flagged', 'চিহ্নিত'));
      if (itemIndex === index) stateParts.push(t('current', 'বর্তমান'));
      return `<button type="button" class="${classes.join(' ')}" data-action="exam-jump" data-index="${itemIndex}" aria-label="${esc(t(`Question ${itemIndex + 1}, ${stateParts.join(', ')}`, `প্রশ্ন ${itemIndex + 1}, ${stateParts.join(', ')}`))}">${itemIndex + 1}</button>`;
    }).join('');

    const answeredCount = active.answers.filter((item) => item.selected !== null).length;
    const flaggedCount = active.answers.filter((item) => item.flagged).length;
    const unansweredCount = active.answers.length - answeredCount;

    return `
      <div class="exam-take" data-exam-take data-exam-id="${esc(active.id)}"${bn ? ' lang="bn"' : ''}>
        <div class="exam-take-head">
          <a class="back-link" href="#/exams">${esc(t('← Back to Exams', '← পরীক্ষায় ফিরুন'))}</a>
          <p class="kicker"${langForAttr(active.title, bn)}>${esc(active.title)}</p>
        </div>
        <section class="panel exam-question" aria-labelledby="exam-question-heading">
          <header class="exam-q-head">
            <p class="kicker">${esc(t(`Question ${index + 1} of ${active.questions.length}`, `প্রশ্ন ${index + 1} / ${active.questions.length}`))} · <span${langForAttr(section.title, bn)}>${esc(section.title)}</span></p>
            <span class="pill exam-flag-pill${flagged ? ' is-flagged' : ''}">${esc(flagged ? t('Flagged', 'চিহ্নিত') : t('Not flagged', 'চিহ্নিত নয়'))}</span>
          </header>
          <h1 class="question exam-stem" id="exam-question-heading" tabindex="-1">${esc(question.q)}</h1>
          <ol class="options exam-options">${options}</ol>
          <div class="exam-question-tools">
            <button type="button" class="btn btn-quiet btn-small" data-action="exam-clear"${selected === null ? ' disabled' : ''}>${esc(t('Clear answer', 'উত্তর মুছুন'))}</button>
            <p class="exam-answer-status" aria-live="polite">${selected === null ? esc(t('Not answered yet.', 'এখনো উত্তর দেওয়া হয়নি।')) : `${esc(t('Selected:', 'নির্বাচিত:'))} ${'ABCD'[selected]}. ${esc(question.options[selected])}`}</p>
          </div>
        </section>

        <div class="exam-action-bar" role="group" aria-label="${esc(t('Exam controls', 'পরীক্ষার নিয়ন্ত্রণ'))}">
          <div class="exam-bar-meta">
            <span class="exam-timer" data-exam-timer>${esc(formatClock(remaining))}</span>
            <span class="exam-position">${esc(t(`Q ${index + 1} / ${active.questions.length}`, `প্র ${index + 1} / ${active.questions.length}`))}</span>
            <button type="button" class="exam-flag-btn${flagged ? ' is-active' : ''}" data-action="exam-flag" aria-pressed="${flagged}">${esc(flagged ? t('Flagged', 'চিহ্নিত') : t('Flag', 'চিহ্নিত করুন'))}</button>
          </div>
          <div class="exam-bar-actions">
            <button type="button" class="btn btn-quiet" data-action="exam-prev"${index === 0 ? ' disabled' : ''}>${esc(t('Previous', 'আগের'))}</button>
            <button type="button" class="btn btn-secondary" data-action="exam-palette-open" aria-haspopup="dialog" aria-controls="exam-palette">${esc(t('Palette', 'প্রশ্নপত্র'))}</button>
            <button type="button" class="btn btn-primary" data-action="exam-next"${last ? ' data-last="true"' : ''}>${esc(last ? t('Submit', 'জমা দিন') : t('Next', 'পরের'))}</button>
          </div>
        </div>

        <dialog class="sheet exam-palette" id="exam-palette" aria-labelledby="exam-palette-title">
          <div class="sheet-head">
            <h2 id="exam-palette-title">${esc(t('Questions', 'প্রশ্ন'))}</h2>
            <button type="button" class="btn btn-quiet btn-small" data-action="exam-palette-close">${esc(t('Close', 'বন্ধ করুন'))}</button>
          </div>
          <p class="palette-summary">${esc(t(
            `${answeredCount} answered · ${unansweredCount} unanswered · ${flaggedCount} flagged`,
            `${answeredCount}টি উত্তর দেওয়া · ${unansweredCount}টি বাকি · ${flaggedCount}টি চিহ্নিত`
          ))}</p>
          <div class="palette-legend" aria-hidden="true">
            <span><i class="legend-dot is-current"></i>${esc(t('Current', 'বর্তমান'))}</span>
            <span><i class="legend-dot is-answered"></i>${esc(t('Answered', 'উত্তর দেওয়া'))}</span>
            <span><i class="legend-dot is-flagged"></i>${esc(t('Flagged', 'চিহ্নিত'))}</span>
          </div>
          <div class="palette-grid">${paletteButtons}</div>
          <div class="sheet-actions">
            <button type="button" class="btn btn-primary" data-action="exam-submit">${esc(t('Submit exam', 'পরীক্ষা জমা দিন'))}</button>
          </div>
        </dialog>
      </div>`;
  };

  function reviewUrl(attemptId, filter, subject) {
    const params = [];
    if (filter && filter !== 'all') params.push(`filter=${encodeURIComponent(filter)}`);
    if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
    return `#/exams/result/${encodeURIComponent(attemptId)}${params.length ? `?${params.join('&')}` : ''}`;
  }

  function reviewFilterBar(attempt, filter, subject, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const filters = [
      ['all', t('All', 'সব')],
      ['wrong', t('Wrong', 'ভুল')],
      ['skipped', t('Skipped', 'বাদ')],
      ['flagged', t('Flagged', 'চিহ্নিত')]
    ];
    const links = filters.map(([value, label]) => {
      const active = filter === value;
      return `<a class="toggle-link${active ? ' is-active' : ''}" href="${reviewUrl(attempt.id, value, subject)}"${active ? ' aria-current="true"' : ''}>${esc(label)}</a>`;
    }).join('');
    const filterGroup = `<div class="filter-group"><span class="filter-label">${esc(t('Show', 'দেখান'))}</span><div class="toggle-group">${links}</div></div>`;
    let subjectGroup = '';
    if (attempt.sections.length > 1) {
      const allActive = !subject;
      const allLink = `<a class="toggle-link${allActive ? ' is-active' : ''}" href="${reviewUrl(attempt.id, filter, '')}"${allActive ? ' aria-current="true"' : ''}>${esc(t('All', 'সব'))}</a>`;
      const subjectLinks = attempt.sections.map((section) => {
        const active = subject === section.subjectId;
        return `<a class="toggle-link${active ? ' is-active' : ''}" href="${reviewUrl(attempt.id, filter, section.subjectId)}"${active ? ' aria-current="true"' : ''}${langForAttr(section.title, bn)}>${esc(section.title)}</a>`;
      }).join('');
      subjectGroup = `<div class="subject-filter"><span class="filter-label">${esc(t('Subject', 'বিষয়'))}</span><div class="toggle-group">${allLink}${subjectLinks}</div></div>`;
    }
    return `
      <nav class="filter-row result-filters" aria-label="${esc(t('Filter answers', 'উত্তর ছাঁকুন'))}">
        ${filterGroup}
        ${subjectGroup}
      </nav>`;
  }

  function questionTools(state, questionId, bn) {
    const bits = V.recallBits;
    if (!bits || typeof Core.isBookmarked !== 'function') return '';
    const bookmarked = Core.isBookmarked(state, 'questions', questionId);
    const note = typeof Core.getNote === 'function' ? Core.getNote(state, `question:${questionId}`) : null;
    return `
      <div class="review-tools" data-question-tools="${esc(questionId)}">
        ${bits.bookmarkButton('questions', questionId, bookmarked, bn ? 'এই প্রশ্ন' : 'this question', bn)}
        ${bits.noteEditor(`question:${questionId}`, note, bn)}
      </div>`;
  }

  function renderReviewItem(content, state, attempt, section, number, current, answer, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const matches = Boolean(current) && Exam.questionHash(current) === answer.questionHash;
    const flags = [];
    if (answer.outcome === 'wrong') flags.push(t('Wrong', 'ভুল'));
    else if (answer.outcome === 'unanswered') flags.push(t('Skipped', 'বাদ'));
    else flags.push(t('Correct', 'সঠিক'));
    if (answer.flagged) flags.push(t('Flagged', 'চিহ্নিত'));
    const header = `
      <header class="review-head">
        <p class="kicker">${esc(t(`Question ${number}`, `প্রশ্ন ${number}`))} · <span${langForAttr(section.title, bn)}>${esc(section.title)}</span></p>
        <span class="pill">${esc(flags.join(' · '))}</span>
      </header>`;
    if (!matches) {
      const same = current
        ? t('has changed since this attempt', 'এই প্রচেষ্টার পর বদলে গেছে')
        : t('is no longer in the bank', 'আর প্রশ্নভাণ্ডারে নেই');
      return `
        <article class="exam-review-item is-frozen outcome-${esc(answer.outcome)}" data-question-id="${esc(answer.questionId)}">
          ${header}
          <p class="frozen-note">${esc(t(`This question ${same} — showing your historical answer.`, `এই প্রশ্ন ${same} — আপনার আগের উত্তর দেখানো হচ্ছে।`))}</p>
          <dl class="frozen-answers">
            <div><dt>${esc(t('Your answer', 'আপনার উত্তর'))}</dt><dd>${answer.selected === null ? esc(t('Not answered', 'উত্তর দেওয়া হয়নি')) : esc(answer.selectedText)}</dd></div>
            <div><dt>${esc(t('Correct answer', 'সঠিক উত্তর'))}</dt><dd>${esc(answer.correctText)}</dd></div>
          </dl>
          <p class="source">${esc(section.title)} · ${esc(t(`about ${answer.timeSec} sec`, `প্রায় ${answer.timeSec} সেকেন্ড`))}</p>
          ${current ? questionTools(state, answer.questionId, bn) : ''}
        </article>`;
    }
    const answerIndex = current.answer;
    const options = current.options.map((option, optionIndex) => {
      const isCorrect = optionIndex === answerIndex;
      const isSelected = optionIndex === answer.selected;
      const classes = ['review-option'];
      if (isCorrect) classes.push('is-correct');
      if (isSelected) classes.push('is-selected');
      if (isSelected && !isCorrect) classes.push('is-wrong');
      let flag = '';
      if (isSelected && isCorrect) flag = t('Your answer · correct', 'আপনার উত্তর · সঠিক');
      else if (isCorrect && !isSelected) flag = t('Correct answer', 'সঠিক উত্তর');
      else if (isSelected) flag = t('Your answer', 'আপনার উত্তর');
      else if (answer.outcome === 'unanswered') flag = t('Not answered', 'উত্তর দেওয়া হয়নি');
      return `
        <li class="${classes.join(' ')}">
          <span class="opt-letter">${'ABCD'[optionIndex] || '?'}</span>
          <span class="opt-text">${esc(option)}</span>
          <span class="option-flag">${esc(flag)}</span>
        </li>`;
    }).join('');
    const linkBits = [];
    if (current.cardId && content.cardsById && content.cardsById[current.cardId]) {
      linkBits.push(`<a class="inline-link" href="#/card/${encodeURIComponent(current.cardId)}">${esc(t('Open card', 'কার্ড খুলুন'))}</a>`);
    }
    if (current.patternId && content.patternsById && content.patternsById[current.patternId]) {
      linkBits.push(`<a class="inline-link" href="#/patterns/${encodeURIComponent(current.patternId)}">${esc(t('Pattern Lab', 'প্যাটার্ন ল্যাব'))}</a>`);
    }
    return `
      <article class="exam-review-item outcome-${esc(answer.outcome)}${answer.flagged ? ' is-flagged' : ''}" data-question-id="${esc(answer.questionId)}">
        ${header}
        <p class="question">${esc(current.q)}</p>
        <ol class="review-options">${options}</ol>
        <div class="review-explain">
          <p><strong>${esc(t('Correct answer:', 'সঠিক উত্তর:'))} ${'ABCD'[answerIndex] || '?'}. ${esc(current.options[answerIndex] || '')}</strong></p>
          <p>${esc(current.explanation)}</p>
          <p class="source">${esc(sourceLabel(current, bn))} · ${esc(t(`about ${answer.timeSec} sec`, `প্রায় ${answer.timeSec} সেকেন্ড`))}${linkBits.length ? ` · ${linkBits.join(' · ')}` : ''}</p>
        </div>
        ${questionTools(state, answer.questionId, bn)}
      </article>`;
  }

  V.examResult = function (ctx) {
    const { content, state, params } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const attempt = Exam.getExamAttempt(state, params.id);
    if (!attempt) {
      return emptyPanel(
        t('Exam result', 'পরীক্ষার ফলাফল'),
        t('That exam result is not here.', 'এই পরীক্ষার ফলাফল এখানে নেই।'),
        t('The attempt may belong to another device or an older backup. Choose an exam from the Exam Hall.', 'প্রচেষ্টাটি অন্য ডিভাইসের বা পুরোনো ব্যাকআপের হতে পারে। পরীক্ষা হল থেকে একটি পরীক্ষা বাছুন।'),
        '#/exams',
        t('Back to Exams', 'পরীক্ষায় ফিরুন')
      );
    }
    const rawFilter = ctx.query && typeof ctx.query.filter === 'string' ? ctx.query.filter : 'all';
    const filter = ['all', 'wrong', 'skipped', 'flagged'].includes(rawFilter) ? rawFilter : 'all';
    const subject = ctx.query && typeof ctx.query.subject === 'string' && attempt.sections.some((s) => s.subjectId === ctx.query.subject)
      ? ctx.query.subject
      : '';
    const reattemptIds = Exam.getReattemptQuestionIds(content, attempt);
    const result = attempt.result;
    const accuracy = result.accuracy === null ? '—' : `${Math.round(result.accuracy * 100)}%`;

    let answerCursor = 0;
    let questionNumber = 0;
    const reviewItems = [];
    for (const section of attempt.sections) {
      const currentSection = section;
      for (const qid of section.questionIds) {
        questionNumber++;
        const answer = attempt.answers[answerCursor++];
        if (subject && currentSection.subjectId !== subject) continue;
        if (filter === 'wrong' && answer.outcome !== 'wrong') continue;
        if (filter === 'skipped' && answer.outcome !== 'unanswered') continue;
        if (filter === 'flagged' && !answer.flagged) continue;
        const current = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(qid) : null;
        reviewItems.push(renderReviewItem(content, state, attempt, currentSection, questionNumber, current, answer, bn));
      }
    }

    return `
      <div class="exam-result" data-attempt-id="${esc(attempt.id)}"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/exams">${esc(t('← Exams', '← পরীক্ষা'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Exam result', 'পরীক্ষার ফলাফল'))}</p>
          <h1 class="page-title"${langForAttr(attempt.title, bn)}>${esc(attempt.title)}</h1>
          <p class="lede">${esc(formatDateTime(attempt.submittedAt, bn))} · ${esc(t(`${durationMinutes(attempt.durationSec)} minutes allowed`, `${durationMinutes(attempt.durationSec)} মিনিটের সময়`))}${attempt.autoSubmitted ? esc(t(' · time ran out and the exam was submitted automatically', ' · সময় শেষ হওয়ায় পরীক্ষা স্বয়ংক্রিয়ভাবে জমা হয়েছে')) : ''}</p>
        </div>

        <section class="panel result-summary" aria-label="${esc(t('Result summary', 'ফলাফলের সারসংক্ষেপ'))}">
          <div class="result-score">
            <strong>${esc(formatScore(result.score))}</strong>
            <span>/ ${esc(result.maxScore)}</span>
          </div>
          <dl class="result-stats">
            <div><dt>${esc(t('Correct', 'সঠিক'))}</dt><dd>${esc(result.correct)}</dd></div>
            <div><dt>${esc(t('Wrong', 'ভুল'))}</dt><dd>${esc(result.wrong)}</dd></div>
            <div><dt>${esc(t('Skipped', 'বাদ'))}</dt><dd>${esc(result.unanswered)}</dd></div>
            <div><dt>${esc(t('Accuracy', 'নির্ভুলতা'))}</dt><dd>${esc(accuracy)}</dd></div>
            <div><dt>${esc(t('Time used', 'ব্যয়িত সময়'))}</dt><dd>${esc(formatClock(attempt.timeUsedSec))}</dd></div>
          </dl>
          <div class="exam-card-actions result-actions">
            <button type="button" class="btn btn-primary" data-action="exam-scroll-review">${esc(t('Review answers', 'উত্তর দেখুন'))}</button>
            ${reattemptIds.length > 0 ? `<button type="button" class="btn btn-secondary" data-action="exam-reattempt-incorrect" data-attempt-id="${esc(attempt.id)}">${esc(t('Reattempt incorrect', 'ভুলগুলো আবার করুন'))}</button>` : ''}
            <button type="button" class="btn btn-quiet" data-action="exam-retake" data-attempt-id="${esc(attempt.id)}">${esc(t('Retake exam', 'আবার পরীক্ষা দিন'))}</button>
            <a class="btn btn-quiet" href="#/exams/mistakes">${esc(t('Mistake Book', 'ভুলের খাতা'))}</a>
            <a class="btn btn-quiet" href="#/exams">${esc(t('Back to Exams', 'পরীক্ষায় ফিরুন'))}</a>
          </div>
        </section>

        <section class="exam-section" aria-labelledby="section-results-heading">
          <h2 id="section-results-heading" class="section-label">${esc(t('By subject', 'বিষয় অনুযায়ী'))}</h2>
          ${sectionResultTable(attempt, bn)}
        </section>

        <section class="exam-review" id="review" aria-labelledby="review-heading">
          <div class="lesson-head">
            <h2 id="review-heading" tabindex="-1">${esc(t('Review answers', 'উত্তর দেখুন'))}</h2>
            <span class="lesson-time">${esc(t(`${attempt.answers.length} questions`, `${attempt.answers.length}টি প্রশ্ন`))}</span>
          </div>
          ${reviewFilterBar(attempt, filter, subject, bn)}
          <div class="review-list">${reviewItems.join('') || `<section class="panel empty-panel"><h2>${esc(t('No answers match this filter.', 'এই ছাঁকনিতে কোনো উত্তর মেলে না।'))}</h2><p class="lede">${esc(t('Choose another filter to see the rest of this attempt.', 'এই প্রচেষ্টার বাকিটা দেখতে অন্য ছাঁকনি বাছুন।'))}</p></section>`}</div>
        </section>
      </div>`;
  };

  function mistakeStem(content, entry, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const current = content.questionBank && content.questionBank.byId ? content.questionBank.byId.get(entry.questionId) : null;
    if (!current) {
      return `<p class="question">${esc(t('This question is no longer in the bank.', 'এই প্রশ্নটি আর প্রশ্নভাণ্ডারে নেই।'))}</p>`;
    }
    return `<p class="question">${esc(current.q)}</p>`;
  }

  function mistakeItem(content, state, entry, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    const topic = entry.topicId ? (content.topics || []).find((item) => item.id === entry.topicId) : null;
    return `
      <article class="mistake-item" data-question-id="${esc(entry.questionId)}">
        <p class="kicker">${esc(t(
          `${entry.occurrences} miss${entry.occurrences === 1 ? '' : 'es'}`,
          `${entry.occurrences} বার ভুল`
        ))}${topic && topic.title ? ` · ${esc(topic.title)}` : ''} · ${esc(t('last', 'শেষ'))} ${esc(formatDateTime(entry.lastSubmittedAt, bn))}</p>
        ${mistakeStem(content, entry, bn)}
        <p class="mistake-meta">
          ${esc(entry.lastOutcome === 'unanswered' ? t('Last time: skipped', 'শেষবার: বাদ দেওয়া') : t('Last time: wrong', 'শেষবার: ভুল'))}.
          <a class="inline-link" href="${attemptLink({ id: entry.lastAttemptId })}">${esc(t('Open result', 'ফলাফল খুলুন'))}</a>
        </p>
        <details class="mistake-answer">
          <summary>${esc(t('Last answer', 'শেষ উত্তর'))}</summary>
          <dl class="frozen-answers">
            <div><dt>${esc(t('Your answer', 'আপনার উত্তর'))}</dt><dd>${entry.selectedText ? esc(entry.selectedText) : esc(t('Not answered', 'উত্তর দেওয়া হয়নি'))}</dd></div>
            <div><dt>${esc(t('Correct answer', 'সঠিক উত্তর'))}</dt><dd>${esc(entry.correctText)}</dd></div>
          </dl>
        </details>
        ${entry.available ? questionTools(state, entry.questionId, bn) : ''}
      </article>`;
  }

  V.mistakes = function (ctx) {
    const { content, state } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const entries = Exam.getMistakeEntries(content, state);
    const open = entries.filter((entry) => entry.open);
    const openAvailable = open.filter((entry) => entry.available);
    const resolved = entries.filter((entry) => !entry.open);
    const subjectGroups = [];
    for (const subjectId of Exam.SUBJECT_ORDER) {
      const group = open.filter((entry) => entry.subjectId === subjectId);
      if (group.length === 0) continue;
      subjectGroups.push(`
        <section class="mistake-group" aria-labelledby="mistake-${esc(subjectId)}-heading">
          <h3 id="mistake-${esc(subjectId)}-heading">${esc(subjectTitle(content, subjectId, bn))}</h3>
          ${group.map((entry) => mistakeItem(content, state, entry, bn)).join('')}
        </section>`);
    }
    const empty = open.length === 0;
    const body = empty
      ? `<section class="panel empty-panel"><p class="kicker">${esc(t('Open mistakes', 'খোলা ভুল'))}</p><h2>${esc(t('No open mistakes yet.', 'এখনো কোনো খোলা ভুল নেই।'))}</h2><p class="lede">${esc(t('Miss a question in an exam and it will wait here for a reattempt.', 'পরীক্ষায় কোনো প্রশ্ন ভুল হলে সেটি আবার করার জন্য এখানে অপেক্ষা করবে।'))}</p></section>`
      : `<div class="mistake-groups">${subjectGroups.join('')}</div>`;
    const unavailable = open.length - openAvailable.length;
    const resolvedHtml = resolved.length ? `
      <details class="mistake-resolved">
        <summary>${esc(t(`Resolved mistakes (${resolved.length})`, `সমাধান হওয়া ভুল (${resolved.length})`))}</summary>
        ${resolved.map((entry) => mistakeItem(content, state, entry, bn)).join('')}
      </details>` : '';
    return `
      <div class="mistakes-view"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/exams">${esc(t('← Exams', '← পরীক্ষা'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Exam review', 'পরীক্ষার পুনরালোচনা'))}</p>
          <h1 class="page-title">${esc(t('Mistake Book', 'ভুলের খাতা'))}</h1>
          <p class="lede">${esc(t(
            'Every wrong or skipped exam question stays here until a later attempt answers it correctly.',
            'প্রতিটি ভুল বা বাদ দেওয়া পরীক্ষার প্রশ্ন পরের কোনো প্রচেষ্টায় সঠিকভাবে উত্তর না দেওয়া পর্যন্ত এখানে থাকে।'
          ))}</p>
        </div>
        <section class="mistake-summary">
          <p class="kicker">${esc(t('Open mistakes', 'খোলা ভুল'))}</p>
          <p><strong>${esc(t(`${open.length} open mistake${open.length === 1 ? '' : 's'}`, `${open.length}টি খোলা ভুল`))}</strong>${resolved.length ? ` · ${esc(t(`${resolved.length} resolved`, `${resolved.length}টি সমাধান`))}` : ''}</p>
          <button type="button" class="btn btn-primary" data-action="mistakes-reattempt"${openAvailable.length === 0 ? ' disabled' : ''}>${esc(t('Reattempt open mistakes', 'খোলা ভুলগুলো আবার করুন'))}</button>
        </section>
        ${unavailable > 0 ? `<p class="notice notice-warn">${esc(t(`${unavailable} open mistake${unavailable === 1 ? ' is' : 's are'} no longer in the question bank and will be skipped.`, `${unavailable}টি খোলা ভুল আর প্রশ্নভাণ্ডারে নেই এবং বাদ দেওয়া হবে।`))}</p>` : ''}
        ${body}
        ${resolvedHtml}
      </div>`;
  };
})(window);
