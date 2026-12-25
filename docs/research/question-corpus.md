# Question corpus and pattern evidence

Reviewed through: 2026-12-19
Scope rule: the 51st BCS is a special (doctors-only) examination and is excluded. No frequency counts are published unless the reviewed set supports them.

## Sources actually reviewed

| ID | Source | Exam | Source type | URL | Used for | Reliability notes |
|---|---|---|---|---|---|---|
| S1 | BCS Job Solution — “47th BCS Preliminary Exam” question bank (200 items with answers and explanations) | 47th BCS Preliminary (19 Sep 2025) | Independent compiled question bank; not an official BPSC paper | https://bcsjobsolution.com/bcs-question-bank/detail.php?id=29 | Topic/pattern spotting across Bangla, English, mathematics, mental ability, Bangladesh, international, science, ICT and ethics | Useful for question stems and recurring angles. Some explanations are verbose or contain wording errors; answer keys must be checked independently. Not used for frequency claims. |
| S2 | Live MCQ — “47th BCS Question Solution PDF” page | 47th BCS Preliminary (19 Sep 2025) | Independent publisher’s solution listing; not an official BPSC paper | https://web.livemcq.com/47th-bcs-question-solution-pdf | Cross-checking the 47th topic list and English/math/mental question angles | Medium reliability. The page skips a number in its 47th solution listing and contains at least one ambiguous visual-reasoning item; used only for pattern spotting. |
| — | ExamDAO page reached from a search snippet claiming “48th BCS English” | — | Not a BCS source | https://examdao.com/questions/4858/who-composed-paradise-lost | None | The live page was an HSC Higher Mathematics question, not a BCS paper. Excluded after opening. Recorded here so the link is not reused as BCS evidence. |

None of the reviewed items is an official BPSC question paper, so items written for the first card batch are labelled `bcs-style`. An `actual-bcs` label requires an official or photo-verified paper; `recalled-bcs` requires a dated, attributable recalled compilation.

## Queued for review (not yet reviewed, not used)

- Direct full papers / complete solution sets for the 48th, 49th and 50th general BCS preliminaries, and the 46th and earlier general exams as needed for later batches.
- A first-hand review of the 47th BCS PDF hosted by Live MCQ (previously only the HTML solution page was opened).
- Verify official BPSC question papers wherever the commission publishes them.

No pattern in later batches may claim a year or frequency until its source is added to the table above.

## Topic-level findings from the 47th BCS review

These are observations from questions read in S1/S2, not statistical estimates.

- **English (47th items 36–52 observed):** grammar dominates the measuring set—part-of-speech function in context, preposition, non-finite/gerund, transitive–intransitive verb, clause type, idiom, spelling, singular/plural, prefix and passive transformation. Literature asks author–work and quotation matching. This supports the first-handoff mix: grammar rules first, literature and quotations right behind.
- **Mathematics (47th items 167–175 observed):** number series, logarithm, geometric progression, circle area from an inscribed square, work-rate arithmetic, straight-line equation, combination `nCr`, set intersection and ball-drawing probability. The pattern is definition/formula application with a clean shortcut, not long derivations.
- **Mental ability (47th items 176–190 observed):** analogy, letter coding, direction displacement, circular seating, spelling, gear rotation, collision type, figure odd-one-out and number-grid completion. Several items consume time if drawn poorly; the cards therefore teach a diagram-first routine.
- **Bangla (47th items 1–35 observed):** correct spelling and terminology, sandhi/samas-type language usage, and literary history from Charyapad through modern writers (for example, Sri Krishna Kirtan, Mangal Kavya, Rabindranath, Nazrul, Jibanananda and Jasimuddin). It is not enough to memorise author names; work-to-author and term-to-definition links are asked.
- **Bangladesh Affairs / Ethics (47th observed):** language-movement and constitutional-article facts, plus ethics concepts and good-governance history (World Bank’s 1992 report, UNCAC). Paired dates/terms are the main distractor pattern.
- **International Affairs and environment:** the reviewed 47th items use actor–date–place–effect stems. For the 52nd, these must be refreshed to a declared current-through date. Climate cards therefore pair the stable treaty architecture (UNFCCC 1992, Kyoto 1997, Paris 2015) with a visible refresh flag.
- **Current-affairs refresh:** later current-affairs cards must state their own current-through date and be reviewed again before the exam; no permanent “current” claim is allowed.

## First-handoff patterns covered (12)

`bn-pat-1`, `en-pat-1`, `en-pat-2`, `bd-pat-1`, `bd-pat-2`, `intl-pat-2`, `intl-pat-3`, `math-pat-1`, `math-pat-2`, `math-pat-3`, `math-pat-4`, `mental-pat-1`.

Each of these has `howAsked`, `trap`, and at least one source-labelled worked example linked from a ready card. All first-handoff examples are `bcs-style`; this is stated per card and in the Pattern Lab label.

## Exam bank source addition (2026-12-26)

The Exam Hall no longer uses lesson drills. Its 200-question bank (`data/exam-bank.js`) is compiled from the independent bd3schools pages already listed in `docs/research/past-prelims-analysis.md`:

| ID | Source | Exam | Type | URL | Used for |
|---|---|---|---|---|---|
| BD3-50 | bd3schools 50th BCS question solution | 50th BCS Preliminary (30 Jan 2026) | Independent compilation, not an official BPSC paper | https://bd3schools.com/bcs/50th-bcs-question-solution | 142 selected items mapped by the 50th blueprint: Bangla 1-30, English 31-60, Math 61-80, Mental 81-95, ICT 96-110, Science 111-125, Bangladesh 126-150, International 151-175, Geography 176-185, Ethics 186-200 |
| BD3-47 | bd3schools 47th BCS question solution | 47th BCS Preliminary (19 Sep 2025) | Independent compilation, not an official BPSC paper | https://bd3schools.com/bcs/47th-bcs-question-solution | 58 fill items for the cleaned pool: Bangla 1-35, English 36-70, Bangladesh 71-100 (plus misplaced #161), International 101-120, Geography 121-130, Science 131-145, ICT 146-160, Math 162-175, Mental 176-190, Ethics 191-200 |

- Labels: these items use `sourceType: compiled-bcs` (shown as "Compiled past paper — 50th/47th BCS ... independent bd3schools compilation, not official BPSC"). They are not labelled `actual-bcs`.
- Selection: all 200 are mapped to the 50th blueprint (30/30/25/25/10/15/15/20/15/15). Questions were excluded when the correct option was uniquely the longest, the correct text appeared verbatim in the stem, options included all/none-of-the-above, the item depended on a missing figure, or the compiled key was known to be flawed/ambiguous. The screening is enforced by `tests/exam-core.test.js`; excluded examples remain documented in `.superpowers` scratch only.
- Explanations in `data/exam-bank.js` are short hand-written notes, not copies of the source site's long explanations. Answer indices come from the compiled key and were reviewed against the question/options; known flawed keys (e.g. 50th #159, 47th #146/#147/#164) were excluded. Dated items (NATO accession, Operation Midnight Hammer, 2022 census, etc.) carry `currentThrough: 2026-12-22` and must be refreshed before the 52nd exam.
- The 1,422 card drill questions remain lesson practice only and are not part of the exam bank.

## Exam bank expansion: 46th and 45th BCS compilations (2026-12-26)

| ID | Source | Exam | Type | URL | Used for |
|---|---|---|---|---|---|
| BD3-46 | bd3schools 46th BCS question solution | 46th BCS Preliminary (26 Apr 2024) | Independent compilation, not an official BPSC paper | https://bd3schools.com/bcs/46th-bcs-question-solution | 147 selected items mapped to the 50th blueprint. bd3schools page order (not official BPSC order): Bangladesh 1-30, Math 31-45, Mental 46-60, Ethics 61-70, Science 71-85, ICT 86-100, International 101-120, Geography 121-130, English 131-165, Bangla 166-200. Missing on source page: #39, #58, #60, #131 |
| BD3-45 | bd3schools 45th BCS question solution | 45th BCS Preliminary (19 May 2023) | Independent compilation, not an official BPSC paper | https://bd3schools.com/bcs/45th-bcs-question-solution | 53 selected items mapped to the 50th blueprint: Bangla 1-35, English 36-69 (the compilation places #70 "Meteorology" at the end of the English block; reclassified to Geography), Math 71-85, Science 86-100, ICT 101-115, Mental 116-130, Bangladesh 131-160, International 161-180, Geography 181-190 (plus #70), Ethics 191-200. Missing on source page: #121, #124, #126 |

- Selection: each paper was mapped to the 50th blueprint quotas by subject content; 200 extra items were chosen (46th first, then 45th for remaining subject slots) after the same quality screen: no answer text repeated in the stem, no uniquely-longest correct option, no all/none-of-the-above correct option, no figure-dependent stems/options, no duplicates of existing bank items. Manual exclusions for flawed/ambiguous keys: 46th #46 (direction key contradicts its explanation), 46th #85 (correct option is all-of-the-above), 46th #135/#148/#149/#150 (ambiguous or malformed English items), 45th #118 (incomplete premise; source itself calls it confusing), 45th #192 (ambiguous prerequisite question).
- OCR typos normalized in selected items: 46th #47 numbering "(8)" -> "(৪)"; #99 "Applied Al"/"Applied I0T" -> "Applied AI"/"Applied IoT"; #129 "অন্তভুর্ক্ত" -> "অন্তর্ভুক্ত"; #138 "pre-caucious" -> "precautious"; #154 "quit" -> "quiet"; #157 "thou" -> "thy"; #158 "complied" -> "compiled"; #181 "সহজঘানী" -> "সহজযানী".
- Combined bank: **400** compiled items (Bangla 60, English 60, Bangladesh 50, International 50, Geography 20, Science 30, ICT 30, Math 40, Mental 30, Ethics 30), all `sourceType: compiled-bcs` with source URL/ref/year, `currentThrough: 2026-12-26`, and short hand-written explanations (not copied from the source site). Full Mock 01 filters to BD3-50/47, Full Mock 02 filters to BD3-46/45; 16 curated topic tests (`data/topic-tests.js`) reference explicit exam-bank IDs only.
- The 47th #161 page-order anomaly noted earlier still applies to BD3-47; no official BPSC paper was downloaded or claimed.
