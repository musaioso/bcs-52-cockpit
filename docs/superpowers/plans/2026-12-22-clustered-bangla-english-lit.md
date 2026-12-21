# Clustered Bangla and English Literature Implementation Plan

**Goal:** Deliver 17 genuine 15-minute clustered cards (Rabindranath ×2 + English Literature ×15), the UI/validation to support them, and bundled Bangla title typography.

**Architecture:** Extend the existing classic-script data schema backwards-compatibly with optional `clusters`, `drill`, and `recalls`. Card view branches on the clustered shape; Pattern Lab and mixed drills use `Core.getCardExample`. Content fragments are authored per card and merged into existing subject data files without changing IDs, ranks, bands, or patterns.

**Tech Stack:** Vanilla JS/CSS, Node 24 built-in test runner, offline WOFF/TTF font files, no dependencies.

**Spec:** `docs/superpowers/specs/2026-12-22-clustered-bangla-english-lit-design.md`

## Global Constraints

- Preserve all existing card IDs, priority ranks, bands, minutes, patterns, and source mappings.
- Only clustered cards replace legacy lesson fields.
- Every drill question: four options, integer answer 0–3, explanation, `sourceType: "bcs-style"`, `sourceYear: ""`.
- No unsupported frequency / certainty / past-paper claims.
- App remains fully offline; fonts bundled locally.
- Complete corpus gates (`validate`, `validate:complete`) and all tests remain green.

## Review Focus

- Legacy cards still render exactly as before after schema and view changes.
- Pattern Lab and Final Sprint mixed drill work for cards that only have `drill` (no `example`).
- Headless browser shows clusters, all drill questions, reveal/selection behavior, and final recalls on both desktop and 390px mobile.
- Malformed clustered data fails validation with clear card-scoped errors.

### Task 1: Schema, helper, validation tests

- [x] Add `validateQuestion`, `validatePromptAnswer`, `getCardExample`, and optional clustered-card validation in `src/core.js`.
- [x] Add fixture tests in `tests/content.test.js` for valid clustered cards and each rejection path.
- [x] Run `node --test tests/content.test.js` — passes.

### Task 2: Card/Pattern rendering and fonts

- [x] Branch `V.card` on `card.clusters`; add cluster cards, quick checks, exam drill blocks, final recall list.
- [x] Use `Core.getCardExample` in mixed drill and Pattern Lab.
- [x] Bundle Noto Sans/Serif Bengali and apply Bangla title font via `lang="bn"` / `.card-sheet.bn`.
- [x] Add styles for clustered lesson components and mobile padding.

### Task 3: Author 17 clustered card fragments

- [x] Write JSON fragments in `.superpowers/content-batches/` for all 17 target cards.
- [x] Review factual accuracy and question answer indices.
- [x] Merge fragments into `data/subjects/bangla.js` and `data/subjects/english.js`, preserving metadata.
- [x] Add real-data tests in `tests/data.test.js` for depth, schema, bcs-style labels.

### Task 4: Verify and ship

- [x] Run `npm test`, `npm run validate`, `npm run validate:complete`.
- [x] Headless Chrome check exported card pages (desktop + 390px), console/network errors, Bangla font loading.
- [x] Update `README.md` and `docs/content-progress.md` with the new batch/cluster status.
- [x] Commit on `build/bcs-52-cockpit` and push to trigger auto-deploy.
