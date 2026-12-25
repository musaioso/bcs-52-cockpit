(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;
  const BANGLA_SUBJECTS = new Set(['bangla', 'bangladesh', 'international', 'geography', 'math']);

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

  function subjectFor(content, card) {
    return (content.subjectsById && content.subjectsById[card.subjectId]) || {};
  }

  function topicFor(content, card) {
    return (content.topics || []).find((topic) => topic.id === card.topicId) || {};
  }

  function subjectName(subject, bn) {
    return bn ? (subject.titleBn || subject.title || '') : (subject.title || '');
  }

  function formatDay(dayKey, bn) {
    try {
      const [year, month, day] = dayKey.split('-').map(Number);
      return new Intl.DateTimeFormat(bn ? 'bn-BD' : undefined, {
        weekday: 'long',
        day: 'numeric',
        month: 'long'
      }).format(new Date(year, month - 1, day));
    } catch (_error) {
      return dayKey;
    }
  }

  function sourceLabel(example, bn) {
    if (example.sourceType === 'actual-bcs') {
      return bn ? `প্রকৃত বিসিএস (${example.sourceYear})` : `Actual BCS (${example.sourceYear})`;
    }
    if (example.sourceType === 'recalled-bcs') {
      return bn ? `মনে রাখা বিসিএস (${example.sourceYear})` : `Recalled BCS (${example.sourceYear})`;
    }
    if (example.sourceType === 'compiled-bcs') {
      return bn
        ? `সংকলিত বিগত প্রশ্নপত্র — ${example.sourceYear}${example.sourceRef ? ` · ${example.sourceRef}` : ''} (স্বতন্ত্র bd3schools সংকলন, বিসিএস পিএসসি-র সরকারি নয়)`
        : `Compiled past paper — ${example.sourceYear}${example.sourceRef ? ` · ${example.sourceRef}` : ''} (independent bd3schools compilation, not official BPSC)`;
    }
    return bn ? 'বিসিএস-ধাঁচের অনুশীলনী প্রশ্ন' : 'BCS-style practice question';
  }

  function quoteExamples(escapedText) {
    return escapedText.replace(/‘[^‘’]{1,120}’|“[^“”]{1,160}”/g, '<span class="point-example">$&</span>');
  }

  function formatPointText(text) {
    const raw = String(text == null ? '' : text);
    const colon = raw.indexOf(':');
    let lead = '';
    let body = raw;
    if (colon > 0) {
      const prefix = raw.slice(0, colon);
      const letterCount = (prefix.match(/\p{L}/gu) || []).length;
      const digitFlanked = /\p{Nd}/u.test(raw[colon - 1] || '') && /\p{Nd}/u.test(raw[colon + 1] || '');
      const openParens = (prefix.match(/\(/g) || []).length;
      const closeParens = (prefix.match(/\)/g) || []).length;
      if (
        prefix.length >= 2 &&
        prefix.length <= 64 &&
        !/[.।?!]/.test(prefix) &&
        !/^[‘“'"]/.test(prefix) &&
        letterCount >= 2 &&
        !digitFlanked &&
        openParens <= closeParens
      ) {
        lead = prefix;
        body = raw.slice(colon + 1);
      }
    }
    if (lead) {
      return `<strong class="point-lead">${esc(lead)}</strong>:${quoteExamples(esc(body))}`;
    }
    return quoteExamples(esc(raw));
  }

  function stripHtml(block, bn) {
    const steps = (block.steps || []).map((step) => `
          <li class="strip-step">
            <span class="strip-step-label">${esc(step.label)}</span>
            ${step.example ? `<span class="strip-step-example">${esc(step.example)}</span>` : ''}
          </li>`).join('');
    const exampleHtml = block.example
      ? `<p class="strip-example"><span class="strip-caption">${esc(bn ? 'পূর্ণ উদাহরণ' : 'Full example')}</span>${esc(block.example)}</p>`
      : '';
    let contrastHtml = '';
    if (block.contrast) {
      const contrast = block.contrast;
      contrastHtml = `
        <div class="strip-contrast">
          <span class="strip-good"><span aria-hidden="true">✓</span><span class="sr-only">${esc(bn ? 'সঠিক:' : 'Correct:')} </span>${esc(contrast.good)}</span>
          <span class="strip-bad"><span aria-hidden="true">✗</span><span class="sr-only">${esc(bn ? 'ভুল:' : 'Incorrect:')} </span>${esc(contrast.bad)}</span>
          ${contrast.note ? `<span class="strip-note">${esc(contrast.note)}</span>` : ''}
        </div>`;
    }
    return `
      <div class="rule-strip">
        <h4 class="strip-title">${esc(block.title)}</h4>
        <ol class="strip-steps">${steps}
        </ol>${exampleHtml}${contrastHtml}
      </div>`;
  }

  function questionBlock(question, { kicker, keyPrefix, index, bn, contentLangAttr }) {
    const options = optionList(question.options);
    const answerIndex = question.answer;
    const answerLetter = 'ABCD'[answerIndex] || '?';
    const answerText = question.options[answerIndex] || '';
    const headingId = `${keyPrefix}-heading-${index}`;
    const lang = contentLangAttr || '';
    return `
      <section class="example-box question-block" aria-labelledby="${esc(headingId)}" data-question-key="${esc(keyPrefix)}:${index}" data-answer-index="${answerIndex}">
        <p class="kicker">${esc(kicker)}</p>
        <h3 class="question-title" id="${esc(headingId)}">${esc(bn ? `প্রশ্ন ${index + 1}` : `Question ${index + 1}`)}</h3>
        <p class="question"${lang}>${esc(question.q)}</p>
        <ol class="options"${lang}>${options}</ol>
        <p class="choice-hint" data-role="choice-hint" aria-live="polite">${esc(bn ? 'সঠিক মনে হয় এমন একটি বিকল্প বাছুন, তারপর উত্তর দেখুন।' : 'Pick an option you think is right, then reveal the answer.')}</p>
        <details class="reveal">
          <summary>${esc(bn ? 'উত্তর ও ব্যাখ্যা দেখুন' : 'Show answer and explanation')}</summary>
          <div class="answer">
            <p><strong>${esc(bn ? 'উত্তর:' : 'Answer:')} ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
            <p${lang}>${esc(question.explanation)}</p>
            <p class="source">${esc(sourceLabel(question, bn))}</p>
          </div>
        </details>
      </section>`;
  }

  function clusteredLesson(card, contentLangAttr, patternHtml, bn) {
    const clusters = card.clusters;
    const t = (en, bnText) => (bn ? bnText : en);
    const lang = contentLangAttr || '';
    const clusterHtml = clusters.map((cluster, index) => `
      <section class="cluster-card" aria-labelledby="cluster-${esc(card.id)}-${index}">
        <p class="cluster-kicker">${esc(bn ? `ক্লাস্টার ${index + 1} / ${clusters.length}` : `Cluster ${index + 1} of ${clusters.length}`)} <span aria-hidden="true">·</span> ${esc(bn ? `প্রায় ${cluster.minutes} মিনিট` : `~${cluster.minutes} min`)}</p>
        <h3 id="cluster-${esc(card.id)}-${index}"${lang}>${esc(cluster.title)}</h3>
        <ul class="cluster-points"${lang}>
          ${cluster.points.map((point) => (
            typeof point === 'string'
              ? `<li>${formatPointText(point)}</li>`
              : `<li class="cluster-point-strip">${stripHtml(point, bn)}</li>`
          )).join('')}
        </ul>
        <div class="cluster-check">
          <p class="cluster-check-label">${esc(t('Quick check', 'দ্রুত যাচাই'))}</p>
          <p class="question"${lang}>${esc(cluster.check.prompt)}</p>
          <details class="reveal">
            <summary>${esc(t('Show quick answer', 'সংক্ষিপ্ত উত্তর দেখুন'))}</summary>
            <div class="answer"><p${lang}>${esc(cluster.check.answer)}</p></div>
          </details>
        </div>
      </section>`).join('');

    const drillHtml = card.drill.map((question, index) => questionBlock(question, {
      kicker: bn ? `পরীক্ষা ড্রিল · ${index + 1} / ${card.drill.length}` : `Exam drill · ${index + 1} of ${card.drill.length}`,
      keyPrefix: `card:${card.id}`,
      index,
      bn,
      contentLangAttr: lang
    })).join('');

    const recallHtml = card.recalls.map((recall, index) => `
      <div class="recall-item">
        <p class="recall-prompt"${lang}><span class="recall-number">${index + 1}.</span> ${esc(recall.prompt)}</p>
        <details class="reveal">
          <summary>${esc(t('Show recall answer', 'রিকল উত্তর দেখুন'))}</summary>
          <div class="answer"><p${lang}>${esc(recall.answer)}</p></div>
        </details>
      </div>`).join('');

    return `
      <section class="lesson-section clustered-lesson" aria-labelledby="clusters-heading">
        <div class="lesson-head">
          <h2 id="clusters-heading">${esc(t('Learning clusters', 'শেখার ক্লাস্টার'))}</h2>
          <span class="lesson-time">${esc(bn ? `${clusters.length}টি ক্লাস্টার · মোট প্রায় ${card.minutes} মিনিট` : `${clusters.length} clusters · about ${card.minutes} min total`)}</span>
        </div>
        <div class="cluster-list">${clusterHtml}</div>
      </section>

      ${patternHtml}

      <section class="drill-section" aria-labelledby="drill-heading">
        <div class="lesson-head">
          <h2 id="drill-heading">${esc(t('Exam drill', 'পরীক্ষা ড্রিল'))}</h2>
          <span class="lesson-time">${esc(bn ? `${card.drill.length}টি প্রশ্ন` : `${card.drill.length} questions`)}</span>
        </div>
        <div class="question-list">${drillHtml}</div>
      </section>

      <section class="recall-box final-recall" aria-labelledby="final-recall-heading">
        <div class="lesson-head">
          <h2 id="final-recall-heading">${esc(t('Final recall', 'চূড়ান্ত রিকল'))}</h2>
          <span class="lesson-time">${esc(bn ? `${card.recalls.length}টি প্রম্পট` : `${card.recalls.length} prompts`)}</span>
        </div>
        ${recallHtml}
      </section>`;
  }

  function itemHref(item) {
    if (item.kind === 'drill') return '#/drill';
    return `#/card/${encodeURIComponent(item.cardId)}`;
  }

  function optionList(options) {
    return (options || []).map((option, index) => `
      <li>
        <button type="button" class="option-choice" data-action="choose-option" data-option-index="${index}" aria-pressed="false">
          <span class="opt-letter">${'ABCD'[index] || '?'}</span>
          <span class="opt-text">${esc(option)}</span>
          <span class="option-flag" aria-hidden="true"></span>
        </button>
      </li>`).join('');
  }

  function itemInfo(content, item, bn) {
    const t = (en, bnText) => (bn ? bnText : en);
    if (item.kind === 'drill') {
      return {
        kind: 'drill',
        kicker: t('Mixed drill', 'মিশ্র ড্রিল'),
        title: t('Mixed drill', 'মিশ্র ড্রিল'),
        subject: t('Across subjects', 'বিভিন্ন বিষয়'),
        time: t('15–20 min', '১৫–২০ মিনিট'),
        band: '',
        why: t(
          'Eight quick questions from cards you have already met. Mark each Got it or Missed, then see the explanation.',
          'আগে পড়া কার্ড থেকে আটটি দ্রুত প্রশ্ন। প্রতিটিতে পেয়েছি বা মিস করেছি চিহ্নিত করুন, তারপর ব্যাখ্যা দেখুন।'
        ),
        href: '#/drill',
        cta: t('Start mixed drill', 'মিশ্র ড্রিল শুরু করুন')
      };
    }

    const card = (content.cardsById && content.cardsById[item.cardId]) || {};
    const subject = subjectFor(content, card);
    const topic = topicFor(content, card);
    if (item.kind === 'review') {
      return {
        kind: 'review',
        kicker: t('Review', 'পুনরালোচনা'),
        title: card.title || t('Review card', 'পুনরালোচনার কার্ড'),
        subject: subjectName(subject, bn) || t('Review', 'পুনরালোচনা'),
        topic: topic.title || '',
        time: t('10 min', '১০ মিনিট'),
        band: card.band || '',
        why: card.why || t('A quick revisit of a card that needs another pass.', 'আরেকবার দেখা দরকার এমন কার্ডের দ্রুত পুনরালোচনা।'),
        href: itemHref(item),
        cta: t('Start 10-minute review', '১০ মিনিটের পুনরালোচনা শুরু করুন')
      };
    }

    return {
      kind: 'new',
      kicker: t('New card', 'নতুন কার্ড'),
      title: card.title || t('Card', 'কার্ড'),
      subject: subjectName(subject, bn),
      topic: topic.title || '',
      time: t(`${card.minutes || 15} min`, `${card.minutes || 15} মিনিট`),
      band: card.band || '',
      why: card.why || '',
      href: itemHref(item),
      cta: t(`Start ${card.minutes || 15}-minute card`, `${card.minutes || 15} মিনিটের কার্ড শুরু করুন`)
    };
  }

  function compactItem(content, item, bn) {
    const info = itemInfo(content, item, bn);
    return `
      <a class="queue-item" href="${esc(info.href)}">
        <span class="queue-item-main">
          <span class="queue-item-kicker">${esc(info.kicker)}</span>
          <span class="queue-item-title"${langFor(info.title, bn)}>${esc(info.title)}</span>
        </span>
        <span class="queue-item-time">${esc(info.time)}</span>
      </a>`;
  }

  function emptyState(ctx, bn) {
    const { summary, state, todayKey } = ctx;
    const t = (en, bnText) => (bn ? bnText : en);
    const counts = Core.getCompletionCounts(state, todayKey);
    let title = t('Nothing is due right now.', 'এখন কোনো কিছু বাকি নেই।');
    let body = t(
      'You are caught up. Rest is allowed. The Full Map is there if you want to look ahead.',
      'আপনি এগিয়ে আছেন। বিশ্রাম নেওয়া যায়। সামনে কী আছে দেখতে চাইলে পূর্ণ মানচিত্র আছে।'
    );

    if (summary.cardsReadyTotal === 0) {
      title = t('No ready cards yet.', 'এখনো কোনো প্রস্তুত কার্ড নেই।');
      body = t(
        'The first cards are still being written. Check the Full Map to see the syllabus map.',
        'প্রথম কার্ডগুলো এখনো লেখা হচ্ছে। সিলেবাসের মানচিত্র দেখতে পূর্ণ মানচিত্র খুলুন।'
      );
    } else if (counts.doneToday >= summary.capacity) {
      title = t('Today is done.', 'আজকের কাজ শেষ।');
      body = t(
        'You have finished today’s cards. Everything else can wait; optional extra study is in the Full Map.',
        'আজকের কার্ডগুলো শেষ হয়েছে। বাকি সব অপেক্ষা করতে পারে; ঐচ্ছিক অতিরিক্ত পড়া পূর্ণ মানচিত্রে আছে।'
      );
    } else if (summary.phase === 'final-sprint') {
      title = t('Final Sprint review is complete for now.', 'চূড়ান্ত স্প্রিন্টের পুনরালোচনা এই মুহূর্তে সম্পন্ন।');
      body = t(
        'Every completed card has already been touched today. Come back tomorrow for a fresh review set.',
        'শেষ করা প্রতিটি কার্ডে আজ কাজ হয়ে গেছে। নতুন পুনরালোচনার সেট নিয়ে কাল আবার আসুন।'
      );
    }

    return `
      <section class="panel empty-panel">
        <p class="kicker">${esc(t('Today', 'আজ'))}</p>
        <h1>${esc(title)}</h1>
        <p class="lede">${esc(body)}</p>
        <a class="btn btn-secondary" href="#/map">${esc(t('Open the Full Map', 'পূর্ণ মানচিত্র খুলুন'))}</a>
      </section>`;
  }

  V.today = function (ctx) {
    const { content, state, summary, todayKey } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const queue = Core.buildTodayQueue(content, state, todayKey);
    const counts = Core.getCompletionCounts(state, todayKey);
    const dueCount = Core.getDueReviewCardIds(content, state, todayKey).length;
    const primary = queue.items[0];
    const historyEmpty = !state.history || state.history.length === 0;
    const donePercent = summary.cardsReadyTotal > 0
      ? Math.round((summary.cardsDone / summary.cardsReadyTotal) * 100)
      : 0;

    const intro = historyEmpty ? `
      <section class="intro-panel" aria-label="${esc(t('How this works', 'এটি যেভাবে কাজ করে'))}">
        <strong>${esc(t('How this works', 'এটি যেভাবে কাজ করে'))}</strong>
        <p>${esc(t(
          'One card takes 15–20 minutes. Finish one and you are done for today unless you choose more. Everything else can wait.',
          'একটি কার্ডে ১৫–২০ মিনিট লাগে। একটি শেষ করলেই আজকের মতো যথেষ্ট, আপনি আরও না চাইলে। বাকি সব অপেক্ষা করতে পারে।'
        ))}</p>
      </section>` : '';

    const hero = primary ? (() => {
      const info = itemInfo(content, primary, bn);
      const meta = [];
      if (info.band) meta.push(`<span class="pill band-${esc(info.band.toLowerCase())}">${esc(info.band)}</span>`);
      meta.push(`<span class="pill">${esc(info.time)}</span>`);
      return `
        <section class="hero-card" aria-labelledby="today-card-title">
          <div class="hero-topline">
            <p class="kicker">${esc(info.kicker)}</p>
            <span class="hero-count"${langFor(info.subject, bn)}>${esc(info.subject)}</span>
          </div>
          <h1 id="today-card-title"${langFor(info.title, bn)}>${esc(info.title)}</h1>
          <div class="meta-row">${meta.join('')}</div>
          <p class="lede"${langFor(info.why, bn)}>${esc(info.why)}</p>
          <div class="hero-action">
            <a class="btn btn-primary" href="${esc(info.href)}">${esc(info.cta)}</a>
          </div>
        </section>`;
    })() : '';

    const moreItems = queue.items.slice(1, 3);
    const more = primary && moreItems.length > 0 ? `
      <div class="more-wrap">
        <button type="button" class="btn btn-quiet" data-action="toggle-more" aria-expanded="false" aria-controls="more-cards">${esc(t('I have more in me', 'আরও করতে পারব'))}</button>
        <div id="more-cards" class="more-list" hidden>
          ${moreItems.map((item) => compactItem(content, item, bn)).join('')}
        </div>
      </div>` : '';

    const progress = `
      <section class="progress-panel" aria-label="${esc(t('Progress', 'অগ্রগতি'))}">
        <div class="progress-head">
          <span>${esc(t(`${summary.cardsDone} of ${summary.cardsReadyTotal} ready cards done`, `${summary.cardsReadyTotal}টির মধ্যে ${summary.cardsDone}টি প্রস্তুত কার্ড শেষ`))}</span>
          <span>${donePercent}%</span>
        </div>
        <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${donePercent}" aria-label="${esc(t('Ready card progress', 'প্রস্তুত কার্ডের অগ্রগতি'))}">
          <span style="width:${donePercent}%"></span>
        </div>
      </section>`;

    const stats = `
      <section class="stats-grid" aria-label="${esc(t('Today at a glance', 'এক নজরে আজ'))}">
        <div class="stat-card"><span>${esc(t('Done today', 'আজ শেষ'))}</span><strong>${counts.doneToday} / ${summary.capacity}</strong></div>
        <div class="stat-card"><span>${esc(t('Last 7 days', 'শেষ ৭ দিন'))}</span><strong>${counts.last7Days}</strong></div>
        <div class="stat-card"><span>${esc(t('Due reviews', 'বাকি পুনরালোচনা'))}</span><strong>${esc(String(dueCount))}</strong></div>
      </section>`;

    const bits = V.recallBits;
    const recallApi = root.BCSRecall || (Core && Core.Recall);
    let optionalRecall = '';
    if (bits && recallApi && typeof recallApi.getRecallStats === 'function') {
      const recallStats = recallApi.getRecallStats(content, state, todayKey);
      const dueCopy = recallStats.due > 0
        ? (bn
          ? `${recallStats.due}টি ফ্ল্যাশকার্ডের দ্রুত রিকল বাকি আছে।`
          : `${recallStats.due} flashcard${recallStats.due === 1 ? ' is' : 's are'} due for a quick recall.`)
        : t(
          'Short flashcards from the quick checks and final recalls inside your cards.',
          'কার্ডের ভেতরের দ্রুত যাচাই ও চূড়ান্ত রিকল থেকে ছোট ফ্ল্যাশকার্ড।'
        );
      optionalRecall = `
        <section class="panel today-recall-optional" aria-labelledby="today-recall-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">${esc(t('Optional · not counted in Today', 'ঐচ্ছিক · আজকের হিসাবে ধরা হয় না'))}</p>
              <h2 id="today-recall-heading">${esc(t('Recall Gym', 'রিকল জিম'))}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/recall">${esc(t('Open Recall Gym', 'রিকল জিম খুলুন'))}</a>
          </div>
          <p class="recall-optional-copy">${esc(dueCopy)} ${esc(t('It never changes your daily capacity or adds items to Today’s queue.', 'এটি আপনার দৈনিক সীমা বদলায় না বা আজকের তালিকায় কিছু যোগ করে না।'))}</p>
        </section>`;
    }

    return `
      <div class="today-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="eyebrow">${esc(formatDay(todayKey, bn))}</p>
          <h1 class="page-title">${esc(t('One card is enough for today.', 'আজকের জন্য একটি কার্ডই যথেষ্ট।'))}</h1>
        </div>
        ${intro}
        ${primary ? hero : emptyState(ctx, bn)}
        ${more}
        ${progress}
        ${stats}
        ${optionalRecall}
      </div>`;
  };

  V.card = function (ctx) {
    const { content, state, params } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const card = content.cardsById && content.cardsById[params.id];
    if (!card) {
      return `
        <section class="panel empty-panel">
          <p class="kicker">${esc(t('Card not found', 'কার্ড পাওয়া যায়নি'))}</p>
          <h1>${esc(t('That card is not on the map.', 'এই কার্ডটি মানচিত্রে নেই।'))}</h1>
          <p class="lede">${esc(t('The link may be mistyped. Head back to Today and start from there.', 'লিংকটি ভুল হতে পারে। আজ-এ ফিরে সেখান থেকে শুরু করুন।'))}</p>
          <a class="btn btn-secondary" href="#/today">${esc(t('Back to Today', 'আজ-এ ফিরুন'))}</a>
        </section>`;
    }

    const subject = subjectFor(content, card);
    const topic = topicFor(content, card);
    const pattern = (content.patternsById && content.patternsById[card.patternId]) || {};
    const started = Boolean(state.progress && state.progress[card.id]);
    const isBangla = card.subjectId !== 'english';
    const articleLangAttr = isBangla ? ' lang="bn"' : '';
    const contentLangAttr = isBangla ? ' lang="bn"' : (bn ? ' lang="en"' : '');
    const cardSubject = subjectName(subject, bn);

    if (card.ready !== true) {
      return `
        <div class="card-view"${bn ? ' lang="bn"' : ''}>
          <a class="back-link" href="#/today">${esc(t('← Today', '← আজ'))}</a>
          <article class="panel empty-panel"${contentLangAttr}>
            <p class="kicker">${esc(cardSubject || t('Card', 'কার্ড'))} · ${esc(topic.title || '')}</p>
            <h1>${esc(card.title)}</h1>
            <p class="pill">${esc(t('In writing', 'লেখা চলছে'))}</p>
            <p class="lede">${esc(t('This card is still being written. It is on the map, but it is not ready to study yet and will not be scheduled.', 'এই কার্ডটি এখনো লেখা হচ্ছে। এটি মানচিত্রে আছে, তবে পড়ার জন্য প্রস্তুত নয় এবং তালিকাভুক্ত হবে না।'))}</p>
            <a class="btn btn-secondary" href="#/today">${esc(t('Back to Today', 'আজ-এ ফিরুন'))}</a>
          </article>
        </div>`;
    }

    const clustered = Array.isArray(card.clusters) && card.clusters.length > 0;
    const example = Core.getCardExample(card);
    const options = !clustered && example ? optionList(example.options) : '';
    const answerIndex = example ? example.answer : -1;
    const answerLetter = 'ABCD'[answerIndex] || '?';
    const answerText = example ? (example.options[answerIndex] || '') : '';
    const action = started ? 'finish-review' : 'finish-new';
    const solidLabel = started
      ? t('Review done — solid', 'পুনরালোচনা শেষ — স্থির')
      : t('Done — felt solid', 'শেষ — ভালোভাবে পেরেছি');
    const shakyLabel = started
      ? t('Still shaky', 'এখনো অনিশ্চিত')
      : t('Done — need another pass', 'শেষ — আরেকবার দেখা দরকার');
    const bits = V.recallBits;
    const bookmarked = typeof Core.isBookmarked === 'function' ? Core.isBookmarked(state, 'cards', card.id) : false;
    const cardNote = typeof Core.getNote === 'function' ? Core.getNote(state, `card:${card.id}`) : null;
    const cardTools = bits ? `
      <div class="card-tools">
        ${bits.bookmarkButton('cards', card.id, bookmarked, card.title, bn)}
        <a class="inline-link" href="#/recall">${esc(t('Recall Gym & notes →', 'রিকল জিম ও নোট →'))}</a>
      </div>` : '';
    const cardNoteHtml = bits ? `
      <section class="card-note" aria-label="${esc(t('Personal note', 'ব্যক্তিগত নোট'))}">
        ${bits.noteEditor(`card:${card.id}`, cardNote, bn)}
      </section>` : '';

    const patternHtml = `
      <section class="pattern-box" aria-labelledby="pattern-heading">
        <h2 id="pattern-heading">${esc(t('How BCS asks it', 'বিসিএস যেভাবে প্রশ্ন করে'))}</h2>
        <p${contentLangAttr}>${esc(pattern.howAsked || '')}</p>
        ${pattern.trap ? `<p class="trap"><strong>${esc(t('Trap:', 'ফাঁদ:'))}</strong> <span${contentLangAttr}>${esc(pattern.trap)}</span></p>` : ''}
      </section>`;

    const legacyLesson = `
      <section class="lesson-section" aria-labelledby="learn-heading">
        <h2 id="learn-heading">${esc(t('Learn', 'শিখুন'))}</h2>
        <ul class="learn-list"${contentLangAttr}>
          ${(card.learn || []).map((item) => `<li>${esc(item)}</li>`).join('')}
        </ul>
      </section>

      ${patternHtml}

      <section class="example-box" aria-labelledby="example-heading" data-question-key="card:${esc(card.id)}" data-answer-index="${answerIndex}">
        <h2 id="example-heading">${esc(t('Worked example', 'সমাধান করা উদাহরণ'))}</h2>
        <p class="question"${contentLangAttr}>${esc(example ? example.q : '')}</p>
        <ol class="options"${contentLangAttr}>${options}</ol>
        <p class="choice-hint" data-role="choice-hint" aria-live="polite">${esc(t('Pick an option you think is right, then reveal the answer.', 'সঠিক মনে হয় এমন একটি বিকল্প বাছুন, তারপর উত্তর দেখুন।'))}</p>
        <details class="reveal">
          <summary>${esc(t('Show answer and explanation', 'উত্তর ও ব্যাখ্যা দেখুন'))}</summary>
          <div class="answer">
            <p><strong>${esc(t('Answer:', 'উত্তর:'))} ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
            <p${contentLangAttr}>${esc(example ? example.explanation : '')}</p>
            <p class="source">${esc(example ? sourceLabel(example, bn) : '')}</p>
          </div>
        </details>
      </section>

      <section class="recall-box" aria-labelledby="recall-heading">
        <h2 id="recall-heading">${esc(t('60-second recall', '৬০ সেকেন্ডের রিকল'))}</h2>
        <p${contentLangAttr}>${esc(card.recall ? card.recall.prompt : '')}</p>
        <details class="reveal">
          <summary>${esc(t('Show recall answer', 'রিকল উত্তর দেখুন'))}</summary>
          <div class="answer"><p${contentLangAttr}>${esc(card.recall ? card.recall.answer : '')}</p></div>
        </details>
      </section>`;

    return `
      <div class="card-view"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/today">${esc(t('← Today', '← আজ'))}</a>
        <article class="card-sheet${isBangla ? ' bn' : ''}"${articleLangAttr}>
          <header class="card-head">
            <p class="kicker">${esc(t(started ? 'Review' : 'Card', started ? 'পুনরালোচনা' : 'কার্ড'))} · <span${langFor(cardSubject, bn)}>${esc(cardSubject)}</span></p>
            <h1${contentLangAttr}>${esc(card.title)}</h1>
            <p class="card-topic"${contentLangAttr}>${esc(topic.title || '')}</p>
            <div class="meta-row">
              <span class="pill band-${esc((card.band || '').toLowerCase())}">${esc(card.band || '')}</span>
              <span class="pill">${esc(t(`${card.minutes} min`, `${card.minutes} মিনিট`))}</span>
              ${clustered ? `<span class="pill pill-soft">${esc(t(`${card.clusters.length} clusters`, `${card.clusters.length}টি ক্লাস্টার`))}</span>` : ''}
              ${started ? `<span class="pill pill-soft">${esc(t('Already started', 'আগেই শুরু হয়েছে'))}</span>` : ''}
            </div>
          </header>

          <p class="lede"${contentLangAttr}>${esc(card.why || '')}</p>

          ${cardTools}

          ${clustered ? clusteredLesson(card, contentLangAttr, patternHtml, bn) : legacyLesson}

          ${cardNoteHtml}

          <footer class="finish card-action-bar">
            <a class="btn btn-quiet action-back" href="#/today" aria-label="${esc(t('Back to Today', 'আজ-এ ফিরুন'))}">←</a>
            <div class="card-action-buttons">
              <button type="button" class="btn btn-primary" data-action="${action}" data-card-id="${esc(card.id)}" data-result="solid">${esc(solidLabel)}</button>
              <button type="button" class="btn btn-quiet" data-action="${action}" data-card-id="${esc(card.id)}" data-result="shaky">${esc(shakyLabel)}</button>
            </div>
          </footer>
        </article>
      </div>`;
  };

  V.drill = function (ctx) {
    const { content, state, todayKey } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const ids = Core.selectDrillCardIds(content, state, todayKey, 8);
    if (ids.length < 2) {
      return `
        <div class="drill-view"${bn ? ' lang="bn"' : ''}>
          <a class="back-link" href="#/today">${esc(t('← Today', '← আজ'))}</a>
          <section class="panel empty-panel">
            <p class="kicker">${esc(t('Mixed drill', 'মিশ্র ড্রিল'))}</p>
            <h1>${esc(t('A mixed drill needs at least two completed cards.', 'মিশ্র ড্রিলের জন্য কমপক্ষে দুটি শেষ করা কার্ড দরকার।'))}</h1>
            <p class="lede">${esc(t('Finish a couple of cards first, then come back in the Final Sprint window. One card is still enough for today.', 'আগে দুটি কার্ড শেষ করুন, তারপর চূড়ান্ত স্প্রিন্টের সময়ে ফিরে আসুন। আজকের জন্য একটি কার্ডই যথেষ্ট।'))}</p>
            <a class="btn btn-secondary" href="#/today">${esc(t('Back to Today', 'আজ-এ ফিরুন'))}</a>
          </section>
        </div>`;
    }

    const cards = ids.map((id) => content.cardsById[id]).filter(Boolean);
    const questions = cards.map((card, index) => {
      const subject = subjectFor(content, card);
      const example = Core.getCardExample(card) || { q: '', options: [], answer: -1, explanation: '', sourceType: 'bcs-style' };
      const options = optionList(example.options);
      const answerIndex = example.answer;
      const answerLetter = 'ABCD'[answerIndex] || '?';
      const answerText = example.options[answerIndex] || '';
      const contentLang = card.subjectId === 'english' ? (bn ? ' lang="en"' : '') : ' lang="bn"';
      return `
        <article class="pattern-example drill-question" data-card-id="${esc(card.id)}" data-question-key="drill:${esc(card.id)}" data-answer-index="${answerIndex}">
          <header class="pattern-example-head">
            <p class="kicker">${esc(t(`Question ${index + 1} of ${cards.length}`, `প্রশ্ন ${index + 1} / ${cards.length}`))} · ${esc(subjectName(subject, bn))}</p>
          </header>
          <p class="question"${contentLang}>${esc(example.q)}</p>
          <ol class="options"${contentLang}>${options}</ol>
          <p class="choice-hint" data-role="choice-hint" aria-live="polite">${esc(t('Pick an option you think is right, then reveal the answer.', 'সঠিক মনে হয় এমন একটি বিকল্প বাছুন, তারপর উত্তর দেখুন।'))}</p>
          <details class="reveal">
            <summary>${esc(t('Show answer and explanation', 'উত্তর ও ব্যাখ্যা দেখুন'))}</summary>
            <div class="answer">
              <p><strong>${esc(t('Answer:', 'উত্তর:'))} ${esc(answerLetter)}. ${esc(answerText)}</strong></p>
              <p${contentLang}>${esc(example.explanation)}</p>
              <p class="source">${esc(sourceLabel(example, bn))}</p>
            </div>
          </details>
          <fieldset class="drill-mark">
            <legend>${esc(t('Did you get it?', 'পেরেছেন কি?'))}</legend>
            <label class="drill-choice"><input type="radio" name="result-${esc(card.id)}" value="correct"> ${esc(t('Got it', 'পেরেছি'))}</label>
            <label class="drill-choice"><input type="radio" name="result-${esc(card.id)}" value="missed"> ${esc(t('Missed', 'মিস'))}</label>
          </fieldset>
        </article>`;
    }).join('');

    return `
      <div class="drill-view"${bn ? ' lang="bn"' : ''}>
        <a class="back-link" href="#/today">${esc(t('← Today', '← আজ'))}</a>
        <div class="view-heading">
          <p class="kicker">${esc(t('Final Sprint · Mixed drill', 'চূড়ান্ত স্প্রিন্ট · মিশ্র ড্রিল'))}</p>
          <h1 class="page-title">${esc(t(`${cards.length} quick questions, one sitting.`, `${cards.length}টি দ্রুত প্রশ্ন, এক বসায়।`))}</h1>
          <p class="lede">${esc(t('Answer first, then open each explanation. Mark each question Got it or Missed; Finish drill counts as today’s one card.', 'আগে উত্তর দিন, তারপর প্রতিটি ব্যাখ্যা খুলুন। প্রতিটি প্রশ্নে পেরেছি বা মিস চিহ্নিত করুন; ড্রিল শেষ করলেই আজকের একটি কার্ড হিসেবে গণ্য হবে।'))}</p>
        </div>
        <form id="drill-form" class="drill-form" data-role="drill-form">
          ${questions}
          <div class="drill-submit">
            <button type="submit" class="btn btn-primary">${esc(t('Finish drill', 'ড্রিল শেষ করুন'))}</button>
            <a class="btn btn-quiet" href="#/today">${esc(t('Cancel', 'বাতিল'))}</a>
          </div>
        </form>
      </div>`;
  };
})(window);
