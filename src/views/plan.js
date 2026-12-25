(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function isBn(ctx) {
    return Boolean(Core && typeof Core.isBanglaFirst === 'function' && Core.isBanglaFirst(ctx && ctx.state));
  }

  function formatDay(key, bn) {
    try {
      const [year, month, day] = String(key).split('-').map(Number);
      return new Intl.DateTimeFormat(bn ? 'bn-BD' : undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date(year, month - 1, day));
    } catch (_error) {
      return String(key || '');
    }
  }

  function phaseInfo(phase, bn) {
    if (phase === 'final-sprint') {
      return {
        label: bn ? 'চূড়ান্ত স্প্রিন্ট' : 'Final Sprint',
        copy: bn
          ? 'নতুন কার্ড বন্ধ আছে। আজ আগে শেষ করা কার্ড থেকে দ্রুত পুনরালোচনা ও মিশ্র ড্রিল দেয়।'
          : 'New cards are paused. Today uses rapid reviews and a mixed drill from cards you have already completed.'
      };
    }
    if (phase === 'reentry') {
      return {
        label: bn ? 'পুনরায় শুরু' : 'Re-entry',
        copy: bn
          ? 'প্রথম সাতটি সক্রিয় দিনে গতি ফেরে: সীমা থাকলে প্রতিদিন দুটি শক্তি-কার্ড ও একটি দুর্বল বিষয়ের কার্ড। এরপর সাধারণ অগ্রাধিকার তালিকা শুরু হয়।'
          : 'The first seven active days rebuild momentum: two strength cards and one weaker-subject card each day when capacity allows. Then the normal priority queue takes over.'
      };
    }
    return {
      label: bn ? 'সাধারণ পড়াশোনা' : 'Normal study',
      copy: bn
        ? 'আজ আপনার অগ্রাধিকার তালিকা অনুসরণ করে: সীমা থাকলে P0, তারপর P1, P2 ও P3। অসমাপ্ত কাজ সহজেই নতুন কালে গড়ায়।'
        : 'Today follows your priority queue: P0 then P1, P2 and P3 as capacity allows. Unfinished items simply roll into a fresh tomorrow.'
    };
  }

  function stat(label, value, note) {
    return `
      <div class="plan-stat">
        <span class="plan-stat-label">${esc(label)}</span>
        <strong>${esc(value)}</strong>
        ${note ? `<small>${esc(note)}</small>` : ''}
      </div>`;
  }

  V.plan = function (ctx) {
    const { summary, state } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const phase = phaseInfo(summary.phase, bn);
    const finalSprint = summary.phase === 'final-sprint';
    const examNote = summary.daysToExam < 0
      ? t('The target date has passed; update it in Settings.', 'লক্ষ্য তারিখ পেরিয়ে গেছে; সেটিংসে হালনাগাদ করুন।')
      : t(`Target exam date: ${formatDay(summary.examDate, bn)}`, `পরীক্ষার লক্ষ্য তারিখ: ${formatDay(summary.examDate, bn)}`);

    let paceCopy;
    if (finalSprint) {
      paceCopy = t(
        'New cards are not scheduled in the Final Sprint window. Today uses rapid reviews and a mixed drill from cards you have already completed.',
        'চূড়ান্ত স্প্রিন্টের সময় নতুন কার্ড তালিকাভুক্ত হয় না। আজ আগে শেষ করা কার্ড থেকে দ্রুত পুনরালোচনা ও মিশ্র ড্রিল দেয়।'
      );
    } else if (summary.activeRemaining === 0) {
      paceCopy = t(
        'There are no unstarted ready cards in the active pool right now. If you want more, open the Full Map.',
        'সক্রিয় তালিকায় এখন শুরু না করা প্রস্তুত কার্ড নেই। আরও চাইলে পূর্ণ মানচিত্র খুলুন।'
      );
    } else if (summary.fits) {
      paceCopy = bn
        ? `দিনে ${summary.capacity}টি কার্ডে সক্রিয় পরিকল্পনায় দিনে প্রায় ${summary.requiredPerDay}টি নতুন কার্ড দরকার। বাফারের আগেই তা ধরে যায়।`
        : `At ${summary.capacity} card${summary.capacity === 1 ? '' : 's'} a day, the active plan needs about ${summary.requiredPerDay} new card${summary.requiredPerDay === 1 ? '' : 's'} a day. It fits before the buffer.`;
    } else {
      paceCopy = bn
        ? `নিচের ব্যান্ড সরিয়েও সক্রিয় তালিকায় দিনে ${summary.requiredPerDay}টি নতুন কার্ড দরকার; সাধারণ সীমা ${summary.capacity}। P0 আগে রাখুন বা সেটিংসে সীমা বাড়ান। পরিকল্পনা কখনোই পিছিয়ে পড়া মেটাতে আজকের চাপ বাড়ায় না।`
        : `Even after deferring lower bands, the active pool needs ${summary.requiredPerDay} new cards a day; normal capacity is ${summary.capacity}. Keep P0 first or add capacity in Settings. The Plan never raises today’s load to catch up.`;
    }

    const deferredChips = ['P0', 'P1', 'P2', 'P3']
      .filter((band) => summary.deferredByBand[band] > 0)
      .map((band) => `<span class="pill">${band} · ${summary.deferredByBand[band]}</span>`)
      .join('');

    let deferralCopy = '';
    if (finalSprint) {
      deferralCopy = bn
        ? `চূড়ান্ত স্প্রিন্টে ${summary.deferredTotal}টি শুরু না করা প্রস্তুত কার্ড তালিকাভুক্ত হয়নি; সেগুলো পূর্ণ মানচিত্রে আছে।`
        : `${summary.deferredTotal} unstarted ready card${summary.deferredTotal === 1 ? ' is' : 's are'} not scheduled during Final Sprint; they remain on the Full Map.`;
    } else if (summary.deferredTotal > 0) {
      deferralCopy = bn
        ? `এখনকার গতিতে ${summary.deferredTotal}টি কম-অগ্রাধিকার কার্ড জায়গা খালি হওয়া পর্যন্ত অপেক্ষায় আছে; সেগুলো পূর্ণ মানচিত্রে আছে।`
        : `At your current pace, ${summary.deferredTotal} lower-priority card${summary.deferredTotal === 1 ? ' is' : 's are'} on hold until capacity opens; they remain on the Full Map.`;
    } else {
      deferralCopy = t(
        'Nothing is on hold right now; every active card fits before the buffer.',
        'এখন কিছুই অপেক্ষায় নেই; প্রতিটি সক্রিয় কার্ড বাফারের আগেই ধরে যায়।'
      );
    }

    const bits = V.readinessBits;
    const readinessApi = root.BCSReadiness || (Core && Core.Readiness);
    let readinessPanel = '';
    if (bits && readinessApi && typeof readinessApi.buildReadiness === 'function') {
      const readiness = readinessApi.buildReadiness(ctx.content || {}, state || {}, ctx.todayKey || '');
      readinessPanel = `
        <section class="panel plan-readiness-panel" aria-labelledby="plan-readiness-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">${esc(t('Readiness', 'প্রস্তুতি'))}</p>
              <h2 id="plan-readiness-heading">${esc(t('Where your own work stands', 'আপনার নিজের কাজ এখন কোথায়'))}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/readiness">${esc(t('Open Readiness Dashboard', 'প্রস্তুতি ড্যাশবোর্ড খুলুন'))}</a>
          </div>
          <p class="readiness-line">${bits.confidenceBadge(readiness.overall.confidence, bn)}</p>
          ${bits.heatmapHtml(readiness, { compact: true, bn })}
          <h3 id="plan-next-actions-heading" class="section-label">${esc(t('Next best actions', 'পরের সেরা কাজ'))}</h3>
          ${bits.actionsHtml(readiness.actions, 'plan-next-actions-heading', bn)}
        </section>`;
    }

    return `
      <div class="plan-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Plan', 'পরিকল্পনা'))}</p>
          <h1 class="page-title">${esc(t('A pace you can actually keep.', 'যে গতি আপনি সত্যিই ধরে রাখতে পারেন।'))}</h1>
          <p class="lede">${esc(t(
            'The plan works from what you have finished, not from an ideal week. It never adds a backlog to Today; it adjusts what is active instead.',
            'পরিকল্পনা আপনার শেষ করা কাজ থেকে হিসাব করে, আদর্শ সপ্তাহ থেকে নয়। এটি আজকে কখনো পিছিয়ে পড়া কাজের বোঝা দেয় না; বরং কোনটি সক্রিয় থাকবে তা বদলায়।'
          ))}</p>
        </div>

        <section class="panel plan-phase-panel">
          <div class="plan-phase-head">
            <div>
              <p class="kicker">${esc(t('Current phase', 'বর্তমান ধাপ'))}</p>
              <h2>${esc(phase.label)}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/settings">${esc(t('Adjust plan in Settings', 'সেটিংসে পরিকল্পনা বদলান'))}</a>
          </div>
          <p class="plan-copy">${esc(phase.copy)}</p>
        </section>

        ${readinessPanel}

        <section class="plan-stats" aria-label="${esc(t('Plan at a glance', 'এক নজরে পরিকল্পনা'))}">
          ${stat(t('Days to exam', 'পরীক্ষার বাকি দিন'), summary.daysToExam <= 0 ? '0' : String(summary.daysToExam), examNote)}
          ${stat(t('Study days before buffer', 'বাফারের আগে পড়ার দিন'), String(summary.studyDaysLeft), t(`Buffer starts ${formatDay(summary.bufferStart, bn)}`, `বাফার শুরু ${formatDay(summary.bufferStart, bn)}`))}
          ${stat(t('Final Sprint buffer', 'চূড়ান্ত স্প্রিন্ট বাফার'), t(`${summary.bufferDays} day${summary.bufferDays === 1 ? '' : 's'}`, `${summary.bufferDays} দিন`), t('Reserved for review and mixed practice', 'পুনরালোচনা ও মিশ্র অনুশীলনের জন্য সংরক্ষিত'))}
          ${stat(t('Ready cards done', 'প্রস্তুত কার্ড শেষ'), `${summary.cardsDone} / ${summary.cardsReadyTotal}`, t(`${summary.cardsRemaining} remaining · ${summary.cardsInWriting} in writing`, `${summary.cardsRemaining}টি বাকি · ${summary.cardsInWriting}টি লেখা চলছে`))}
          ${stat(t('Normal capacity', 'সাধারণ সীমা'), t(`${summary.capacity} card${summary.capacity === 1 ? '' : 's'} / day`, `দিনে ${summary.capacity}টি কার্ড`), t('Daily completion ceiling on Today', 'আজকের দৈনিক শেষ করার উচ্চসীমা'))}
          ${stat(t('Active new cards', 'সক্রিয় নতুন কার্ড'), finalSprint ? t('Paused', 'বন্ধ') : String(summary.activeRemaining), finalSprint ? t('Final Sprint schedules reviews only', 'চূড়ান্ত স্প্রিন্টে শুধু পুনরালোচনা থাকে') : t('P0 first; lower bands defer if needed', 'আগে P0; দরকারে নিচের ব্যান্ড অপেক্ষায় থাকে'))}
        </section>

        <section class="panel plan-pace-panel">
          <h2>${esc(t('Pace and priority', 'গতি ও অগ্রাধিকার'))}</h2>
          <p class="plan-copy">${esc(paceCopy)}</p>
          <p class="plan-copy">${esc(deferralCopy)}</p>
          ${deferredChips && !finalSprint ? `<div class="meta-row plan-deferred">${deferredChips}</div>` : ''}
          <div class="plan-links">
            <a class="inline-link" href="#/map">${esc(t('Open the Full Map →', 'পূর্ণ মানচিত্র খুলুন →'))}</a>
            <a class="inline-link" href="#/settings">${esc(t('Change exam date, capacity or buffer →', 'পরীক্ষার তারিখ, সীমা বা বাফার বদলান →'))}</a>
          </div>
        </section>

        <p class="plan-footnote">${esc(t('Study days are counted before the buffer, from today to the day before', 'পড়ার দিন গণনা করা হয় বাফারের আগে পর্যন্ত, আজ থেকে'))} <strong>${esc(formatDay(summary.bufferStart, bn))}</strong>${esc(t('. Capacity limits how much Today offers at once; you can always browse on the Full Map without turning it into a new backlog.', '-এর আগের দিন পর্যন্ত। সীমা ঠিক করে আজ একবারে কত দেয়; পূর্ণ মানচিত্রে সবসময় ঘুরে দেখা যায়, তাতে নতুন বোঝা তৈরি হয় না।'))}</p>
      </div>`;
  };

  V.settings = function (ctx) {
    const { content, state, summary } = ctx;
    const bn = isBn(ctx);
    const t = (en, bnText) => (bn ? bnText : en);
    const meta = content.meta || {};
    const settings = state.settings;
    const persistent = Boolean(ctx.ui && ctx.ui.persistent);
    const dataVersion = meta.dataVersion || 1;
    const displayLanguage = settings.displayLanguage === 'bn-first' ? 'bn-first' : 'en';
    const options = [];
    for (let value = 1; value <= 5; value++) {
      options.push(`<option value="${value}"${settings.normalCapacity === value ? ' selected' : ''}>${esc(bn ? `দিনে ${value}টি কার্ড` : `${value} card${value === 1 ? '' : 's'} / day`)}</option>`);
    }
    const tagOptions = Array.isArray(meta.strengthTagOptions) ? meta.strengthTagOptions : [];
    const profile = new Set(settings.profileTags || []);
    const tags = tagOptions.map((tag) => `
      <label class="checkbox-row">
        <input type="checkbox" name="profileTags" value="${esc(tag.id)}"${profile.has(tag.id) ? ' checked' : ''}>
        <span>${esc(tag.label)}</span>
      </label>`).join('');
    const sync = ctx.sync && typeof ctx.sync === 'object'
      ? ctx.sync
      : { configured: false, status: 'off', statusText: t('Off — progress is saved in this browser only.', 'বন্ধ — অগ্রগতি শুধু এই ব্রাউজারে সংরক্ষিত।'), link: '' };
    const syncLink = sync.configured ? (sync.link || '') : '';
    const syncPanel = `
      <section class="panel sync-panel" aria-labelledby="sync-heading">
        <h2 id="sync-heading">${esc(t('Automatic sync across devices', 'ডিভাইসগুলোর মধ্যে স্বয়ংক্রিয় সিঙ্ক'))}</h2>
        <p class="plan-copy">${esc(t(
          'Keep this browser and your other devices on the same progress automatically. Local progress stays first; changes merge when online.',
          'এই ব্রাউজার ও আপনার অন্য ডিভাইসগুলো স্বয়ংক্রিয়ভাবে একই অগ্রগতিতে রাখুন। স্থানীয় অগ্রগতিই আগে; অনলাইনে থাকলে পরিবর্তন মিলে যায়।'
        ))}</p>
        <p class="sync-status" id="sync-status-line" data-role="sync-status">${esc(sync.statusText || '')}</p>
        ${sync.configured ? `
          <div class="field">
            <label for="sync-link">${esc(t('Sync link for your other devices', 'অন্য ডিভাইসের জন্য সিঙ্ক লিংক'))}</label>
            <input id="sync-link" class="sync-link-input" type="text" readonly value="${esc(syncLink)}" spellcheck="false" autocomplete="off">
            <small>${esc(t('Open this link on your other device once. It contains your private key, so keep it to yourself.', 'এই লিংকটি অন্য ডিভাইসে একবার খুলুন। এতে আপনার ব্যক্তিগত কী আছে, তাই গোপন রাখুন।'))}</small>
          </div>
          <div class="backup-actions">
            <button type="button" class="btn btn-secondary" data-action="sync-copy">${esc(t('Copy sync link', 'সিঙ্ক লিংক কপি করুন'))}</button>
            <button type="button" class="btn btn-secondary" data-action="sync-now">${esc(t('Sync now', 'এখনই সিঙ্ক করুন'))}</button>
            <button type="button" class="btn btn-quiet" data-action="sync-off">${esc(t('Turn off on this device', 'এই ডিভাইসে বন্ধ করুন'))}</button>
          </div>` : `
          <div class="field">
            <label for="sync-connect-input">${esc(t('Already have a sync link from another device?', 'অন্য ডিভাইস থেকে আগেই সিঙ্ক লিংক আছে?'))}</label>
            <input id="sync-connect-input" class="sync-link-input" type="text" placeholder="${esc(t('Paste the sync link or token here', 'সিঙ্ক লিংক বা টোকেন এখানে পেস্ট করুন'))}" spellcheck="false" autocomplete="off">
          </div>
          <div class="backup-actions">
            <button type="button" class="btn btn-secondary" data-action="sync-enable">${esc(t('Turn on automatic sync', 'স্বয়ংক্রিয় সিঙ্ক চালু করুন'))}</button>
            <button type="button" class="btn btn-secondary" data-action="sync-connect">${esc(t('Connect with sync link', 'সিঙ্ক লিংক দিয়ে যুক্ত করুন'))}</button>
          </div>
          <p class="field-note">${esc(t(
            'Turn sync on here once, then open the sync link on your other device once, or paste that link here and press Connect. After that, progress syncs automatically.',
            'এখানে একবার সিঙ্ক চালু করুন, তারপর অন্য ডিভাইসে সিঙ্ক লিংকটি একবার খুলুন, বা এখানে লিংক পেস্ট করে যুক্ত করুন চাপুন। এরপর অগ্রগতি স্বয়ংক্রিয়ভাবে সিঙ্ক হবে।'
          ))}</p>`}
        <p class="field-note">${esc(t(
          'Your progress is encrypted on this device before it is stored by the sync service. Without the sync link or a paired device it cannot be read.',
          'সিঙ্ক সেবায় জমা হওয়ার আগেই আপনার অগ্রগতি এই ডিভাইসে এনক্রিপ্ট করা হয়। সিঙ্ক লিংক বা যুক্ত ডিভাইস ছাড়া তা পড়া যায় না।'
        ))}</p>
      </section>`;

    return `
      <div class="settings-view"${bn ? ' lang="bn"' : ''}>
        <div class="view-heading">
          <p class="kicker">${esc(t('Settings', 'সেটিংস'))}</p>
          <h1 class="page-title">${esc(t('Make the cockpit fit your real week.', 'ককপিটকে আপনার বাস্তব সপ্তাহের মতো করে নিন।'))}</h1>
          <p class="lede">${esc(t(
            'Change the date or daily ceiling whenever life changes. The plan recalculates; nothing is marked overdue.',
            'জীবনে পরিবর্তন এলে তারিখ বা দৈনিক সীমা বদলান। পরিকল্পনা আবার হিসাব করে; কিছুই বকেয়া বলে চিহ্নিত হয় না।'
          ))}</p>
        </div>

        <div class="settings-grid">
          <form id="settings-form" class="panel settings-form" data-role="settings-form">
            <fieldset>
              <legend>${esc(t('Language and display', 'ভাষা ও প্রদর্শন'))}</legend>
              <div class="field">
                <label for="displayLanguage">${esc(t('Interface language', 'ইন্টারফেস ভাষা'))}</label>
                <select id="displayLanguage" name="displayLanguage">
                  <option value="en"${displayLanguage === 'en' ? ' selected' : ''}>English (default)</option>
                  <option value="bn-first"${displayLanguage === 'bn-first' ? ' selected' : ''}>বাংলা-প্রথম (দ্বিভাষিক)</option>
                </select>
                <small>${esc(t(
                  'English mode keeps the interface in English. Bangla-first mode switches navigation, labels and controls to Bangla while cards and lessons keep their original language.',
                  'ইংরেজি মোডে ইন্টারফেস ইংরেজিতেই থাকে। বাংলা-প্রথম মোডে নেভিগেশন, লেবেল ও নিয়ন্ত্রণ বাংলায় বদলায়, কিন্তু কার্ড ও পাঠ নিজের মূল ভাষাতেই থাকে।'
                ))}</small>
              </div>
            </fieldset>

            <fieldset>
              <legend>${esc(t('Exam target', 'পরীক্ষার লক্ষ্য'))}</legend>
              <div class="field">
                <label for="examDate">${esc(t('Exam date', 'পরীক্ষার তারিখ'))}</label>
                <input id="examDate" name="examDate" type="date" value="${esc(settings.examDate)}" required>
                <small>${esc(t('Default is 1 March 2027 until the official date is known.', 'সরকারি তারিখ জানা পর্যন্ত ডিফল্ট ১ মার্চ ২০২৭।'))}</small>
              </div>
              <div class="field">
                <label for="normalCapacity">${esc(t('Normal-day capacity', 'সাধারণ দিনের সীমা'))}</label>
                <select id="normalCapacity" name="normalCapacity">${options.join('')}</select>
                <small>${esc(t('Today stops offering cards after this many completions that day.', 'দিনে এতগুলো শেষ হলে আজ আর নতুন কার্ড দেয় না।'))}</small>
              </div>
              <div class="field">
                <label for="bufferDays">${esc(t('Final Sprint buffer (days)', 'চূড়ান্ত স্প্রিন্ট বাফার (দিন)'))}</label>
                <input id="bufferDays" name="bufferDays" type="number" min="0" max="30" step="1" value="${esc(settings.bufferDays)}" required>
                <small>${esc(t('Reserved at the end for rapid review and mixed drills. 0 disables the buffer.', 'শেষে দ্রুত পুনরালোচনা ও মিশ্র ড্রিলের জন্য সংরক্ষিত। ০ দিলে বাফার বন্ধ।'))}</small>
              </div>
            </fieldset>

            <fieldset>
              <legend>${esc(t('Strength profile', 'শক্তির প্রোফাইল'))}</legend>
              <p class="field-note">${esc(t(
                'Used during re-entry to bring back rusty strengths while still touching a weaker subject each active day.',
                'পুনরায় শুরুর সময় পুরোনো শক্তি ফিরিয়ে আনতে এবং প্রতিদিন একটি দুর্বল বিষয় ছুঁতে এটি ব্যবহার হয়।'
              ))}</p>
              <div class="checkbox-grid">${tags}</div>
            </fieldset>

            <button class="btn btn-primary" type="submit">${esc(t('Save settings', 'সেটিংস সংরক্ষণ করুন'))}</button>
          </form>

          <div class="settings-side">
            <section class="panel backup-panel">
              <h2>${esc(t('Progress backup', 'অগ্রগতির ব্যাকআপ'))}</h2>
              <p class="plan-copy">${esc(t(
                'Progress lives in this browser only. Export a JSON backup before clearing browser data or moving to another device.',
                'অগ্রগতি শুধু এই ব্রাউজারে থাকে। ব্রাউজারের তথ্য মুছুন বা অন্য ডিভাইসে যাওয়ার আগে JSON ব্যাকআপ এক্সপোর্ট করুন।'
              ))}</p>
              <div class="backup-actions">
                <button type="button" class="btn btn-secondary" data-action="export">${esc(t('Export progress', 'অগ্রগতি এক্সপোর্ট করুন'))}</button>
                <label class="btn btn-quiet file-button" for="import-file">${esc(t('Import progress', 'অগ্রগতি ইমপোর্ট করুন'))}</label>
                <input id="import-file" class="sr-only" type="file" accept="application/json,.json">
              </div>
              <p class="field-note">${esc(t(
                'Import replaces your current progress after a valid backup is read. Invalid files leave everything untouched.',
                'বৈধ ব্যাকআপ পড়া হলে ইমপোর্ট আপনার বর্তমান অগ্রগতি বদলে দেয়। ভুল ফাইলে কিছুই বদলায় না।'
              ))}</p>
              <button type="button" class="btn btn-quiet btn-danger" data-action="reset">${esc(t('Reset progress', 'অগ্রগতি রিসেট করুন'))}</button>
            </section>

            ${syncPanel}

            <section class="panel source-card">
              <h2>${esc(t('Source and status', 'উৎস ও অবস্থা'))}</h2>
              <dl class="source-list">
                <div><dt>${esc(t('Syllabus basis', 'সিলেবাসের ভিত্তি'))}</dt><dd>${esc(meta.syllabusBasis || t('Not set', 'নির্ধারিত নয়'))}</dd></div>
                <div><dt>${esc(t('52nd circular', '৫২তম বিজ্ঞপ্তি'))}</dt><dd>${esc(meta.circularStatus || t('Not set', 'নির্ধারিত নয়'))}</dd></div>
                <div><dt>${esc(t('Content current through', 'কনটেন্ট হালনাগাদ'))}</dt><dd>${esc(meta.contentCurrentThrough || t('Not set', 'নির্ধারিত নয়'))}</dd></div>
                <div><dt>${esc(t('Data version', 'ডেটা সংস্করণ'))}</dt><dd>v${esc(String(dataVersion))} · ${esc(meta.deliveryStage || 'first-handoff')}</dd></div>
                <div><dt>${esc(t('Progress storage', 'অগ্রগতির সংরক্ষণ'))}</dt><dd>${esc(persistent ? t('Saved in this browser', 'এই ব্রাউজারে সংরক্ষিত') : t('This session only — export before closing', 'শুধু এই সেশনে — বন্ধ করার আগে এক্সপোর্ট করুন'))}</dd></div>
              </dl>
              <p class="field-note">${esc(t(
                `Personal study cockpit compiled from the official syllabus; not an official BPSC publication. Exam target currently: ${formatDay(summary.examDate, bn)}.`,
                `সরকারি সিলেবাস থেকে তৈরি ব্যক্তিগত স্টাডি ককপিট; এটি বিসিএস পিএসসি-র সরকারি প্রকাশনা নয়। বর্তমান পরীক্ষার লক্ষ্য: ${formatDay(summary.examDate, bn)}।`
              ))}</p>
              <p class="field-note"><a class="inline-link" href="#/glossary">${esc(t('Open the bilingual glossary →', 'দ্বিভাষিক শব্দকোষ খুলুন →'))}</a></p>
            </section>
          </div>
        </div>
      </div>`;
  };
})(window);
