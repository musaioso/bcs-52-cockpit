(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "mental",
  "title": "Mental Ability",
  "titleBn": "মানসিক দক্ষতা",
  "marks": 15,
  "intro": "মানসিক দক্ষতার ১৫ নম্বর ছয়টি দক্ষতার ক্ষেত্রে সাজানো। এখানে নিয়ম শেখার চেয়ে প্যাটার্ন চেনা ও সময়ের মধ্যে নির্ভুল উত্তর বেশি জরুরি।",
  "chapters": [
    {
      "id": "mental-ch-1",
      "title": "যৌক্তিক ও বিশ্লেষণী দক্ষতা",
      "topics": [
        {
          "id": "mental-verbal",
          "title": "ভাষাগত যুক্তি",
          "overview": "Analogy, classification, series, coding-decoding, blood relations, direction ও seating।",
          "cards": [
            {
              "id": "mental-verbal-01",
              "title": "Analogy ও classification",
              "band": "P0",
              "priorityRank": 32,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Analogy and odd-one-out are quick marks if you name the relationship before looking at options; they also train pattern logic used in coding and series.",
              "learn": [
                "Analogy: name the exact relationship in the first pair—part:whole, cause:effect, worker:workplace, tool:user, young:adult, group:member, synonym/antonym—then apply it in the same direction to the second pair.",
                "Read order matters: A : B :: C : ? means A relates to B in the same way C relates to the answer. Do not reverse the relationship.",
                "Common trap: a pair shares a topic but not the exact relation (car : garage vs pen : paper). Choose the option that preserves the relation and its direction.",
                "Classification/odd one out: group by a shared necessary property (capitals, mammals, tools, units, organs). The outlier is the one lacking that property, not merely the least familiar word.",
                "Speed rule: write the relation in two or three words, then eliminate every option that does not fit that sentence."
              ],
              "example": {
                "q": "Book : Library :: Painting : ?",
                "options": [
                  "Artist",
                  "Museum",
                  "Brush",
                  "Canvas"
                ],
                "answer": 1,
                "explanation": "A book is kept in a library; a painting is kept or displayed in a museum. Artist, brush and canvas relate to making a painting, not to the place where it is kept.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Complete: Doctor : Hospital :: Teacher : ? Name the relation in two words.",
                "answer": "School/classroom; professional : workplace."
              }
            },
            {
              "id": "mental-verbal-02",
              "title": "Series, coding-decoding ও blood relations",
              "band": "P1",
              "priorityRank": 127,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Letter/number series and coding–decoding are core mental-ability patterns; a fixed checklist keeps them from becoming time sinks.",
              "learn": [
                "Letter series: write A = 1 … Z = 26 when needed; check gaps in the alphabet (+1, +2, −1, alternating) and reverse series (Z to A).",
                "Mixed series: inspect odd and even positions separately and look for squares, cubes and reverse-alphabet pairs (A ↔ Z, B ↔ Y).",
                "Coding–decoding: test letter shifts (+1, −2 and so on), reversal, positional sums and letter swaps; once the rule works for the sample, apply it to the asked word.",
                "Blood relations: draw a small family tree with symbols and process each phrase. ‘My father’s only son’ = me (if male); ‘my mother’s brother’ = maternal uncle.",
                "Trap: ‘only’ changes the answer (only sister vs sister), and gender words (nephew/niece, uncle/aunt) must match. Never assume gender from a name."
              ],
              "example": {
                "q": "If MOTHER is coded as NPUIFS, how is FATHER coded in the same code?",
                "options": [
                  "GBUIFS",
                  "GBTIFS",
                  "GBVIGT",
                  "GBUJFS"
                ],
                "answer": 0,
                "explanation": "Each letter moves one step forward: M→N, O→P, T→U, H→I, E→F, R→S. Applying the same shift to FATHER gives G-B-U-I-F-S. GBUJFS moves H to J, breaking the pattern.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "If A = 1, B = 2, …, what is the next term: B, D, G, K, __? Also, Ravi’s mother’s only brother is Ravi’s ___.",
                "answer": "P (gaps +2, +3, +4, +5; K = 11 + 5 = 16 = P); maternal uncle."
              }
            },
            {
              "id": "mental-verbal-03",
              "title": "Direction sense, ranking ও seating",
              "band": "P1",
              "priorityRank": 128,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Direction and seating puzzles look long but reduce to a diagram; drawing the figure correctly is most of the answer.",
              "learn": [
                "Direction: fix north up, east right, south down, west left. A right turn is clockwise and a left turn is anticlockwise.",
                "Track coordinates (east positive x, north positive y) or draw a rough map. Net distance = √(x² + y²); final direction is measured from the starting point.",
                "Ranking: convert ahead/behind clues into a line. ‘Between’ counts the people strictly between two positions, not the total on one side.",
                "Seating: fix one person and mark left/right correctly. Facing the centre, a person’s left is clockwise; facing outside, left is anticlockwise.",
                "Trap: left and right flip with facing direction, and immediate left differs from second to the left by one position per step."
              ],
              "example": {
                "q": "A man walks 5 km north, turns right and walks 3 km, then turns right and walks 5 km. How far and in which direction is he from the start?",
                "options": [
                  "3 km east",
                  "3 km west",
                  "4 km east",
                  "8 km east"
                ],
                "answer": 0,
                "explanation": "North 5 km, then east 3 km, then south 5 km. The north and south legs cancel, leaving a net displacement of 3 km east. Adding all distances chooses 8 km, which is wrong.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "A is three places to the left of B in a row of 20 facing north. If B is 10th from the left, what is A’s position from the left and how many people are between A and B?",
                "answer": "A is 7th from the left; two people (positions 8 and 9) are between them."
              }
            }
          ]
        },
        {
          "id": "mental-problem",
          "title": "সমস্যা সমাধান",
          "overview": "Puzzle, arrangement, syllogism ও data sufficiency।",
          "cards": [
            {
              "id": "mental-problem-01",
              "title": "Puzzles, arrangements ও syllogism",
              "band": "P1",
              "priorityRank": 129,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Arrangement puzzles, constraint puzzles and syllogisms are quick marks when you draw or apply a rule instead of holding everything in your head.",
              "learn": [
                "For seating or ranking puzzles, draw slots first and write fixed positions before reading the rest; facing north, left is west, and facing south, left is east.",
                "Use the most definite clue first ('A is at the left end'), then place names with only one free slot; treat 'between' and 'immediately between' differently.",
                "Syllogism: draw sets. 'All A are B' puts A inside B and validates the converse 'Some B are A'; 'No A is B' separates them; 'Some A are B' means overlap.",
                "A valid conclusion must hold in every possible diagram. 'Some' does not convert to 'All', and two 'Some' premises give no sure link between the remaining terms.",
                "Check both arrangements when a puzzle allows two, and accept only what is forced in all cases. Skip a puzzle after about one minute and return if time allows."
              ],
              "example": {
                "q": "Statements: All poets are writers. Some writers are teachers. Conclusions: I. Some poets are teachers. II. Some writers are poets. Which conclusion follows?",
                "options": [
                  "Only I follows",
                  "Only II follows",
                  "Both I and II follow",
                  "Neither I nor II follows"
                ],
                "answer": 1,
                "explanation": "From 'All poets are writers', some (indeed all) writers are poets, so II is valid. The teachers may overlap only writers who are not poets, so I is not forced. Choosing I or both happens when the second statement's overlap is wrongly linked to poets.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State the valid converse of 'All A are B' and explain why two 'Some' premises do not give a sure conclusion.",
                "answer": "'Some B are A' is valid; two 'Some' statements may refer to different parts of their sets, so no definite link between the remaining terms follows."
              }
            },
            {
              "id": "mental-problem-02",
              "title": "Data sufficiency ও logical deduction",
              "band": "P2",
              "priorityRank": 207,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Data sufficiency and logical deduction test whether a conclusion is forced, not whether a guess sounds plausible; eliminating extra assumptions saves time.",
              "learn": [
                "Data sufficiency asks whether the statements give enough information to answer the question; you do not need the exact value. Five choices: (1) alone, (2) alone, both together, each alone, or neither.",
                "Test each statement separately before combining. A statement is sufficient only if it leaves one answer, not several; check zero, negatives, fractions and boundary cases before deciding.",
                "For deduction, rewrite ‘If P then Q’ as its contrapositive ‘If not Q then not P’; both share truth. The converse ‘If Q then P’ and the inverse are not automatically valid.",
                "‘Only if’ gives a necessary condition; ‘if’ gives a sufficient condition—do not reverse them. A conclusion must follow in every valid case, so one counterexample rejects it.",
                "In puzzles, turn clues into constraints, draw a table and eliminate impossible cases; mark ‘cannot be determined’ when two valid arrangements remain. Skip a data-sufficiency item after a minute and return fresh."
              ],
              "example": {
                "q": "Is x greater than 3? (1) x² = 25 (2) x + 2 = 7",
                "options": [
                  "Statement (1) alone is sufficient, but (2) is not.",
                  "Statement (2) alone is sufficient, but (1) is not.",
                  "Both statements together are sufficient, but neither alone is.",
                  "Each statement alone is sufficient."
                ],
                "answer": 1,
                "explanation": "Statement (1) gives x = 5 or x = −5; only one is greater than 3, so (1) alone is insufficient. Statement (2) gives x = 5, which is greater than 3, so (2) alone is sufficient. The answer is B, not C: you never need statement (1) once (2) fixes x.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "List the five data-sufficiency answer choices, explain why a statement with two possible values is insufficient, and state the contrapositive of ‘If P then Q’ together with the difference between ‘if’ and ‘only if’.",
                "answer": "Alone (1), alone (2), both together, each alone, neither; two values means not unique so insufficient; contrapositive is ‘If not Q then not P’; ‘if’ gives a sufficient condition while ‘only if’ gives a necessary condition."
              }
            }
          ]
        },
        {
          "id": "mental-language-mechanical",
          "title": "বানান, ভাষা ও যান্ত্রিক দক্ষতা",
          "overview": "Spelling-language reasoning এবং যান্ত্রিক চিত্র-নীতি।",
          "cards": [
            {
              "id": "mental-spelling-01",
              "title": "Spelling ও language reasoning",
              "band": "P2",
              "priorityRank": 208,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Spelling and usage items are quick marks when you check word form and common traps instead of relying on how a word sounds.",
              "learn": [
                "For English spelling, watch double letters and silent vowels in high-value words: accommodate, necessary, occurrence, separate, receive, privilege, recommendation. Split into syllables and compare related forms.",
                "‘I before e except after c’ is only a clue—weird, seize, leisure and either are exceptions. Endings matter: -able usually joins a complete word (comfortable), while -ible is common in older words (visible, possible).",
                "For usage, test a short sentence: affect is usually a verb and effect a noun; principal means main or head, principle means rule; their/there/they’re and its/it’s differ by meaning.",
                "Bangla traps: ‘মুহূর্ত’ not ‘মুহুর্ত’, ‘সমীচীন’ not ‘সমিচীন’, ‘উজ্জ্বল’ not ‘উজ্জল’, ‘পিপীলিকা’ not ‘পিপিলিকা’. Say the word slowly and match the root or suffix.",
                "Eliminate impossible letter patterns or wrong part of speech first; two options often repeat the same error. If two spellings look plausible, recall a related word or dictionary entry and choose the one that fits the sentence."
              ],
              "example": {
                "q": "Which spelling is correct?",
                "options": [
                  "accomodate",
                  "acommodate",
                  "accommadate",
                  "accommodate"
                ],
                "answer": 3,
                "explanation": "‘accommodate’ has double c and double m: a-c-c-o-m-m-o-d-a-t-e. The other options drop one c or m, or change the vowel before -date; the double letters follow the Latin prefix and root pattern.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State the ‘i before e’ rule with two exceptions, the difference between affect/effect and principal/principle, the correct Bangla spellings of ‘মুহূর্ত’ and ‘পিপীলিকা’, and the spelling of ‘accommodate’.",
                "answer": "i before e except after c, with exceptions such as weird and seize; affect is usually a verb and effect a noun, principal means main/head and principle means rule; মুহূর্ত and পিপীলিকা; accommodate has double c and double m."
              }
            },
            {
              "id": "mental-mechanical-01",
              "title": "Simple machines ও motion",
              "band": "P2",
              "priorityRank": 209,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Simple machines and motion questions reward knowing the lever classes, mechanical advantage and graph rules; one formula covers many diagram-free items.",
              "learn": [
                "Mechanical advantage MA = load÷effort = output force÷input force; velocity ratio VR = effort distance÷load distance; efficiency = (MA÷VR)×100%, below 100% in real machines because of friction.",
                "Lever classes: class 1 has the fulcrum between load and effort (seesaw, crowbar); class 2 has the load between fulcrum and effort (wheelbarrow, nutcracker), MA>1; class 3 has the effort between fulcrum and load (tweezers, forearm).",
                "Fixed pulley changes direction but MA=1; movable pulley MA=2; block-and-tackle MA equals supporting rope sections. Inclined plane MA = length÷height; wedge and screw are modified inclined planes.",
                "Speed = distance÷time; velocity adds direction; acceleration = change in velocity÷time (m/s²); Newton’s first law is inertia, second F=ma, third action-reaction equal and opposite on different bodies.",
                "A distance–time graph’s gradient gives speed; a velocity–time graph’s gradient gives acceleration and area gives displacement. In uniform circular motion speed is constant but centripetal force changes direction, so velocity is not constant."
              ],
              "example": {
                "q": "A wheelbarrow is an example of which class of lever?",
                "options": [
                  "Class 2, with the load between the fulcrum and the effort",
                  "Class 1, with the fulcrum between the load and the effort",
                  "Class 3, with the effort between the fulcrum and the load",
                  "It is not a lever but a pulley"
                ],
                "answer": 0,
                "explanation": "In a wheelbarrow the wheel is the fulcrum, the load sits in the tray between the wheel and the handles, and the effort is applied at the handles; that is a class 2 lever with MA greater than 1. Class 1 is a seesaw or crowbar, and class 3 is tweezers or a forearm.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define MA, VR and efficiency, give two examples of each lever class, state the MA of fixed/movable pulleys and an inclined plane, and state Newton’s three laws plus what the gradient of a distance–time graph gives.",
                "answer": "MA=load/effort, VR=effort distance/load distance, efficiency=MA/VR×100%; class 1 seesaw/crowbar, class 2 wheelbarrow/nutcracker, class 3 tweezers/forearm; fixed pulley MA=1, movable MA=2, inclined plane MA=length/height; inertia, F=ma, equal-opposite action-reaction on different bodies; distance–time gradient gives speed."
              }
            },
            {
              "id": "mental-mechanical-02",
              "title": "Mechanical diagrams ও visual reasoning",
              "band": "P2",
              "priorityRank": 210,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Mechanical diagrams test direction, speed and balance rules for gears, belts and levers; trace each link once instead of guessing from the picture.",
              "learn": [
                "Gears in direct mesh turn opposite ways; an idler gear between two gears makes them turn alike because each mesh reverses direction. The idler changes direction only, not ratio.",
                "Gear ratio by teeth: a 20-tooth gear driving a 40-tooth gear makes it turn half as fast with twice the torque (ignoring friction); ratio = driven teeth÷driver teeth.",
                "An open belt makes two pulleys turn the same direction; a crossed belt reverses the second. The smaller pulley turns faster; speed ratio = driver diameter÷driven diameter.",
                "For a balanced beam, clockwise moment = anticlockwise moment: F₁×d₁ = F₂×d₂, with distances perpendicular from the pivot. A movable pulley or block-and-tackle multiplies force by the number of supporting rope sections.",
                "In diagrams, mark motion arrows, locate the pivot and count meshes or rope sections; check both direction and speed. Inclined planes, wedges and screws trade distance for force; friction opposes motion and lowers efficiency."
              ],
              "example": {
                "q": "Gear A (20 teeth) meshes with an idler gear (15 teeth), which meshes with Gear B (40 teeth). If Gear A turns clockwise, how does Gear B turn?",
                "options": [
                  "Clockwise, twice as fast as A",
                  "Anticlockwise, half as fast as A",
                  "Clockwise, half as fast as A",
                  "Anticlockwise, twice as fast as A"
                ],
                "answer": 2,
                "explanation": "Each direct gear mesh reverses direction: A clockwise makes the idler anticlockwise, and the idler makes B clockwise, so B turns in the same direction as A. The 15-tooth idler does not change the ratio; B has 40 teeth against A’s 20, so B turns half as fast (20 ÷ 40).",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State how an idler gear affects direction and ratio, give the tooth-ratio formula, compare open and crossed belts, state the moment-balance equation, and say what to check first in a mechanical diagram.",
                "answer": "Direct mesh reverses direction, idler reverses once more so driver and driven turn the same way and ratio is unchanged; ratio=driven teeth/driver teeth; open belt same direction, crossed belt opposite; F₁d₁=F₂d₂ about pivot; check arrows, pivot, meshes or rope sections, then both direction and speed."
              }
            }
          ]
        },
        {
          "id": "mental-space-numerical",
          "title": "স্থানিক ও সংখ্যাগত দক্ষতা",
          "overview": "Folding-rotation, Venn, number series ও data interpretation।",
          "cards": [
            {
              "id": "mental-space-01",
              "title": "Folding, mirror ও rotation",
              "band": "P1",
              "priorityRank": 130,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Mirror and water images, paper folding and rotation questions follow a small set of visual rules; drawing the flip or fold avoids guessing.",
              "learn": [
                "A vertical mirror reverses left and right but keeps top and bottom; a horizontal water image reverses top and bottom but keeps left and right. Read the named direction first.",
                "Clock mirror shortcut on a 12-hour dial: mirror time = 11:60 minus the shown time; 3:00 becomes 9:00 and 4:30 becomes 7:30. A water image turns the dial upside down.",
                "Rotation on a square grid: a quarter turn clockwise moves top-left to top-right; a half turn sends every point to the opposite side. Rotate every vertex around a fixed centre.",
                "Each paper fold doubles the layers. One punch through one fold gives two mirrored holes; through two perpendicular folds it gives four holes at the corners of a rectangle, none on a fold line.",
                "For transparent paper, holes mirror across every crease; for solid cubes, opposite faces never share an edge, so rule out options that place opposite faces together."
              ],
              "example": {
                "q": "A clock shows 3:00. What time does its vertical mirror image show?",
                "options": [
                  "9:00",
                  "6:00",
                  "12:15",
                  "3:30"
                ],
                "answer": 0,
                "explanation": "A vertical mirror swaps left and right, so the hour hand moves from 3 to 9 and the minute hand stays at 12; the mirror time is 11:60 − 3:00 = 9:00. 6:00 would suit a top–bottom flip, not a vertical mirror.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "How does a vertical mirror differ from a water image? What is the mirror time of 4:30, and how many holes appear after punching through two perpendicular folds?",
                "answer": "A vertical mirror flips left–right; a water image flips top–bottom; mirror of 4:30 is 7:30; two perpendicular folds give four mirrored holes."
              }
            },
            {
              "id": "mental-space-02",
              "title": "Venn ও figure counting",
              "band": "P2",
              "priorityRank": 211,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Venn counting and figure-counting questions reward a clear overlap formula and systematic counting; marking every region once prevents double counting.",
              "learn": [
                "For two sets, |A ∪ B| = |A| + |B| − |A ∩ B|. Draw two circles, label the overlap first, and subtract it once.",
                "Only A = |A| − |A ∩ B|; only B = |B| − |A ∩ B|; neither = total − |A ∪ B|. 'At least one' asks for the union, not |A| + |B|.",
                "With three sets, start with the centre overlap (all three), then fill the two-set overlaps, then the single-only regions, and work outward to the total; check that every region is non-negative.",
                "Figure counting is systematic: count triangles or squares by size or by fixed base, and list them with labels. Scanning the picture alone misses composite figures.",
                "Replace 'both' by the overlap, 'only' by one circle minus the overlap, and 'neither' by the outside region; with percentages, take the total as 100 and keep units consistent."
              ],
              "example": {
                "q": "In a class of 60 students, 35 read newspapers, 25 read magazines and 10 read both. How many students read at least one of the two?",
                "options": [
                  "40",
                  "55",
                  "50",
                  "60"
                ],
                "answer": 2,
                "explanation": "At least one means the union: 35 + 25 − 10 = 50. Adding 35 + 25 = 60 double-counts the 10 in both, and 60 is the whole class, not the union; the number who read neither is 60 − 50 = 10. 40 and 55 do not match any correct inclusion–exclusion step.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State the two-set union formula, explain how to find 'only A' and 'neither', and solve: 40 like tea, 20 like coffee and 10 like both among 50 people—how many like at least one and how many like neither?",
                "answer": "|A ∪ B| = |A| + |B| − |A ∩ B|; only A = |A| − overlap; neither = total − union; union = 40 + 20 − 10 = 50, so neither = 50 − 50 = 0."
              }
            },
            {
              "id": "mental-numerical-01",
              "title": "Number series ও operations",
              "band": "P0",
              "priorityRank": 33,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Number series and quick operations are core mental-ability patterns; recognising the pattern protects time for reading-heavy questions.",
              "learn": [
                "First test simple differences: same difference = arithmetic (+d or −d); increasing or alternating differences = changing-gap pattern.",
                "Then test ratios: same multiplier = geometric (×r); alternating operations such as ×2 + 1 or −3, ×2.",
                "Check two interleaved series at odd and even positions, and perfect squares or cubes: 1, 4, 9, 16…; 1, 8, 27, 64…",
                "For symbol/operation questions, apply BODMAS and replace the symbol carefully; keep signs and place value intact.",
                "If two pattern tests fail, mark and move. In the first pass, do not spend more than about 45 seconds on one series item."
              ],
              "example": {
                "q": "Find the missing number: 2, 6, 12, 20, 30, ?",
                "options": [
                  "36",
                  "40",
                  "42",
                  "44"
                ],
                "answer": 2,
                "explanation": "Differences are 4, 6, 8 and 10; the next difference is 12, so 30 + 12 = 42. The pattern is n(n + 1): 6 × 7 = 42. Option 40 traps those who add 10 again.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "What comes next: 3, 6, 12, 24, __? And what is 15% of 240?",
                "answer": "48 (×2 pattern); 36."
              }
            },
            {
              "id": "mental-numerical-02",
              "title": "Word problems ও approximation",
              "band": "P1",
              "priorityRank": 131,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Word problems and approximation reward translating words into one clean equation and rounding smartly; they protect time for longer questions.",
              "learn": [
                "Translate slowly: 'of' usually means multiply, 'per' or 'each' means rate, 'more than' adds and 'less than' subtracts. Write the unknown with a unit before computing.",
                "For percentage chains, multiply factors: a 15% cut is ×0.85 and a 10% rise is ×1.10; they do not cancel because the rise applies to the reduced price.",
                "Work and rate problems: work done = rate × time; combine rates by adding fractions of the job per hour, and invert the total rate to get the time together.",
                "Average problems: total = average × count. If a new value changes the average, compare the required new total with the old total to find the missing value quickly.",
                "Approximation: round awkward numbers to friendly values (19.8% → 20%, 504 → 500), estimate, then pick the nearest option; check that the direction of rounding makes sense."
              ],
              "example": {
                "q": "What is the approximate value of 19.8% of 504?",
                "options": [
                  "60",
                  "80",
                  "100",
                  "120"
                ],
                "answer": 2,
                "explanation": "Round 19.8% to 20% and 504 to 500: 20% of 500 = 100. The exact value is about 99.8, so 100 is nearest. 80 and 120 are too far off, and 60 would suit a 12% estimate.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "A price of 800 is cut by 15%, then raised by 10% on the reduced price. Find the final price and the single multiplier; also estimate 18.1% of 300.",
                "answer": "800 × 0.85 = 680; 680 × 1.10 = 748; net multiplier 0.935; 18.1% of 300 ≈ 20% of 300 = 60 (exact about 54)."
              }
            },
            {
              "id": "mental-numerical-03",
              "title": "Data interpretation ও tables",
              "band": "P2",
              "priorityRank": 212,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Data interpretation tests quick reading of tables, charts and percentages under time pressure; identifying the base and the asked quantity avoids careless errors.",
              "learn": [
                "Read the title, units and row/column headings. Note whether a figure is total or per cent, per thousand or per capita, and whether the table gives the base year.",
                "Percentage change = (new − old) ÷ old × 100. Percentage points compare two percentages directly: 20% to 25% is a rise of 5 percentage points, a 25% relative increase.",
                "In pie charts, each sector's angle = value/total × 360°, and its percentage = value/total × 100. Rounded percentages may not add to 100 exactly; accept the small gap.",
                "Average = total ÷ count: multiply the given average by the number of items to recover the total, and use that total when an item is added, removed or replaced.",
                "For ratio and comparison questions, reduce both quantities to the same base or write them as fractions of the total; estimate first and check which option has a plausible magnitude."
              ],
              "example": {
                "q": "A shop sold 400 items in 2023 and 500 items in 2024. What was the percentage increase in sales from 2023 to 2024?",
                "options": [
                  "20%",
                  "25%",
                  "80%",
                  "125%"
                ],
                "answer": 1,
                "explanation": "Percentage increase = (500 − 400) ÷ 400 × 100 = 25%. The base is the earlier year (400), so dividing by 500 gives 20%, which is the percentage decrease from 2024 back to 2023; 80% and 125% confuse the increase with the ratio of the numbers.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Give the percentage-change formula, explain percentage points versus relative percentage change, and state how to recover a total from an average and count.",
                "answer": "Percentage change = (new − old) ÷ old × 100; percentage points are the simple difference between two percentages while relative change divides that difference by the old percentage; total = average × count."
              }
            }
          ]
        }
      ]
    }
  ]
});
  D.patterns.push(
    {
  "id": "mental-pat-1",
  "subjectId": "mental",
  "title": "ভাষাগত ও সংখ্যাগত যুক্তি",
  "ready": true,
  "howAsked": "Short three-to-five-step items on analogy, odd-one-out, series, coding–decoding, blood relations, directions, ranking, seating or quick arithmetic.",
  "trap": "Reversing the direction of an analogy, losing left/right when facing changes, or continuing a pattern that fits only one term."
},
    {
  "id": "mental-pat-2",
  "subjectId": "mental",
  "title": "সমস্যা সমাধান ও যান্ত্রিক দক্ষতা",
  "ready": true,
  "howAsked": "Ask a short arrangement, puzzle or syllogism, or a simple-machine, gear, motion or visual-mechanics relationship.",
  "trap": "Missing a constraint, reversing a gear's direction after an idler, or choosing a familiar mechanical term without drawing the system."
},
    {
  "id": "mental-pat-3",
  "subjectId": "mental",
  "title": "বানান, ভাষা ও স্থানিক সম্পর্ক",
  "ready": true,
  "howAsked": "Ask correct spelling or language usage, a mirror/folded/rotated figure, or a count in a Venn or figure arrangement.",
  "trap": "A mirror flips left–right (not top–bottom), a water image flips top–bottom; in Venn counting, count overlaps once."
},
  );
  D.sourceLines.push(
    {
  "id": "mental-src-01",
  "subjectId": "mental",
  "text": "ভাষাগত যৌক্তিক বিচার (Verbal Reasoning)",
  "cardIds": [
    "mental-verbal-01",
    "mental-verbal-02",
    "mental-verbal-03"
  ]
},
    {
  "id": "mental-src-02",
  "subjectId": "mental",
  "text": "সমস্যা সমাধান (Problem Solving)",
  "cardIds": [
    "mental-problem-01",
    "mental-problem-02"
  ]
},
    {
  "id": "mental-src-03",
  "subjectId": "mental",
  "text": "বানান ও ভাষা (Spelling and Language)",
  "cardIds": [
    "mental-spelling-01"
  ]
},
    {
  "id": "mental-src-04",
  "subjectId": "mental",
  "text": "যান্ত্রিক দক্ষতা (Mechanical Reasoning)",
  "cardIds": [
    "mental-mechanical-01",
    "mental-mechanical-02"
  ]
},
    {
  "id": "mental-src-05",
  "subjectId": "mental",
  "text": "স্থানিক সম্পর্ক (Space Relation)",
  "cardIds": [
    "mental-space-01",
    "mental-space-02"
  ]
},
    {
  "id": "mental-src-06",
  "subjectId": "mental",
  "text": "সংখ্যাগত দক্ষতা (Numerical Ability)",
  "cardIds": [
    "mental-numerical-01",
    "mental-numerical-02",
    "mental-numerical-03"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
