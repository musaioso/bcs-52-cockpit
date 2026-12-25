# BCS 52 Cockpit

**One card at a time.** A local, offline study cockpit for the 52nd BCS Preliminary (March 2027 target): the full syllabus is on the map, but a normal day offers only one **15–20 minute card**.

## Open it

1. Open `index.html` by double-clicking it in File Explorer (Chrome or Edge).
2. No installation, server, login or internet connection is needed. Everything is in this folder. A hosted copy is also at https://is.gd/bcs52prep (https://musaioso.github.io/bcs-52-cockpit/), but the folder remains fully offline.
3. Start the one card on Today. When you finish it, you are done for the day unless you choose “I have more in me”.

Progress is saved in this browser under `localStorage` key `bcs52-cockpit-v1`. Use **Settings → Export progress** for a backup, especially before clearing browser data or moving to another browser. **Import progress** restores a backup; an invalid file never changes your current progress. **Reset progress** asks for confirmation first.

The **বাংলা / English** toggle in the header (also **Settings → Interface language**) switches the interface between the default English mode and **Bangla-first bilingual mode**. The preference is saved as `settings.displayLanguage` (`'en'` or `'bn-first'`) inside the version 3 state and syncs across devices when automatic sync is on. In Bangla-first mode navigation, headings, labels, buttons and feedback switch to reviewed Bangla while all card and lesson content keeps its original language; English remains one tap away.

### Automatic sync across devices (optional)

In **Settings**, choose **Turn on automatic sync**, copy the sync link, and open that link once on each other device (or paste the link into Settings on the other device and press **Connect with sync link**). After that, progress merges automatically whenever you are online: card completions, reviews, drills, settings changes and resets sync without export/import. Offline study still works and syncs when the connection returns.

- Progress is encrypted on the device with AES-GCM before upload and stored in a private claimed sync namespace; no plaintext progress or card names are sent.
- The sync link contains your private key. Keep it to yourself; anyone with it can read or change the synced progress. You can copy it again from any paired device.
- If the same card was studied on two devices while offline, the newer review state is kept and history is merged without duplicates. Submitted exam attempts merge by attempt ID (the 20 most recent are kept). Recall grades keep the newer `lastReviewedAt` per flashcard; bookmarks and notes merge by timestamp, removals/deletions travel as tombstones, and resetting progress clears pre-reset entries on every synced device.
- An exam in progress is saved only on this device so it can resume after a reload. Submitted results, the derived Mistake Book, Recall Gym progress, bookmarks and notes sync; they also appear on your other devices.
- Sync now writes encrypted payload version 3 (state version 3). It still reads version 1 and 2 payloads and backups cleanly. An old tab still running a version with payload v2 pauses syncing instead of overwriting newer data; reload that tab to update the app. The optional `settings.displayLanguage` field is additive inside v3 (payload version stays 3): v1/v2 backups and old v3 backups without it load as English, and a newer settings timestamp or deterministic merge tie-break settles the language between devices. A very old v3 tab that predates this field can drop it from settings when it merges; reload old tabs.
- **Turn off on this device** clears only that device's sync key; local progress stays and other devices keep syncing.
- Export/Import remains available as a manual backup and includes submitted exam attempts, recall grades, bookmarks and notes. State version 3 imports version 1 and 2 backups cleanly (their new blocks start empty). If the sync service is temporarily unavailable, local progress stays safe and the app retries automatically.

## What is in the cockpit

- **Today** — one primary card, its time commitment, Done today / Last 7 days / Due reviews, and a hidden “more” list capped by your normal-day capacity. Completing capacity items finishes Today with a calm “Today is done” state; extra browsing is optional through the Full Map. A separate **Optional · not counted in Today** Recall Gym block shows flashcard due counts and a link; it never changes capacity, counts or the Today queue.
- **Card view** — every one of the 237 cards uses the clustered 15-minute lesson format (Learning clusters with quick-check reveals, a multi-question Exam drill with selectable options and full explanations, and Final recall prompts); the legacy compact renderer remains only as a compatibility fallback. Serial rules stand out as numbered rule strips with per-step example words, an optional full-example callout and correct/incorrect contrast chips; prose points emphasise short lead-ins and tint quoted examples. Every ready card also has a **Bookmark** toggle and a personal **Note** editor (saved to state v3).
- **Recall Gym · Bookmarks · Notes** — `#/recall` (from More, the optional Today block or links on cards). Builds **1,659 curated flashcards** from the quick checks (948) and final recalls (711) already written inside the 237 cards. Decks: **Weak items** (cards marked needs another pass plus items graded Again), **Due now**, **Bookmarked cards** (checks/recalls from bookmarked cards), and **10 subject decks**. Rounds show up to 20 cards, hide the answer until **Show answer**, then grade **Again / Good / Easy**; Again requeues the card at the end of the round. Spaced repetition uses fixed boxes with intervals today, 1, 3, 7, 16 and 35 days; Again resets to box 0, records a lapse and schedules today. Recall rounds are optional and never count toward Today’s capacity. The same page lists bookmarked **cards**, **exam questions** (from exam review/Mistake Book) and **revision facts** (from Subject Command Centres), plus all personal notes with edit/delete and an add-note form for bookmarked items. Logic lives in `src/recall.js`; view in `src/views/recall.js`.
- **Full Map** — all 10 subjects and all 237 planned cards. Priority order is the default; official order is one tap away. Search works in English and Bangla. Cards marked **In writing** (none at completion) are not clickable.
- **Coverage** — every official preliminary syllabus line, with the cards mapped to it. This is how “nothing left out” stays auditable.
- **Pattern Lab** — question archetypes: how BCS asks it, the trap, worked examples, source labels and links back to the card. In-writing patterns are visible but do not open (none at completion).
- **Subject Command Centres + Rapid Revision Shelf** — one page for each of the 10 subjects (`#/subjects` from More or the Full Map). Each shows card progress, next card, subject-test score and overall accuracy, **readiness lines** (rule-based tier, exam accuracy with its sample size, pace vs the 36-second target, trend and review/drill counts, plus a subject-specific next best action), coverage lines, exam-bank count, patterns, all chapters/cards, and a **Rapid Revision Shelf** (4 groups, 20+ hand-written facts per subject, printable, each fact with a Bookmark toggle). Each centre also carries a reviewed **bilingual key note** (English + Bangla) and its key glossary terms, with a link to that subject's glossary section. Data lives in `data/subject-guides.js` and `data/bilingual.js`; the Map tab stays active on these routes. Mobile support includes the More-sheet link and print styles.
- **Bilingual glossary** — `#/glossary` (from More, the footer, Subject Command Centres and Full Map) lists **52 reviewed glossary terms** across all 10 subjects plus general exam terminology (Exam Hall = পরীক্ষা হল, Full Mock, Subject Test, Negative Marking, Mistake Book, Readiness Dashboard, etc.) and **10 per-subject key notes**, each shown in both English and Bangla with correct `lang` attributes. Search works in English or Bangla and the subject filter chips narrow the list. Data lives in `data/bilingual.js` and is checked by `validateContent`/`validate:complete`.
- **Readiness Dashboard** — `#/readiness` (from Plan, Exam Hall, Subject Command Centres or the More sheet; Plan tab stays active). A 10-subject **heatmap** built only from your own card progress, review checks/drills and exam attempts, with **accuracy, pace (seconds per answered question vs the 36-second exam pace) and attempt-to-attempt trend**, each beside its sample size. Small samples are labelled “Early signal” and fewer than two comparable attempts show “no trend yet”. Five transparent tiers (Not started, Needs attention, Started, Steady, Well practised) are explained on the page; there is no percentile, rank or forecast. It suggests **2–3 next best actions** (due reviews, open mistakes, weakest untested subject card, subject test, first custom paper or full mock) and never adds items to Today. Logic lives in `src/readiness.js`; the view is `src/views/readiness.js`. Plan embeds the compact heatmap + actions, Exam Hall shows the next-step strip, and Subject Command Centres show their own readiness lines + next action.
- **Exams (Exam Hall)** — a timed, offline exam engine built from a separate **200-question exam bank of compiled past-paper questions** (50th BCS 2026 and 47th BCS 2025 general preliminaries, mapped to the 50th blueprint, each with a concise hand-written explanation). Card lesson drills stay in their cards and are **never used as exam questions**. Includes **Full Mock 01** (200 questions, 120 minutes, official subject marks, 0.5 negative marking per wrong answer), **10 subject tests** at the official marks and exam pace, a **custom exam builder** (subjects and counts, 5–200 questions), a question palette, flagging, autosave and reload resume. Active exams live only on the current device under `localStorage` key `bcs52-cockpit-active-exam-v1`; the timer keeps running if you leave, and an expired exam auto-submits on the next check/reload. Exam questions carry the source label **Compiled past paper — 50th/47th BCS · BD3-NN #n (independent bd3schools compilation, not official BPSC)**; they are not presented as official BPSC papers.
- **Exam debrief & Mistake Book** — every submitted attempt gets a score, section breakdown, accuracy, time used, and a filterable review (all/wrong/skipped/flagged) with explanations and links back to source cards and Pattern Lab. Every review item and Mistake Book entry also has a **Bookmark** toggle and personal **Note** editor. A question shows its full review only when its content hash still matches the attempt; otherwise a frozen historical answer is shown. Wrong or skipped exam questions enter the **Mistake Book** and can be reattempted until a later attempt answers them correctly. Attempts are capped at the 20 most recent.
- **Plan** — exam countdown, phase, capacity, active cards, pace, deferrals, the Final Sprint explanation and an embedded **readiness heatmap + next best actions** with a link to the full Readiness Dashboard. It never raises today’s load to catch up.
- **Settings** — interface language (English or বাংলা-প্রথম দ্বিভাষিক), exam date, normal-day capacity, buffer days, strength profile, automatic encrypted progress sync across devices, export/import/reset, source and storage status.

### Mobile and typography

- On screens up to **760px** wide, primary navigation is a fixed **bottom tab bar** (Today, Exams, Map, Lab, Plan, More; More opens a bottom sheet with Readiness Dashboard, Recall Gym · Bookmarks · Notes, Subject Command Centres, Coverage and Settings). It has inline SVG icons, safe-area padding and no horizontal overflow down to 320px.
- Card/review screens replace the tab bar with a fixed bottom action bar (Back, Done — felt solid, Done — need another pass). The exam runner replaces it with a bottom exam bar (timer, progress, Flag, Previous, Palette, Next/Submit). Sheets use native `<dialog>` elements.
- Desktop keeps the six-link header navigation: Today, Exams, Full Map, Pattern Lab, Plan, Settings.
- English text uses bundled **Inter** (UI/body) and **Source Serif 4** (headings, question stems, lesson prose) as Latin-subset WOFF2 files under `assets/fonts/` with their SIL OFL licence files. Latin faces are Unicode-range-scoped so Bangla keeps the bundled Noto Serif Bengali. In Bangla-first mode the document `lang` becomes `bn`, Bangla UI containers/views carry `lang="bn"`, English lesson content keeps `lang="en"`, and the same bundled Noto Serif Bengali renders Bangla UI text offline. No font CDN or external request is used.

## The rules that make it feel small

- Every new card is 15 or 20 minutes (all ready cards so far are 15 minutes).
- **Normal capacity** (default 3) is the daily ceiling for Today, counting due reviews, rapid reviews and a mixed drill as one item each.
- Re-entry lasts the first **seven active days**: at capacity 3, Today starts with two strength-tag cards and one non-strength P0/P1 card; then normal priority order takes over.
- Priority bands: **P0** secure first, **P1** core, **P2** coverage, **P3** spare-time. The Plan trims from P3 upward only when needed; P0 is never dropped while a lower band remains.
- The last **12 days** before the exam are the **Final Sprint**: no new cards by default. Today uses rapid reviews and an 8-question mixed drill from cards already completed. Cards touched today are not offered again that day.
- Missed days create no red overdue list. The queue is recalculated from actual progress.

## Current content status

- Delivery stage: **complete** (full-corpus delivery; all 237 cards and 36 patterns ready).
- Full official matrix: **10 subjects, 237 planned cards, 103 official lines mapped**.
- Ready now: **237 cards** (56 strength, 94 non-strength) and **36 of 36 patterns**. All 237 cards are expanded into clustered 15-minute lessons.
- All Bangla text across the site — titles, body, examples, controls and notices — uses the bundled **Noto Serif Bengali** variable font, stored under `assets/fonts/` with its OFL licence so the cockpit stays fully offline. The face is scoped to Bengali Unicode ranges; Latin text uses the bundled **Inter** and **Source Serif 4** faces (also OFL, local).
- Exam bank (`data/exam-bank.js`): **200** compiled past-paper questions matching the 50th blueprint exactly (Bangla 30, English 30, Bangladesh 25, International 25, Geography 10, Science 15, ICT 15, Math 20, Mental 15, Ethics 15), selected only from questions that passed screening: no answer text repeated in the stem, no uniquely-longest correct option, no “all/none of the above”, no figure-dependent items, no known flawed keys. All 200 carry `sourceType: compiled-bcs`, a source URL and reference (e.g. `BD3-50 #3`). The 1,422 card drills remain in the 237 cards for lessons only; they are not part of the exam bank. An authored-question hook (`raw.questions`) remains for later waves.
- In writing: **0 cards**; every planned card and pattern is ready. Full-corpus audit passed 2026-12-19.
- Bilingual layer (`data/bilingual.js`, reviewed 2026-12-26): **52 glossary terms** (12 general + 4 for each of the 10 subjects) and **10 subject key notes**, all with non-empty reviewed English and Bangla text, Bangla-script checks and placeholder rejection enforced by the content validator.
- Skeleton: placing a planned card at `ready:false` keeps it visible and unschedulable until its lesson, example, recall and pattern are written (tested with synthetic fixtures).

Syllabus source: **50th BCS Preliminary Syllabus (BPSC, 9 December 2025)**, saved at `docs/sources/50th-bcs-prelim-syllabus.pdf`. The 52nd general circular was not yet published as of 2026-12-19; check it when it appears. The 51st BCS is a doctors-only special exam and is excluded.

Content current through: **2026-12-19**. Current-affairs cards carry their own current-through dates and need a refresh before the exam; refresh flags are recorded in `docs/content-progress.md`.

## Content batches and authoring

Check for any unready cards:

```powershell
node scripts/next-batch.js --count 21
```

It prints `cardId | band | minutes | subject | title | patternId` for the next unready cards in band/rank order. All twelve batches are complete; at the complete stage it reports `No unready cards remain.`

Conventions for later batches:

- Data lives in `data/subjects/<subject>.js` (classic-script wrapper, no build step). Planned cards carry `id, title, band, priorityRank, minutes, strengthTags, patternId, ready:false`.
- A ready card adds `why`, `learn` (3–6 short bullets, about 80–150 words), `example` (`q`, four `options`, `answer` index 0–3, `explanation`, `sourceType`, `sourceYear`) and `recall` (`prompt`, `answer`), and sets `ready:true`.
- A pattern becomes `ready:true` with `howAsked` and `trap` before any card using it becomes ready.
- `sourceType` is `actual-bcs`, `recalled-bcs` or `bcs-style`. Do not call a BCS-style question a past question. Record any newly reviewed source in `docs/research/question-corpus.md`; no frequency claims without a documented source.
- Keep existing IDs and `priorityRank` stable unless fixing an inventory error. Record refresh flags in `docs/content-progress.md`.
- Every new card is checked against the 15/20-minute budget and its answer key independently re-solved.

Full corpus delivered: **2026-12-19** (ahead of the 31 January 2027 target), with content current through 2026-12-19.

## Checks for maintainers

```powershell
npm test
npm run validate
npm run validate:first
npm run validate:complete   # passes only when every planned card and pattern is ready
node scripts/next-batch.js --count 21
```

Requires Node 24 (no npm dependencies). Tests cover date/review arithmetic, priority and queue selection, plan deferral, hard content validation, storage fallbacks, encrypted sync merge/transport, first/complete gates, the exam question bank, blueprints, deterministic unseen-first selection, scoring, active-exam lifecycle, state v3 export/import with v1/v2 migration, sync v3 merging/tombstones/encryption, Mistake Book derivation, the Readiness Dashboard (tiers, sample-size labels, accuracy/pace/trend, next best actions, honest-wording view and Plan/Exam/Subject integrations), the Recall Gym (1,659-card catalog, spaced-repetition schedule, weak/due/bookmarked/subject decks, round requeueing, bookmarks, notes, and card/subject/exam integrations), and the Plan 8 bilingual layer (reviewed glossary completeness for 10 subjects, placeholder/Bangla-script validation, displayLanguage sanitization/import, v1/v2/v3 backward compatibility, sync signature/settings merge/tie-break/encryption, rendered Bangla-first UI strings across Today/Plan/Exam Hall/Subject/Recall/Readiness/Settings/Glossary, original-language card content, honest source labels, bilingual subject key notes, glossary search/filter, and mobile/overflow CSS rules). Expected: **141 tests passing**. The content validator also fails if any subject's exam-question pool drops below its official marks quota, a test enforces the exam-bank quality screen, subject-guide tests require all 10 subjects to carry 4 revision groups with 20+ facts each, and bilingual validation requires a reviewed glossary term per subject (52 terms in the real data) plus complete Bangla+English key notes for all 10 subjects (`validate:complete` gates `bilingualSubjects === 10` and `bilingualTerms >= 10`).

## Known limits

- Wave 1 exams draw from the **200-question compiled past-paper bank** (50th/47th general BCS preliminaries, independent bd3schools compilation; not official BPSC papers). Because the bank exactly fills the blueprint, every full mock and subject test uses the same 200 items (order varies deterministically with attempt history); additional past-paper forms are the next bank expansion. Some items are dated (current affairs / office-holders) and carry a current-through note of 2026-12-22. Authored standalone questions and larger verified past-question archives are Wave 2; named topic/chapter test papers and topic filters in the custom builder also wait for Wave 2. Results show raw scores only - no percentile, rank or predicted score. The Readiness Dashboard tiers are transparent study-priority rules from your own practice record, not a pass forecast; accuracy, pace and trends stay hidden or marked “no trend yet” until the stated sample threshold is met.
- The Mistake Book covers **exam** misses only. Card-example and mixed-drill misses are not captured as question-level events yet.
- An active exam is device-local and not synced; only submitted attempts sync. An old open tab on a version that writes sync payload v2 pauses sync until reloaded (it will not overwrite v3 recall/bookmark/note or exam history).
- Recall Gym flashcards cover the clustered quick checks and final recalls only (1,659 cards); there is no free-text answer grading and no separate spaced-repetition tuning screen. Recall sessions live in memory for the open tab, so a reload returns to the deck intro while graded cards remain saved. Weak items come from cards marked “needs another pass” and cards graded Again; card-example and mixed-drill misses still do not feed them.
- Current affairs and other dated facts are bounded by the stated content-through/cutoff date (2026-12-19). Volatile cards are flagged for a pre-exam refresh in `docs/content-progress.md`; recheck them before the exam.
- The 52nd circular may change dates, marks or syllabus details; update the source and content map when it is published.
- Bangla-first mode translates interface navigation, headings, controls, feedback and readiness/recall derived labels; card and lesson content, official source facts (syllabus basis, circular status) and compiled past-paper labels keep their original language or an honest equivalent ("not official BPSC" / "বিসিএস পিএসসি-র সরকারি নয়"). No automated machine translation is used. A very old v3 tab that predates `settings.displayLanguage` can drop the language choice from settings when it merges; progress itself is unaffected — reload open tabs.
- Automatic sync is optional and uses a free third-party JSON store (MantleDB) only when turned on; offline use and default startup make no network requests. Keep the sync link private, and keep an exported backup before clearing browser data. If the sync service is unavailable, local progress remains safe and retries later.
- The cockpit is not an official BPSC publication. It is a personal study tool built from the public syllabus.
