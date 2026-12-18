# BCS 52 Cockpit

**One card at a time.** A local, offline study cockpit for the 52nd BCS Preliminary (March 2027 target): the full syllabus is on the map, but a normal day offers only one **15–20 minute card**.

## Open it

1. Open `index.html` by double-clicking it in File Explorer (Chrome or Edge).
2. No installation, server, login or internet connection is needed. Everything is in this folder.
3. Start the one card on Today. When you finish it, you are done for the day unless you choose “I have more in me”.

Progress is saved in this browser under `localStorage` key `bcs52-cockpit-v1`. Use **Settings → Export progress** for a backup, especially before clearing browser data or moving to another browser. **Import progress** restores a backup; an invalid file never changes your current progress. **Reset progress** asks for confirmation first.

## What is in the cockpit

- **Today** — one primary card, its time commitment, Done today / Last 7 days / Due reviews, and a hidden “more” list capped by your normal-day capacity. Completing capacity items finishes Today with a calm “Today is done” state; extra browsing is optional through the Full Map.
- **Card view** — Learn, How BCS asks it, a worked example whose four options you can actually pick, then reveal to see the correct answer, your choice and the explanation, plus a 60-second recall reveal and the two finish buttons.
- **Full Map** — all 10 subjects and all 237 planned cards. Priority order is the default; official order is one tap away. Search works in English and Bangla. Cards still being written are marked **In writing** and are not clickable.
- **Coverage** — every official preliminary syllabus line, with the cards mapped to it. This is how “nothing left out” stays auditable.
- **Pattern Lab** — question archetypes: how BCS asks it, the trap, worked examples, source labels and links back to the card. In-writing patterns are visible but do not open.
- **Plan** — exam countdown, phase, capacity, active cards, pace, deferrals, and the Final Sprint explanation. It never raises today’s load to catch up.
- **Settings** — exam date, normal-day capacity, buffer days, strength profile, export/import/reset, source and storage status.

## The rules that make it feel small

- Every new card is 15 or 20 minutes (all ready cards so far are 15 minutes).
- **Normal capacity** (default 3) is the daily ceiling for Today, counting due reviews, rapid reviews and a mixed drill as one item each.
- Re-entry lasts the first **seven active days**: at capacity 3, Today starts with two strength-tag cards and one non-strength P0/P1 card; then normal priority order takes over.
- Priority bands: **P0** secure first, **P1** core, **P2** coverage, **P3** spare-time. The Plan trims from P3 upward only when needed; P0 is never dropped while a lower band remains.
- The last **12 days** before the exam are the **Final Sprint**: no new cards by default. Today uses rapid reviews and an 8-question mixed drill from cards already completed. Cards touched today are not offered again that day.
- Missed days create no red overdue list. The queue is recalculated from actual progress.

## Current content status

- Delivery stage: **first-handoff** (start-now batch delivery).
- Full official matrix: **10 subjects, 237 planned cards, 103 official lines mapped**.
- Ready now: **237 cards** (56 strength, 94 non-strength) and **36 of 36 patterns**.
- In writing: **0 cards**; every planned card is ready. Complete-stage gate and final audit are next.
- Skeleton: placing a planned card at `ready:false` keeps it visible and unschedulable until its lesson, example, recall and pattern are written.

Syllabus source: **50th BCS Preliminary Syllabus (BPSC, 9 December 2025)**, saved at `docs/sources/50th-bcs-prelim-syllabus.pdf`. The 52nd general circular was not yet published as of 2026-12-19; check it when it appears. The 51st BCS is a doctors-only special exam and is excluded.

Content current through: **2026-12-19**. Current-affairs cards carry their own current-through dates and need a refresh before the exam.

## Content batches and authoring

Next batch to author:

```powershell
node scripts/next-batch.js --count 21
```

It prints `cardId | band | minutes | subject | title | patternId` for the next unready cards in band/rank order. All twelve batches are complete and no cards remain unready.

Conventions for later batches:

- Data lives in `data/subjects/<subject>.js` (classic-script wrapper, no build step). Planned cards carry `id, title, band, priorityRank, minutes, strengthTags, patternId, ready:false`.
- A ready card adds `why`, `learn` (3–6 short bullets, about 80–150 words), `example` (`q`, four `options`, `answer` index 0–3, `explanation`, `sourceType`, `sourceYear`) and `recall` (`prompt`, `answer`), and sets `ready:true`.
- A pattern becomes `ready:true` with `howAsked` and `trap` before any card using it becomes ready.
- `sourceType` is `actual-bcs`, `recalled-bcs` or `bcs-style`. Do not call a BCS-style question a past question. Record any newly reviewed source in `docs/research/question-corpus.md`; no frequency claims without a documented source.
- Keep existing IDs and `priorityRank` stable unless fixing an inventory error. Record refresh flags in `docs/content-progress.md`.
- Every new card is checked against the 15/20-minute budget and its answer key independently re-solved.

Full corpus target: **31 January 2027**, before the Final Sprint buffer begins.

## Checks for maintainers

```powershell
npm test
npm run validate
npm run validate:first
npm run validate:complete   # passes only when every planned card and pattern is ready
node scripts/next-batch.js --count 21
```

Requires Node 24 (no npm dependencies). Tests cover date/review arithmetic, priority and queue selection, plan deferral, hard content validation, storage fallbacks and first/complete gates.

## Known limits

- No full-length timed mock-test engine and no large scored question bank; Pattern Lab and mixed drills use the worked examples attached to cards.
- Current affairs are bounded by the stated content-through/cutoff date. Refresh them before the exam.
- The 52nd circular may change dates, marks or syllabus details; update the source and content map when it is published.
- Current-affairs and other dated facts need a pre-exam refresh; see `docs/content-progress.md` for the per-batch refresh flags.
- The cockpit is not an official BPSC publication. It is a personal study tool built from the public syllabus.
