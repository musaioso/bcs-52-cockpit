(function (root) {
  'use strict';

  const V = root.BCSViews = root.BCSViews || {};
  const Core = root.BCSCore;
  const esc = Core.escapeHtml;

  function formatDay(key) {
    try {
      const [year, month, day] = String(key).split('-').map(Number);
      return new Intl.DateTimeFormat(undefined, {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
      }).format(new Date(year, month - 1, day));
    } catch (_error) {
      return String(key || '');
    }
  }

  function phaseInfo(phase) {
    if (phase === 'final-sprint') {
      return {
        label: 'Final Sprint',
        copy: 'New cards are paused. Today uses rapid reviews and a mixed drill from cards you have already completed.'
      };
    }
    if (phase === 'reentry') {
      return {
        label: 'Re-entry',
        copy: 'The first seven active days rebuild momentum: two strength cards and one weaker-subject card each day when capacity allows. Then the normal priority queue takes over.'
      };
    }
    return {
      label: 'Normal study',
      copy: 'Today follows your priority queue: P0 then P1, P2 and P3 as capacity allows. Unfinished items simply roll into a fresh tomorrow.'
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
    const { content, summary, state } = ctx;
    const phase = phaseInfo(summary.phase);
    const finalSprint = summary.phase === 'final-sprint';
    const examNote = summary.daysToExam < 0
      ? 'The target date has passed; update it in Settings.'
      : `Target exam date: ${formatDay(summary.examDate)}`;

    let paceCopy;
    if (finalSprint) {
      paceCopy = 'New cards are not scheduled in the Final Sprint window. Today uses rapid reviews and a mixed drill from cards you have already completed.';
    } else if (summary.activeRemaining === 0) {
      paceCopy = 'There are no unstarted ready cards in the active pool right now. If you want more, open the Full Map.';
    } else if (summary.fits) {
      paceCopy = `At ${summary.capacity} card${summary.capacity === 1 ? '' : 's'} a day, the active plan needs about ${summary.requiredPerDay} new card${summary.requiredPerDay === 1 ? '' : 's'} a day. It fits before the buffer.`;
    } else {
      paceCopy = `Even after deferring lower bands, the active pool needs ${summary.requiredPerDay} new cards a day; normal capacity is ${summary.capacity}. Keep P0 first or add capacity in Settings. The Plan never raises today’s load to catch up.`;
    }

    const deferredChips = ['P0', 'P1', 'P2', 'P3']
      .filter((band) => summary.deferredByBand[band] > 0)
      .map((band) => `<span class="pill">${band} · ${summary.deferredByBand[band]}</span>`)
      .join('');

    let deferralCopy = '';
    if (finalSprint) {
      deferralCopy = `${summary.deferredTotal} unstarted ready card${summary.deferredTotal === 1 ? ' is' : 's are'} not scheduled during Final Sprint; they remain on the Full Map.`;
    } else if (summary.deferredTotal > 0) {
      deferralCopy = `At your current pace, ${summary.deferredTotal} lower-priority card${summary.deferredTotal === 1 ? ' is' : 's are'} on hold until capacity opens; they remain on the Full Map.`;
    } else {
      deferralCopy = 'Nothing is on hold right now; every active card fits before the buffer.';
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
              <p class="kicker">Readiness</p>
              <h2 id="plan-readiness-heading">Where your own work stands</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/readiness">Open Readiness Dashboard</a>
          </div>
          <p class="readiness-line">${bits.confidenceBadge(readiness.overall.confidence)}</p>
          ${bits.heatmapHtml(readiness, { compact: true })}
          <h3 id="plan-next-actions-heading" class="section-label">Next best actions</h3>
          ${bits.actionsHtml(readiness.actions, 'plan-next-actions-heading')}
        </section>`;
    }

    const meta = content.meta || {};
    const currentAffairsPanel = ctx.content && ctx.content.currentAffairs ? `
        <section class="panel plan-current-affairs-panel" aria-labelledby="plan-current-affairs-heading">
          <div class="lesson-head">
            <div>
              <p class="kicker">Current affairs &amp; circular watch</p>
              <h2 id="plan-current-affairs-heading">Verify before you rely on it</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/current-affairs">Open Current Affairs</a>
          </div>
          <p class="plan-copy">${esc(meta.circularStatus || 'Check the latest BPSC circular status before relying on any exam date.')} Verified monthly briefings carry source links, current-through labels and volatile flags.</p>
        </section>` : '';

    return `
      <div class="plan-view">
        <div class="view-heading">
          <p class="kicker">Plan</p>
          <h1 class="page-title">A pace you can actually keep.</h1>
          <p class="lede">The plan works from what you have finished, not from an ideal week. It never adds a backlog to Today; it adjusts what is active instead.</p>
        </div>

        <section class="panel plan-phase-panel">
          <div class="plan-phase-head">
            <div>
              <p class="kicker">Current phase</p>
              <h2>${esc(phase.label)}</h2>
            </div>
            <a class="btn btn-quiet btn-small" href="#/settings">Adjust plan in Settings</a>
          </div>
          <p class="plan-copy">${esc(phase.copy)}</p>
        </section>

        ${readinessPanel}

        <section class="plan-stats" aria-label="Plan at a glance">
          ${stat('Days to exam', summary.daysToExam <= 0 ? '0' : String(summary.daysToExam), examNote)}
          ${stat('Study days before buffer', String(summary.studyDaysLeft), `Buffer starts ${formatDay(summary.bufferStart)}`)}
          ${stat('Final Sprint buffer', `${summary.bufferDays} day${summary.bufferDays === 1 ? '' : 's'}`, 'Reserved for review and mixed practice')}
          ${stat('Ready cards done', `${summary.cardsDone} / ${summary.cardsReadyTotal}`, `${summary.cardsRemaining} remaining · ${summary.cardsInWriting} in writing`)}
          ${stat('Normal capacity', `${summary.capacity} card${summary.capacity === 1 ? '' : 's'} / day`, 'Daily completion ceiling on Today')}
          ${stat('Active new cards', finalSprint ? 'Paused' : String(summary.activeRemaining), finalSprint ? 'Final Sprint schedules reviews only' : 'P0 first; lower bands defer if needed')}
        </section>

        <section class="panel plan-pace-panel">
          <h2>Pace and priority</h2>
          <p class="plan-copy">${esc(paceCopy)}</p>
          <p class="plan-copy">${esc(deferralCopy)}</p>
          ${deferredChips && !finalSprint ? `<div class="meta-row plan-deferred">${deferredChips}</div>` : ''}
          <div class="plan-links">
            <a class="inline-link" href="#/map">Open the Full Map →</a>
            <a class="inline-link" href="#/current-affairs">Current Affairs + 52nd Circular Watch →</a>
            <a class="inline-link" href="#/settings">Change exam date, capacity or buffer →</a>
          </div>
        </section>

        ${currentAffairsPanel}

        <p class="plan-footnote">Study days are counted before the buffer, from today to the day before <strong>${esc(formatDay(summary.bufferStart))}</strong>. Capacity limits how much Today offers at once; you can always browse on the Full Map without turning it into a new backlog.</p>
      </div>`;
  };

  V.settings = function (ctx) {
    const { content, state, summary } = ctx;
    const meta = content.meta || {};
    const settings = state.settings;
    const persistent = Boolean(ctx.ui && ctx.ui.persistent);
    const dataVersion = meta.dataVersion || 1;
    const options = [];
    for (let value = 1; value <= 5; value++) {
      options.push(`<option value="${value}"${settings.normalCapacity === value ? ' selected' : ''}>${value} card${value === 1 ? '' : 's'} / day</option>`);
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
      : { configured: false, status: 'off', statusText: 'Off — progress is saved in this browser only.', link: '' };
    const syncLink = sync.configured ? (sync.link || '') : '';
    const syncPanel = `
      <section class="panel sync-panel" aria-labelledby="sync-heading">
        <h2 id="sync-heading">Automatic sync across devices</h2>
        <p class="plan-copy">Keep this browser and your other devices on the same progress automatically. Local progress stays first; changes merge when online.</p>
        <p class="sync-status" id="sync-status-line" data-role="sync-status">${esc(sync.statusText || '')}</p>
        ${sync.configured ? `
          <div class="field">
            <label for="sync-link">Sync link for your other devices</label>
            <input id="sync-link" class="sync-link-input" type="text" readonly value="${esc(syncLink)}" spellcheck="false" autocomplete="off">
            <small>Open this link on your other device once. It contains your private key, so keep it to yourself.</small>
          </div>
          <div class="backup-actions">
            <button type="button" class="btn btn-secondary" data-action="sync-copy">Copy sync link</button>
            <button type="button" class="btn btn-secondary" data-action="sync-now">Sync now</button>
            <button type="button" class="btn btn-quiet" data-action="sync-off">Turn off on this device</button>
          </div>` : `
          <div class="field">
            <label for="sync-connect-input">Already have a sync link from another device?</label>
            <input id="sync-connect-input" class="sync-link-input" type="text" placeholder="Paste the sync link or token here" spellcheck="false" autocomplete="off">
          </div>
          <div class="backup-actions">
            <button type="button" class="btn btn-secondary" data-action="sync-enable">Turn on automatic sync</button>
            <button type="button" class="btn btn-secondary" data-action="sync-connect">Connect with sync link</button>
          </div>
          <p class="field-note">Turn sync on here once, then open the sync link on your other device once, or paste that link here and press Connect. After that, progress syncs automatically.</p>`}
        <p class="field-note">Your progress is encrypted on this device before it is stored by the sync service. Without the sync link or a paired device it cannot be read.</p>
      </section>`;

    return `
      <div class="settings-view">
        <div class="view-heading">
          <p class="kicker">Settings</p>
          <h1 class="page-title">Make the cockpit fit your real week.</h1>
          <p class="lede">Change the date or daily ceiling whenever life changes. The plan recalculates; nothing is marked overdue.</p>
        </div>

        <div class="settings-grid">
          <form id="settings-form" class="panel settings-form" data-role="settings-form">
            <fieldset>
              <legend>Exam target</legend>
              <div class="field">
                <label for="examDate">Exam date</label>
                <input id="examDate" name="examDate" type="date" value="${esc(settings.examDate)}" required>
                <small>Default is 1 March 2027 until the official date is known.</small>
              </div>
              <div class="field">
                <label for="normalCapacity">Normal-day capacity</label>
                <select id="normalCapacity" name="normalCapacity">${options.join('')}</select>
                <small>Today stops offering cards after this many completions that day.</small>
              </div>
              <div class="field">
                <label for="bufferDays">Final Sprint buffer (days)</label>
                <input id="bufferDays" name="bufferDays" type="number" min="0" max="30" step="1" value="${esc(settings.bufferDays)}" required>
                <small>Reserved at the end for rapid review and mixed drills. 0 disables the buffer.</small>
              </div>
            </fieldset>

            <fieldset>
              <legend>Strength profile</legend>
              <p class="field-note">Used during re-entry to bring back rusty strengths while still touching a weaker subject each active day.</p>
              <div class="checkbox-grid">${tags}</div>
            </fieldset>

            <button class="btn btn-primary" type="submit">Save settings</button>
          </form>

          <div class="settings-side">
            <section class="panel backup-panel">
              <h2>Progress backup</h2>
              <p class="plan-copy">Progress lives in this browser only. Export a JSON backup before clearing browser data or moving to another device.</p>
              <div class="backup-actions">
                <button type="button" class="btn btn-secondary" data-action="export">Export progress</button>
                <label class="btn btn-quiet file-button" for="import-file">Import progress</label>
                <input id="import-file" class="sr-only" type="file" accept="application/json,.json">
              </div>
              <p class="field-note">Import replaces your current progress after a valid backup is read. Invalid files leave everything untouched.</p>
              <button type="button" class="btn btn-quiet btn-danger" data-action="reset">Reset progress</button>
            </section>

            ${syncPanel}

            <section class="panel source-card">
              <h2>Source and status</h2>
              <dl class="source-list">
                <div><dt>Syllabus basis</dt><dd>${esc(meta.syllabusBasis || 'Not set')}</dd></div>
                <div><dt>52nd circular</dt><dd>${esc(meta.circularStatus || 'Not set')}</dd></div>
                <div><dt>Content current through</dt><dd>${esc(meta.contentCurrentThrough || 'Not set')}</dd></div>
                <div><dt>Data version</dt><dd>v${esc(String(dataVersion))} · ${esc(meta.deliveryStage || 'first-handoff')}</dd></div>
                <div><dt>Progress storage</dt><dd>${persistent ? 'Saved in this browser' : 'This session only — export before closing'}</dd></div>
              </dl>
              <p class="field-note">Personal study cockpit compiled from the official syllabus; not an official BPSC publication. Exam target currently: ${esc(formatDay(summary.examDate))}.</p>
            </section>
          </div>
        </div>
      </div>`;
  };
})(window);
