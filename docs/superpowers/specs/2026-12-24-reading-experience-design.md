# Reading experience for clustered lessons — design

Date: 2026-12-24
Status: awaiting approval

## Intent and why

Every one of the 237 cards now uses the clustered 15-minute lesson format: four clusters of four to six dense prose points (5,067 points in total, median length 334 characters). The content is complete and on-theme, but the reading experience has not caught up. Ordered rules, examples and cautions sit inside long bullet strings with no visual hierarchy.

The concrete report: in `en-grammar-adjadv-01` (*Adjective and adverb: position, order and comparison*), cluster 2, the eight-step adjective order — opinion, size, age, shape, colour, origin, material, purpose — is a plain clause in the middle of a paragraph. It does not catch the eye, so the sequence a student must memorise is easy to miss.

After seeing three treatments side by side, the chosen direction is **Option B: rule strips for serial rules plus inline emphasis in surrounding prose**. The goal is a lesson that can be scanned at a glance while keeping the calm, one-card cockpit look and without adding new features or changing scheduling.

## Goals

1. Add one optional structured lesson block, `strip`, for a serial rule:
   - a short rule title;
   - 2–10 ordered steps, each with a label and an optional example word;
   - an optional full-example line;
   - an optional good/bad contrast with an optional note.
2. Improve prose points inside clusters with conservative inline emphasis:
   - a short lead-in before the first colon is bolded;
   - quoted examples are softly tinted.
3. Render strips in the existing cluster card with a numbered step grid, example callout and contrast chips, using the existing cream/teal palette and bundled fonts, fully offline and responsive down to 390px.
4. Roll the reading treatment across the corpus:
   - inline emphasis applies automatically to all prose points in all 237 cards;
   - clear serial/ordered rules found in a corpus audit are converted to strips without losing or changing facts. `en-grammar-adjadv-01` cluster 2 is a required strip; all other genuinely serial rules should be converted as found. No artificial count target.
5. Cover the change with validation, view, data and headless-browser checks, and record it in `docs/content-progress.md` and `README.md`.

## Non-goals

- No change to scheduling, queue order, review rules, Final Sprint, sync, navigation, card IDs, bands, ranks, minutes, patterns or coverage mappings.
- No restyling of drills, Pattern Lab, Full Map, Today, Plan or Settings, except where existing shared styles are reused.
- No new study modes, interactive exercises inside clusters, or editing UI.
- No free-form HTML or arbitrary tables in content; one `strip` block type only.
- No automatic content rewriting: facts and caveats stay the same when a point is converted; no new claims or frequency statements.
- No redesign into option C (every point a card).

## Anti-goals

- A strip must not look like a loud dashboard widget; it is a quiet, theme-aligned teaching aid inside a card.
- Do not keep all eight categories as plain text while merely adding decorative borders.
- Do not auto-guess sequences from arbitrary prose at render time; mis-highlighting examples or quotes would erode trust.
- Do not break offline operation, bundled-font behaviour, answer keys or the complete-corpus gates.

## Constraints

- Vanilla classic scripts, no build step or npm dependencies. Offline `index.html` must keep working.
- Existing palette variables and site-wide Noto Serif Bengali font stay unchanged.
- Data must stay backwards compatible: existing string points remain valid; new strip objects are additive.
- All content-rendered text passes through `Core.escapeHtml`; no raw HTML from content.
- No horizontal overflow at 390px or 1280px; cards keep their single-column mobile layout.
- Current-through date, source labels and refresh flags are unchanged.

## Approaches considered

For the visual treatment:

- **A — Inline emphasis only.** Bold the lead-in, turn sequences into inline chains, tint examples. Smallest change, but the eight-item serial is still an unbroken line of prose and hard to study from.
- **B — Rule strip for serial rules (chosen).** Lift ordered rules and good/bad contrasts into a compact numbered strip with example words and a full-example callout; surrounding bullets stay prose with inline emphasis. Directly fixes the reported case without converting the whole lesson into cards.
- **C — Every point a study block.** Most scannable but turns each cluster into a tall stack of cards, heavy and slow to read, and much larger restyle.

For how strips are represented and emphasised:

- **Pure renderer heuristics.** No content edits, but an eight-step sequence with mapped examples and a contrast cannot be derived reliably; high false-positive risk for prose.
- **Inline markup tokens only.** Good for bold/examples in text, but cannot express a numbered step grid with per-step example words or structured contrast chips.
- **Structured `strip` block plus conservative automatic inline emphasis (chosen).** Explicit blocks for ordered rules; safe, content-independent styling for lead-ins and quoted examples. Schema and validation can enforce quality.

## Design

### Data model

`cluster.points` becomes an array of `string | StripBlock`. A string is today's prose point, rendered with inline emphasis. A `StripBlock` is:

```json
{
  "type": "strip",
  "title": "Adjectives before a noun follow a fixed order",
  "steps": [
    { "label": "Opinion", "example": "lovely" },
    { "label": "Size", "example": "small" }
  ],
  "example": "“a lovely small old round brown French wooden dining table”",
  "contrast": {
    "good": "an old grey building",
    "bad": "a grey old building",
    "note": "Opinion precedes fact."
  }
}
```

### Fitting existing material into a strip

A strip has no free-text body. When converting a point, extra examples fold into the single `example` string (multiple phrases separated by ` · ` or `;`), and caveats or contrast notes go into `contrast.note`. The example callout wraps normally, so a multi-example line is fine. For `en-grammar-adjadv-01` cluster 2, all three table/car/box examples stay together in `example`, and the opinion-before-fact caveat stays in `contrast.note`. If a point is too mixed to fit its facts cleanly into these slots, leave it as prose with inline emphasis instead.

Validation rules:

- `type` must be `"strip"`.
- `title` non-empty text.
- `steps` array of 2–10 entries; every entry has non-empty `label`; optional `example` must be non-empty text if present.
- optional `example` must be non-empty text if present; it may hold one or more example phrases/sentences.
- optional `contrast` must have non-empty `good` and `bad`; optional `note` must be non-empty if present.
- The cluster’s existing 4–8 point count, minutes, check, drill and recall rules are unchanged. A strip counts as one point.

No other fields change. All existing string points stay valid.

### Inline emphasis on prose points

A small renderer helper formats plain point text without trusting it as HTML:

1. Escape the entire text first.
2. If the text starts with a short lead-in ending in the first colon — 2–64 characters, at least one letter, no `.`, `।`, `?` or `!` before the colon — wrap that lead-in in `strong.point-lead`. Otherwise leave it plain.
3. Wrap paired curly-quote example spans (`‘…’` and `“…”`, with length limits, and without touching unmatched quotes) in `span.point-example`.

No other auto-highlighting (no keyword search, no auto-“not” styling). Contrasts and cautions belong in strip blocks or plain prose. When in doubt, leave plain.

### Strip rendering

Inside a cluster card, a strip point renders as a list item containing:

- `h4.strip-title` for the rule title;
- `<ol class="strip-steps">` — numbered step cells, each with the number badge, bold label and optional example word; grid wraps to multiple rows on narrow screens without overflow;
- optional `p.strip-example` callout labelled “Full example”;
- optional `div.strip-contrast` with a correct chip (✓ plus visually hidden “Correct”), an incorrect chip (✗ plus visually hidden “Incorrect”) and optional note.

The strip block uses the existing cream/teal variables with a soft teal tint and teal left accent; the surrounding cluster card keeps its current look. Prose list items keep normal bullets, with the inline emphasis above.

Screen-reader text supplies meaning for ✓/✗; numbers come from a real ordered list plus CSS counters/badges. No external SVG, image or font is introduced.

### Rollout and content rules

- Inline emphasis needs no content edits and applies to all clustered cards automatically.
- Audit every cluster point. Convert to a strip only when the point is genuinely a serial/ordered rule, process or compact correct/incorrect contrast that reads better as steps. For each conversion:
  - keep every fact, caveat, example and refresh/current-through wording;
  - use short labels and example words taken from the existing example wherever possible;
  - keep the point in the same position in its cluster, so clause order and minutes do not change;
  - keep the card’s teaching text at or above the existing depth threshold; include strip text in depth tests.
- `en-grammar-adjadv-01` cluster 2 must show the eight-step adjective order as a strip with example words and the correct/incorrect contrast.
- Record the converted points and the content-audit result in `docs/content-progress.md`; update `README.md` and the design note where relevant.
- If a point is ambiguous or mixed (e.g. a rule plus several unrelated notes), leave it as prose with inline emphasis.

### Verification

- `npm test`: validation accepts strips, rejects each malformed strip shape, escapes injected HTML in strip fields and point text, renders strip markup and inline emphasis, and data checks confirm strip depth, no `[object Object]`, and the required adjective-order strip.
- `npm run validate`, `npm run validate:complete` pass with 237 ready cards, 36 patterns and 103 lines.
- Headless Chrome: the adjective card shows the 8 numbered steps, per-step example words, full example and contrast; a prose card shows bold lead-ins and tinted examples; mobile 390px and desktop 1280px have no horizontal overflow; option selection and finish still work; font still loads locally; no external requests, console errors or exceptions.
- Existing sync, storage, planner, typography and view tests remain green.

## What is left to the builder

- Choose the exact strip candidate list from the corpus audit and author each strip carefully in its subject file.
- Implement the schema, validator, renderer helper, strip view and CSS (including responsive grid details), adding tests first where practical.
- Run the headless-browser verification, update docs, and ship on `build/bcs-52-cockpit` through the existing auto-deploy pipeline.
