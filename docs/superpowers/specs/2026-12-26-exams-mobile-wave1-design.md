# Wave 1 — Exam Hall, question-bank foundation, debrief, mobile bars and English type

Date: 2026-12-26
Status: Draft for approval
Basis: Approved 10-plan roadmap (brainstormed 2026-12-26) plus three site-wide requirements: mobile-friendly layout, bottom bars, better English fonts.

## 1. Intent and why

The cockpit already has the full syllabus map, 237 ready clustered cards with 1,422 drill questions, 36 patterns and encrypted sync. It has no exam engine, no scored exam history and no debrief. This wave turns those existing questions into an exam-ready study tool without losing its calm, offline-first character.

The user approved this sequence:

1. **Wave 1 (this design):** Exam Hall, the initial question-bank foundation, post-exam debrief and Mistake Book, plus a mobile-first shell and new English type.
2. **Wave 2:** finish the question-bank expansion, then Subject Command Centres, the Rapid Revision Shelf, and card/pattern enrichment.
3. **Wave 3:** Current Affairs + 52nd Circular Watch, Recall Gym/notes, and the Readiness Dashboard.
4. **Wave 4:** Bangla-first / bilingual mode.

This document fully designs **Wave 1 only**. Later waves need their own designs before they are built.

## 2. Goals

- Add an offline **Exam Hall** with a real exam runner, scoring and negative marking.
- Ship **Full Mock 01** (200 questions, 120 minutes), one subject test for each of the 10 subjects, and a custom exam builder by subject.
- Build the **question-bank foundation** that derives questions from existing card examples and drills, accepts additional authored questions, and can grow later without rework.
- Prove the question bank is usable in Wave 1: normalise the **1,422 existing drill questions**, with every subject pool far above its official marks count.
- Give every submitted exam a **debrief** with per-question review, section breakdown, time data and links back to source cards/patterns.
- Add a **Mistake Book** derived from exam misses, with one-tap reattempt of open mistakes.
- On mobile, make **primary navigation and primary actions live at the bottom** of the screen, within thumb reach, with no content hidden behind fixed bars.
- Replace the system-only English typography with **self-hosted English fonts** that work offline.
- Preserve: offline use, no build step, no login, calm Today, honest labels, export/import, encrypted sync, and existing progress.

## 3. Non-goals for Wave 1

- Authored standalone questions / verified past-paper archive, named topic/chapter test catalogue, and topic filtering in the custom builder. These wait for Wave 2; Wave 1 uses the existing 1,422 card drill questions.
- Subject Command Centres, reference sheets, card/pattern enrichment (Wave 2).
- Readiness analytics, score prediction, percentile, rank or weak-area adaptive exams (Wave 3+).
- Current affairs, 52nd-circular tracker, flashcards, bookmarks, personal notes (Wave 3).
- Bangla UI translation toggle (Wave 4). The new exam UI is English in Wave 1, like the current shell; Bangla content keeps its current fonts and rendering.
- Mistake capture from card examples or drills. Wave 1's Mistake Book covers **exam attempts only**; card/drill capture needs scored question events that those screens do not currently record.
- Pausing an exam, changing answers after submit, or editing a blueprint once an exam has started.
- A server, accounts, proctoring, ranking or cohort comparison.

## 4. Anti-goals

- Do not make Today heavier or auto-insert a full mock into the daily queue. Exams are opt-in from the Exams area.
- Do not call a BCS-style question an actual or recalled BCS question.
- Do not show invented percentiles, rankings or precise score predictions.
- Do not recreate the "behemoth" feeling: the Exams page offers one clear next test, not a wall of statistics.
- Do not let a fixed bar cover content, trap focus, or shrink the reading area below comfort.
- Do not depend on a CDN, Google Fonts, or internet access for fonts or new functionality.
- Do not use guilt, streak-loss language, red overdue counts, or "you failed" copy.

## 5. Constraints

- Classic browser scripts only; no bundler, no npm runtime dependencies. Content is plain JS loaded with `<script>` tags in `index.html`.
- Everything must work from `file://` in Chrome/Edge, offline.
- Existing browsers have state version 1 and sync envelope version 1. Migration must keep existing progress, and an old open tab must not silently wipe exam history from the synced copy (see 7.10).
- Existing progress, history, sync links, export/import and reset behaviour must keep working.
- The question pool is 1,422 card drill questions: Bangla 228, English 204, Bangladesh 192, International 132, Geography 90, Science 162, ICT 120, Math 144, Mental 78, Ethics 72. Every subject exceeds its official marks quota, and selection prefers unseen questions first.
- Full-mock quotas and durations derive from `data/meta.js`, so blueprints never duplicate a quota table. Current validation still pins the 50th-syllabus marks and 200-question/120-minute total (`FIXED_MARKS` + meta). If the 52nd circular changes the pattern, those pinned values and meta are updated together deliberately; no other blueprint definitions need editing.
- Wave 1 authors no new questions. All launch questions are the existing 1,422 card drill questions, tagged `bcs-style` in the corpus; the authored-question hook exists in the model/validator for later waves.

## 6. Approaches considered

### 6.1 Exam engine location

- **Extend the existing app (chosen).** Reuses Core, storage, sync, validation, shell and existing card/pattern links. One offline app, one export file, one sync key.
- **Separate exam page/app.** Cleaner isolation, but duplicates shell, sync, fonts and state, and splits progress across two stores. Rejected.

### 6.2 Question storage

- **Copy existing card examples into a new bank (rejected).** Two sources of truth drift; editing a card would not update its question.
- **Derive card questions + support a separate authored bank (chosen).** Cluster drills (and any legacy card examples) are normalised at runtime; `raw.questions`, if present, adds authored questions later. IDs are stable, so attempts and mistakes can reference both. This avoids duplicating 1,422 questions.

### 6.3 Mistake Book storage

- **Store a second mutable mistake list (rejected).** Duplicates exam data, needs extra sync merge rules, and goes stale.
- **Derive open/resolved mistakes from submitted attempts (chosen).** Attempts are immutable after submit. A question is open when its latest attempted outcome is wrong/unanswered and resolved when a later attempt answers it correctly. No extra synced mistake state.

### 6.4 Mobile navigation and actions

- **Hamburger menu or top tabs (rejected).** Top reach is hard on a phone, and a hamburger hides the main areas.
- **Bottom tab bar + contextual bottom action bars (chosen).** Matches the user's request. The current mobile nav is already fixed at the bottom at `<=760px`; this design formalises it into an icon tab bar with a More sheet, and moves primary card/exam actions into bottom bars too.
- **Floating action button (rejected).** Obscures content, ambiguous for multiple actions, and less discoverable.

### 6.5 English fonts

- **Keep system fonts / tweak sizes (rejected).** The reported problem is the type itself, and Windows falls back to Segoe UI/Palatino.
- **Load Google Fonts from a CDN (rejected).** Breaks offline use and makes external requests.
- **Bundle open-source fonts locally (chosen).** Use **Inter** for UI and body sans, and **Source Serif 4** for headings, question stems and English lesson prose. Both are SIL OFL, self-hosted as Latin-subset WOFF2 with their licence files. Keep the system stack as fallback. Bangla continues to use Noto Sans/Serif Bengali.

## 7. Detailed design

### 7.1 Navigation and routes

Desktop keeps a header nav with: **Today, Exams, Full Map, Pattern Lab, Plan, Settings** (Coverage stays reachable from Full Map).

Mobile uses a fixed bottom tab bar with six icon+label tabs: **Today, Exams, Map, Lab, Plan, More**. Short labels are deliberate for 320–390px width. "More" opens a bottom sheet containing **Coverage** and **Settings**; the sheet closes on Escape, backdrop tap or Close, traps focus while open, and returns focus to More. The More tab is marked active on Coverage/Settings routes.

New routes:

| Route | Purpose |
|---|---|
| `#/exams` | Exam Hall catalogue, resume banner, recent attempts, Mistake Book entry |
| `#/exams/brief/<blueprintId>` | Rules and section breakdown for a fixed exam, with Start |
| `#/exams/custom` | Custom exam builder |
| `#/exams/take` | Active exam runner (no active exam -> friendly Exams message) |
| `#/exams/result/<attemptId>` | Result and debrief; optional `filter=` and `subject=` query params |
| `#/exams/mistakes` | Mistake Book and reattempt entry |

Blueprint IDs: `full-01` for Full Mock 01, and `subject-<subjectId>` for each subject test. Active exam/result routes highlight the Exams tab. Card and review routes keep Today active as now.

### 7.2 Mobile shell and bottom bars

Breakpoint stays `max-width: 760px`.

- **Header:** on mobile, the header shows the brand only; no navigation links and no top action bar. It may be hidden during an active exam.
- **Tab bar:** fixed to the bottom, full width, translucent paper background, 1px top border, `env(safe-area-inset-bottom)` padding, icons (inline SVG, no icon font) above labels. Each tab is at least 48px tall and at least 44px wide, with visible focus style and `aria-current="page"` on the active tab.
- **Content clearance:** `.site-main` and footer get bottom padding covering the tab bar height plus safe area plus breathing room, so the last line/button is never hidden.
- **One bar at a time in focused flows:** during a card/review and during an active exam, the global tab bar is hidden and replaced by a contextual bottom action bar.
  - **Card/review bar:** Back, "Done — felt solid", "Done — need another pass". The existing finish controls move into this bar on mobile rather than being duplicated; reveal/answer buttons remain inline with the lesson.
  - **Exam bar (mobile):** inert text is not a bar. The bottom bar has two compact rows: top row shows timer (`tabular-nums`), `Q 14 / 200`, and Flag toggle; bottom row has Previous, Palette, and primary Next (becomes Submit on the last question). The Palette opens a bottom sheet with the question grid, status legend, "Submit exam" and "Close". Submit always asks for confirmation showing unanswered and flagged counts.
- **Result/debrief:** tab bar remains (Exams active); primary actions (Review answers, Reattempt incorrect) appear at the top of the result and inline, not in a separate fixed bar.
- **Desktop:** tab bar is replaced by the existing header nav; card/exam controls stay inline/desktop layouts. No fixed bottom bars on desktop except the existing responsive structure.
- Use `100dvh`/safe-area-aware sizing for exam sheets. Avoid hover-only affordances. Never rely on `title` alone.

### 7.3 English typography

- Bundle `Inter` (variable, Latin subset) and `Source Serif 4` (variable, Latin subset) as WOFF2 under `assets/fonts/`, with their OFL licence files. No external requests at runtime.
- `--sans: "Inter", "Segoe UI", "Noto Serif Bengali", ...` and `--serif: "Source Serif 4", "Iowan Old Style", ..., "Noto Serif Bengali", serif`. The existing guard that forced every stack to start with Noto Serif Bengali is updated: English-first stacks lead with Inter/Source Serif 4; Bangla-specific `--bangla`/`--bangla-title`, `[lang="bn"]`/`.bn` rules, and the Bengali unicode-range face keep Noto Serif Bengali for Bangla.
- Use Inter for UI, body, labels, buttons, navigation, tables and numerical data. Use Source Serif 4 for English headings, card/lesson prose, question stems and large result numbers. `.brand-mark` and numeric exam/score displays use tabular numerals where alignment matters.
- Keep Bangla-specific selectors and the Noto Bangla fonts unchanged; Bangla text inside English pages falls back to Noto via the stack.
- Define a small type scale rather than one-off sizes: base body `16px/1.6` mobile (desktop slightly larger where already used), question stems `1.12–1.22rem` serif, h1/h2 serif, UI labels Inter 600. Avoid faux bold; use loaded variable weights.
- `font-display: swap`; verify fonts actually load from local files and that offline requests stay zero. Font files come from official font releases and are recorded with licence.

### 7.4 Question model and bank

A **question** is a four-option MCQ with a stable ID. There are two sources:

1. **Card-derived questions** (no duplication):
   - legacy card `example` -> ID `card:<cardId>:example`.
   - clustered card `drill[i]` -> ID `card:<cardId>:drill:<i+1>`.
   - inherits subject/topic/card/pattern mapping and source labels from the card/question.
2. **Authored bank questions** (hook only in Wave 1; no authored files ship): if `raw.questions` is present (tests/future waves), they are validated and merged. IDs use `bank-<subject>-<zero-padded-number>`; future waves may add `data/questions/<subject>.js` scripts.

Normalised question shape:

```
{
  id, subjectId, topicId, chapterId,
  cardId: string|null, patternId: string|null,
  q, options: [4 strings], answer: 0..3, explanation,
  sourceType: 'actual-bcs'|'recalled-bcs'|'bcs-style',
  sourceYear: string, currentThrough: string,
  origin: 'card-example'|'card-drill'|'bank'
}
```

Authored question record fields: `id, subjectId, topicId, cardId?, patternId?, q, options, answer, explanation, sourceType, sourceYear, currentThrough?`.

Validation rules:

- Existing card validation stays. Additional questions must have a unique ID, valid subject, existing topic, optional existing card/pattern in the same subject, four non-empty distinct options, valid answer index and non-empty explanation.
- `actual-bcs`/`recalled-bcs` must carry a non-empty `sourceYear`; `bcs-style` must not claim a year. No invented frequency/year claims.
- Reject duplicate ID collisions across card-derived and bank questions, and reject an exact duplicate of stem + options.
- If `cardId` or `patternId` is present, it must match the question's subject (and card's pattern when both present).

Core exposes a question bank/index built from content (for example `getQuestionBank(content)` and `getQuestion(content, id)`), with counts per subject. The bank does not make cards "ready"; all 237 cards stay as they are.

### 7.5 Exam blueprints and assembly

Blueprints are derived from `meta.marks` and `meta.format` (questions 200, minutes 120, `negativePerWrong` 0.5). `secondsPerQuestion` = `minutes * 60 / questions` = 36 seconds. No hand-maintained duplicate quota table.

- **Full Mock 01** (`full-01`, kind `full`): one section per subject, quota = that subject's marks; 200 questions, 7200 seconds. Fails validation if meta marks do not sum to totalMarks/total questions or any subject pool cannot meet quota.
- **Subject tests** (`subject-<subjectId>`, kind `subject`): one section, quota = subject marks; duration = `Math.max(1, Math.round(marks × secondsPerQuestion))` seconds, where `secondsPerQuestion = minutes × 60 / questions` (36 s now; all current marks give whole minutes: 18, 18, 15, 15, 6, 9, 9, 12, 9, 9).
- **Custom** (`custom`, kind `custom`): built in `#/exams/custom`. The user selects subjects and a question count per selected subject (0 = excluded); total must be 5–200 and no count may exceed the subject's available pool. Default duration = `ceil(total × 36 / 60)` minutes, editable from 1–120 minutes. No topic filter in Wave 1.
- **Mistake reattempt** (`mistake`, kind `mistake`): explicit list of mistaken question IDs (see 7.9), grouped into one section per subject; same runner and scoring, duration = `max(1, ceil(count × 36 / 60))` minutes.

Assembly rules for full, subject and custom exams:

- Filter pool by section subject(s), exclude nothing for source type, mark `seen` for any question ID present in any stored attempt answer.
- Prefer unseen questions first, then least-used, then deterministic tie-break. Spread selections across topics/cards by round-robin over topic groups and, within a topic, over cards, so one topic/card does not dominate a section. The tie-break seed includes the blueprint ID and question ID; selection is deterministic for a given bank, attempt history and blueprint.
- Snapshot the selected question IDs, section titles/counts and rule values at start. Later bank additions/edits never change a started or submitted exam.
- On start, the full question content for the snapshot is stored in the local active-exam record (see 7.10) so in-progress scoring cannot change if the bank is edited.

The catalogue offers exactly: Full Mock 01, 10 subject tests, Custom exam, and Resume exam when an active exam exists. Named topic/chapter tests wait for Wave 2.

### 7.6 Exam runner lifecycle

**Start / brief.** `#/exams/brief/<id>` shows title, question count, time, section table (subject, questions, marks), negative marking (0.5 per wrong; unanswered 0), autosave/resume note, timer note ("the clock keeps running if you leave"), and Start exam. Starting when a local active exam exists opens a confirmation with Resume, Discard and start new, Cancel. Starting creates the active exam and routes to `#/exams/take`.

**During the exam.**

- One question at a time with four selectable options (buttons/radios with pressed state; keyboard accessible). Selection can change or be cleared. Flag/unflag. Previous/Next; jump via the palette. Submit from the palette or last question.
- Timer counts down from the snapshot duration. **No pause.** Closing/navigating away does not stop the clock. Remaining time is computed from the stored deadline, not from elapsed interval ticks. If the deadline has passed, the exam auto-submits on the next periodic tick, visibility return, reload, app init or route render — whichever notices first. `submittedAt` is the actual notice time, `autoSubmitted` is true, and `timeUsedSec` is capped at the snapshot duration. An expired active exam is therefore never resumable; on app init/render it is finalised and removed, with a calm notice.
- Autosave active-exam changes after every answer, flag, navigation, palette jump, and at least every few seconds for time; writing a small local record is cheap. `beforeunload` is not required for correctness.
- Leaving via nav/hash keeps the active exam; Exams shows Resume with remaining time. Only one active exam exists at a time.
- Submit asks for confirmation with answered/unanswered/flagged counts. Nothing is recorded on cancel. On confirm or timer expiry, submission is idempotent: the attempt is appended to state, active exam removed, state persisted, and result route shown. Auto-submit uses currently saved answers, marks `autoSubmitted: true`, and scores normally.
- A stale/invalid active exam record is discarded with a calm notice ("That saved exam could not be resumed. Nothing was recorded."). A valid active exam referencing missing question content in its frozen snapshot is also invalid.

**Time per question.** Accumulate visible seconds for the current question while the runner is active (tab visible), capped at time spent in the exam. Debrief shows approximate time per question; do not claim millisecond precision.

### 7.7 Scoring

For the whole attempt and each section:

- `correct` = selected equals correct answer.
- `wrong` = selected present and not correct.
- `unanswered` = no selection.
- `score = correct − negativePerWrong × wrong` (can be negative; show as computed, e.g. `−0.5`).
- `maxScore = total questions`. Unanswered contributes 0.
- `accuracy` = `correct / (correct + wrong)`, or `null` when nothing was answered; display `—`.
- `timeUsedSec = min(floor((submittedAt − startedAt)/1000), durationSec)`.
- Store the computed score in the attempt. Never recompute historical scores from a later question bank.

Full Mock 01 max = 200. Subject test max = that subject's marks. Custom max = total custom questions. Fractional scores use one decimal where needed.

### 7.8 Result and debrief

`#/exams/result/<attemptId>` (unknown ID -> friendly not-found with Exams link).

- **Summary:** title, date, score `x / max`, correct/wrong/unanswered, accuracy, time used, auto-submitted note if applicable. Buttons: Review answers (scroll/anchor to review), **Reattempt incorrect** (this attempt's wrong + unanswered questions, still present in the bank, grouped by subject), **Retake exam** (fixed blueprints re-select fresh questions from the same blueprint; custom retakes with the same subject counts and duration but a fresh selection; mistake retakes use the Mistake Book flow), Back to Exams. `retryOf` is this attempt's ID for "Reattempt incorrect". A link to the Mistake Book is always available.
- **Section table:** subject, score, correct/wrong/unanswered, accuracy, maybe pace (time per question).
- **Question review:** server-free client-side filter bar (All, Wrong, Skipped, Flagged; subject filter for full mock) using query params where useful. Each question shows number, subject/topic, flagged marker, your answer vs correct answer, explanation, frozen outcome, source label, link to source card and Pattern Lab pattern when the current question still exists/links, and time spent.
- **Content hash and frozen fallback:** at submit, each answer stores `questionHash` (a stable hash of stem + options + correct answer), `selectedText` and `correctText`. Debrief compares the current question's hash with the stored hash. If it exists and matches, show the current full question, options, explanation and source links with the frozen outcome. If it is missing **or has changed**, show a frozen historical summary (your answer, correct answer at the time, outcome) with a short note that the question has changed since the attempt; do not mix current options/answer with historical outcomes. No attempt is mutated; score never changes.
- Empty/no-answer states are clear; there are no confetti/streak mechanics.

### 7.9 Mistake Book and reattempt

`#/exams/mistakes` derives entries from stored attempts (up to 20 retained, see 7.10):

- For each question ID in any attempt, find the latest attempt answer. **Open** if that latest outcome is wrong or unanswered; **Resolved** if correct. Show subject, topic, occurrences (times missed), last attempt date, and an expandable reference to the latest attempt's question review.
- Group open mistakes by subject; counts per subject; empty state "No open mistakes yet. Miss a question in an exam and it will wait here."
- **Reattempt open mistakes** creates a `mistake` exam with all open question IDs, **grouped by subject in official subject order** (one section per subject; no mixed-subject section, so the attempt `sections` model and per-section results stay exact). Order within a section is deterministic by question ID. Default time `max(1, ceil(count × 36 / 60))` minutes. When submitted, the new attempt is stored and those questions become resolved if answered correctly; any still wrong remain open. Attempt stores `retryOf`: the source attempt ID for a single-result "Reattempt incorrect"; `null` for an all-open mistake retake spanning several attempts.
- **Reattempt incorrect from a result** uses that attempt's wrong/unanswered question IDs (not all open mistakes), grouped by subject, skipping IDs no longer in the bank; `retryOf` is that attempt's ID. If none remain, the action is disabled.
- If the bank no longer contains a question ID needed for a reattempt, that entry is shown as unavailable and skipped from the reattempt; others still run. If none are available, disable reattempt with an explanation.
- Wave 1 Mistake Book is exam-only. Deferred: card/drill misses.

### 7.10 State, storage, export/import, sync and reset

**App state version 2.** `createInitialState` returns `version: 2` with existing `settings`, `progress`, `history`, plus `examAttempts: []`. Sanitising accepts version 1 (migrates with empty exam attempts) or version 2. Existing v1 localStorage migrates on load.

Attempt shape (validated and sanitised strictly):

```
{
  id, blueprintId, kind: 'full'|'subject'|'custom'|'mistake',
  title, retryOf: string|null,
  startedAt, submittedAt, durationSec, timeUsedSec, autoSubmitted,
  negativePerWrong: 0.5,
  sections: [{ subjectId, title, questionIds: [...] }],
  answers: [{
    questionId, selected: number|null,
    outcome: 'correct'|'wrong'|'unanswered',
    flagged: boolean, timeSec: number,
    selectedText: string, correctText: string,
    questionHash: string
  }],
  result: {
    total, correct, wrong, unanswered, score, maxScore, accuracy: number|null,
    sections: [{ subjectId, correct, wrong, unanswered, score, maxScore }]
  }
}
```

- `questionIds` across sections are unique within an attempt; answers align one-to-one with them in order. Attempt IDs are unique. Unknown/extra fields are dropped on sanitise; malformed attempt entries are rejected by import-state validation (the file is invalid; state unchanged) and skipped during tolerant sanitise/merge.
- `sections` snapshot is the order shown; full/subject/custom/mistake all use it. Custom sections carry the subjects selected and counts.
- **Retention:** keep the 20 most recent submitted attempts by `submittedAt` (tie-break ID). On append/merge, drop older attempts and recompute the derived Mistake Book. Export/import/sync carry the retained attempts.

**Active exam (local only).** Stored under a separate localStorage key (e.g. `bcs52-cockpit-active-exam-v1`), using the existing storage backend/fallback pattern. Includes the frozen full question snapshot, selected answers, flags, time per question, current index, `startedAt`, `deadlineAt`, and snapshot metadata. It is NOT in `state`, NOT exported, NOT synced, and NOT merged. On submit it becomes an attempt; on reset it is deleted. If storage is unavailable, the exam works in memory for the session with the existing "progress lasts only for this session" warning behaviour.

**Export / Import.** Export writes version 2 JSON (includes `examAttempts: []` default), keeps the filename pattern. Import accepts version 1 (migrates, empty attempts) and version 2. `stateShapeError` validates every attempt/answer/result structurally and rejects malformed v2 files without touching current state. Existing invalid-file protections stay.

**Sync / merge.** Encrypted sync payload version bumps to 2 to protect exam history from old open tabs:

- New client decrypts existing payload `v: 1` (old state v1) and payload `v: 2`; writes `v: 2` after a successful merge when any state/version change is needed. Old clients reject payload v2 as unsupported, so they stop pushing instead of overwriting exam attempts; once they reload they get the new app.
- Config token format/namespace stays compatible; existing sync links keep working.
- `canonicalState`/`stateSignature` include exam attempts. Merge: existing settings/progress/history rules unchanged; union attempts by ID (if duplicate ID, keep the attempt with the later `submittedAt`, then deterministic JSON tie-break); drop attempts with `submittedAt <= resetAt`; sort by `submittedAt` then ID; keep newest 20. `resetAt` semantics extend to attempts. Active exam never syncs.
- Remote state version 1 is sanitised to version 2 with empty attempts during merge.

**Reset.** Existing Settings reset still asks confirmation; confirmation copy now mentions "progress, exam history and settings". It clears state (v2 fresh), active exam key and sync config/reset as currently implemented.

### 7.11 Validation, content and authoring

- Extend `Core.validateContent` with authored-question and blueprint-availability checks; validation stats include question-bank counts per subject and per question origin.
- No new question authoring ships in Wave 1. The corpus already provides 1,422 drill questions (Bangla 228, English 204, Bangladesh 192, International 132, Geography 90, Science 162, ICT 120, Math 144, Mental 78, Ethics 72); every subject pool exceeds its official marks count, so Full Mock 01 and all 10 subject tests can be filled with unseen questions.
- Wave 1 bank gate: exactly the 1,422 existing card drill questions (or the current card-derived total if the corpus changes) normalise with zero validation errors; no subject pool is below its marks quota. The authored-question hook is exercised with test fixtures only.
- Any later authored question follows the existing quality rules: four options, one correct answer, explanation naming the trap, answer index independently re-solved, honest source label, current-through note when volatile.

### 7.12 Accessibility and error states

- Bottom tab bar uses `<nav aria-label="Main">`, links with `aria-current`; icons `aria-hidden`; labels visible. Sheet is an accessible dialog (role dialog, aria-modal, focus moved in, Escape closes, focus returns to trigger). Background scroll may lock while the sheet is open.
- Exam options are keyboard-operable with visible selected state; palette buttons have accessible names including status ("Question 14, answered, flagged"). Timer is not announced every second. Submit confirmation is accessible.
- Focus remains visible; colour is never the only status cue (wrong/correct/skipped use text + shape/icon). New controls meet 44px touch target where practical and keep AA contrast.
- Error states: unknown blueprint, unknown attempt, no active exam, corrupt active exam, expired active exam, insufficient pool, storage failure, invalid import — all get calm plain-language messages and a way back.
- Empty states: no attempts yet, no mistakes, no selected custom subjects.

## 8. Content and copy calls

- UI labels: **Exam Hall**, **Full Mock 01**, **Subject tests**, **Custom exam**, **Start exam**, **Resume exam**, **Submit exam**, **Review answers**, **Reattempt incorrect**, **Mistake Book**, **Open mistakes**, **Resolved**.
- Timer display `HH:MM:SS` for full mocks and `MM:SS` under an hour; use tabular numerals.
- Copy reinforces the existing tone: no "fail", no streak shaming; "Unanswered questions score 0; each wrong answer costs 0.5."
- Result headline formats: `132.5 / 200` with negative scores shown as e.g. `−0.5 / 200`.

## 9. Verification required

Unit tests (`node --test`) for:

- Question normalisation: IDs, counts (1,422 card drill questions), source/mapping validation, duplicate rejection, and invalid authored-bank entries (fixtures).
- Blueprints: full mock sections/quotas = 200 Q/7200 s; 10 subject tests with correct count/duration; custom validation; availability failure when a pool is too small; meta changes propagate.
- Selection: deterministic, fills quota, prefers unseen, spreads across topics/cards, no duplicate question IDs.
- Scoring: all correct, all wrong (negative), mix with unanswered, accuracy null when zero answered, section totals, one-decimal display; score not recomputed after bank change.
- Runner logic: start/autosave/resume, expiry auto-submit, submit idempotence, active exam discarded when corrupt, attempt capped at 20, latest-first retention, active exam never exported/merged.
- Mistake Book derivation: open/resolved after reattempt, unavailable questions skipped, reattempt snapshot.
- State: v1 -> v2 migration; export/import v2 round trip; v1 import; malformed v2 rejection without state change; reset clears attempts + active exam; sanitize strictness.
- Sync: merge attempts union/dedupe/cap/reset filtering; v1 payload decrypt/upgrade; v2 canonical encryption; old-format compatibility helpers.

Existing tests must stay green, and `npm run validate:complete` must still pass with the new bank checks.

Browser checks (headless Chrome/CDP, real `file://` path, offline):

- Mobile at 390×844 and 320×568: bottom tab bar with six tabs + More sheet (Coverage/Settings); no top nav; active states; target sizes; no horizontal overflow; content/footer not hidden behind bar; safe-area padding; keyboard/Escape behavior for the sheet. Desktop keeps the top nav.
- Card/review mobile: contextual bottom bar replaces the tab bar, finish controls work, inline reveals unchanged. Exam mobile bar: timer/progress/flag/prev/palette/next; palette sheet and submit warning; no tab bar during exam; page content not covered.
- Exam flow: start Full Mock 01 and a subject test; select/clear/flag/jump; reload resumes with time remaining; navigating away keeps Resume; expiry auto-submits; confirmation cancel records nothing; confirm creates result; score and section table match expected; review filters; links to card/pattern work; Mistake Book shows misses and reattempt resolves them; old invalid import still rejected.
- Fonts: Inter and Source Serif 4 load from local files (`document.fonts.check`), headings/questions visibly use them, Bangla cards unchanged, zero external network requests and no console errors.
- Accessibility smoke: tab order, aria-current, dialog focus return, no color-only feedback.

## 10. Rollout and follow-on work

Wave 1 ships as one coherent release behind no feature flag (static offline app, versioned state migrates on load). Its completion requires tests, validation and browser checks above, plus README/ledger notes and updated known limits ("Exams exists; bank is 1,422 card drill questions; authored/PYQ questions and topic test catalogue are later waves; card/drill mistakes not in Mistake Book yet").

Follow-on waves (each needs its own design before build):

- **Wave 2:** Authored standalone questions / verified past-question archive and topic-level quota checks, then named topic/chapter tests and custom topic filters; Subject Command Centres (Plan 5); Rapid Revision Shelf (Plan 6); Card & Pattern Enrichment (Plan 7). Authored questions plug into this wave's `raw.questions` hook.
- **Wave 3:** Current Affairs + 52nd Circular Watch (Plan 9), Recall Gym/notes/bookmarks (Plan 10), Readiness Dashboard (Plan 4, built on stored exam attempts + study history); extend Mistake Book to card/drill misses if scored events are added.
- **Wave 4:** Bangla-first / bilingual mode (Plan 8), including translating the new exam UI and content review.

## 11. Left to the builder

- Exact file/function names, module boundaries, CSS class names and DOM structure consistent with the existing codebase (e.g. `src/views/exam.js` vs additions to existing view files, helper layout in `src/core.js`).
- Precise focus-trap implementation and SVG icon set, as long as the accessible dialog/bar behaviour above holds.
- Exact wording of microcopy not fixed in section 8, and visual polish within the existing warm paper/teal design language.
- Test file organisation and fixture helpers; CDP script structure.
- Order of implementation slices (suggested: question bank + validation -> blueprints/scoring/attempt state -> runner -> result/mistakes -> mobile shell/bars -> fonts -> browser QA).
- Font file acquisition details (official release, Latin subset, weights) and fallback metrics tuning, while keeping the chosen families and offline requirement.
