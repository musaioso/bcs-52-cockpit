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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
    {"id": "mental-pat-1", "subjectId": "mental", "title": "ভাষাগত ও সংখ্যাগত যুক্তি", "ready": false},
    {"id": "mental-pat-2", "subjectId": "mental", "title": "সমস্যা সমাধান ও যান্ত্রিক দক্ষতা", "ready": false},
    {"id": "mental-pat-3", "subjectId": "mental", "title": "বানান, ভাষা ও স্থানিক সম্পর্ক", "ready": false},
  );
  D.sourceLines.push(
    {"id": "mental-src-01", "subjectId": "mental", "text": "ভাষাগত যৌক্তিক বিচার (Verbal Reasoning)", "cardIds": ["mental-verbal-01", "mental-verbal-02", "mental-verbal-03"]},
    {"id": "mental-src-02", "subjectId": "mental", "text": "সমস্যা সমাধান (Problem Solving)", "cardIds": ["mental-problem-01", "mental-problem-02"]},
    {"id": "mental-src-03", "subjectId": "mental", "text": "বানান ও ভাষা (Spelling and Language)", "cardIds": ["mental-spelling-01"]},
    {"id": "mental-src-04", "subjectId": "mental", "text": "যান্ত্রিক দক্ষতা (Mechanical Reasoning)", "cardIds": ["mental-mechanical-01", "mental-mechanical-02"]},
    {"id": "mental-src-05", "subjectId": "mental", "text": "স্থানিক সম্পর্ক (Space Relation)", "cardIds": ["mental-space-01", "mental-space-02"]},
    {"id": "mental-src-06", "subjectId": "mental", "text": "সংখ্যাগত দক্ষতা (Numerical Ability)", "cardIds": ["mental-numerical-01", "mental-numerical-02", "mental-numerical-03"]},
  );
})(typeof window !== 'undefined' ? window : globalThis);
