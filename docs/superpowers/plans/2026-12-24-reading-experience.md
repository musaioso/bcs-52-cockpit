# Reading Experience for Clustered Lessons Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make clustered 15-minute lessons scannable by rendering a new structured `strip` block for ordered rules and conservatively emphasising prose points, then rolling clear serial rules across the corpus.

**Architecture:** Extend `cluster.points` to allow `string | StripBlock`; validate it in `src/core.js`; render strips and lead/example emphasis in `src/views/today.js` with theme-aligned CSS in `assets/styles.css`; author strips directly into the existing subject data files. Pure offline vanilla JS, no new dependencies.

**Tech Stack:** Vanilla classic-script JavaScript, CSS, JSON-shaped data inside `data/subjects/*.js`, Node 24 built-in test runner, headless Chrome for verification.

**Spec:** `docs/superpowers/specs/2026-12-24-reading-experience-design.md`

## Global Constraints

- All 237 cards stay clustered and ready; 36/36 patterns ready; 103 source lines mapped; `npm run validate:complete` exits 0.
- Preserve all card IDs, titles (except no factual changes), bands, `priorityRank`, minutes, `strengthTags`, `patternId`, source mappings and drills/recalls.
- All content text is escaped before rendering; never inject raw HTML from data. No external assets, scripts, fonts or network requests.
- Existing string points remain valid; `strip` is optional and additive. No new block types.
- Strip schema is exactly: `{ type: "strip", title, steps: [{ label, example? }], example?, contrast?: { good, bad, note? } }`; 2–10 steps; non-empty strings whenever a field is present.
- Inline emphasis is conservative: only a short lead-in before the first colon and paired curly-quote examples; no keyword or “not” auto-highlighting.
- Visual treatment follows the approved mockup B: theme cream/teal, numbered step cells with label and example word, optional full-example callout, optional ✓/✗ contrast. No horizontal overflow at 390px or 1280px.
- Content current-through date, refresh flags and claims stay unchanged; do not add frequency claims.
- Work on branch `build/bcs-52-cockpit` (worktree `D:\BCS Project\.worktrees\bcs-52-cockpit`); push there to trigger CI auto-integration to `main`.

## Review Focus

- Data text containing `<`, `>`, `&` or quotes in strip fields and prose examples must render literally and never as markup.
- Prose points with unmatched quotes, colon times/ratios (`12:30`, `3:1`), or quoted lead-ins must not be mangled by auto-emphasis.
- Malformed strip objects (wrong type, missing title/labels, <2 or >10 steps, empty optional fields, non-string/non-strip point) must fail validation with a card/cluster-scoped error, never throw or slip through.
- Converting a point into a strip must preserve every example, caveat and fact; strip fields must count toward the existing teaching-depth check, and no `[object Object]` may appear in lesson text.
- A long example or step label (including Bangla) must wrap inside its cell without horizontal overflow on mobile.

---

### Task 1: Strip schema validation

**Files:**
- Modify: `src/core.js:375-447` (cluster validation inside `validateContent`)
- Test: `tests/content.test.js`

**Interfaces:**
- Consumes: existing `isObj`, `isText`, `validateContent`.
- Produces: `cluster.points` accepts each entry as either a non-empty string or a valid `StripBlock`; malformed entries produce errors containing the cluster point path (e.g. `bangla-card-1 cluster 1.points[0]`) while the existing `cluster 1.points` count error for wrong-length arrays remains unchanged.

- [ ] **Step 1: Write failing tests in `tests/content.test.js`**

Add a `stripBlock(overrides)` fixture helper returning `{ type: 'strip', title: 'Adjective order', steps: [{ label: 'Opinion', example: 'lovely' }, { label: 'Size', example: 'small' }], example: '“a lovely small bag”', contrast: { good: 'an old grey building', bad: 'a grey old building', note: 'Opinion precedes fact.' }, ...overrides }`. Add one test that replaces `card.clusters[0].points[0]` with `stripBlock()` (using the existing `clusteredCard` fixture) and asserts `Core.validateContent(raw).ok === true` and `errors` is `[]`. Add another acceptance case with a minimal strip `{ type: 'strip', title: 'Two steps', steps: [{ label: 'First' }, { label: 'Second' }] }` (no optional example/contrast/step examples) that also validates cleanly. Add one rejection test with cases asserting `ok === false` and an error matching the card/cluster prefix:

```js
[
  ['unknown type', (p) => { p.type = 'callout'; }, 'points[0]'],
  ['blank title', (p) => { p.title = ' '; }, 'points[0].title'],
  ['too few steps', (p) => { p.steps = [p.steps[0]]; }, 'points[0].steps'],
  ['too many steps', (p) => { p.steps = Array.from({ length: 11 }, (_, i) => ({ label: `S${i}` })); }, 'points[0].steps'],
  ['missing step label', (p) => { delete p.steps[0].label; }, 'points[0].steps[0].label'],
  ['empty step example', (p) => { p.steps[0].example = ''; }, 'points[0].steps[0].example'],
  ['empty example', (p) => { p.example = ''; }, 'points[0].example'],
  ['contrast not object', (p) => { p.contrast = 'good'; }, 'points[0].contrast'],
  ['missing contrast bad', (p) => { delete p.contrast.bad; }, 'points[0].contrast.bad'],
  ['empty contrast note', (p) => { p.contrast.note = ' '; }, 'points[0].contrast.note'],
  ['unknown object point', (p) => { delete p.type; }, 'points[0]']
]
```

Also keep/extend the existing malformed-points test so a numeric or null point fails.

- [ ] **Step 2: Run `node --test tests/content.test.js`** — expect the new valid-strip test and rejection cases to fail (`ok` false / missing errors).

- [ ] **Step 3: Implement validation in `src/core.js`**

Add `validateStripBlock(block, prefix, errors)` near `validatePromptAnswer`:

- `isObj(block)` else push `${prefix} must be an object.`
- `block.type === 'strip'` else push `${prefix}.type must be "strip".`
- `isText(block.title)` else push `${prefix}.title must be non-empty.`
- `block.steps` must be an array of length 2–10 else push `${prefix}.steps must contain 2 to 10 steps.`; for each step index `i`: `isObj(step)` else push `${prefix}.steps[${i}] must be an object.`; `isText(step.label)` else push `${prefix}.steps[${i}].label must be non-empty.`; if `Object.hasOwn(step, 'example')` and `!isText(step.example)`, push `${prefix}.steps[${i}].example must be non-empty.`
- If `Object.hasOwn(block, 'example')` and `!isText(block.example)`, push `${prefix}.example must be non-empty.`
- If `Object.hasOwn(block, 'contrast')`: if `!isObj(block.contrast)` push `${prefix}.contrast must be an object.`; else `isText(good)`/`isText(bad)` else push `${prefix}.contrast.good`/`.bad must be non-empty.`; if `Object.hasOwn(contrast, 'note')` and `!isText(note)`, push `${prefix}.contrast.note must be non-empty.`

In the cluster check replace the single `isTextArray(cluster.points)` branch with: keep the array length 4–8 check and error message containing `${prefix}.points must contain 4 to 8`; then for each point index `i`, accept `isText(point)`, otherwise if `isObj(point)` call `validateStripBlock(point, `${prefix}.points[${i}]`, errors)`, otherwise push `${prefix}.points[${i}] must be a non-empty string or strip block.`

- [ ] **Step 4: Run `node --test tests/content.test.js`** — expect all pass. Then run `npm run validate` — expect success on unchanged real data.

- [ ] **Step 5: Commit**

```powershell
git add src/core.js tests/content.test.js
git commit -m "feat: validate structured strip lesson blocks"
```

---

### Task 2: Strip and inline-emphasis rendering

**Files:**
- Modify: `src/views/today.js` (helpers near the top and `clusteredLesson` around lines 68–85)
- Modify: `assets/styles.css` (clustered-lessons section around lines 1984–2125 plus mobile media query)
- Test: `tests/views.test.js`

**Interfaces:**
- Consumes: `Core.escapeHtml` (`esc`), existing `V.card` and `cluster.points` shape from Task 1.
- Produces: `V.card` renders prose points as `<li>${formatPointText(point)}</li>` and strip points as `<li class="cluster-point-strip"><div class="rule-strip">…</div></li>`. Internal helpers `formatPointText(text) -> string` and `stripHtml(block) -> string` live in `src/views/today.js`. Required CSS classes: `point-lead`, `point-example`, `rule-strip`, `strip-title`, `strip-steps`, `strip-step`, `strip-step-label`, `strip-step-example`, `strip-example`, `strip-caption`, `strip-contrast`, `strip-good`, `strip-bad`, `strip-note`.

- [ ] **Step 1: Write failing view tests in `tests/views.test.js`**

Use `clusteredFixture((card) => { card.clusters[0].points[0] = { type: 'strip', title: 'Adjectives before a noun follow a fixed order', steps: [{ label: 'Opinion', example: 'lovely' }, { label: 'Size', example: 'small' }, { label: 'Purpose', example: 'dining' }], example: '“a lovely small dining table”', contrast: { good: 'an old grey building', bad: 'a grey old building', note: 'Opinion precedes fact.' } }; card.clusters[0].points[1] = 'After indefinite pronouns: “something cold”; “nothing new”. 12:30 is a time and 3:1 is a ratio. <img src=x onerror="alert(1)">'; card.clusters[0].points[2] = 'Unmatched ‘quote stays literal and visible.'; })`. Render `Views.card(...)` and assert:

- `rule-strip`, `strip-title` text, exactly 3 `strip-step` elements in order, labels/example words present, `strip-example` with `a lovely small dining table`, `strip-good` with `an old grey building` and `strip-bad` with `a grey old building`, `strip-note` text.
- Prose lead is wrapped: `<strong class="point-lead">After indefinite pronouns</strong>:`; both examples are wrapped in `<span class="point-example">…</span>`; `12:30` and `3:1` are not inside `point-lead`.
- Raw injection string is escaped (`&lt;img src=x onerror=&quot;alert(1)&quot;&gt;`) and no literal `<img src=x` appears.
- Unmatched `‘` stays as plain text with no unclosed `point-example` span.

Add a second focused test with only a minimal strip (`{ type: 'strip', title: 'Two steps', steps: [{ label: 'First' }, { label: 'Second' }] }`) replacing a point: assert `.rule-strip` renders two `.strip-step` cells and no `.strip-example`, `.strip-contrast`, `.strip-note`, or empty example/contrast wrappers appear.

Ensure existing clustered/legacy view tests still pass unchanged.

- [ ] **Step 2: Run `node --test tests/views.test.js`** — expect failures on missing strip markup and emphasis spans.

- [ ] **Step 3: Implement helpers and rendering in `src/views/today.js`**

`formatPointText(text)`:
1. Work on the raw string. Find the first `:`. If an index exists, prefix length is 2–64, contains no `.`, `।`, `?`, `!`, does not start with a quote (`‘`, `“`, `'`, `"`), and contains at least two Unicode letters (`/\p{L}/gu`), split into lead and rest; otherwise lead is empty and body is the whole string.
2. Escape each raw text segment with `esc`, and inside each escaped segment wrap paired curly quotes with one non-greedy combined pass: `/‘[^‘’]{1,120}’|“[^“”]{1,160}”/g` → `<span class="point-example">${match}</span>`. Unmatched quotes stay untouched; do not let a match span across the inserted lead markup.
3. Output the non-empty lead wrapped as `<strong class="point-lead">${esc(lead)}</strong>` followed by the colon, then the quote-wrapped escaped body.

`stripHtml(block)` returns the inner `.rule-strip` markup:
- `<h4 class="strip-title">${esc(block.title)}</h4>`
- `<ol class="strip-steps">` with one `<li class="strip-step"><span class="strip-step-label">${esc(step.label)}</span>${step.example ? `<span class="strip-step-example">${esc(step.example)}</span>` : ''}</li>` per step
- optional `<p class="strip-example"><span class="strip-caption">Full example</span>${esc(block.example)}</p>`
- optional `<div class="strip-contrast"><span class="strip-good"><span aria-hidden="true">✓</span><span class="sr-only">Correct: </span>${esc(contrast.good)}</span> <span class="strip-bad"><span aria-hidden="true">✗</span><span class="sr-only">Incorrect: </span>${esc(contrast.bad)}</span>${contrast.note ? `<span class="strip-note">${esc(contrast.note)}</span>` : ''}</div>`

In `clusteredLesson`, map `cluster.points`: strings → `<li>${formatPointText(point)}</li>`; strip objects → `<li class="cluster-point-strip">${stripHtml(point)}</li>`.

- [ ] **Step 4: Add CSS in `assets/styles.css`**

Style close to approved mockup B using existing variables:

- `.point-lead { color: var(--accent-dark); font-weight: 700; }`
- `.point-example { color: var(--accent-dark); background: rgba(15, 104, 99, 0.07); border-radius: 4px; padding: 0 3px; box-decoration-break: clone; -webkit-box-decoration-break: clone; }`
- `.cluster-point-strip { list-style: none; margin-left: -1.15em; }`
- `.rule-strip { margin: 2px 0; padding: 14px 16px; border: 1px solid #c6dfda; border-left: 4px solid var(--accent); border-radius: var(--radius-md); background: var(--accent-tint); }`
- `.strip-title { margin: 0 0 10px; font-size: 0.92rem; font-weight: 700; line-height: 1.45; color: var(--accent-dark); overflow-wrap: anywhere; }`
- `.strip-steps { list-style: none; counter-reset: strip-step; display: grid; grid-template-columns: repeat(auto-fit, minmax(78px, 1fr)); gap: 5px; margin: 0; padding: 0; }`
- `.strip-step { counter-increment: strip-step; min-width: 0; padding: 7px 5px 6px; border: 1px solid #c6dfda; border-radius: 9px; background: var(--surface); text-align: center; }`
- `.strip-step::before { content: counter(strip-step); display: inline-flex; align-items: center; justify-content: center; width: 17px; height: 17px; margin-bottom: 2px; border-radius: 50%; background: var(--accent); color: #fff; font-size: 9.5px; font-weight: 700; line-height: 1; }`
- `.strip-step-label { display: block; font-size: 0.7rem; font-weight: 700; line-height: 1.25; color: var(--ink); overflow-wrap: anywhere; }`
- `.strip-step-example { display: block; margin-top: 2px; font-size: 0.64rem; line-height: 1.3; color: var(--muted); font-style: italic; overflow-wrap: anywhere; }` with `.card-sheet.bn .strip-step-example { font-style: normal; }`
- `.strip-example { margin: 10px 0 0; padding: 8px 10px; border-radius: 8px; background: rgba(255, 253, 248, 0.85); font-size: 0.8rem; line-height: 1.55; color: #314e4b; overflow-wrap: anywhere; }`
- `.strip-caption { margin-right: 6px; color: var(--accent-dark); font-size: 0.64rem; font-weight: 700; letter-spacing: 0.07em; text-transform: uppercase; }`
- `.strip-contrast { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: 9px; }`
- `.strip-good, .strip-bad { display: inline-flex; align-items: baseline; gap: 4px; padding: 3px 8px; border-radius: 6px; font-size: 0.75rem; line-height: 1.4; overflow-wrap: anywhere; }` with good colors (`#e6f4ec`/`#b9dccd`/`#236444`) and bad colors (`#fbeee8`/`#e0c9c0`/`#8a3f1c`); `.strip-note { color: var(--muted); font-size: 0.76rem; line-height: 1.4; }`
- In the `max-width: 760px` media query set `.strip-steps { grid-template-columns: repeat(4, minmax(0, 1fr)); }` and keep mobile padding; verify no rule pushes width beyond the viewport.

- [ ] **Step 5: Run `node --test tests/views.test.js`** — expect pass. Then `npm test` — expect pass.

- [ ] **Step 6: Commit**

```powershell
git add src/views/today.js assets/styles.css tests/views.test.js
git commit -m "feat: render rule strips and inline lesson emphasis"
```

---

### Task 3: Author strips across the corpus

**Files:**
- Modify: `data/subjects/*.js` (only cluster points selected for strip conversion)
- Modify: `tests/data.test.js`
- Modify: `docs/content-progress.md` (record conversions; final audit results added in Task 4)

**Interfaces:**
- Consumes: strip schema and validator from Task 1; rendering from Task 2.
- Produces: real corpus contains at least the required `en-grammar-adjadv-01` cluster 2 strip, plus every other genuine serial rule selected by the audit; tests in `tests/data.test.js` enforce strip shape/preservation; docs list each converted card/cluster/point.

- [ ] **Step 1: Update `tests/data.test.js` first**

Add a `pointText(point)` helper returning the string itself or `[point.title, ...point.steps.flatMap((step) => [step.label, step.example || '']), point.example || '', point.contrast?.good || '', point.contrast?.bad || '', point.contrast?.note || ''].join(' ')`. Replace `...cluster.points` in the teaching-text check with `...cluster.points.map(pointText)`. Add assertions:

- teaching text for every card has no `[object Object]` and stays ≥ 3500 chars;
- `content.cardsById['en-grammar-adjadv-01'].clusters[1].points[0]` is a strip with 8 steps whose labels in order are `['Opinion', 'Size', 'Age', 'Shape', 'Colour', 'Origin', 'Material', 'Purpose']`, every step has a non-empty example, `example` contains `'lovely'` and `'French'`, and `contrast.good`/`contrast.bad` are non-empty;
- every strip object across all cards has `type === 'strip'`, and count is logged/asserted `>= 1`.

- [ ] **Step 2: Run `node --test tests/data.test.js`** — expect failure on the adjective-order strip assertion.

- [ ] **Step 3: Audit all cluster points for serial-rule candidates**

Write a temporary audit script under `.superpowers/` (do not ship it) that loads `data/subjects/*.js` through `require`, walks all cards/clusters/points, and lists candidates where a point is a clear ordered/parallel rule: arrow chains (`→`/`->`), colon-introduced lists of 3+ short parallel items, explicit first/then steps, or a compact good/bad contrast. Review the list subject by subject; choose only points that read better as a strip per the spec. If a point mixes a sequence with unrelated detail, leave it as prose or move all facts into strip fields without dropping any.

- [ ] **Step 4: Convert selected points to strips**

Edit each selected cluster point in the matching `data/subjects/<subject>.js` from its string to the `StripBlock` object, preserving its position and every fact, example and caveat (extra examples folded into `example`; caveats into `contrast.note`). The required first conversion is `en-grammar-adjadv-01` cluster index 1, point index 0:

```json
{
  "type": "strip",
  "title": "Adjectives before a noun follow a fixed order",
  "steps": [
    { "label": "Opinion", "example": "lovely" },
    { "label": "Size", "example": "small" },
    { "label": "Age", "example": "old" },
    { "label": "Shape", "example": "round" },
    { "label": "Colour", "example": "brown" },
    { "label": "Origin", "example": "French" },
    { "label": "Material", "example": "wooden" },
    { "label": "Purpose", "example": "dining" }
  ],
  "example": "“a lovely small old round brown French wooden dining table”; “a nice new red Italian sports car”; “a big old wooden box”",
  "contrast": {
    "good": "an old grey building",
    "bad": "a grey old building",
    "note": "Opinion precedes fact."
  }
}
```

Use a small Node editing script (the existing brace-range approach in `.superpowers/merge-new-fragments.js` works) or exact careful edits; do not reorder keys or touch metadata. Confirm with `git diff --stat` that only subject data files and the two docs changed, and inspect the diff for accidental encoding replacement characters (`??`/`�`) or lost examples.

- [ ] **Step 5: Run `node --test tests/data.test.js` and `npm test`** — expect all pass. Run `npm run validate:complete` — expect ok with 237 ready cards, 36 patterns, 103 lines.

- [ ] **Step 6: Commit**

```powershell
git add data/subjects tests/data.test.js docs/content-progress.md
git commit -m "content: add serial-rule strips for reading experience"
```

---

### Task 4: Browser verification, docs and ship

**Files:**
- Modify: `docs/content-progress.md` (final QA entry)
- Modify: `README.md` (Card view / content notes mention reading treatment)
- Temporary: `.superpowers/browser_check_reading.js` (not committed)

**Interfaces:**
- Consumes: final app from Tasks 1–3; existing headless Chrome/CDP scripts under `.superpowers/` as a pattern.
- Produces: verified desktop/mobile behavior, updated docs, pushed commit on `build/bcs-52-cockpit`.

- [ ] **Step 1: Write and run headless browser check against the real offline app**

Open `file:///D:/BCS%20Project/.worktrees/bcs-52-cockpit/index.html#/card/en-grammar-adjadv-01` (or the worktree path) in fresh-profile headless Chrome. Assert via DOM/evaluate:

- cluster 2 shows the 8 `.strip-step` cells with labels `Opinion…Purpose` in order, matching example words, `strip-example` callout and `.strip-good`/`.strip-bad`;
- a prose card shows `.point-lead` and `.point-example` styling on real content (e.g. `en-grammar-prep-01` or an English card with quoted examples);
- clicking a drill option still selects it, `data-action="finish-new"` still completes the card and persists under `localStorage` key `bcs52-cockpit-v1`;
- at 1280px and 390px widths, `document.documentElement.scrollWidth <= window.innerWidth` on card view with the strip; step cells/labels wrap inside cells without clipping;
- computed font-family on Bangla text still starts with `Noto Serif Bengali`; zero external network requests; zero uncaught exceptions and zero console errors.
- Optionally iterate every card containing a strip and assert its rendered step count matches JSON.

- [ ] **Step 2: Run full checks**

Run `npm test`, `npm run validate`, `npm run validate:complete`, and `node --check` on `src/core.js`, `src/views/today.js`, `src/app.js` plus every view and script touched. Expect all tests/passes and validation ok with 237 ready cards, 36 patterns, 103 source lines.

- [ ] **Step 3: Update docs**

Add a `## Reading experience: rule strips and inline emphasis (2026-12-24)` section to `docs/content-progress.md` listing every converted card/cluster/point, QA facts (no facts dropped; required adjective strip; inline emphasis auto-applies), and verification results (test count, validation, browser check). Update `README.md` card-view description to mention the reading treatment: serial rules render as numbered strips with examples/contrasts, prose points emphasise lead-ins and examples. Keep content-through date and counts unchanged.

- [ ] **Step 4: Commit and push**

```powershell
git add README.md docs/content-progress.md docs/superpowers/specs/2026-12-24-reading-experience-design.md docs/superpowers/plans/2026-12-24-reading-experience.md
git commit -m "docs: record reading-experience rollout and verification"
git push origin build/bcs-52-cockpit
```

Confirm with `gh run list --limit 2` that the auto-integrate workflow succeeds and fast-forwards `main`.
