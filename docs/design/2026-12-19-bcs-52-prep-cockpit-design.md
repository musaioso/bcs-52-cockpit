# BCS 52 Preparation Cockpit — Design

Date: 2026-12-19
Status: Approved (2026-12-19)
Working name: **BCS 52 Cockpit** — *one card at a time*

## 1. Intent and why

The user is preparing for the 52nd BCS Preliminary in March 2027. This is a retry after four unsuccessful attempts, with two attempts left. Their strengths are English grammar, mathematical reasoning and mental ability, but those strengths are rusty after months away. Most other subjects feel like a blur.

The problem is not primarily access to information. It is that the whole syllabus feels like one behemoth, so starting feels impossible. The user explicitly asked for the syllabus broken down to its core into **15–20 minute portions**, so that sitting down to study feels small, finishable and safe to begin.

The product is therefore a **local, offline study cockpit** that:

- makes the entire syllabus visible, finite and auditable, so nothing is silently left out;
- hides the mountain during a study session and exposes only the next 15–20 minute card;
- turns exam-pattern analysis into short, explained examples attached to what is being learned;
- rebuilds the daily path around real completion rather than guilt or an ideal timetable.

## 2. Source basis and current facts

Syllabus basis: **BCS Preliminary Test syllabus, 50th BCS (2025), BPSC, published 9 December 2025** — the latest full official preliminary syllabus verified during this design. The 52nd general BCS circular was not published at the time of design. The 51st BCS is a special (doctors-only) examination and is not the basis.

The 50th BCS preliminary framework:

| Subject | Marks |
|---|---:|
| Bangla Language and Literature | 30 |
| English Language and Literature | 30 |
| Bangladesh Affairs | 25 |
| International Affairs | 25 |
| Geography (Bangladesh and the World), Environment and Disaster Management | 10 |
| General Science | 15 |
| Computer and Information Technology | 15 |
| Mathematical Reasoning | 20 |
| Mental Ability | 15 |
| Ethics, Values and Good Governance | 15 |
| **Total** | **200** |

Format: 200 MCQs, 2 hours, 0.50 marks deducted per wrong answer. The exam date is currently assumed to be **March 2027**; exact date unknown.

Product implication: the app must show that it is built on the 50th syllabus, and make the exam date editable. If the 52nd circular changes anything, the content map and marks table must be easy to update.

## 3. Goals, non-goals and anti-goals

### Goals

1. Cover every official syllabus line across all 10 subjects, with an explicit coverage map from official text to study content.
2. Break all content into **cards of 15–20 minutes**, each with a visible finish line and no card longer than 20 minutes.
3. Give the user a single obvious next action on opening the app: start **one** card.
4. Make progress visible and completion-based, while keeping low-priority material on the full map.
5. Provide BCS-specific question-pattern analysis with worked, explained examples, not just summaries.
6. Help rebuild rusty strengths early and then carry that momentum into weaker, high-value areas.
7. Work fully offline by opening a local file in a browser, with progress saved locally and exportable.

### Non-goals

- A full-length timed mock-test engine or a large scored question bank.
- Accounts, cloud sync, mobile app, server, or AI tutor.
- Covering the written or viva stages.
- Replacing official notifications; the app is a study tool, not an exam authority.
- Exhaustive coverage of future current affairs after the content cutoff date.

### Anti-goals

- Showing the entire syllabus, backlog counts or long checklists on the home screen.
- Red overdue counters, streak-loss guilt, or punishing the user for missed days.
- Long lessons that recreate the behemoth in another form.
- Hiding low-priority topics from the map; they can be deferred from the daily path, not deleted from the syllabus.
- Inventing frequency statistics or presenting memory-based questions as verified official papers.
- Requiring internet, installation, login or a running server.

## 4. Constraints

- Time to exam: roughly 10–12 weeks from design date.
- User is currently free but has very limited tolerance for long sittings and feels the task is too large to complete.
- The primary unit of work must be 15–20 minutes.
- Exact exam date, final 52nd circular and final subject changes are not yet known.
- The interface needs to handle both English and Bangla comfortably.
- All content and state must remain usable on a normal Windows browser without a network connection.

## 5. Approaches considered

1. **Printable workbook** — subject booklets, paper checklist, paper daily plan.
   - Pros: least distracting; tactile; no browser needed.
   - Cons: manual re-planning, no automatic progress, easy to lose the thread; a thick booklet can itself look like the behemoth.

2. **Markdown field manual** — plain-text subject files with checklists and lesson notes.
   - Pros: fast to produce, editable, portable, transparent.
   - Cons: still reads as a long document; weak at showing only the next small step; manual progress tracking.

3. **Local browser cockpit** — a static offline web app whose content lives in plain files.
   - Pros: can show only today's next card; tracks progress automatically; can re-plan after misses; can present pattern examples interactively with revealed answers; still works without a server or internet.
   - Cons: more build and verification work than a document set.

**Chosen approach: 3, local browser cockpit**, with content kept in plain data files and an optional printable card view later. The user's bottleneck is activation and perceived size, so the interface itself must do the job of reducing the mountain to one card.

## 6. Product design

### 6.1 The core unit: a 15–20 minute card

Everything in the learning experience is built around a **card**.

- Each card targets one small, named, testable outcome (an "atom").
- Every card is designed to take **15 or 20 minutes**, including reading, example and recall. No new-learning card exceeds 20 minutes.
- If a topic needs more than 20 minutes, it becomes several consecutive cards (e.g., Card 1, Card 2), never a single mega-card.
- A card contains, in order:
  1. **Title as an outcome** — e.g. "Use subject–verb agreement with intervening phrases", not just "Subject–Verb Agreement".
  2. **Why it matters** — one line on exam value, with priority band.
  3. **Learn** — 3–5 short bullets or a compact worked explanation (roughly 80–150 words; maths cards use a worked problem instead of prose).
  4. **How BCS asks it** — 1–2 sentences on the typical stem, angle or trap.
  5. **Worked example** — a BCS-style MCQ with four options, hidden answer and a short explanation of why the right answer is right and the main trap is wrong.
  6. **60-second recall** — one active-recall prompt; answer revealed on demand.
  7. **Finish controls** — "Done — felt solid" and "Done — need another pass".
- The UI states the time on the start button ("Start 15 min card"), so the user knows the exact size of the commitment before sitting down.
- Cards are grouped into **topics** and **chapters**, but those are optional deep-dive views. The daily path only ever opens one card.

### 6.2 Content hierarchy and coverage

Hierarchy:

```
Subject (10)
  → Chapter / official syllabus area
    → Topic (short briefing + card sequence)
      → Card (15–20 min; the daily unit)
```

Every card belongs to exactly one topic. Every topic belongs to one chapter. Every chapter belongs to one subject.

Completeness is handled at two levels:

1. **Official coverage map**: every meaningful line/phrase of the 12-page official syllabus is transcribed and linked to at least one topic and card. The app has a "Coverage" view showing each official line, its mapped cards and the user's progress on them.
2. **Study inventory**: a numbered list of all cards under each subject, ordered by priority. No card is hidden from the Full Map.

Open-ended wording such as "ইত্যাদি" (etc.) and "world recent and ongoing events" cannot literally mean infinite content. Scope rule: cover every named item in the syllabus plus the high-yield, exam-relevant items implied by the official list; for current affairs, set a clear "current through" date and mark those items for pre-exam refresh.

### 6.3 Priority and ordering

Priority is a study-order recommendation, not a claim that omitted items will not be examined.

Each card receives a **priority band**:

- **P0 — Secure first**: high exam value and finite learning cost; usually foundational; best return per minute.
- **P1 — Core**: frequent and important, slightly higher cost or narrower.
- **P2 — Coverage**: still on the map; lower frequency or higher cost.
- **P3 — Spare-time**: low-frequency facts or open-ended enrichment; shown only after higher bands or in spare moments.

Initial banding uses this rubric:

- marks weight of the subject;
- observed frequency and consistency in the analyzed general BCS papers;
- prerequisite value (does it unlock other cards?);
- learning cost (cards and time needed to reach a correct answer);
- volatility (facts that expire or refer to a moving target move down unless they are high-frequency).

Within each subject, cards are numbered in priority order. Across subjects, the **Full Map** can show a priority-sorted view as well as the conventional subject view.

The **static priority order** and the **user's next card** are separate.

Every card carries optional `strengthTags` (for example `english-grammar`, `math`, `mental`) so the app can identify relevant slices of a subject, not just whole subjects. The profile is prefilled with `english-grammar`, `math` and `mental` and is editable.

**Re-entry mode** lasts for the first seven *active* study days (a day counts once at least one card is completed). Unless a due "need another pass" review is waiting (due reviews always come first, per §6.6), Today is composed as follows during re-entry:

- if normal capacity is 1: Today starts with one strength-tag card;
- if normal capacity is 2 or more: Today starts with one strength-tag card and one P0/P1 card from a subject outside the strength tags;
- if normal capacity is 3 or more: a second strength-tag card is added before the non-strength card.

Remaining slots follow the normal queue. This rebuilds confidence from rusty strengths while ensuring that no active day avoids the weaker subjects.

After re-entry, strength cards receive no special treatment: normal scheduling simply runs through unstarted cards in band order P0, then P1, then P2, then P3. There is no separate "maintenance card" mechanism. A card marked solid returns only in the Final Sprint review window; a card marked "need another pass" returns through the review rule in §6.7.

### 6.4 Question-pattern analysis

Pattern analysis is a first-class part of each card and also browsable in a **Pattern Lab**.

Sources and rules:

- The analyzed corpus is the recent general BCS preliminary papers available for review, weighted toward the latest 10 general exams before the 52nd. The 51st special exam is excluded.
- Every pattern note names its evidence: actual recalled/available papers by year, or "pattern judgment" when counts are not reliable.
- Each question is labelled **Actual BCS (year)**, **Recalled BCS (year)** or **BCS-style**; the last is written to match the pattern, not claimed to be a real past question.
- Frequency claims are only shown when the paper set supports them. No invented counts.
- Answer keys and explanations are checked for correctness before inclusion.

Each card has at least:

- one typical question stem or problem;
- one worked example with answer and explanation;
- one trap note or elimination heuristic;
- its pattern's link back to the pattern library.

The Pattern Lab groups patterns by subject and shows: how the topic is asked, the common trap, one or two explained examples, and the linked cards.

### 6.5 Screen-by-screen experience

Global navigation is deliberately small: **Today**, **Full Map**, **Pattern Lab**, **Plan**, and **Settings**. On narrow screens this becomes a bottom bar.

#### Today (home)

The home screen is a single-action screen. It never lists the whole syllabus or an overdue count. A typical text sketch:

```
BCS 52 · Friday 19 Dec          [Full Map] [Patterns] [Plan] [Settings]

Today's one card
────────────────────────────────────────────────────────────
Subject · Topic                          Priority P0 · 15 min
How BCS asks: short stem                 3 of 184 cards done

[ Start 15-minute card ]

Done today: 1   |   This week: 4   |   Next review: 0

I have more in me → show up to 2 more cards
I have only 20 minutes → hide everything but one card
```

- Before any card is started, only one card is prominent.
- After a card is completed, the app shows a small success state and offers "One more?" (disclosure), not a new backlog.
- If the user has marked cards "need another pass", due reviews appear first but still as cards.
- The full "Today queue" behind the disclosure contains at most the daily capacity (default 3 items, counting due reviews). Due reviews take the first slots (capped at 2), so the day never starts with a wall of work.

#### Card view

A focused reading view with no sidebars of unfinished work: header (subject, topic, time, priority), Learn, How BCS asks it, Example (reveal answer), Recall (reveal), and the two finish buttons. Closing early leaves the card untouched; there is no penalty.

#### Full Map

- All 10 subjects with marks and progress bar.
- Default order: priority order; a toggle shows official order.
- Expand subject → chapters → topics → cards, each with band, minutes and status.
- Search by keyword (English or Bangla) to jump to a card.
- A "Coverage" subview shows the official syllabus lines and mapped cards, so the user can see that nothing is missing.

#### Pattern Lab

- List of question patterns by subject, with a one-line "what they ask" and linked cards.
- Pattern detail: typical wording, trap/strategy, source-tagged examples with explanations, linked cards.

#### Plan

- Editable exam date and daily capacity.
- A simple visual: cards completed vs remaining, days left, and where the revision buffer begins.
- "At your current pace" note: how many new cards/day would be needed to finish all new content before the buffer, with honest choices if the number is too high.
- While content is still arriving, the pace is calculated against ready cards only and a neutral "N cards in writing" count is shown; unwritten cards are never treated as missed or overdue.
- No red overdue items. Missed days simply reduce the pool and cause the plan to rebalance.

#### Settings

- Exam date (default 1 March 2027, editable).
- Normal-day capacity (1–5 cards; default 3) and minimum-day view (always one card).
- Current profile: rusty-strength subjects (prefilled with English grammar, mathematical reasoning, mental ability; editable).
- Export progress / import progress / reset progress (with confirmation).
- Content facts: source syllabus, 52nd circular status, content current-through date.

### 6.6 Daily planning and adaptation

1. On first open, the app explains in three short lines: one card takes 15–20 minutes; finish one and you are done; everything else can wait.
2. The user can start one card immediately. Exam date and profile can be changed later.
3. Normal capacity is a ceiling for Today, not just a display limit: once that many queue items have been completed today, Today shows a calm "done for today" state and stops offering more. Optional extra study remains available through the Full Map. Unfinished items simply roll into tomorrow's fresh queue; nothing is marked overdue.
4. "Next card" picks, in order: due "need another pass" cards; re-entry cards while re-entry mode is active; then unstarted cards in band order **P0 → P1 → P2 → P3**, within a band by priority rank, avoiding more than two consecutive cards from the same subject when alternatives exist.
5. After each completion the queue is recalculated from actual progress. If the user has been away, no backlog is shown; Today starts fresh with one card.
6. A configurable buffer at the end (default 12 days, shrinking if fewer days remain) is reserved for revision, mixed practice and repair. The Plan screen states this.
7. "All new content" in the Plan means every card across P0–P3. If the remaining cards cannot fit at current capacity, the app trims the **active new-card pool** from the bottom band up (P3 first, then P2, then P1, never P0 while any lower band remains) until the remaining pool fits at capacity. The daily queue's target never exceeds normal capacity and is never raised to catch up. Deferred cards remain on the Full Map and automatically re-enter the active pool when higher bands run out, capacity rises, or the user asks for an extra card. If P0 alone still exceeds capacity, the Plan states the shortfall honestly and keeps P0 active.
8. During the buffer window, Today switches to **Final Sprint** and schedules no new cards by default. Each Final Sprint day offers:
   - one or more **rapid reviews**, generated on the fly from already completed cards: a 10-minute session showing that card's recall prompt and one worked example, with answers hidden until revealed; and
   - optionally one **mixed drill**: a 15–20 minute session of 8 MCQs assembled on the fly from existing worked examples (or, where needed, recall prompts) across subjects, favouring due and "need another pass" cards.

   Either one rapid review or one mixed drill counts as the day's one card. Completing it updates the card's `lastReviewedAt`; choosing "still shaky" puts the card into "need another pass". Cards already touched by any study event on that day are not offered again in Final Sprint that day, so finishing a review moves on to a different card or a calm "done for today" state. Rapid reviews and mixed drills are runtime assemblies of existing card content, not separately authored content objects. If fewer than 8 eligible questions exist, the drill uses all that exist. The user can still tap "more" to open any unstarted cards from the Full Map.

### 6.7 Progress, review and data

- Each card status: `not started`, `done-solid`, `done-needs-pass`, with completion timestamps and `lastReviewedAt`.
- "Need another pass" cards return after 2 days and again after 7 days if again marked shaky; once marked solid, they stop returning as due reviews. Solid cards are revisited only through Final Sprint rapid reviews or mixed drills.
- Due reviews are capped in the Today queue (default 2) so they do not become a mountain. Rapid reviews and drills generated in Final Sprint do not create new card records; they only update the underlying cards' review/state fields.
- Progress is stored in the browser with `localStorage`; a JSON export/import provides backup and moves progress between browsers.
- A one-time friendly notice explains that progress lives in this browser and suggests exporting if the browser is cleared.

### 6.8 Visual and language direction

- Calm, paper-like light theme, generous whitespace and large readable type; one primary action per screen.
- System fonts only; Bangla falls back through a local Bangla-capable font stack. No CDN fonts.
- Subject accent colours used sparingly for orientation, not decoration.
- Bangla terms and question text appear in Bangla where the subject is Bangla; interface labels are English with Bangla terms shown in parentheses when useful.
- No animations that delay action; progress shown as a simple bar and counts.
- Tone: direct, calm, non-shaming. No "you're behind" language. Example empty states: "Nothing due. One card is enough today."

### 6.9 Technical shape

The working assumption, to be confirmed by the builder:

- Static site in the project folder: `index.html`, `styles.css`, `app.js`, and `data/*.js`.
- Must work by double-clicking `index.html` (`file://`) in current Chromium-based browsers without a server, build step or network request.
- Because ES modules and `fetch` can be blocked from `file://`, content is loaded through classic script tags (plain global data objects) rather than fetched JSON; the builder may choose an equally offline-safe bundling approach.
- No frameworks, packages, fonts or analytics. Everything needed is inside the project folder.
- Content is plain, human-editable JavaScript object literals split by subject; app logic is separate from content.
- A small validation script (Node or Python) checks data integrity and coverage before handoff, but the app itself does not require it to run.

Indicative content objects (names may change; fields are the contract):

```
Subject: { id, title, titleBn, marks, priorityBand, intro, chapters[] }
Chapter: { id, subjectId, title, syllabusRefs[], topics[] }
Topic:   { id, chapterId, title, overview, cardIds[] }
Card:    { id, topicId, title, band, priorityRank, minutes, strengthTags[],
           why, learn[], patternId,
           example: { q, options[4], answer, explanation, sourceType, sourceYear },
           recall: { prompt, answer }, status? (user state kept separately) }
Pattern: { id, subjectId, title, howAsked, trap, exampleCardIds[] }
SourceLine: { id, subjectId, textBn/textEn, cardIds[] }
```

`sourceType` is one of `actual-bcs`, `recalled-bcs` or `bcs-style`. Rapid reviews and mixed drills have no authored objects: they are assembled at runtime from cards and their examples. User state is stored separately by card ID and never written back into the content files.

### 6.10 Content production and QA

- Build a coverage matrix from the official 12-page syllabus first; number official lines and map them to chapters/cards.
- Write cards only after the matrix and priority bands exist; maintain a fixed ID list.
- Each card's content must fit the 15–20 minute budget. A length/time validation warning flags cards whose text or resources are too large.
- Every subject gets an opening overview with marks, question mix, priority logic and how to use its cards.
- Facts, dates, arithmetic and answer keys are checked during content QA. At least one sample card per subject is reviewed line by line against the official syllabus and independent reference sources.
- Open-ended current affairs cards carry a "current through" date and are flagged for refresh before the exam.

### 6.11 Start-now batch handoff

The chosen delivery is a usable cockpit first, then content in batches, so the user can begin studying without waiting for the whole corpus.

**First handoff**

- A working offline cockpit with Today, card view, Full Map, Coverage, Pattern Lab, Plan, Settings, and local progress with export/import.
- The complete official coverage matrix: all 10 subjects and every official syllabus line mapped to planned cards with ID, title, band and minutes. This is what makes "nothing left out" auditable from day one.
- **21 fully written and verified cards** for re-entry: enough for seven active days of 2 strength-tag cards plus 1 non-strength P0/P1 card.
- All patterns linked to those 21 cards, with source-tagged worked examples and explanations.
- Planned-but-unwritten cards appear in Full Map and Coverage as **"In writing"**, are not clickable, and are never scheduled by Today. No broken or empty card pages.

**Subsequent batches**

- Each batch adds at least the next seven active study days of ready cards (21 cards at the default capacity), following the normal priority order across all subjects, plus their linked pattern entries.
- Content arrives as additional plain data files; the user's progress and settings are untouched.
- Batches continue until all planned cards and patterns are written. Target for full-corpus completion: **31 January 2027**, and in any case before the Final Sprint buffer begins.

**Handoff gate for every batch**

- Today can schedule only ready cards.
- At the first handoff, the default-capacity re-entry queue has enough ready cards for seven active days.
- Coverage always shows total planned, ready and in-writing counts, with every official line mapped from day one.
- The full acceptance checklist in §7 applies at full-corpus handoff.

## 7. Verification and acceptance

These check the **full-corpus handoff**:

- [ ] First-handoff gate in §6.11 has passed: cockpit works offline, full coverage matrix exists, 21 re-entry cards are ready, unwritten cards are clearly "In writing" and never scheduled.
- [ ] Opening `index.html` offline shows Today with one primary "Start" action; no whole-syllabus list on home.
- [ ] Every new-learning card is tagged 15 or 20 minutes; no card exceeds 20.
- [ ] All 10 subjects and every official syllabus line are present in Coverage, each linked to at least one card; the validator reports zero unmapped lines.
- [ ] Full Map lists every card in priority order and official order; search works for English and Bangla titles.
- [ ] Completing a card updates progress, Today and Plan; reload keeps progress; export/import round-trips.
- [ ] "Need another pass" cards reappear in due reviews as designed.
- [ ] With several missed days, Today still shows at most one primary card and no overdue wall; Plan rebalances without increasing today's load.
- [ ] Card view hides answers until revealed, and every sample question has exactly one answer, an explanation and a source label.
- [ ] Pattern Lab pages link back to the correct cards; no frequency claim exists without a stated evidence base.
- [ ] Layout is usable at phone width and desktop width; no network requests are needed.
- [ ] Content source/status line shows 50th BCS syllabus basis, 52nd circular pending, and content current-through date.
- [ ] Final Sprint generates rapid reviews and mixed drills from existing completed cards only, updates review state, and never schedules unwritten cards.

## 8. What is left to the builder

- Choose exact IDs, file names and storage keys; implement the plain-file data loader and UI.
- Finalize the coverage matrix, card inventory, card count and exact priority order using the stated rubric; make the first-handoff matrix complete even though only 21 card bodies are written.
- Select and record the analyzed question-paper corpus; write source-tagged pattern notes and examples; verify all keys and explanations.
- Write the first 21 re-entry cards, then subsequent batches, within the card budget.
- Design responsive layouts and accessible states; implement partial-content ("In writing") handling, the validation script and manual offline checks.
- Decide exact export format and any minor settings details.

No further answer from the user is required to start planning.

## 9. Known open facts (not blocking)

- Exact 52nd BCS exam date: default countdown uses 1 March 2027 and is editable.
- Whether the 52nd circular changes marks or syllabus: current content is explicitly based on the 50th BCS framework and can be updated when the circular is published.
- Actual last-attempt score/section breakdown: not required for v1; the re-entry profile and completion data shape the daily path, and the user can edit their profile later.
