(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "bangla",
  "title": "Bangla Language and Literature",
  "titleBn": "বাংলা ভাষা ও সাহিত্য",
  "marks": 30,
  "intro": "বাংলা ভাষা ও সাহিত্যের ৩০ নম্বরকে ব্যাকরণের প্রয়োগ ও সাহিত্যের ধারায় ভাগ করে সাজানো হয়েছে। প্রথমে ভাষা-ব্যাকরণ, তারপর প্রাচীন-মধ্যযুগ ও আধুনিক যুগের লেখক-রচনা।",
  "chapters": [
    {
      "id": "bn-ch-1",
      "title": "ভাষা ও ব্যাকরণ",
      "topics": [
        {
          "id": "bn-bakaran-prayog",
          "title": "প্রয়োগ ও শুদ্ধি",
          "overview": "শব্দপ্রয়োগ, বাক্য শুদ্ধি, বানান ও পরিভাষার পরীক্ষায়-প্রয়োগযোগ্য নিয়ম।",
          "cards": [
            {
              "id": "bn-bakaran-prayog-01",
              "title": "শব্দের সঠিক প্রয়োগ ও অপপ্রয়োগ চেনা",
              "band": "P1",
              "priorityRank": 36,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "শব্দের সঠিক প্রয়োগ বাংলা ভাষার প্রায়োগিক প্রশ্নের সহজ জায়গা; অর্থ ও পদ-পরিচিতি মিলিয়ে দেখলে ভুল প্রয়োগ দ্রুত ধরা পড়ে।",
              "learn": [
                "‘অপপ্রয়োগ’ মানে শব্দ বা বাক্যের ভুল ব্যবহার; শুদ্ধ প্রয়োগের জন্য শব্দের অভিধানিক অর্থ, পদ ও প্রসঙ্গ—তিনটিই মেলাতে হয়।",
                "বিশেষণ বিশেষ্যের গুণ বোঝায় (‘সুন্দর ফুল’, ‘গভীর নদী’); বিশেষণকে বিশেষ্যের কাজে বসানো বা ভুল পদে ব্যবহার করা অপপ্রয়োগ।",
                "‘এক’ সংখ্যা বোঝায় (একজন শিক্ষার্থী), ‘একই’ তুলনায় অভিন্নতা বোঝায় (দুই শিক্ষার্থী একই বই পড়ে)। ‘প্রতি’ হার বা পুনরাবৃত্তি বোঝায় (প্রতি ঘণ্টায়), ‘প্রত্যেক’ ব্যক্তি-বস্তুর প্রত্যেকটিকে বোঝায় (প্রত্যেক শিক্ষার্থী)।",
                "‘মনে করা’ অর্থ ধারণা করা (আমি মনে করি…), ‘স্মরণ করা’ অর্থ স্মৃতিতে আনা (আমি তাকে স্মরণ করি); ‘বিস্মরণ’ ক্রিয়া/বিশেষ্য এবং ‘বিস্মৃতি’ বিশেষ্য—প্রসঙ্গ দেখে বাছো।",
                "তুলনায় বাহুল্য এড়াও: ‘সবচেয়ে ভালো/সর্বোত্তম’ ঠিক, ‘সবচেয়ে উত্তম’ বা ‘অধিকতর ভালো’র মতো দ্বৈত তুলনা অপপ্রয়োগ।"
              ],
              "example": {
                "q": "কোন বাক্যে ‘প্রতি’ ও ‘প্রত্যেক’-এর ব্যবহার শুদ্ধ?",
                "options": [
                  "প্রত্যেক ঘণ্টায় তিনি একবার আসেন।",
                  "প্রতি ঘণ্টায় তিনি একবার আসেন।",
                  "প্রতি শিক্ষার্থীকে বই দেওয়া হয়েছে।",
                  "তিনি প্রতি এক ঘণ্টায় আসেন।"
                ],
                "answer": 1,
                "explanation": "হার বোঝাতে ‘প্রতি ঘণ্টায়’ এবং প্রত্যেক ব্যক্তির জন্য ‘প্রত্যেক শিক্ষার্থীকে’ বলা হয়। তাই A-তে ‘প্রত্যেক ঘণ্টায়’, C-তে ‘প্রতি শিক্ষার্থীকে’ এবং D-তে ‘প্রতি এক ঘণ্টায়’ ভুল প্রয়োগ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "‘মনে করা’ ও ‘স্মরণ করা’, ‘এক’ ও ‘একই’, ‘প্রতি’ ও ‘প্রত্যেক’—প্রত্যেক জোড়ার পার্থক্য এক লাইনে লেখো।",
                "answer": "মনে করা = ধারণা করা, স্মরণ করা = স্মৃতিতে আনা; এক = সংখ্যা, একই = অভিন্নতা; প্রতি = হার/পুনরাবৃত্তি, প্রত্যেক = প্রতিটি ব্যক্তি/বস্তু আলাদাভাবে।"
              }
            },
            {
              "id": "bn-bakaran-bakya-shuddhi-01",
              "title": "বাক্য শুদ্ধিকরণের সাধারণ ভুল",
              "band": "P1",
              "priorityRank": 37,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "বাক্য শুদ্ধিকরণে ভুলের ধরন চিনলে আলাদা আলাদা নিয়ম মুখস্থ না করেও দ্রুত শুদ্ধ রূপ বাছা যায়।",
              "learn": [
                "প্রথমে কর্তা-ক্রিয়া মেলাও: কর্তার সংখ্যা ও পুরুষ অনুযায়ী ক্রিয়া হবে—আমি যাই, আমরা যাই; সে আসে, তারা আসে।",
                "তুলনা: তুলনীয় পদের পরে ‘চেয়ে/অপেক্ষা’ এবং তারপর তুলনাবাচক রূপ বসে—‘সে আমার চেয়ে ভালো’, ‘সে আমার অপেক্ষা ভালো’। ‘অধিক ভালো’ বা ‘অপেক্ষা অধিক ভালো’ বাহুল্যপূর্ণ হলে ‘আরও ভালো’ ব্যবহার করো।",
                "বাহুল্য বর্জন: ‘সব মোট’, ‘মোট সব’, ‘ঐতিহাসিক ইতিহাস’, ‘ব্যক্তিগত নিজের’—এসব থেকে একটি শব্দই যথেষ্ট।",
                "দ্বৈত তুলনা এড়াও: ‘সবচেয়ে উত্তম’ নয় ‘সর্বোত্তম/সবচেয়ে ভালো’; ‘একমাত্র মাত্র’ নয় ‘একমাত্র’; ‘অধিকতর ভালো’ নয় ‘আরও ভালো’।",
                "সন্দেহ হলে বাক্য থেকে অপ্রয়োজনীয় শব্দ ছাঁটো এবং কর্তা-কর্ম-ক্রিয়ার ক্রম ও অনুসর্গ মেলাও।"
              ],
              "example": {
                "q": "নিচের কোন বাক্যটি শুদ্ধ?",
                "options": [
                  "সব মোট দশজন শিক্ষার্থী উপস্থিত ছিল।",
                  "মোট দশজন শিক্ষার্থী উপস্থিত ছিল।",
                  "সব মোট মিলিয়ে দশজন শিক্ষার্থী উপস্থিত ছিল।",
                  "মোট সব দশজন শিক্ষার্থী উপস্থিত ছিল।"
                ],
                "answer": 1,
                "explanation": "‘সব মোট’, ‘মোট সব’ বা ‘সব মোট মিলিয়ে’ বাহুল্যপূর্ণ; শুদ্ধ রূপ ‘মোট দশজন শিক্ষার্থী উপস্থিত ছিল’।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "শুদ্ধ করো: (ক) সে আমার অপেক্ষা অধিক ভালো। (খ) ঐতিহাসিক ইতিহাসে এ কথা আছে। (গ) সব মোট পাঁচটি বই আছে।",
                "answer": "(ক) সে আমার চেয়ে ভালো (বা আমার অপেক্ষা ভালো)। (খ) ইতিহাসে এ কথা আছে। (গ) মোট পাঁচটি বই আছে।"
              }
            },
            {
              "id": "bn-bakaran-banan-01",
              "title": "প্রচলিত ভুল বানান ও শুদ্ধ রূপ",
              "band": "P0",
              "priorityRank": 1,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "বাংলা ভাষা অংশে বানান-নির্ভুলতা দ্রুত নম্বর তোলার সহজ জায়গা; ব্যাকরণ ও সাহিত্যের প্রশ্নেও শুদ্ধ বানান লাগে।",
              "learn": [
                "শব্দের গঠনে অতিরিক্ত বর্ণ যোগ বা বাদ দেওয়া যাবে না: ‘অপরাহ্ন’ নয়, শুদ্ধ ‘অপরাহ্ণ’; ‘আকাংক্ষা’ নয়, ‘আকাঙ্ক্ষা’।",
                "তৎসম শব্দে সংস্কৃতের বানান রক্ষা হয়: ‘উচ্ছ্বাস’, ‘কৌতূহল’, ‘দারিদ্র্য’, ‘পিপাসা’, ‘বিষণ্ন’, ‘শ্রদ্ধাঞ্জলি’।",
                "দ্বিত্বব্যঞ্জন যেখানে উচ্চারণে/অর্থে প্রয়োজন সেখানেই থাকে: ‘কর্ম’, ‘ধর্ম’, ‘উজ্জ্বল’, ‘সান্ত্বনা’—অকারণে দ্বিত্ব বসানো ভুল।",
                "প্রচলিত ভুল জোড়া মনে রাখুন: ‘মুহুর্ত’ নয় ‘মুহূর্ত’; ‘সমিচীন’ নয় ‘সমীচীন’; ‘উজ্জল’ নয় ‘উজ্জ্বল’—সন্দেহ হলে অভিধান দেখুন।",
                "বিশেষণ ও বিশেষ্যের রূপ আলাদা: ‘দরিদ্র’ (দরিদ্র ব্যক্তি/বিশেষণ), ‘দারিদ্র্য’ (দারিদ্র্য অবস্থা/বিশেষ্য); ‘দ্বার’ অর্থ দরজা, ‘বার’ অর্থ বারবার বা সময়—বানান ও অর্থ আলাদা রাখুন।"
              ],
              "example": {
                "q": "নিচের কোন বানানটি শুদ্ধ?",
                "options": [
                  "মুহুর্ত",
                  "মুহূর্ত",
                  "মুহুর্তো",
                  "মুহুর্ত্"
                ],
                "answer": 1,
                "explanation": "শুদ্ধ বানান ‘মুহূর্ত’—‘হ’-এর পরে দীর্ঘ ঊকার (ূ) এবং শেষে ‘র্ + ত’। ‘মুহুর্ত’-এ ‘হ’-এর পরে হ্রস্ব উকার (ু), যা প্রচলিত ভুল; অন্য অপশনগুলো ভুলের সঙ্গে অতিরিক্ত বর্ণ যোগ করেছে।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "শুদ্ধ রূপ লেখো: অপরাহ্ণ, আকাংক্ষা, উচ্ছাস।",
                "answer": "অপরাহ্ণ, আকাঙ্ক্ষা, উচ্ছ্বাস।"
              }
            },
            {
              "id": "bn-bakaran-banan-02",
              "title": "ণ-ত্ব ও দ্বিত্ব বিধান",
              "band": "P2",
              "priorityRank": 137,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-paribhasha-01",
              "title": "প্রশাসনিক ও আধুনিক পরিভাষা",
              "band": "P2",
              "priorityRank": 138,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            }
          ]
        },
        {
          "id": "bn-bakaran-shabda",
          "title": "শব্দ, ধ্বনি ও পদ",
          "overview": "ধ্বনি-বর্ণ থেকে শব্দ ও পদের শ্রেণি পর্যন্ত ব্যাকরণের ভিত্তি।",
          "cards": [
            {
              "id": "bn-bakaran-shabda-01",
              "title": "শব্দ, শব্দের উৎস ও শ্রেণি",
              "band": "P1",
              "priorityRank": 38,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "শব্দের উৎস ও শ্রেণি জানলে ব্যাকরণের শ্রেণিবিভাগ ও অভিধান-প্রশ্নের ভিত্তি তৈরি হয়।",
              "learn": [
                "শব্দ = এক বা একাধিক ধ্বনি বা বর্ণের অর্থপূর্ণ সমষ্টি; উৎস অনুযায়ী বাংলা শব্দ তৎসম, অর্ধতৎসম, তদ্ভব, দেশি ও বিদেশি—এই পাঁচ ভাগে ভাগ করা হয়।",
                "তৎসম সংস্কৃত থেকে অবিকৃত (চন্দ্র, সূর্য, অগ্নি, পৃথিবী); তদ্ভব পুরনো বাংলার ধারায় পরিবর্তিত (চন্দ্র > চাঁদ, চক্ষু > চোখ, হস্ত > হাত, দুগ্ধ > দুধ, গৃহ > ঘর)।",
                "অর্ধতৎসম: সংস্কৃত থেকে কিছুটা পরিবর্তিত ও আধা-বাংলা রূপ (যেমন বৈষ্ণব > বোষ্টম, কৃষ্ণ > কেষ্ট); দেশি শব্দ বাংলার নিজস্ব কথ্য শব্দ (ঢেঁকি, ঝাড়ু, কুঁড়েঘর); বিদেশি শব্দ আরবি, ফারসি, ইংরেজি, পর্তুগিজ, তুর্কি প্রভৃতি থেকে আসে (কিতাব, বাগান, স্কুল, আলমারি, চাবি)।",
                "পদের শ্রেণি: বিশেষ্য, বিশেষণ, সর্বনাম, ক্রিয়া, ক্রিয়াবিশেষণ ও অব্যয়—বাক্যে ভূমিকা অনুযায়ী পদ নির্ধারিত হয়; শব্দ গঠনে প্রত্যয়, সন্ধি, সমাস ও উপসর্গ ভূমিকা রাখে।",
                "শব্দভাণ্ডার বাড়ানোর উপায়: সমার্থক-বিপরীতার্থক শব্দ, বাগধারা-প্রবাদ, বিদেশি শব্দের বাংলা পরিভাষা এবং প্রত্যয়-সন্ধি-সমাস দিয়ে নতুন শব্দ চেনা।"
              ],
              "example": {
                "q": "‘হাত’ শব্দটি কোন ধরনের শব্দ?",
                "options": [
                  "তৎসম",
                  "তদ্ভব",
                  "দেশি",
                  "বিদেশি"
                ],
                "answer": 1,
                "explanation": "‘হাত’ সংস্কৃত ‘হস্ত’ থেকে পরিবর্তিত হয়ে বাংলায় এসেছে, তাই এটি তদ্ভব। তৎসম হলে মূল সংস্কৃত রূপ ‘হস্ত’ অপরিবর্তিত থাকত।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "তৎসম, তদ্ভব, অর্ধতৎসম, দেশি ও বিদেশি শব্দের এক-একটি উদাহরণ দাও।",
                "answer": "তৎসম: চন্দ্র; তদ্ভব: চাঁদ/হাত; অর্ধতৎসম: বোষ্টম/কেষ্ট; দেশি: ঢেঁকি/ঝাড়ু; বিদেশি: স্কুল/আলমারি।"
              }
            },
            {
              "id": "bn-bakaran-dhwani-01",
              "title": "ধ্বনি, বর্ণ ও বর্ণের শ্রেণিবিভাগ",
              "band": "P1",
              "priorityRank": 39,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "ধ্বনি ও বর্ণের শ্রেণিবিভাগ বাংলা ব্যাকরণের মৌলিক ও সংজ্ঞাভিত্তিক প্রশ্নের জায়গা; স্বর-ব্যঞ্জন ও উচ্চারণস্থান আলাদা মনে রাখা দরকার।",
              "learn": [
                "ধ্বনি = ভাষার ক্ষুদ্রতম উচ্চারিত একক; বর্ণ = ধ্বনির লিখিত প্রতীক। ধ্বনি দুই প্রকার: স্বরধ্বনি ও ব্যঞ্জনধ্বনি।",
                "বাংলা স্বরবর্ণ ১১টি (অ আ ই ঈ উ ঊ ঋ এ ঐ ও ঔ), ব্যঞ্জনবর্ণ ৩৯টি; মোট বর্ণ ৫০। ড়, ঢ়, য় ও ৎ ব্যঞ্জনবর্ণের অন্তর্ভুক্ত; ং, ঃ ও ঁ-কে বাংলা বর্ণমালার অংশ হিসেবে ধরা হয়।",
                "স্বরধ্বনি উচ্চারণে বায়ু মুখগহ্বরে বাধা পায় না; ব্যঞ্জনধ্বনি উচ্চারণে বাধা পায়। স্বরধ্বনি জিহ্বার উচ্চতা ও ঠোঁটের খোলাভাব অনুযায়ী সংবৃত, অর্ধসংবৃত, অর্ধবিবৃত ও বিবৃত ইত্যাদি ভাগে ভাগ হয়।",
                "ব্যঞ্জনধ্বনি উচ্চারণস্থান অনুযায়ী: কণ্ঠ্য—ক খ গ ঘ ঙ; তালব্য—চ ছ জ ঝ ঞ শ য; মূর্ধন্য—ট ঠ ড ঢ ণ ষ র ড় ঢ়; দন্ত্য—ত থ দ ধ ন ল স; ওষ্ঠ্য—প ফ ব ভ ম।",
                "বর্গের প্রথম ও তৃতীয় ধ্বনি অল্পপ্রাণ, দ্বিতীয় ও চতুর্থ মহাপ্রাণ; প্রথম-দ্বিতীয় অঘোষ, তৃতীয়-চতুর্থ ঘোষ এবং পঞ্চম অনুনাসিক—প্রাণবায়ুর ব্যবহার ও স্বরের কম্পন অনুযায়ী এই ভেদ।"
              ],
              "example": {
                "q": "‘ক’ ধ্বনির উচ্চারণস্থান কোনটি?",
                "options": [
                  "তালব্য",
                  "মূর্ধন্য",
                  "কণ্ঠ্য",
                  "দন্ত্য"
                ],
                "answer": 2,
                "explanation": "ক-বর্গ (ক খ গ ঘ ঙ) কণ্ঠ থেকে উচ্চারিত হয়, তাই কণ্ঠ্য। তালব্য চ-বর্গ, মূর্ধন্য ট-বর্গ, দন্ত্য ত-বর্গ এবং ওষ্ঠ্য প-বর্গ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "স্বরবর্ণ ও ব্যঞ্জনবর্ণের মোট সংখ্যা, ‘ক-বর্গ’ ও ‘চ-বর্গ’-এর উচ্চারণস্থান এবং ড়/ঢ়/য়/ৎ সম্পর্কে লেখো।",
                "answer": "স্বর ১১, ব্যঞ্জন ৩৯ (মোট ৫০); ক-বর্গ কণ্ঠ্য, চ-বর্গ তালব্য; ড়, ঢ়, য় ও ৎ ব্যঞ্জনবর্ণের অন্তর্ভুক্ত।"
              }
            },
            {
              "id": "bn-bakaran-shabda-02",
              "title": "সমার্থক শব্দের উচ্চ-প্রয়োজনীয় তালিকা",
              "band": "P1",
              "priorityRank": 40,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "সমার্থক শব্দ বাংলা ভাষার শব্দভাণ্ডার-প্রশ্নে দ্রুত নম্বরের জায়গা; অর্থানুযায়ী গুচ্ছ করে মনে রাখলে অপশন বাদ দেওয়া সহজ।",
              "learn": [
                "সমার্থক শব্দ = একই বা কাছাকাছি অর্থের ভিন্ন শব্দ; তবে সব ক্ষেত্রে একে অন্যের স্থলে বসে না—প্রসঙ্গ ও মাত্রা দেখতে হয়।",
                "চন্দ্র গুচ্ছ: শশী, শশাঙ্ক, বিধু, সোম, হিমাংশু, নিশাকর, সুধাংশু। সূর্য গুচ্ছ: রবি, দিনকর, ভাস্কর, তপন, আদিত্য, দিবাকর, অর্ক।",
                "পাখি: পক্ষী, খেচর, বিহগ, খগ, শকুন্ত। নদী: তটিনী, স্রোতস্বিনী, প্রবাহিণী, তরঙ্গিণী, কল্লোলিনী।",
                "পৃথিবী: ভূ, বসুন্ধরা, ধরিত্রী, মেদিনী, ধরা, অবনী। আকাশ: গগন, নভো, আসমান, ব্যোম, অন্তরীক্ষ। অগ্নি: অনল, পাবক, হুতাশন, বহ্নি, সর্বভুক।",
                "পানি: জল, বারি, নীর, তোয়, অপ, পয়। ঘর: গৃহ, আবাস, আলয়, নিকেতন, ভবন, সদন। হাত: হস্ত, কর, পাণি। স্মরণকৌশল: পাঁচটি করে ছোট গুচ্ছ মুখস্থ করো।"
              ],
              "example": {
                "q": "‘অনল’ শব্দের সমার্থক কোনটি?",
                "options": [
                  "জল",
                  "বায়ু",
                  "অগ্নি",
                  "আকাশ"
                ],
                "answer": 2,
                "explanation": "‘অনল’ মানে আগুন; অগ্নি, পাবক, হুতাশন ও বহ্নি এর সমার্থক। ‘বারি/নীর/জল’ পানি, ‘গগন/নভো’ আকাশ এবং ‘পবন/সমীর’ বায়ু বোঝায়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "চন্দ্র, সূর্য, নদী, অগ্নি ও পানি—প্রত্যেকটির তিনটি সমার্থক শব্দ লেখো।",
                "answer": "চন্দ্র: শশী, বিধু, হিমাংশু; সূর্য: রবি, ভাস্কর, তপন; নদী: তটিনী, স্রোতস্বিনী, তরঙ্গিণী; অগ্নি: অনল, পাবক, হুতাশন; পানি: জল, বারি, নীর।"
              }
            },
            {
              "id": "bn-bakaran-shabda-03",
              "title": "বিপরীতার্থক শব্দের জোড়া",
              "band": "P2",
              "priorityRank": 139,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-pad-01",
              "title": "পদ ও পদান্তর",
              "band": "P1",
              "priorityRank": 41,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            }
          ]
        },
        {
          "id": "bn-bakaran-bakya",
          "title": "বাক্য, প্রত্যয়, সন্ধি ও সমাস",
          "overview": "বাক্যগঠন, প্রত্যয়, সন্ধি ও সমাসের নিয়ম-উদাহরণ।",
          "cards": [
            {
              "id": "bn-bakaran-bakya-01",
              "title": "বাক্যের প্রকার, গঠন ও কর্তা-ক্রিয়া",
              "band": "P1",
              "priorityRank": 42,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-pratyay-01",
              "title": "কৃৎ ও তদ্ধিত প্রত্যয়",
              "band": "P2",
              "priorityRank": 140,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-sandhi-01",
              "title": "স্বরসন্ধির নিয়ম ও উদাহরণ",
              "band": "P0",
              "priorityRank": 2,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": true,
              "why": "সন্ধি বাংলা ব্যাকরণের নিয়মভিত্তিক প্রশ্ন; উদাহরণ চিনলে অপশন বাদ দিয়ে দ্রুত উত্তর করা যায়।",
              "learn": [
                "স্বরসন্ধি হয় স্বর + স্বর মিলে: পূর্বপদের শেষে স্বর এবং পরপদের শুরুতে স্বর থাকলেই এই নিয়ম প্রযোজ্য।",
                "অ/আ + অ/আ = আ: হিম + আলয় = হিমালয়; অ/আ + ই/ঈ = এ: নর + ইন্দ্র = নরেন্দ্র, মহা + ঈশ = মহেশ।",
                "অ/আ + উ/ঊ = ও: সূর্য + উদয় = সূর্যোদয়, মহা + উৎসব = মহোৎসব; অ/আ + ঋ = অর্: দেব + ঋষি = দেবর্ষি।",
                "অ/আ + এ/ঐ = ঐ: মহা + ঐশ্বর্য = মহৈশ্বর্য; অ/আ + ও/ঔ = ঔ: মহা + ঔষধ = মহৌষধ।",
                "ই/ঈ + স্বর = য: প্রতি + এক = প্রত্যেক; উ/ঊ + স্বর = ব: সু + আগত = স্বাগত। নিয়ম মনে না থাকলে দুই পদের শেষ-প্রথম স্বর দেখে ফল মেলাও।"
              ],
              "example": {
                "q": "‘মহা + ঈশ’-এর সন্ধিরূপ কোনটি?",
                "options": [
                  "মহেশ",
                  "মহীশ",
                  "মহাঈশ",
                  "মহৈশ"
                ],
                "answer": 0,
                "explanation": "অ/আ + ঈ = এ; মহা + ঈশ = মহেশ। ‘মহাঈশ’ সন্ধি না করে বসানো, আর মহীশ/মহৈশ ভুল স্বর-নিয়মে তৈরি।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "‘সূর্য + উদয়’ ও ‘প্রতি + এক’-এর সন্ধিরূপ লেখো এবং কোন নিয়ম কাজ করেছে বলো।",
                "answer": "সূর্যোদয় (অ + উ = ও); প্রত্যেক (ই + এ = য)।"
              }
            },
            {
              "id": "bn-bakaran-sandhi-02",
              "title": "ব্যঞ্জনসন্ধি ও বিসর্গসন্ধি",
              "band": "P1",
              "priorityRank": 43,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-samas-01",
              "title": "সমাসের প্রকার ও উদাহরণ",
              "band": "P1",
              "priorityRank": 44,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            },
            {
              "id": "bn-bakaran-samas-02",
              "title": "ব্যাসবাক্য ও সমাস নির্ণয়",
              "band": "P2",
              "priorityRank": 141,
              "minutes": 15,
              "strengthTags": [
                "bangla-grammar"
              ],
              "patternId": "bn-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "bn-ch-2",
      "title": "প্রাচীন ও মধ্যযুগ",
      "topics": [
        {
          "id": "bn-medieval",
          "title": "প্রাচীন ও মধ্যযুগের ধারা",
          "overview": "চর্যাপদ থেকে মধ্যযুগের শেষ পর্যন্ত ধারা, কবি ও রচনা।",
          "cards": [
            {
              "id": "bn-med-charyapad-01",
              "title": "চর্যাপদ: আবিষ্কার, কবি ও ভাষা",
              "band": "P1",
              "priorityRank": 45,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-charyapad-02",
              "title": "চর্যাপদের শব্দভাণ্ডার ও তিব্বতী অনুবাদ",
              "band": "P2",
              "priorityRank": 142,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-krishnakirtan-01",
              "title": "শ্রীকৃষ্ণকীর্তন ও বড়ু চণ্ডীদাস",
              "band": "P2",
              "priorityRank": 143,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-mangal-01",
              "title": "মঙ্গলকাব্য ধারা ও প্রধান কবি",
              "band": "P2",
              "priorityRank": 144,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-vaishnav-01",
              "title": "বৈষ্ণব পদাবলি ও পদকর্তা",
              "band": "P1",
              "priorityRank": 46,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-shakta-01",
              "title": "শাক্ত পদাবলি: রামপ্রসাদ ও কমলাকান্ত",
              "band": "P3",
              "priorityRank": 217,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-translation-01",
              "title": "মধ্যযুগের অনুবাদ ও রোমান্স",
              "band": "P3",
              "priorityRank": 218,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            },
            {
              "id": "bn-med-muslim-01",
              "title": "মধ্যযুগের মুসলমান কবি ও আলাওল",
              "band": "P2",
              "priorityRank": 145,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-2",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "bn-ch-3",
      "title": "আধুনিক যুগ (১৮০০–বর্তমান)",
      "topics": [
        {
          "id": "bn-modern-prose",
          "title": "গদ্য, কবিতা ও লেখক পরিচিতি",
          "overview": "আধুনিক যুগের প্রধান লেখক, তাদের ধারা ও রচনা।",
          "cards": [
            {
              "id": "bn-mod-fortwilliam-01",
              "title": "ফোর্ট উইলিয়াম কলেজ ও বাংলা গদ্যের সূচনা",
              "band": "P2",
              "priorityRank": 146,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-bankim-01",
              "title": "বঙ্কিমচন্দ্র ও মীর মশাররফ হোসেন",
              "band": "P1",
              "priorityRank": 47,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-rabindra-01",
              "title": "রবীন্দ্রনাথ: সাহিত্যজীবন ও পরিচিতি",
              "band": "P1",
              "priorityRank": 48,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-rabindra-02",
              "title": "রবীন্দ্রনাথের প্রধান রচনা ও পরিচয়",
              "band": "P1",
              "priorityRank": 49,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-nazrul-01",
              "title": "নজরুল: সাহিত্যজীবন ও পরিচিতি",
              "band": "P1",
              "priorityRank": 50,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-nazrul-02",
              "title": "নজরুলের প্রধান রচনা ও গান",
              "band": "P2",
              "priorityRank": 147,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-jibanananda-01",
              "title": "জীবনানন্দ দাশ: কবিতা ও কাব্যগ্রন্থ",
              "band": "P1",
              "priorityRank": 51,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-teen-01",
              "title": "কল্লোল যুগ ও আধুনিক কবিতা",
              "band": "P3",
              "priorityRank": 219,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-postwar-01",
              "title": "জসীমউদ্দীন, ফররুখ আহমদ ও যুদ্ধোত্তর কবিতা",
              "band": "P3",
              "priorityRank": 220,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            }
          ]
        },
        {
          "id": "bn-modern-fiction",
          "title": "উপন্যাস, নাটক ও পুরস্কার",
          "overview": "বাংলা উপন্যাস, নাটক, প্রবন্ধ ও পুরস্কার-পরিচয়।",
          "cards": [
            {
              "id": "bn-mod-upanyas-01",
              "title": "বাংলা উপন্যাসের ধারা: বিভূতিভূষণ, মানিক, তারাশঙ্কর",
              "band": "P2",
              "priorityRank": 148,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-bdpoetry-01",
              "title": "বাংলাদেশের কবিতা: শামসুর রাহমান ও আল মাহমুদ",
              "band": "P2",
              "priorityRank": 149,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-natak-01",
              "title": "বাংলা নাটক ও প্রবন্ধের ধারা",
              "band": "P3",
              "priorityRank": 221,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-4",
              "ready": false
            },
            {
              "id": "bn-mod-postlib-01",
              "title": "মুক্তিযুদ্ধোত্তর ও প্রবাসী সাহিত্য",
              "band": "P3",
              "priorityRank": 222,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
              "ready": false
            },
            {
              "id": "bn-mod-award-01",
              "title": "সাহিত্য পুরস্কার ও গ্রন্থ-লেখক মিল",
              "band": "P2",
              "priorityRank": 150,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "bn-pat-3",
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
  "id": "bn-pat-1",
  "subjectId": "bangla",
  "title": "ভাষা ও ব্যাকরণের প্রয়োগভিত্তিক প্রশ্ন",
  "ready": true,
  "howAsked": "A short stem asks for the correct spelling or usage, a sandhi or samas split, the identity of a term, or a corrected sentence.",
  "trap": "Options often differ by one matra or letter, or offer a familiar but non-rule form; apply the specific rule and read the whole word."
},
    {
  "id": "bn-pat-2",
  "subjectId": "bangla",
  "title": "প্রাচীন ও মধ্যযুগ: গ্রন্থ, কবি ও ধারা",
  "ready": false
},
    {
  "id": "bn-pat-3",
  "subjectId": "bangla",
  "title": "আধুনিক সাহিত্য: লেখক, রচনা ও চরিত্র",
  "ready": false
},
    {
  "id": "bn-pat-4",
  "subjectId": "bangla",
  "title": "নাটক, প্রবন্ধ ও সাহিত্য ধারা",
  "ready": false
},
  );
  D.sourceLines.push(
    {
  "id": "bn-src-01",
  "subjectId": "bangla",
  "text": "প্রয়োগ-অপপ্রয়োগ",
  "cardIds": [
    "bn-bakaran-prayog-01"
  ]
},
    {
  "id": "bn-src-02",
  "subjectId": "bangla",
  "text": "বানান ও বাক্য শুদ্ধি",
  "cardIds": [
    "bn-bakaran-bakya-shuddhi-01",
    "bn-bakaran-banan-01",
    "bn-bakaran-banan-02"
  ]
},
    {
  "id": "bn-src-03",
  "subjectId": "bangla",
  "text": "পরিভাষা",
  "cardIds": [
    "bn-bakaran-paribhasha-01"
  ]
},
    {
  "id": "bn-src-04",
  "subjectId": "bangla",
  "text": "সমার্থক ও বিপরীতার্থক শব্দ",
  "cardIds": [
    "bn-bakaran-shabda-02",
    "bn-bakaran-shabda-03"
  ]
},
    {
  "id": "bn-src-05",
  "subjectId": "bangla",
  "text": "ধ্বনি ও বর্ণ",
  "cardIds": [
    "bn-bakaran-dhwani-01"
  ]
},
    {
  "id": "bn-src-06",
  "subjectId": "bangla",
  "text": "শব্দ ও পদ",
  "cardIds": [
    "bn-bakaran-shabda-01",
    "bn-bakaran-pad-01"
  ]
},
    {
  "id": "bn-src-07",
  "subjectId": "bangla",
  "text": "বাক্য",
  "cardIds": [
    "bn-bakaran-bakya-01"
  ]
},
    {
  "id": "bn-src-08",
  "subjectId": "bangla",
  "text": "প্রত্যয়",
  "cardIds": [
    "bn-bakaran-pratyay-01"
  ]
},
    {
  "id": "bn-src-09",
  "subjectId": "bangla",
  "text": "সন্ধি",
  "cardIds": [
    "bn-bakaran-sandhi-01",
    "bn-bakaran-sandhi-02"
  ]
},
    {
  "id": "bn-src-10",
  "subjectId": "bangla",
  "text": "সমাস",
  "cardIds": [
    "bn-bakaran-samas-01",
    "bn-bakaran-samas-02"
  ]
},
    {
  "id": "bn-src-11",
  "subjectId": "bangla",
  "text": "সাহিত্য: প্রাচীন ও মধ্যযুগ (মান বণ্টন: ০৫)",
  "cardIds": [
    "bn-med-charyapad-01",
    "bn-med-charyapad-02",
    "bn-med-krishnakirtan-01",
    "bn-med-mangal-01",
    "bn-med-vaishnav-01",
    "bn-med-shakta-01",
    "bn-med-translation-01",
    "bn-med-muslim-01"
  ]
},
    {
  "id": "bn-src-12",
  "subjectId": "bangla",
  "text": "সাহিত্য: আধুনিক যুগ (১৮০০–বর্তমান পর্যন্ত) (মান বণ্টন: ১০)",
  "cardIds": [
    "bn-mod-fortwilliam-01",
    "bn-mod-bankim-01",
    "bn-mod-rabindra-01",
    "bn-mod-rabindra-02",
    "bn-mod-nazrul-01",
    "bn-mod-nazrul-02",
    "bn-mod-jibanananda-01",
    "bn-mod-teen-01",
    "bn-mod-postwar-01",
    "bn-mod-upanyas-01",
    "bn-mod-bdpoetry-01",
    "bn-mod-natak-01",
    "bn-mod-postlib-01",
    "bn-mod-award-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
