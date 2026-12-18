# Content progress ledger

Syllabus basis: 50th BCS Preliminary Syllabus (BPSC, 9 December 2025), saved at `docs/sources/50th-bcs-prelim-syllabus.pdf`.
Content current through: 2026-12-19.
Delivery stage: `first-handoff` (inventory complete; all 237 cards and 36 patterns ready; complete-stage final audit pending).

## Current readiness

| Subject | Planned | Ready | In writing |
|---|---:|---:|---:|
| Bangla Language and Literature | 38 | 38 | 0 |
| English Language and Literature | 34 | 34 | 0 |
| Bangladesh Affairs | 32 | 32 | 0 |
| International Affairs | 22 | 22 | 0 |
| Geography, Environment and Disaster Management | 15 | 15 | 0 |
| General Science | 27 | 27 | 0 |
| Computer and Information Technology | 20 | 20 | 0 |
| Mathematical Reasoning | 24 | 24 | 0 |
| Mental Ability | 13 | 13 | 0 |
| Ethics, Values and Good Governance | 12 | 12 | 0 |
| **Total** | **237** | **237** | **0** |

- Bands (planned): P0 35 · P1 101 · P2 80 · P3 21 (P0 + P1 = 136).
- Patterns: 36 planned, 36 ready, 0 in writing.
- Coverage lines: 103 official lines/phrases mapped; every planned card is referenced by at least one line; every subject has at least one line.

## Inventory audit (Task 4)

- 2026-12-19 — Source pages 2–12 transcribed into `sourceLines` across all 10 subject files. Official 12-page PDF compared section by section; planned cards mapped for every line. Auditor: OpenCode agent (inventory pass). Pending independent review at final QA.
- Official wording retained for Mathematics item 2 (“সরল ও দ্বিপদী সমীকরণ, সরল ও দ্বিপদী অসমতা”); earlier draft mistakenly read দ্বিঘাত and was corrected against a zoomed crop of the official PDF.
- ICT cellular-network line lists 2G, 3G and 4G only; 5G is not added because it is not in the source line.
- Technical audit fixed duplicate topic IDs (topic IDs are now prefixed by subject prefix) and verified every pattern has at least one card.

## First handoff (Task 5)

Ready cards (in priority order):
`bn-bakaran-banan-01`, `bn-bakaran-sandhi-01`, `en-grammar-noun-01`, `en-grammar-verb-02`, `en-grammar-prep-01`, `en-grammar-clause-01`, `en-grammar-corr-01`, `bd-history-language-01`, `bd-history-liberation-01`, `bd-industry-garments-01`, `intl-current-conflict-01`, `intl-environment-climate-01`, `math-arith-percent-ratio-01`, `math-algebra-formula-01`, `math-algebra-equation-01`, `math-logarithm-01`, `math-mensuration-plane-01`, `mental-verbal-01`, `mental-numerical-01`, `mental-verbal-02`, `mental-verbal-03`.

Selection matches the deterministic rule: 5 English grammar + 5 math + 4 mental = 14 strength cards; 7 non-strength P0/P1 cards (2 Bangla, 3 Bangladesh, 2 International), all ready at first handoff.

Ready patterns (12): `bn-pat-1`, `en-pat-1`, `en-pat-2`, `bd-pat-1`, `bd-pat-2`, `intl-pat-2`, `intl-pat-3`, `math-pat-1`, `math-pat-2`, `math-pat-3`, `math-pat-4`, `mental-pat-1`.

### Content QA for the first 21

- All 21 answer keys were re-solved from the stem and options; stored indices match.
- All examples are labelled `bcs-style`; none claims to be an actual or recalled BCS question. Corpus basis and limitations are recorded in `docs/research/question-corpus.md`.
- Spot corrections made during QA: `অপরাহ্ণ` (not অপরাহ্ন), `মহৈশ্বর্য`, `বিশিষ্ট বুদ্ধিজীবী`, and removal of stray non-Bengali script.
- Each card has 15 minutes, `why`, 4–6 learn bullets, a four-option example with explanation, and a recall prompt/answer.
- Current-affairs cards (`intl-current-conflict-01`, `intl-environment-climate-01`) explicitly state a 2026-12-19 verification window and a pre-exam refresh instruction. Refresh due before the exam.

## Task 6 manual browser check (2026-12-19)

Ran headless Chrome against the real `file:///.../index.html` path (offline, no server) with CDP assertions and screenshots:
- Today shows one primary card and no subject list; 15-minute CTA; secondary cards hidden behind “I have more in me” (at most two shown).
- Card view reveals both answer blocks on demand; unstarted card shows two finish controls; after finish, Today shows 1 / 3 and localStorage contains `bcs52-cockpit-v1` with `done-solid`.
- Reload keeps progress and advances to a different primary card; completing three cards shows the calm “Today is done.” state with no fourth card on Today.
- Direct link to unwritten `#/card/en-grammar-corr-02` shows “In writing” with no finish controls; `#/does-not-exist` shows the friendly not-found state.
- Mobile 390px check has no horizontal overflow; no external network requests and no uncaught exceptions.
- Full Map link for the 4th unstarted card is deferred to Task 7 because Full Map is scheduled there (recorded as a ledger ruling).

## Task 7 manual browser check (2026-12-19)

Ran headless Chrome against the `file://` app:
- Full Map shows 10 subject sections, all 237 planned cards (DOM), 216 In writing and exactly 21 ready card links. Unwritten cards are non-clickable. The fourth unstarted ready card (`bn-bakaran-sandhi-01`) is reachable from the Full Map (closes the Task 6 deferred check).
- Default priority subject order is English, Bangladesh, Bangla, Math, Science, International, ICT, Geography, Mental, Ethics. `sort=official` restores Bangla, English, Bangladesh, International, Geography, Science, ICT, Math, Mental, Ethics; toggling back restores priority order.
- Search `DETERMINERS` returns one result linking to the ready card and sort toggles preserve the query. Clear returns all subjects. `সন্ধি` returns ready and in-writing matches. An HTML-special query (`<img src=x onerror=...>`) is displayed literally in heading/input with no injected element and no script execution.
- Coverage shows 10 subject groups, all 103 source lines, 257 mapped card chips (source-line references), at least one chip per line, non-empty text, and a ready chip opens the correct card.
- 390px mobile Full Map has no horizontal overflow; no external network requests or uncaught exceptions.

## Task 8 manual browser check (2026-12-19)

- Pattern Lab lists 36 patterns across 10 subjects: 12 ready patterns are links, 24 planned patterns are non-links marked “In writing”; every ready pattern shows a non-empty `howAsked`. (The count was 35/23 before the first-handoff review split discrete mathematics into `math-pat-5`; final browser recheck used 36/24.)
- Subject filter (`#/patterns?subject=english`) shows only English (4 patterns, 2 ready); restoring all returns 10 groups.
- `en-pat-1` detail shows how it is asked, trap/strategy, one worked example per linked ready card, hidden-then-revealed answers, source label “BCS-style practice question”, and a working card link.
- Automated check covered every ready pattern: example count equals `exampleCardIds`, every card link matches, every reveal count is 1, and every source label matches the data rule.
- Planned pattern (`sci-pat-1`) shows “In writing” with no examples and a back button; unknown pattern shows friendly not-found with a Pattern Lab link.
- A ready example’s card link opens the correct card; mobile Pattern Lab has no horizontal overflow; no external network requests or uncaught exceptions.

## Task 9 manual browser check (2026-12-19)

Ran headless Chrome against the `file://` app:
- Settings: default fields show 1 March 2027, capacity 3, buffer 12, six profile tags with three checked. Capacity changed to 1, saved, survives reload, Today shows 0 / 1 with no secondary queue item; restored to 3.
- Export: downloads `bcs52-progress-YYYY-MM-DD.json`, version 1, containing the completed card; notice is calm.
- Import: after completing a second card, importing the one-card export restores one completed card in storage and on Today. An invalid JSON file shows “Import failed” and leaves prior progress untouched.
- Reset: cancelling keeps progress; confirming clears `localStorage` and resets settings to defaults.
- Final Sprint boundary tested relative to the real run date (2026-12-19): exam date +13 days = Normal study (not Final Sprint); +12 days = Final Sprint. Final Sprint Plan explains paused new cards, shows “Paused” for active new cards, and does not use backlog language.
- Final Sprint Today: primary item is a 10-minute review; More shows mixed drill and another review. Completing review A increments Done today to 1/3 and removes A from the day. Mixed drill presents 8 untouched cards with hidden answers and unselected radios. Submitting with blanks stays on the page and records nothing. Marking one missed + seven correct records one drill event, Done today 2/3, marks the missed card needs-pass due in 2 days, and offers the remaining untouched card. Completing that review reaches 3/3 and shows “Today is done.” with no fourth item.
- Changing exam date via Settings to one day outside the buffer returns the Plan to Normal study.
- No external network requests or uncaught exceptions.

## First handoff — 2026-12-19

- Delivery stage: `first-handoff`.
- Content: 10 subjects, 237 planned cards, 103 mapped official lines; 21 ready cards, 216 in writing; 12/36 patterns ready (after the review fix that split discrete math into `math-pat-5`).
- Re-entry selection: 14 strength (5 English grammar, 5 math, 4 mental) + 7 non-strength P0/P1 (2 Bangla, 3 Bangladesh, 2 International).
- App: Today, card/review view, Full Map, Coverage, search, Pattern Lab, Plan, Settings, export/import/reset, re-entry queue, due reviews and Final Sprint with drill are implemented and browser-checked (see the task sections below).
- `README.md` and `scripts/next-batch.js` added; next batch starts with `en-grammar-corr-02`.
- Fresh-eyes first-handoff review: recorded in the execution ledger; blocking findings fixed before commit.

## First-handoff fresh-eyes review fixes (2026-12-19)

The first-handoff reviewer found three blocking issues and three important issues; all six were fixed with RED→GREEN coverage where testable:

- **Critical 1 — spelling card:** `bn-bakaran-banan-01` now teaches `‘সমিচীন’ নয় ‘সমীচীন’`, `‘উজ্জল’ নয় ‘উজ্জ্বল’`, and the `দ্বার`/`বার` distinction correctly; the explanation now says the difference is long ঊকার after হ (both forms have র্ + ত). Regression test added in `tests/data.test.js`.
- **Critical 2 — math patterns:** titles and mappings now agree: `math-pat-1` পাটিগণিত, `math-pat-2` বীজগণিত, `math-pat-3` সূচক-লগারিদম-ধারা, `math-pat-4` জ্যামিতি ও পরিমিতি; the five discrete cards moved to new planned `math-pat-5` (সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা). Pattern totals are now 36 planned / 12 ready / 24 in writing. Regression test added.
- **Critical 3 — malformed imports/stored state:** `importState` now rejects version-1 files whose settings/progress/history structure or entries would be silently dropped or coerced; the app boot path therefore backs up and flags structurally corrupt stored state instead of quietly resetting progress. Regression test covers 13 malformed shapes; valid export round-trip still passes.
- **Important 4 — Final Sprint due duplicate:** due reviews already queued are excluded from Final Sprint review candidates and from that queue's drill card list. Regression test added; the due card appears once.
- **Important 5 — unsupported frequency/certainty claims:** ready-card `why` lines were reworded to exam-value language (no “guaranteed”, “most frequent”, “recurring”, “নিশ্চিত” claims without corpus counts). Regression test added.
- **Important 6 — Coverage summary:** now states planned cards (237), ready cards (21) and in-writing cards (216) alongside official lines (103).

Minor reviewer notes were deferred to the ledger rather than bundled into this fix pass.

## Batch 2 — Task 11a (2026-12-19)

- Ready cards added (21, in priority order): `en-grammar-corr-02`, `bd-constitution-preamble-01`, `bd-constitution-rights-01`, `intl-organizations-un-01`, `geo-climate-change-01`, `geo-disaster-types-01`, `sci-physical-atom-01`, `sci-biology-nutrition-01`, `sci-biology-disease-01`, `ict-comp-architecture-01`, `ict-comp-number-01`, `ict-comp-virus-01`, `ict-it-internet-01`, `math-probability-01`, `ethics-values-01`, `ethics-governance-01`, `bn-bakaran-prayog-01`, `bn-bakaran-bakya-shuddhi-01`, `bn-bakaran-shabda-01`, `bn-bakaran-dhwani-01`, `bn-bakaran-shabda-02`.
- Selection: 16 P0 cards + 5 P1 Bangla cards, exactly the deterministic `next-batch.js --count 21` order after the first handoff.
- Ready patterns added (10, now 22/36): `bd-pat-3`, `intl-pat-4`, `geo-pat-2`, `geo-pat-3`, `sci-pat-1`, `sci-pat-2`, `ict-pat-1`, `ict-pat-2`, `math-pat-5`, `ethics-pat-1`.
- QA: all 21 answer keys independently re-solved from the stems and options; stored indices match. All examples are `bcs-style` with explanations and recall answers; no frequency statistics or past-paper claims were added. Every card is 15 minutes with five learn bullets, 82–140 words of teaching text, and a four-option example.
- QA corrections: `ict-comp-architecture-01` now states the speed order with explicit `দ্রুততম → ধীরতম` arrows; `bn-bakaran-dhwani-01` corrects the consonant classification to first/third অল্পপ্রাণ, second/fourth মহাপ্রাণ, first/second অঘোষ, third/fourth ঘোষ, fifth অনুনাসিক; `bn-bakaran-bakya-shuddhi-01` clarifies that `চেয়ে/অপেক্ষা` follows the comparison object; `geo-disaster-types-01` adds preparedness/shelter to reach the 80-word teaching target.
- Refresh flag: `intl-organizations-un-01` carries the 2026-12-19 verification date for UN membership (193; latest South Sudan, 2011) and should be rechecked before the exam. No other batch 2 card makes a volatile current-affairs claim.
- Cumulative after batch 2: 237 planned cards, 42 ready, 195 in writing; 22/36 patterns ready; 103 coverage lines; 16 ready strength-tag cards and 26 ready non-strength P0/P1 cards at the default profile.

## Batch 3 — Task 11b (2026-12-19)

- Ready cards added (21, in priority order): `bn-bakaran-pad-01`, `bn-bakaran-bakya-01`, `bn-bakaran-sandhi-02`, `bn-bakaran-samas-01`, `bn-med-charyapad-01`, `bn-med-vaishnav-01`, `bn-mod-bankim-01`, `bn-mod-rabindra-01`, `bn-mod-rabindra-02`, `bn-mod-nazrul-01`, `bn-mod-jibanananda-01`, `en-grammar-noun-02`, `en-grammar-pronoun-01`, `en-grammar-verb-01`, `en-grammar-verb-03`, `en-grammar-verb-04`, `en-grammar-prep-02`, `en-grammar-conj-01`, `en-grammar-clause-02`, `en-grammar-xform-01`, `en-grammar-idiom-01`.
- Selection: 11 P1 Bangla cards + 10 P1 English cards, exactly the deterministic `next-batch.js --count 21` order after Batch 2.
- Ready patterns added (2, now 24/36): `bn-pat-2`, `bn-pat-3`.
- QA: all 21 answer keys independently re-solved from the stems and options; stored indices match. All examples are `bcs-style` with explanations and recall answers; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 91–148 words of teaching text, and a four-option example.
- QA corrections: `bn-bakaran-sandhi-02` clarifies the ষ rule for ক/প/ফ and the দুঃখ exception; `bn-bakaran-bakya-01` uses a prayer/optative example for প্রার্থনাসূচক; `en-grammar-conj-01` replaces an unsupported “frequent” claim in `why` with neutral exam-value wording; `en-grammar-xform-01` completes the superlative example.
- Refresh flag: none; batch 3 is Bangla literature/grammar and English grammar with stable facts. No current-affairs card added.
- Cumulative after batch 3: 237 planned cards, 63 ready, 174 in writing; 24/36 patterns ready; 103 coverage lines; 26 ready strength-tag cards and 37 ready non-strength P0/P1 cards at the default profile.

## Batch 4 — Task 11c (2026-12-19)

- Ready cards added (21, in priority order): `en-lit-elizabethan-01`, `en-lit-romantic-01`, `en-lit-modern-novel-01`, `en-lit-quote-01`, `en-lit-work-01`, `bd-history-ancient-01`, `bd-history-colonial-01`, `bd-history-election-01`, `bd-history-1969-01`, `bd-history-sectors-01`, `bd-history-surrender-01`, `bd-agri-crop-01`, `bd-economy-plan-01`, `bd-industry-trade-01`, `bd-constitution-principles-01`, `bd-constitution-amendment-01`, `bd-government-legislature-01`, `bd-government-executive-01`, `bd-government-judiciary-01`, `intl-history-worldwars-01`, `intl-geopolitics-europe-01`.
- Selection: 5 English literature + 14 Bangladesh + 2 International P1 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 3.
- Ready patterns added (3, now 27/36): `en-pat-3`, `en-pat-4`, `intl-pat-1`.
- QA: all 21 answer keys independently re-solved from the stems and options; stored indices match. All examples are `bcs-style` with explanations and recall answers; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 116–150 words of teaching text, and a four-option example. Historical facts were cross-checked against independent references (1954 election 223/309 seats, 1970 election 167/169 and 288/300, 1969 dates, 11 sectors and 3 brigades, constitutional amendments, EU/NATO facts); mixed-script draft artifacts were removed before apply.
- Refresh flags (pre-exam check, current through 2026-12-19): `bd-economy-plan-01` (next five-year plan status), `bd-industry-trade-01` (export/remittance shares and ranking), `bd-constitution-principles-01` and `bd-constitution-amendment-01` (amendment/legal status; reports note a 2024 High Court ruling on parts of the 15th Amendment), `bd-government-legislature-01`, `bd-government-executive-01` and `bd-government-judiciary-01` (seat, division and local-government structure), and `intl-geopolitics-europe-01` (EU/NATO membership and the Russia–Ukraine war).
- Cumulative after batch 4: 237 planned cards, 84 ready, 153 in writing; 27/36 patterns ready; 103 coverage lines; 26 ready strength-tag cards and 58 ready non-strength P0/P1 cards at the default profile.

## Interactive option selection fix (2026-12-19)

- User report: choosing an option in a card did not work. Root cause: worked-example options in the card view were static `<li>` text with no buttons or click handling; Pattern Lab examples and drill questions had the same markup (only the drill's Got it/Missed radios were interactive).
- Fix: card, Pattern Lab and drill worked examples now render each option as a real `<button>` with `aria-pressed`; clicking selects one option per question, shows which letter was picked, and the answer reveal marks the correct option and any wrong pick with explicit text flags. Selection can be changed; answer stays hidden until the existing reveal is opened. No progress schema change; selection is practice interaction only.
- Regression check `.superpowers/browser_check_options.js` reproduced the failure before the fix (`Card example renders four selectable option buttons` FAIL) and passes after: 28 checks covering card selection/hint/reveal correctness, Pattern Lab, drill options plus existing radios, Recall reveal still working, 390px overflow, no external requests and no uncaught exceptions.
- `npm test` 55/55 pass; `npm run validate:first` ok; text scan clean.

## Batch 5 — Task 11d (2026-12-19)

- Ready cards added (21, in priority order): `intl-geopolitics-asia-01`, `intl-security-terror-01`, `intl-security-peace-01`, `intl-current-economy-01`, `intl-current-climate-01`, `intl-environment-diplomacy-01`, `intl-organizations-finance-01`, `intl-organizations-regional-01`, `geo-location-bd-01`, `geo-location-importance-01`, `geo-physical-bd-01`, `geo-environment-river-01`, `geo-climate-adaptation-01`, `geo-disaster-cycle-01`, `sci-physical-matter-01`, `sci-physical-acid-01`, `sci-physical-energy-01`, `sci-physical-wave-01`, `sci-physical-electricity-01`, `sci-biology-cell-01`, `sci-biology-genetics-01`.
- Selection: 8 International + 6 Geography + 7 General Science P1 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 4.
- Ready patterns added (1, now 28/36): `geo-pat-1` (auto-enabled from `.superpowers/remaining_patterns.json` when its first card was applied); the other eight patterns used by this batch were already ready.
- QA: all 21 answer keys independently re-solved from the stems and options after the final option ordering; stored indices match. Option order was varied across the batch (answer index distribution A/B/C/D = 4/6/6/5) and each explanation still matches the correct option and names the trap. All examples are `bcs-style` with explanations and recall answers; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 99–137 words of teaching text, and a four-option example. Cross-checked core facts: AUKUS members, UNSCR 1373/1267, R2P 2005, COP21 Paris, Rio Principle 7 CBDR, IMF/World Bank/WTO roles, regional-bloc headquarters, Bangladesh area/borders/divisions and maritime rulings, physiographic units, disaster-cycle stages, states of matter/sublimation, acid-base pH and rust, energy/nuclear distinctions, wave types and lens corrections, Ohm's law calculation, cell organelles and DNA base pairing.
- Refresh flags (pre-exam check, current through 2026-12-19): all 21 cards carry an explicit 2026-12-19 verification note and are flagged for pre-exam refresh, especially `intl-geopolitics-asia-01` (alliance alignments), `intl-security-terror-01` (active groups/sanctions lists), `intl-current-economy-01` (inflation, rates, tariffs, supply chains), `intl-current-climate-01` (COP30 and later decisions), `intl-environment-diplomacy-01` (climate finance pledges), `intl-organizations-finance-01` and `intl-organizations-regional-01` (membership/reform), `geo-location-bd-01` (administrative units), `geo-climate-adaptation-01` (NDC/NAP status), `geo-environment-river-01` (pollution data), `geo-disaster-cycle-01` (recent disasters/policy) and `sci-physical-energy-01` (Rooppur commissioning status).
- Cumulative after batch 5: 237 planned cards, 105 ready, 132 in writing; 28/36 patterns ready; 103 coverage lines; 26 ready strength-tag cards and 79 ready non-strength P0/P1 cards at the default profile.

## Batch 6 — Task 11e (2026-12-19)

- Ready cards added (21, in priority order): `sci-biology-photosynthesis-01`, `sci-biology-microbiology-01`, `sci-biology-human-01`, `sci-modern-universe-01`, `ict-comp-peripheral-01`, `ict-comp-os-01`, `ict-comp-database-01`, `ict-it-network-01`, `ict-it-cloud-01`, `ict-it-robotics-01`, `math-arith-real-01`, `math-arith-lcm-gcd-01`, `math-arith-interest-01`, `math-algebra-factor-01`, `math-algebra-simultaneous-01`, `math-exponent-01`, `math-sequence-apgp-01`, `math-geometry-line-angle-01`, `math-geometry-tri-quad-01`, `math-mensuration-solid-01`, `math-set-01`.
- Selection: 4 General Science + 6 ICT + 11 Mathematical Reasoning P1 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 5.
- Ready patterns added (2, now 30/36): `sci-pat-3` and `ict-pat-3` (auto-enabled from `.superpowers/remaining_patterns.json` when their first cards were applied); all math patterns (1–5) and the other science/ICT patterns used were already ready.
- QA: all 21 answer keys independently re-solved from stems and options; stored indices match. Option order varied (answer index distribution A/B/C/D = 6/5/5/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 82–149 words of teaching text, and a four-option example. Math formulas and numeric examples were recomputed; `math-arith-interest-01`'s explanation was corrected during QA (compound interest at 8% for 3 years is about 1,298.56, not 1,259.71), and `math-arith-lcm-gcd-01`'s `why` was reworded to remove certainty wording so the banned-claim test stays green.
- Refresh flags (pre-exam check, current through 2026-12-19): all 21 cards carry an explicit 2026-12-19 verification or QA note and are flagged for pre-exam refresh; pay particular attention to `ict-it-cloud-01`, `ict-it-robotics-01`, `ict-comp-os-01`, `ict-it-network-01` and `ict-comp-database-01` (product names, versions, AI tools and cyber-crime methods change), and to `sci-biology-human-01`/`sci-modern-universe-01` where numeric/health values should be rechecked.
- Cumulative after batch 6: 237 planned cards, 126 ready, 111 in writing; 30/36 patterns ready; 103 coverage lines; 37 ready strength-tag cards and 89 ready non-strength P0/P1 cards at the default profile.

## Batch 7 — Task 11f (2026-12-19)

- Ready cards added (21, in priority order): `math-permutation-01`, `math-statistics-01`, `mental-problem-01`, `mental-space-01`, `mental-numerical-02`, `ethics-relation-01`, `ethics-importance-01`, `ethics-development-01`, `ethics-institutions-01`, `ethics-accountability-01`, `bn-bakaran-banan-02`, `bn-bakaran-paribhasha-01`, `bn-bakaran-shabda-03`, `bn-bakaran-pratyay-01`, `bn-bakaran-samas-02`, `bn-med-charyapad-02`, `bn-med-krishnakirtan-01`, `bn-med-mangal-01`, `bn-med-muslim-01`, `bn-mod-fortwilliam-01`, `bn-mod-nazrul-02`.
- Selection: 2 Mathematical Reasoning + 3 Mental Ability + 5 Ethics + 11 Bangla P1/P2 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 6.
- Ready patterns added (3, now 33/36): `mental-pat-2`, `mental-pat-3` and `ethics-pat-2` (auto-enabled from `.superpowers/remaining_patterns.json` when their first cards were applied); all other patterns used were already ready.
- QA: all 21 answer keys independently re-solved from stems and options after final option ordering; stored indices match. Option order varied (answer index distribution A/B/C/D = 5/5/6/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 100–150 words of teaching text, and a four-option example. Math worked examples recomputed (BOOK permutations 4!/2! = 12; median of 3, 8, 6, 5, 20 is 6; 19.8% of 504 ≈ 100). Bangla spelling/grammar checked: ণত্ব examples (ঋণ, তৃণ, বর্ণ, ভীষণ; কারণ/রামায়ণ/ভীষণ), তদ্ধিত (মেধাবী = মেধা + বিন্), সমাস ব্যাসবাক্য, চর্যাপদ শব্দ (ডোম্বী, শবরী, কাপালী), শ্রীকৃষ্ণকীর্তন (বসন্তরঞ্জন রায় বিদ্বদ্বল্লভ, ১৯০৯), মঙ্গলকাব্য (মুকুন্দরাম—চণ্ডীমঙ্গল, ঘনরাম—ধর্মমঙ্গল), আলাওল (পদ্মাবতী, তোহফা), ফোর্ট উইলিয়াম কলেজ (১৮০০), নজরুলের নাটক/উপন্যাস/গল্পের ধরন. One post-apply wording trim brought `mental-space-01` teaching text to exactly 150 words.
- Refresh flags (pre-exam check, current through 2026-12-19): no volatile current-affairs claims; `math-permutation-01`, `math-statistics-01`, `bn-bakaran-banan-02`, `bn-med-charyapad-02`, `bn-med-krishnakirtan-01` and `bn-med-muslim-01` carry a 2026-12-19 verification note, and `ethics-development-01` mentions development data/projects that should be rechecked before the exam. Medieval dates retain their stated scholarly differences of opinion.
- Cumulative after batch 7: 237 planned cards, 147 ready, 90 in writing; 33/36 patterns ready; 103 coverage lines; 42 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Batch 8 — Task 11g (2026-12-19)

- Ready cards added (21, in priority order): `bn-mod-upanyas-01`, `bn-mod-bdpoetry-01`, `bn-mod-award-01`, `en-grammar-adjadv-01`, `en-grammar-word-01`, `en-lit-jacobean-01`, `en-lit-metaphysical-01`, `en-lit-victorian-01`, `en-lit-modern-poetry-01`, `en-lit-modern-drama-01`, `en-lit-quote-02`, `en-lit-quote-03`, `en-lit-work-02`, `bd-history-medieval-01`, `bd-history-powers-01`, `bd-agri-food-01`, `bd-population-census-01`, `bd-economy-income-01`, `bd-industry-bank-01`, `bd-politics-party-01`, `bd-politics-relation-01`.
- Selection: 3 Bangla + 10 English (2 grammar, 8 literature) + 8 Bangladesh P2 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 7.
- Ready patterns added: none (still 33/36); every pattern used was already ready.
- QA: all 21 answer keys independently re-solved from stems and options after final option ordering; stored indices match. Option order varied (answer index distribution A/B/C/D = 5/5/6/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 132–150 words of teaching text, and a four-option example. Literature quotations were checked against the source lines (Wordsworth, Coleridge, Byron, Shelley, Keats, Tennyson, Browning, Arnold, Hopkins, Christina Rossetti, Eliot, Yeats, Auden, Wilde); novel settings, play characters, grammar rules and Bangladesh facts (Hussain Shahi/Ilyas Shahi, 1610 Dhaka capital, 1666 Chittagong, 1971–74 recognition and UN admission, census and national-income formulas, banking/insurance/BOP, party origins and election rules) were cross-checked.
- Refresh flags (pre-exam check, current through 2026-12-19): `bd-politics-relation-01` (current political events and election schedule), `bd-politics-party-01` (party organisation/registration updates), `bd-economy-income-01` (budget size, deficit and ADP figures), `bd-industry-bank-01` (reserves, exchange rate, bank numbers), `bd-population-census-01` (final 2022 census counts and indicators), `bd-agri-food-01` (food programme details and policy), `bd-history-powers-01` (diplomatic recognition/current relations), and the Bangla literature/award cards (`bn-mod-*`) and `bn-med-*`-style dates where publication/award lists can change. All cards with dates/current data carry the 2026-12-19 verification note.
- Cumulative after batch 8: 237 planned cards, 168 ready, 69 in writing; 33/36 patterns ready; 103 coverage lines; 44 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Batch 9 — Task 11h (2026-12-19)

- Ready cards added (21, in priority order): `bd-achievements-people-01`, `intl-history-colonial-01`, `intl-geopolitics-mideast-01`, `intl-security-nuclear-01`, `intl-security-alliance-01`, `intl-current-election-01`, `intl-current-development-01`, `intl-environment-biodiversity-01`, `intl-organizations-brics-01`, `intl-organizations-treaty-01`, `geo-location-region-01`, `geo-physical-resource-01`, `geo-physical-climate-01`, `geo-environment-main-01`, `geo-climate-sectors-01`, `sci-physical-carbon-01`, `sci-physical-measure-01`, `sci-physical-magnet-01`, `sci-physical-heat-01`, `sci-biology-taxonomy-01`, `sci-biology-reproduction-01`.
- Selection: 1 Bangladesh + 9 International + 5 Geography + 6 General Science P2 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 8.
- Ready patterns added (1, now 34/36): `bd-pat-4` (auto-enabled from `.superpowers/remaining_patterns.json` when its first card was applied); all other patterns used were already ready. Still in writing: `bn-pat-4`, `ethics-pat-3`.
- QA: all 21 answer keys independently re-solved from stems and options after final option ordering; stored indices match. Option order varied (answer index distribution A/B/C/D = 5/5/6/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 137–150 words of teaching text, and a four-option example. Cross-checked core facts: national awards/institutions (Bangla Academy 1955, Shilpakala 1974, Shishu Academy 1976, National Museum 1913/1983), Bandung 1955 and NIEO 1974, OPEC/Sykes-Picot/Balfour and Arab-Israeli milestones, NPT 1968/1970 and CTBT 1996, NATO Article 5 and alliances, 2024–2026 elections, SDGs/FfD4 Sevilla 2025, CBD/GBF 30×30 and BBNJ in force 17 January 2026, BRICS expansion/G7/G20 hosts, ICJ/ICC/VCLT, South Asia/Bay of Bengal and 2012/2014 maritime rulings, water/soil/mineral/forest distribution, monsoon/Köppen, ecology and Bangladesh environment challenges, climate-sector adaptation/mitigation, carbon allotropes, SI units/dimensions, magnetism/transformer induction, thermodynamics/Carnot efficiency, taxonomy/nomenclature, and maternal-child health/EPI.
- Refresh flags (pre-exam check, current through 2026-12-19): `intl-current-election-01`, `intl-current-development-01`, `intl-environment-biodiversity-01`, `intl-organizations-brics-01`, `intl-geopolitics-mideast-01`, `geo-climate-sectors-01`, `geo-physical-resource-01` (Ganges treaty renewal/expiry), `sci-biology-reproduction-01` (vaccine schedule/TCV and health data) and `bd-achievements-people-01` (award lists) carry explicit 2026-12-19 verification wording and are flagged for pre-exam refresh; `geo-location-region-01`, `sci-physical-heat-01` (Rooppur schedule) and the remaining batch cards with dated verification notes should also be rechecked for changed facts before the exam.
- Cumulative after batch 9: 237 planned cards, 189 ready, 48 in writing; 34/36 patterns ready; 103 coverage lines; 44 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Batch 10 — Task 11i (2026-12-19)

- Ready cards added (21, in priority order): `sci-modern-space-01`, `sci-modern-earth-01`, `sci-modern-atmosphere-01`, `sci-modern-disaster-01`, `sci-modern-electronics-01`, `ict-comp-performance-01`, `ict-comp-embedded-01`, `ict-comp-history-01`, `ict-it-ecommerce-01`, `ict-it-cellular-01`, `ict-it-daily-01`, `ict-it-social-01`, `math-arith-profit-loss-01`, `math-algebra-inequality-01`, `math-series-sum-01`, `math-geometry-circle-01`, `math-combination-01`, `mental-problem-02`, `mental-spelling-01`, `mental-mechanical-01`, `mental-mechanical-02`.
- Selection: 5 General Science + 7 ICT + 5 Mathematical Reasoning + 4 Mental Ability P2 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 9.
- Ready patterns added: none (still 34/36); every pattern used was already ready. Still in writing: `bn-pat-4`, `ethics-pat-3`.
- QA: all 21 answer keys independently re-solved from stems and options; stored indices match. Option order varied (answer index distribution A/B/C/D = 5/5/6/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 113–150 words of teaching text, and a four-option example. Examples recomputed: escape velocity 11.2 km/s; 1 TB = 1024 GB; 450→540 profit 20%; x²−5x+6<0 → 2<x<3; 1+1/2+… = 2; chord 16 cm from radius 10 and distance 6; 7C3 = 35; data sufficiency statement (2) alone; wheelbarrow class 2; idler gear keeps direction same and halves speed.
- Refresh flags (pre-exam check, current through 2026-12-19): volatile ICT cards carry explicit 2026-12-19 cutoff wording and are flagged for pre-exam refresh—`ict-it-social-01` (platform ownership/features/policies), `ict-it-ecommerce-01` (platforms, payment fees and guidelines), `ict-it-cellular-01` (operators, spectrum and generation status), `ict-it-daily-01` (apps/services/security), `ict-comp-embedded-01` (IoT products/protocols/security), `ict-comp-performance-01` (device capacities/standards) and `ict-comp-history-01` (latest generations/milestones). Science modern cards also carry the cutoff where space missions, earthquake/tsunami events, cyclone names/forecasting systems and electronics experiments change (`sci-modern-space-01`, `sci-modern-earth-01`, `sci-modern-atmosphere-01`, `sci-modern-disaster-01`, `sci-modern-electronics-01`). Math and mental cards are stable, with math verification notes on methods.
- Cumulative after batch 10: 237 planned cards, 210 ready, 27 in writing; 34/36 patterns ready; 103 coverage lines; 53 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Batch 11 — Task 11j (2026-12-19)

- Ready cards added (21, in priority order): `mental-space-02`, `mental-numerical-03`, `ethics-benefit-01`, `ethics-cost-01`, `ethics-civil-01`, `ethics-education-01`, `bn-med-shakta-01`, `bn-med-translation-01`, `bn-mod-teen-01`, `bn-mod-postwar-01`, `bn-mod-natak-01`, `bn-mod-postlib-01`, `en-grammar-comp-01`, `en-lit-21st-01`, `en-lit-movements-01`, `bd-population-ethnic-01`, `bd-economy-poverty-01`, `bd-politics-civil-01`, `bd-achievements-culture-01`, `geo-environment-biodiversity-01`, `geo-disaster-early-01`.
- Selection: 2 Mental + 4 Ethics + 6 Bangla + 3 English + 4 Bangladesh + 2 Geography P2/P3 cards, exactly the deterministic `next-batch.js --count 21` order after Batch 10.
- Ready patterns added (2, now 36/36): `bn-pat-4` (via `bn-mod-natak-01`) and `ethics-pat-3` (via `ethics-civil-01`/`ethics-education-01`), auto-enabled from `.superpowers/remaining_patterns.json`. No patterns remain in writing.
- QA: all 21 answer keys independently re-solved from stems and options after final option ordering; stored indices match. Option order varied (answer index distribution A/B/C/D = 5/5/6/5); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 116–150 words of teaching text, and a four-option example. Examples recomputed/checked: 35 + 25 − 10 = 50 in a class of 60; (500 − 400)/400 = 25%. Cross-checked core facts: Venn counting and percentage-point distinction; ethics benefits/costs, civil society vs pressure group and primary/secondary socialisation agents; Shakta padavali (Ramprasad Sen, Kamalakanta, ‘মন রে কৃষি কাজ করে’); medieval Ramayana/Mahabharata translations and romances (Krittibas Ojha, Kabiindra Parameshwar, Srikara Nandi, Yusuf-Zuleikha); Kallol (1923, Dinesh Kumar Roy, Nazrul’s ‘বিদ্রোহী’ 1922, Jibanananda); Jasimuddin, Farrukh Ahmad and post-war poets; Bengali drama/essay traditions (Dinabandhu Mitra’s Nil Darpan 1860, Rabindranath, Nazrul, Bijon Bhattacharya’s Nabanna 1944, Selim Al Deen, Pramatha Chaudhuri); post-liberation and diaspora literature; paragraph/application composition; postcolonial/contemporary writers (Achebe, Ngugi, Rhys, Rushdie, Roy, Naipaul 2001, Walcott 1992, Coetzee 2003, Ishiguro 2017, Lahiri, Ali, Anam); literary movements and terms; ethnicity, ethnic groups and 2022 census (16.98 crore, 1.22% growth, Article 23A/15th Amendment, first census 1974); poverty vicious cycle, microcredit and social safety-net programmes (Grameen Bank 1983, Yunus Nobel 2006, NSSS 2015); civil society/pressure groups; sports/cinema/media/culture (first full-length film ‘মুখ ও মুখোশ’ 1956, BTV 1964, BSS 1972, UNESCO elements, Bangla Academy 1955); Sundarbans (10,000 km² total / ~6,000 km² Bangladesh, Ramsar 1992, World Heritage 1997, forest law 1927, wildlife law 2012); disaster cycle, CPP 1972 after the 1970 Bhola cyclone, shelters and CBDM.
- Refresh flags (pre-exam check, current through 2026-12-19): volatile and social-context cards carry explicit 2026-12-19 verification wording and are flagged for pre-exam refresh—`ethics-civil-01` (organisations and examples), `ethics-education-01` (education policy/programmes), `bd-population-ethnic-01` (census counts and ethnic-group numbers), `bd-economy-poverty-01` (poverty rates, allowance amounts and programme details), `bd-politics-civil-01` (organisation names/roles), `bd-achievements-culture-01` (awards, players and UNESCO/event lists), `geo-environment-biodiversity-01` (forest statistics and protected areas) and `geo-disaster-early-01` (new shelters, warning systems and recent disasters). Literature cards (`bn-med-shakta-01`, `bn-med-translation-01`, `bn-mod-teen-01`, `bn-mod-postwar-01`, `bn-mod-natak-01`, `bn-mod-postlib-01`) also carry verification notes for publication dates/author lists and scholarly differences; Mental and English grammar/literature cards are stable.
- Cumulative after batch 11: 237 planned cards, 231 ready, 6 in writing; 36/36 patterns ready; 103 coverage lines; 56 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Batch 12 — Task 11k (2026-12-19)

- Ready cards added (6, in priority order): `sci-modern-evolution-01`, `sci-modern-agriculture-01`, `ict-comp-field-01`, `ict-it-mobile-01`, `ict-it-techgiants-01`, `ethics-bangladesh-01`.
- Selection: final 6 General Science + ICT + Ethics P3 cards, exactly the deterministic `next-batch.js --count 6` order after Batch 11.
- Ready patterns added: none (already 36/36); every pattern used was already ready.
- QA: all 6 answer keys independently re-solved from stems and options; stored indices match. Option order varied (answer index distribution A/B/C/D = 1/2/2/1); each explanation matches the correct option and names the trap. All examples are `bcs-style`; no frequency statistics or past-paper claims. Every card is 15 minutes with five learn bullets, 122–147 words of teaching text, and a four-option example. Cross-checked facts: Miller–Urey 1953 and Darwin’s Origin of Species 1859, photosynthesis/ozone, 71% ocean, phytoplankton and coral reefs, 2012/2014 maritime boundary rulings; apiculture/sericulture/pisciculture/horticulture definitions and Bangladesh examples; ICT use in agriculture, health, education, communication and sports plus digital-divide/privacy limits; smartphone components, 2G–5G distinctions, GPS vs Bluetooth/NFC/fingerprint, security and e-waste; Google/Alphabet 2015, Microsoft, IBM 1911/1924, cloud service models; Bangladesh RTI Act 2009, ACC 2004, good-governance challenges and citizen/institution roles.
- Refresh flags (pre-exam check, current through 2026-12-19): all six carry explicit 2026-12-19 verification wording and are flagged for pre-exam refresh where facts can change—`ict-comp-field-01` (government e-services and platforms), `ict-it-mobile-01` (apps, networks and security features), `ict-it-techgiants-01` (executives, ownership, products and acquisitions), `ethics-bangladesh-01` (cases, laws and institutional facts), and the two science-application cards (`sci-modern-evolution-01` species/marine-policy data, `sci-modern-agriculture-01` production statistics and projects).
- Cumulative after batch 12: 237 planned cards, **237 ready**, **0 in writing**; **36/36 patterns ready**; 103 coverage lines; 56 ready strength-tag cards and 94 ready non-strength P0/P1 cards at the default profile.

## Next steps

All planned cards are ready. Task 12 now sets `data/meta.js` `deliveryStage: 'complete'` and `contentCurrentThrough` to the completion date, runs `npm run validate:complete` and the final offline/browser audit, updates README and this ledger to complete stage, and hands off. Target/full-corpus completion: 2027-01-31 (content current through 2026-12-19).
