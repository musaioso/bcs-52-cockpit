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
              "why": "Letter/number series and coding–decoding are recurring mental-ability patterns; a fixed checklist keeps them from becoming time sinks.",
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "why": "Number series and quick operations are frequent mental-ability items; recognising the pattern quickly protects time for reading-heavy questions.",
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
              "ready": false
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
              "ready": false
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
  "ready": false
},
    {
  "id": "mental-pat-3",
  "subjectId": "mental",
  "title": "বানান, ভাষা ও স্থানিক সম্পর্ক",
  "ready": false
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
