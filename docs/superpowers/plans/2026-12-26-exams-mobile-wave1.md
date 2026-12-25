# Wave 1 — Exams, Mobile Bars and English Type Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship the offline Exam Hall (Full Mock 01, 10 subject tests, custom exam), a 330-question bank foundation, debrief + Mistake Book, mobile bottom navigation/action bars, and bundled English fonts.

**Architecture:** Add a pure `src/exam-core.js` (UMD, no dependencies) for question-bank normalisation, blueprints, selection, active-exam snapshots, scoring, attempt validation, retakes and Mistake Book derivation. `src/core.js` depends on it for state v2 and content validation. `src/views/exam.js` renders exam routes; `src/app.js` owns the local active-exam key, runner timer/autosave and actions. `src/sync.js` merges attempts and uses encrypted payload v2. CSS handles bottom bars and typography. Authored gap-fill questions live in `data/questions/<subject>.js`.

**Tech Stack:** Classic browser JS (no build step), Node 24 `node:test`, HTML/CSS, self-hosted WOFF2 fonts, headless Chrome/CDP for browser checks.

**Spec:** `docs/superpowers/specs/2026-12-26-exams-mobile-wave1-design.md`

## Global Constraints

- Offline first: no CDN, no external font/icon requests, works from `file://`.
- State version 2; existing v1 progress exports/localStorage/sync links must migrate without loss.
- Sync encrypted payload writes v2; new client reads v1 and v2; active exam is local-only (not exported/synced).
- Attempts capped at 20 most recent, sorted `submittedAt` then ID; derived Mistake Book only.
- Banned copy: fake percentiles, invented frequency/year claims, "fail"/streak shaming. New questions are `bcs-style` unless a verified source is added.
- Blueprints derive quotas/durations from `meta.marks`/`meta.format`; validation still pins current syllabus marks and 200 Q/120 min.
- Wave 1 bank gate: at least 330 usable questions; each subject pool >= its official marks. Add International +3, Mental +2, Ethics +3.
- Mobile breakpoint 760px; bottom tab bar replaces top nav; focused flows replace tab bar with one bottom action bar; safe-area padding; no content hidden.
- Fonts: self-hosted Inter (UI/body) + Source Serif 4 (English headings/question stems/lesson prose) WOFF2, OFL licences; Bangla Noto fonts unchanged.
- No new runtime npm dependencies.

## Review Focus

- An expired active exam loaded on a non-exam route must auto-submit once, persist an attempt, clear the active key, and never be resumable.
- Importing a v2 file with a malformed attempt must reject the whole file and leave current state untouched.
- Debrief must never mix current options/correct answer with a historical outcome when the question content hash changed or the question is missing.
- Selection must never duplicate a question within an exam, and must fail cleanly when a subject pool is below quota.
- A fixed bar must not cover the last content/button at 320px or with a long full-mock palette/submit flow; desktop nav must stay at the top.

---

### Task 1: Exam core — bank normalisation and validation

**Files:**
- Create: `src/exam-core.js`
- Modify: `src/core.js` (UMD dependency, `flattenContent` exposes `questionBank`, `validateContent` calls bank validation and reports stats)
- Modify: `index.html` (load `src/exam-core.js` before `src/core.js`)
- Test: `tests/exam-core.test.js`, `tests/helpers.js` (load `data/questions/*.js` when present)

**Interfaces:**
- Consumes: flattened `content` (`cards`, `topics`, `subjectsById`, `patternsById`, `meta`) and `raw.questions`.
- Produces:
  - `window.BCSExamCore` / `module.exports` with `SUBJECT_ORDER`, `EXAM_ATTEMPT_CAP=20`, `hashString(text): string`, `questionHash(question): string`, `buildQuestionBank(content, rawQuestions): {list, byId, bySubject, byTopic, counts}`, `validateQuestionBank(raw, errors): stats`.
  - `content.questionBank` and `content.questionsById` in `Core.flattenContent`.
  - `Core.validateContent(raw).stats`: `questionsTotal`, `questionsAuthored`, `questionsBySubject`.

- [ ] Write failing tests: card-derived IDs (`card:<cardId>:example`, `card:<cardId>:drill:<n>`), 322 questions from real corpus, authored ID format `bank-<subject>-NNN`, duplicate/unknown mapping/bad source rejected, bank stats present.
- [ ] Run tests and see failures.
- [ ] Implement `src/exam-core.js` + core integration; ensure `npm test` and `npm run validate:complete` still pass.
- [ ] Commit.

### Task 2: Blueprints, selection, active exam, scoring, attempts and mistakes

**Files:**
- Modify: `src/exam-core.js`
- Test: `tests/exam-core.test.js`

**Interfaces:**
- Produces:
  - `getSecondsPerQuestion(meta): number` (36 for current format); `getExamBlueprints(content): Blueprint[]`; `getExamBlueprint(content, id): Blueprint|null`; `getExamPoolCounts(content)`; `buildCustomBlueprint(content, counts, durationMinutes?): {ok, blueprint?, error?}`; `buildMistakeBlueprint(content, questionIds, title?): {ok, blueprint, error}`.
  - `selectExamQuestions(content, blueprint, state, seed): {ok, questionIds?, error?}` (miss/re-attempt blueprints use their explicit section questionIds; others deterministic unseen-first topic/card round-robin).
  - `createAttemptId(nowIso, suffix?): string`; `startExam(content, state, blueprint, {nowIso, id, seed, retryOf}): {ok, activeExam, error?}`; `sanitizeActiveExam(candidate): activeExam|null`; `remainingSeconds(activeExam, nowMs): number`; `isExamExpired(activeExam, nowMs): boolean`; `updateActiveExam(activeExam, index, patch): boolean`; `submitExam(activeExam, state, {nowIso, autoSubmitted}): {state, attempt, error?}`.
  - `attemptShapeError(attempt): string`; `sanitizeAttempt(attempt): attempt|null`; `capAttempts(attempts): attempt[]`; `mergeAttemptLists(a, b, resetAt?): attempt[]`; `getExamAttempt(state, id)`.
  - `getMistakeEntries(content, state): Entry[]`; `getOpenMistakeQuestionIds(content, state): string[]`; `getReattemptQuestionIds(content, attempt): string[]`.
- Attempt answer includes `questionHash`; result includes whole + section stats; score never recomputed later.

- [ ] Write failing tests for blueprint counts/durations (full 200/7200; 10 subject tests), deterministic unseen-first selection/no duplicates/insufficient pool, custom/mistake grouping by subject, start/resume/expiry/update/sanitize, scoring (negative, unanswered, accuracy null), idempotent submit, cap 20, attempt validation, mistake open/resolve/reattempt.
- [ ] Run tests and see failures.
- [ ] Implement in `src/exam-core.js`.
- [ ] Run `node --test tests/exam-core.test.js` and full `npm test`.
- [ ] Commit.

### Task 3: State v2, export/import and sync v2

**Files:**
- Modify: `src/core.js`, `src/sync.js`
- Test: `tests/state.test.js`, `tests/sync.test.js`, `tests/exam-core.test.js`

**Interfaces:**
- `Core.createInitialState` -> `{version:2, settings, progress, history, examAttempts:[]}`.
- `Core.sanitizeState` accepts v1/v2, sanitises/dedupes/caps attempts.
- `Core.stateShapeError`/`importState` accept v1 and v2 (v2 requires valid `examAttempts`), reject malformed v2 unchanged.
- Sync: `encryptState` writes payload `v:2`; `decryptState` accepts payload v1 and v2; merge attempts (`mergeAttemptLists` with `resetAt`), `stateSignature` includes attempts; config/token stays v1.

- [ ] Write failing tests for v1 migration, v2 round trip, malformed v2 rejection, reset filtering/merge/cap, payload v2 write + v1 read, sync merge union/dedupe.
- [ ] Implement; run `npm test`.
- [ ] Commit.

### Task 4: Authored gap-fill questions and data wiring

**Files:**
- Create: `data/questions/international.js` (+3), `data/questions/mental.js` (+2), `data/questions/ethics.js` (+3), plus empty-array-loading stubs for the other 7 subjects if needed by index/loader.
- Modify: `index.html`, `tests/helpers.js` (load authored files), `docs/research/question-corpus.md`, `docs/content-progress.md`, `README.md` (bank status).
- Test: `tests/data.test.js`

**Content gate:** each new question has 4 options, verified answer index, explanation naming the trap, `sourceType: 'bcs-style'`, `sourceYear: ''`, valid `subjectId`, `topicId`, existing `cardId`, `patternId`, id `bank-<subject>-001...`. Bank total >= 330; every subject >= marks.

- [ ] Write failing tests for total/counts/validation.
- [ ] Author questions mapped to existing International/Mental/Ethics cards; independently re-solve answer keys; update corpus/ledger.
- [ ] Run `npm run validate:complete`, `npm test`.
- [ ] Commit.

### Task 5: Exam routes, views and app runtime

**Files:**
- Create: `src/views/exam.js`
- Modify: `src/app.js`, `index.html`, `src/storage.js` (active key helper constant optional)
- Test: `tests/exam-views.test.js`, `tests/views.test.js` (route/render smoke via vm), browser CDP script.

**Interfaces/routes:** `#/exams`, `#/exams/brief/<blueprintId>`, `#/exams/custom`, `#/exams/take`, `#/exams/result/<attemptId>`, `#/exams/mistakes`; views `Views.examList`, `examBrief`, `examCustom`, `examTake`, `examResult`, `mistakes`; `ctx.activeExam` provided by app.
Active exam storage key `bcs52-cockpit-active-exam-v1` via storage backend; local-only; load/sanitize on init; settle expired exams on init/route render (auto-submit, clear active, notice); timer interval only on take route, wall-clock deadline, accumulate visible seconds and periodic save, immediate save on actions; submit idempotent; palette as `<dialog>` bottom sheet on mobile; native confirm for submit showing unanswered/flagged counts.

- [ ] Write failing view tests for exam list, brief, custom builder, take runner markup (timer, options, palette, action bar), result, mistakes, and not-found states.
- [ ] Implement views + routes + handlers/actions + runtime.
- [ ] Manual/browser smoke subset; `npm test`.
- [ ] Commit.

### Task 6: Mobile shell and bottom bars

**Files:**
- Modify: `src/app.js` (desktop nav; mobile tab bar with icons, More sheet dialog; shell classes/context for tab bar hidden on card/drill/examTake), `src/views/today.js` (wrap card finish controls in `.mobile-action-bar` and keep single buttons; add Back), `assets/styles.css`.

**Design:** desktop header nav: Today, Exams, Full Map, Pattern Lab, Plan, Settings. Mobile bottom tab bar: Today, Exams, Map, Lab, Plan, More (More sheet -> Coverage, Settings); active states (`exams` routes; `more` on coverage/settings). Card/review and exam-take hide tab bar; card bar has Back + two finish buttons; exam bar has timer/Q/flag row + Previous/Palette/Next (Submit on last). Content padding for fixed bars, safe-area, ≥44px targets, no horizontal overflow at 320/390px.

- [ ] Write failing view tests for mobile nav markup/active states and card action bar (single finish controls).
- [ ] Implement markup/CSS; browser check 390/320 widths and desktop; update tests.
- [ ] Commit.

### Task 7: English typography (self-hosted fonts)

**Files:**
- Create: `assets/fonts/Inter-Variable-latin.woff2`, `assets/fonts/SourceSerif4-Variable-latin.woff2` + OFL licence files (from official releases).
- Modify: `assets/styles.css`, `index.html` (if preload needed; no external requests).
- Test: browser check `document.fonts.check`, computed font families, no external requests; screenshots subjective.

- [ ] Acquire official WOFF2 Latin subsets and licences; add `@font-face` and font stacks (`--sans` Inter, `--serif` Source Serif 4), apply to headings/question stems/lesson prose/UI, keep Bangla selectors and Noto fonts.
- [ ] Verify offline fonts and no overflow; commit.

### Task 8: Full verification, docs and closeout

- [ ] `npm test`, `npm run validate`, `npm run validate:complete`.
- [ ] Browser CDP checks required by spec §9 (mobile bars, exam start/answer/flag/jump/reload/expiry/submit/result/filters/mistakes, fonts, no network/console errors, invalid import). Save script under `.superpowers/` if that is the existing convention.
- [ ] Update README (features, known limits, bank 330, bottom bars, fonts, state v2 sync note), `docs/content-progress.md`.
- [ ] Fresh self-review against spec + git diff; fix gaps; commit all; report results.
