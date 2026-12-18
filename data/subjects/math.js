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
              "ready": true,
              "why": "শতকরা-অনুপাত-সমানুপাত পাটিগণিতের কেন্দ্রীয় হাতিয়ার; মিশ্রণ, লাভ-ক্ষতি, গড় ও ডেটা-অঙ্কেও এগুলোই লাগে।",
              "learn": [
                "শতকরা = (অংশ ÷ সম্পূর্ণ) × ১০০; ভগ্নাংশকে শতকরায় নিতে ১০০ দিয়ে গুণ করুন: ৩/৪ = ৭৫%।",
                "x% বৃদ্ধির পর মান = মূল × (১ + x/১০০); x% হ্রাসের পর মান = মূল × (১ − x/১০০)। ধারাবাহিক পরিবর্তনে গুণ করুন: ২০% বৃদ্ধি ও ২০% হ্রাস = ১.২ × ০.৮ = ০.৯৬, অর্থাৎ ৪% কম।",
                "a : b = ma : mb; a : b = c : d হলে ad = bc (আড়গুণ); a : b = b : c হলে b² = ac (মধ্য সমানুপাতিক)।",
                "অনুপাত a : b-কে a + b ভাগে ভাগ করুন: অংশ = মোট × a/(a + b) বা মোট × b/(a + b)।",
                "‘A is x% more than B’ হলে A = B × (১ + x/১০০); ‘A is what % more than B’ = (A − B)/B × ১০০; ‘B is what % less than A’ = (A − B)/A × ১০০—হর বদলায়।"
              ],
              "example": {
                "q": "একটি সংখ্যা ২০% বৃদ্ধি পেয়ে ৭২ হলো। সংখ্যাটি কত?",
                "options": [
                  "৫৬",
                  "৬০",
                  "৬২",
                  "৬৪"
                ],
                "answer": 1,
                "explanation": "মূল × ১.২ = ৭২, তাই মূল = ৭২ ÷ ১.২ = ৬০। ৭২ থেকে ২০% বিয়োগ করলে ৫৭.৬ হয়—শতকরা ভিত্তি ভুল করে এমন অপশনই ফাঁদ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "কোনো সংখ্যা ২৫% বৃদ্ধির পর আবার ২০% হ্রাস পেলে মোট শতকরা পরিবর্তন কত?",
                "answer": "১.২৫ × ০.৮ = ১.০০; কোনো পরিবর্তন নেই (০%)।"
              }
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
              "ready": true,
              "why": "বীজগাণিতিক সূত্র সরাসরি প্রশ্ন আসে এবং সমীকরণ, মান নির্ণয় ও জ্যামিতির অনেক অঙ্কের ভিত্তি।",
              "learn": [
                "(a + b)² = a² + 2ab + b²; (a − b)² = a² − 2ab + b²; a² − b² = (a + b)(a − b)।",
                "(a + b + c)² = a² + b² + c² + 2(ab + bc + ca); a³ + b³ = (a + b)(a² − ab + b²); a³ − b³ = (a − b)(a² + ab + b²)।",
                "(a + b)³ = a³ + b³ + 3ab(a + b); (a − b)³ = a³ − b³ − 3ab(a − b)।",
                "a + b = p এবং ab = q হলে: a² + b² = p² − 2q; (a − b)² = p² − 4q; a³ + b³ = p³ − 3pq।",
                "শর্টকাট: x + 1/x = k হলে x² + 1/x² = k² − 2 এবং x³ + 1/x³ = k³ − 3k; x − 1/x = k হলে x² + 1/x² = k² + 2।"
              ],
              "example": {
                "q": "যদি a + b = 7 এবং ab = 10 হয়, তবে a² + b² = কত?",
                "options": [
                  "২৯",
                  "৩৯",
                  "৪৯",
                  "২০"
                ],
                "answer": 0,
                "explanation": "a² + b² = (a + b)² − 2ab = ৭² − ২ × ১০ = ৪৯ − ২০ = ২৯। ৪৯ অপশনটি 2ab বিয়োগ না করার ফাঁদ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "x + 1/x = 3 হলে x² + 1/x² এবং x³ + 1/x³ কত?",
                "answer": "x² + 1/x² = 3² − 2 = 7; x³ + 1/x³ = 3³ − 3×3 = 18।"
              }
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
              "ready": true,
              "why": "সরল ও দ্বিতীয় মাত্রার (দ্বিপদী/দ্বিঘাত ধরনের) সমীকরণ থেকে মূল, যোগফল-গুণফল ও প্রকৃতি—সবই ঘুরেফিরে আসে।",
              "learn": [
                "সরল সমীকরণ ax + b = 0 (a ≠ 0) হলে x = −b/a; দুই পাশে একই রাশি যোগ, বিয়োগ, গুণ বা ভাগ করে চলক আলাদা করুন।",
                "দ্বিতীয় মাত্রার সমীকরণ ax² + bx + c = 0 (a ≠ 0)-এর সমাধান: x = [−b ± √(b² − 4ac)] / 2a; নির্ণায়ক D = b² − 4ac।",
                "D > 0 হলে দুইটি ভিন্ন বাস্তব মূল; D = 0 হলে দুইটি সমান বাস্তব মূল; D < 0 হলে বাস্তব মূল নেই।",
                "মূল α, β হলে α + β = −b/a এবং αβ = c/a; সমীকরণটি x² − (α + β)x + αβ = 0।",
                "x² = k হলে x = ±√k—শুধু ধনাত্মক মূল নেওয়া ভুল; বর্গ করার পর পাওয়া মূল মূল সমীকরণে বসিয়ে যাচাই করতে হয়।"
              ],
              "example": {
                "q": "x² − 5x + 6 = 0 সমীকরণের মূল দুটি কত?",
                "options": [
                  "১ ও ৬",
                  "২ ও ৩",
                  "−২ ও −৩",
                  "১ ও ৫"
                ],
                "answer": 1,
                "explanation": "x² − 5x + 6 = (x − 2)(x − 3), তাই মূল ২ ও ৩। যোগফল ৫ ও গুণফল ৬ মেলে; −২, −৩ নিলে যোগফল −৫ হয়ে যায়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "x² − 7x + 12 = 0-এর মূল এবং মূলের যোগফল ও গুণফল লেখো।",
                "answer": "মূল ৩ ও ৪; যোগফল ৭; গুণফল ১২।"
              }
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
              "ready": true,
              "why": "লগারিদমের সংজ্ঞা ও সূত্র সরাসরি কাজে লাগে; সূচক-লগ সম্পর্ক ভুল হলে সহজ নম্বর হারাবে।",
              "learn": [
                "সংজ্ঞা: log_a x = y ⇔ a^y = x, যেখানে a > 0, a ≠ 1 এবং x > 0। যেমন log_2 8 = 3, কারণ 2³ = 8।",
                "গুণ → যোগ: log_a (xy) = log_a x + log_a y; ভাগ → বিয়োগ: log_a (x/y) = log_a x − log_a y; ঘাত → গুণ: log_a (x^n) = n log_a x।",
                "ভিত্তি পরিবর্তন: log_a x = log_b x / log_b a; log_a b × log_b a = 1; log_a a = 1; log_a 1 = 0।",
                "log_10 2 ≈ 0.3010 ও log_10 3 ≈ 0.4771 মনে রাখলে log 6 = log 2 + log 3 ≈ 0.7781; বড় সংখ্যার লগও ভেঙে বসানো যায়।",
                "সতর্কতা: log(x + y) ≠ log x + log y; ভিত্তি 10 হলে সাধারণ লগ (log), ভিত্তি e হলে প্রাকৃতিক লগ (ln)।"
              ],
              "example": {
                "q": "log_2 32 + log_2 4 = কত?",
                "options": [
                  "৫",
                  "৬",
                  "৭",
                  "৮"
                ],
                "answer": 2,
                "explanation": "log_2 32 = 5 (2⁵ = 32) এবং log_2 4 = 2 (2² = 4); যোগফল ৭। অথবা log_2 (32 × 4) = log_2 128 = 7—দুই পথেই এক।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "log_10 2 = 0.3010 ও log_10 3 = 0.4771 হলে log_10 6 এবং log_3 81 নির্ণয় করো।",
                "answer": "log_10 6 = 0.3010 + 0.4771 = 0.7781; log_3 81 = 4, কারণ 3⁴ = 81।"
              }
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
              "ready": true,
              "why": "ক্ষেত্রফল-পরিসীমার সূত্র মুখস্থ থাকলে পরিমিতির সরাসরি প্রশ্ন দ্রুত হয়; একক ও কর্ণ-সংক্রান্ত ফাঁদেই বেশি ভুল হয়।",
              "learn": [
                "ত্রিভুজ: ক্ষেত্রফল = ১/২ × ভূমি × উচ্চতা; পরিসীমা = তিন বাহুর যোগফল; সমবাহু ত্রিভুজের ক্ষেত্রফল = (√৩/৪)a²।",
                "আয়তক্ষেত্র: ক্ষেত্রফল = দৈর্ঘ্য × প্রস্থ; পরিসীমা = ২(দৈর্ঘ্য + প্রস্থ); বর্গ: ক্ষেত্রফল = a², পরিসীমা = ৪a, কর্ণ = a√২।",
                "সামান্তরিকের ক্ষেত্রফল = ভূমি × উচ্চতা; ট্রাপিজিয়ামের ক্ষেত্রফল = ১/২ × (সমান্তরাল বাহু দুটির যোগফল) × উচ্চতা।",
                "বৃত্ত: ক্ষেত্রফল = πr²; পরিধি = ২πr; বৃত্তকলার ক্ষেত্রফল = (θ/৩৬০°) × πr²; চাপ = (θ/৩৬০°) × ২πr।",
                "একক: ১ মিটার = ১০০ সে.মি.; ১ বর্গমিটার = ১০,০০০ বর্গ সে.মি.; ১ হেক্টর = ১০,০০০ বর্গমিটার; ১ একর ≈ ৪,০৪৭ বর্গমিটার (প্রায়)।"
              ],
              "example": {
                "q": "একটি আয়তক্ষেত্রের দৈর্ঘ্য ১২ মিটার ও প্রস্থ ৮ মিটার হলে তার ক্ষেত্রফল ও কর্ণ কত?",
                "options": [
                  "৯৬ বর্গমিটার ও ৪√১৩ মিটার",
                  "৪০ বর্গমিটার ও ৪√১৩ মিটার",
                  "৯৬ বর্গমিটার ও ২০ মিটার",
                  "৮০ বর্গমিটার ও ৪√১৩ মিটার"
                ],
                "answer": 0,
                "explanation": "ক্ষেত্রফল = ১২ × ৮ = ৯৬ বর্গমিটার; কর্ণ = √(১২² + ৮²) = √২০৮ = √(১৬ × ১৩) = ৪√১৩ মিটার। ৪০ হলো পরিসীমা, কর্ণ নয়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "ব্যাসার্ধ ৭ সে.মি. হলে বৃত্তের ক্ষেত্রফল ও পরিধি কত? (π = ২২/৭)",
                "answer": "ক্ষেত্রফল = ২২/৭ × ৭² = ১৫৪ বর্গ সে.মি.; পরিধি = ২ × ২২/৭ × ৭ = ৪৪ সে.মি.।"
              }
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
              "patternId": "math-pat-5",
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
              "patternId": "math-pat-5",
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
              "patternId": "math-pat-5",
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
              "patternId": "math-pat-5",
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
              "patternId": "math-pat-5",
              "ready": true,
              "why": "সম্ভাব্যতার মৌলিক সূত্র ও শর্তযুক্ত সম্ভাবনা থেকে সরাসরি সহজ প্রশ্ন আসে; ‘অন্তত একটি’ ও ‘একটিও না’ ধারণার হিসাব আলাদা জানা দরকার।",
              "learn": [
                "ঘটনা E-এর সম্ভাবনা P(E) = অনুকূল ফলাফল সংখ্যা ÷ মোট সমভাবে সম্ভব ফলাফল সংখ্যা; ০ ≤ P(E) ≤ ১ এবং P(E) + P(E′) = ১, যেখানে E′ = E না ঘটার ঘটনা।",
                "‘অন্তত একটি’ ঘটার সম্ভাবনা = ১ − ‘একটিও না’ ঘটার সম্ভাবনা; স্বাধীন ঘটনায় না-ঘটার সম্ভাবনাগুলো গুণ করতে হয়।",
                "স্বাধীন ঘটনা: P(A ∩ B) = P(A) × P(B)। পরস্পর-অসংগত (mutually exclusive) ঘটনা: P(A ∪ B) = P(A) + P(B)। সাধারণভাবে P(A ∪ B) = P(A) + P(B) − P(A ∩ B)।",
                "শর্তযুক্ত সম্ভাবনা: P(A|B) = P(A ∩ B) ÷ P(B), যেখানে P(B) > 0। ক্রম গুরুত্বপূর্ণ হলে বিন্যাস nPr এবং ক্রম গুরুত্বহীন হলে সমাবেশ nCr দিয়ে ফলাফল গণনা করা যায়।",
                "সতর্কতা: ‘অন্তত একটি’ মানে শূন্যটিও নয়, তাই ১ থেকে ‘একটিও না’ বিয়োগ করাই সহজ; মোট ফলাফল ঠিকভাবে গণনা না করলে সব অপশন ভুল হয়।"
              ],
              "example": {
                "q": "একটি ব্যাগে ৩টি লাল ও ২টি নীল বল আছে। দৈবভাবে ১টি বল নিলে সেটি লাল হওয়ার সম্ভাবনা কত?",
                "options": [
                  "১/৫",
                  "২/৫",
                  "৩/৫",
                  "৪/৫"
                ],
                "answer": 2,
                "explanation": "মোট বল ৩ + ২ = ৫, অনুকূল (লাল) ৩, তাই P(লাল) = ৩/৫। ২/৫ হলো নীল হওয়ার সম্ভাবনা—অনুকূল ও মোটের স্থান বদল করলে এই ভুল হয়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "একটি মুদ্রা ৩ বার নিক্ষেপে অন্তত একটি হেড পাওয়ার সম্ভাবনা কত? সূত্রসহ লেখো।",
                "answer": "P(অন্তত একটি হেড) = ১ − P(কোনো হেড নয়) = ১ − (১/২)³ = ১ − ১/৮ = ৭/৮।"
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
  "id": "math-pat-1",
  "subjectId": "math",
  "title": "পাটিগণিত",
  "ready": true,
  "howAsked": "Short word problems on percentage, ratio, interest or profit–loss, or direct substitution and simplification using algebraic identities.",
  "trap": "Percentage-change base, the sign of a square root, and the denominator in ‘x% more/less than’ questions; distractors use the wrong base."
},
    {
  "id": "math-pat-2",
  "subjectId": "math",
  "title": "বীজগণিত: সূত্র, উৎপাদক ও সমীকরণ",
  "ready": true,
  "howAsked": "Use an identity to evaluate an expression, factorise a polynomial, solve a linear or second-degree equation, or test its roots.",
  "trap": "Forgetting ± when taking a square root, a sign slip in (a − b)², or swapping sum and product of roots."
},
    {
  "id": "math-pat-3",
  "subjectId": "math",
  "title": "সূচক, লগারিদম ও ধারা",
  "ready": true,
  "howAsked": "Evaluate a logarithm, simplify an exponent, identify a term or next term of an AP/GP, or find a short series sum.",
  "trap": "Using log(x + y) = log x + log y, mixing common log with natural log, or applying AP/GP formulas with the wrong sign or number of terms."
},
    {
  "id": "math-pat-4",
  "subjectId": "math",
  "title": "জ্যামিতি ও পরিমিতি",
  "ready": true,
  "howAsked": "Apply a geometric theorem to find an angle or side, or compute area, perimeter or volume from given dimensions; unit conversion is often built in.",
  "trap": "Using diameter as radius, mixing units, or choosing perimeter when area is asked; diagrams are usually not to scale."
},
    {
  "id": "math-pat-5",
  "subjectId": "math",
  "title": "সেট, বিন্যাস-সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা",
  "ready": true,
  "howAsked": "Solve set, permutation/combination, average/dispersion or probability items by applying the right counting rule or formula.",
  "trap": "Using nPr when order does not matter (nCr is for selection), forgetting the total in probability, or mixing mean, median and mode; check whether order matters first."
},
  );
  D.sourceLines.push(
    {
  "id": "math-src-01",
  "subjectId": "math",
  "text": "বাস্তব সংখ্যা, ল.সা.গু., গ.সা.গু., শতকরা, সরল ও যৌগিক মুনাফা, অনুপাত ও সমানুপাত, লাভ ও ক্ষতি",
  "cardIds": [
    "math-arith-real-01",
    "math-arith-lcm-gcd-01",
    "math-arith-percent-ratio-01",
    "math-arith-interest-01",
    "math-arith-profit-loss-01"
  ]
},
    {
  "id": "math-src-02",
  "subjectId": "math",
  "text": "বীজগাণিতিক সূত্রাবলি, বহুপদী উৎপাদক, সরল ও দ্বিপদী সমীকরণ, সরল ও দ্বিপদী অসমতা, সরল সহসমীকরণ",
  "cardIds": [
    "math-algebra-formula-01",
    "math-algebra-factor-01",
    "math-algebra-equation-01",
    "math-algebra-inequality-01",
    "math-algebra-simultaneous-01"
  ]
},
    {
  "id": "math-src-03",
  "subjectId": "math",
  "text": "সূচক ও লগারিদম, সমান্তর ও গুণোত্তর অনুক্রম এবং ধারা",
  "cardIds": [
    "math-exponent-01",
    "math-logarithm-01",
    "math-sequence-apgp-01",
    "math-series-sum-01"
  ]
},
    {
  "id": "math-src-04",
  "subjectId": "math",
  "text": "রেখা, কোণ, ত্রিভুজ ও চতুর্ভুজ সংক্রান্ত উপপাদ্য, পিথাগোরাসের উপপাদ্য, বৃত্ত সংক্রান্ত উপপাদ্য, পরিমিতি-সরলক্ষেত্র ও ঘনবস্তু",
  "cardIds": [
    "math-geometry-line-angle-01",
    "math-geometry-tri-quad-01",
    "math-geometry-circle-01",
    "math-mensuration-plane-01",
    "math-mensuration-solid-01"
  ]
},
    {
  "id": "math-src-05",
  "subjectId": "math",
  "text": "সেট, বিন্যাস ও সমাবেশ, পরিসংখ্যান ও সম্ভাব্যতা",
  "cardIds": [
    "math-set-01",
    "math-permutation-01",
    "math-combination-01",
    "math-statistics-01",
    "math-probability-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
