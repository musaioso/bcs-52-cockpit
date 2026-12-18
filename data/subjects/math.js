(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "math",
  "title": "Mathematical Reasoning",
  "titleBn": "গাণিতিক যুক্তি",
  "marks": 20,
  "intro": "গাণিতিক যুক্তির ২০ নম্বর পাঁচটি অধ্যায়ে চার নম্বর করে বিভক্ত। প্রতিটি কার্ডে সূত্র-ধারণা, একটি সমাধানকৃত উদাহরণ ও পরীক্ষার ফাঁদ থাকবে।",
  "chapters": [
    {
      "id": "math-ch-1",
      "title": "পাটিগণিত",
      "topics": [
        {
          "id": "math-arithmetic",
          "title": "সংখ্যা, অনুপাত ও মুনাফা",
          "overview": "বাস্তব সংখ্যা, ল.সা.গু.-গ.সা.গু., শতকরা, অনুপাত, মুনাফা ও লাভ-ক্ষতি।",
          "cards": [
            {
              "id": "math-arith-real-01",
              "title": "বাস্তব সংখ্যা, মূলদ-অমূলদ ও সংখ্যারেখা",
              "band": "P1",
              "priorityRank": 114,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-1",
              "ready": false
            },
            {
              "id": "math-arith-lcm-gcd-01",
              "title": "ল.সা.গু. ও গ.সা.গু.: নির্ণয় ও প্রয়োগ",
              "band": "P1",
              "priorityRank": 115,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-1",
              "ready": false
            },
            {
              "id": "math-arith-percent-ratio-01",
              "title": "শতকরা, অনুপাত ও সমানুপাত",
              "band": "P0",
              "priorityRank": 26,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-1",
              "ready": false
            },
            {
              "id": "math-arith-interest-01",
              "title": "সরল ও যৌগিক মুনাফা",
              "band": "P1",
              "priorityRank": 116,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-1",
              "ready": false
            },
            {
              "id": "math-arith-profit-loss-01",
              "title": "লাভ-ক্ষতি ও ক্রয়-বিক্রয়",
              "band": "P2",
              "priorityRank": 202,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "math-ch-2",
      "title": "বীজগণিত",
      "topics": [
        {
          "id": "math-algebra",
          "title": "সূত্র, উৎপাদক ও সমীকরণ",
          "overview": "বীজগাণিতিক সূত্র, উৎপাদক, সমীকরণ, অসমতা ও সহসমীকরণ।",
          "cards": [
            {
              "id": "math-algebra-formula-01",
              "title": "বীজগাণিতিক সূত্র ও প্রয়োগ",
              "band": "P0",
              "priorityRank": 27,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-2",
              "ready": false
            },
            {
              "id": "math-algebra-factor-01",
              "title": "বহুপদী উৎপাদক",
              "band": "P1",
              "priorityRank": 117,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-2",
              "ready": false
            },
            {
              "id": "math-algebra-equation-01",
              "title": "সরল ও দ্বিপদী সমীকরণ",
              "band": "P0",
              "priorityRank": 28,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-2",
              "ready": false
            },
            {
              "id": "math-algebra-inequality-01",
              "title": "সরল ও দ্বিপদী অসমতা",
              "band": "P2",
              "priorityRank": 203,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-2",
              "ready": false
            },
            {
              "id": "math-algebra-simultaneous-01",
              "title": "সরল সহসমীকরণ",
              "band": "P1",
              "priorityRank": 118,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-2",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "math-ch-3",
      "title": "সূচক, লগারিদম ও ধারা",
      "topics": [
        {
          "id": "math-progressions",
          "title": "সূচক-লগ ও অনুক্রম-ধারা",
          "overview": "সূচক-লগারিদম এবং সমান্তর-গুণোত্তর অনুক্রম ও ধারা।",
          "cards": [
            {
              "id": "math-exponent-01",
              "title": "সূচকের নিয়ম ও সমীকরণ",
              "band": "P1",
              "priorityRank": 119,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-3",
              "ready": false
            },
            {
              "id": "math-logarithm-01",
              "title": "লগারিদম ও প্রয়োগ",
              "band": "P0",
              "priorityRank": 29,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-3",
              "ready": false
            },
            {
              "id": "math-sequence-apgp-01",
              "title": "সমান্তর ও গুণোত্তর অনুক্রম",
              "band": "P1",
              "priorityRank": 120,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-3",
              "ready": false
            },
            {
              "id": "math-series-sum-01",
              "title": "ধারার সমষ্টি ও প্রয়োগ",
              "band": "P2",
              "priorityRank": 204,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-3",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "math-ch-4",
      "title": "জ্যামিতি ও পরিমিতি",
      "topics": [
        {
          "id": "math-geometry",
          "title": "উপপাদ্য ও পরিমিতি",
          "overview": "রেখা-কোণ, ত্রিভুজ-চতুর্ভুজ, বৃত্ত ও ক্ষেত্রফল-আয়তন।",
          "cards": [
            {
              "id": "math-geometry-line-angle-01",
              "title": "রেখা, কোণ ও ত্রিভুজের উপপাদ্য",
              "band": "P1",
              "priorityRank": 121,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-geometry-tri-quad-01",
              "title": "চতুর্ভুজের উপপাদ্য ও পিথাগোরাস",
              "band": "P1",
              "priorityRank": 122,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-geometry-circle-01",
              "title": "বৃত্তের উপপাদ্য ও স্পর্শক",
              "band": "P2",
              "priorityRank": 205,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-mensuration-plane-01",
              "title": "সরলক্ষেত্রের ক্ষেত্রফল ও পরিসীমা",
              "band": "P0",
              "priorityRank": 30,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-mensuration-solid-01",
              "title": "ঘনবস্তুর ক্ষেত্রফল ও আয়তন",
              "band": "P1",
              "priorityRank": 123,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "math-ch-5",
      "title": "সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা",
      "topics": [
        {
          "id": "math-discrete",
          "title": "সেট, গণনা ও সম্ভাব্যতা",
          "overview": "সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা।",
          "cards": [
            {
              "id": "math-set-01",
              "title": "সেট, ভেনচিত্র ও সংযোগ-ছেদ",
              "band": "P1",
              "priorityRank": 124,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-permutation-01",
              "title": "বিন্যাস",
              "band": "P1",
              "priorityRank": 125,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-combination-01",
              "title": "সমাবেশ",
              "band": "P2",
              "priorityRank": 206,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-statistics-01",
              "title": "পরিসংখ্যান: কেন্দ্রীয় প্রবণতা ও বিচ্যুতি",
              "band": "P1",
              "priorityRank": 126,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            },
            {
              "id": "math-probability-01",
              "title": "সম্ভাব্যতা",
              "band": "P0",
              "priorityRank": 31,
              "minutes": 15,
              "strengthTags": [
                "math"
              ],
              "patternId": "math-pat-4",
              "ready": false
            }
          ]
        }
      ]
    }
  ]
});
  D.patterns.push(
    {"id": "math-pat-1", "subjectId": "math", "title": "পাটিগণিত ও বীজগণিত", "ready": false},
    {"id": "math-pat-2", "subjectId": "math", "title": "সূচক, লগারিদম ও ধারা", "ready": false},
    {"id": "math-pat-3", "subjectId": "math", "title": "জ্যামিতি ও পরিমিতি", "ready": false},
    {"id": "math-pat-4", "subjectId": "math", "title": "সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা", "ready": false},
  );
  D.sourceLines.push(
    {"id": "math-src-01", "subjectId": "math", "text": "বাস্তব সংখ্যা, ল.সা.গু., গ.সা.গু., শতকরা, সরল ও যৌগিক মুনাফা, অনুপাত ও সমানুপাত, লাভ ও ক্ষতি", "cardIds": ["math-arith-real-01", "math-arith-lcm-gcd-01", "math-arith-percent-ratio-01", "math-arith-interest-01", "math-arith-profit-loss-01"]},
    {"id": "math-src-02", "subjectId": "math", "text": "বীজগাণিতিক সূত্রাবলি, বহুপদী উৎপাদক, সরল ও দ্বিপদী সমীকরণ, সরল ও দ্বিপদী অসমতা, সরল সহসমীকরণ", "cardIds": ["math-algebra-formula-01", "math-algebra-factor-01", "math-algebra-equation-01", "math-algebra-inequality-01", "math-algebra-simultaneous-01"]},
    {"id": "math-src-03", "subjectId": "math", "text": "সূচক ও লগারিদম, সমান্তর ও গুণোত্তর অনুক্রম এবং ধারা", "cardIds": ["math-exponent-01", "math-logarithm-01", "math-sequence-apgp-01", "math-series-sum-01"]},
    {"id": "math-src-04", "subjectId": "math", "text": "রেখা, কোণ, ত্রিভুজ ও চতুর্ভুজ সংক্রান্ত উপপাদ্য, পিথাগোরাসের উপপাদ্য, বৃত্ত সংক্রান্ত উপপাদ্য, পরিমিতি-সরলক্ষেত্র ও ঘনবস্তু", "cardIds": ["math-geometry-line-angle-01", "math-geometry-tri-quad-01", "math-geometry-circle-01", "math-mensuration-plane-01", "math-mensuration-solid-01"]},
    {"id": "math-src-05", "subjectId": "math", "text": "সেট, বিন্যাস ও সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা", "cardIds": ["math-set-01", "math-permutation-01", "math-combination-01", "math-statistics-01", "math-probability-01"]},
  );
})(typeof window !== 'undefined' ? window : globalThis);
