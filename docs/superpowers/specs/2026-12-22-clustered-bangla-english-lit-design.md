# Clustered 15-minute Bangla and English Literature cards

## Goal

Upgrade the two Rabindranath Tagore cards and all 15 English Literature cards from short summaries into genuine 15-minute clustered lessons, and render Bangla titles with a bundled Bangla title font.

## Scope

- Two Bangla cards: `bn-mod-rabindra-01`, `bn-mod-rabindra-02`.
- All 15 `en-lit-*` cards.
- New optional clustered card content shape; legacy cards keep the existing shape unchanged.
- Bundle `Noto Serif Bengali` under `assets/fonts/`, licensed under OFL. Updated 2026-12-22: `Noto Serif Bengali` applies to all Bangla text site-wide (titles and body); `Noto Sans Bengali` was removed.

## Card shape

A clustered ready card has `why`, 3–5 `clusters` (each with `title`, `minutes`, 4–8 `points`, and a `check` prompt/answer), 5–8 `drill` MCQs, and 2–4 `recalls`. Cluster minutes must total card minutes minus 2 to 4 minutes, leaving room for the drill and recall. All drill questions use the same four-option shape as legacy examples and are labelled `bcs-style`; no unsupported frequency or past-paper claims.

`example` and `recall` may be absent on clustered cards. Shared helpers (`Core.getCardExample`) fall back to `drill[0]` so Pattern Lab and mixed drills keep working.

## UI

Card view renders clusters with quick-check reveals, followed by Pattern guidance, a multi-question exam drill with per-question option selection and answer explanations, and a final recall list. Mobile keeps the single-column layout and no horizontal overflow. All Bangla text uses `Noto Serif Bengali` site-wide via the global font stacks and a Bengali-scoped local `@font-face`; Latin keeps the system UI/serif stacks.
