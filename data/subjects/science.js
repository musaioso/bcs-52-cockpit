(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "science",
  "title": "General Science",
  "titleBn": "সাধারণ বিজ্ঞান",
  "marks": 15,
  "intro": "সাধারণ বিজ্ঞানের ১৫ নম্বর ভৌত, জীব ও আধুনিক বিজ্ঞানে ৫ করে বিভক্ত। প্রতিটি অংশে ধারণা, পরীক্ষায় আসা প্রয়োগ ও সাধারণ ভুল একসঙ্গে রাখা হয়েছে।",
  "chapters": [
    {
      "id": "sci-ch-1",
      "title": "ভৌত বিজ্ঞান",
      "topics": [
        {
          "id": "sci-physical-matter",
          "title": "পদার্থ, রসায়ন ও শক্তি",
          "overview": "পদার্থের অবস্থা, পরমাণু, অ্যাসিড-ক্ষার, শক্তি ও পরিমাপ।",
          "cards": [
            {
              "id": "sci-physical-matter-01",
              "title": "পদার্থের অবস্থা, পরিবর্তন ও গুণ",
              "band": "P1",
              "priorityRank": 97,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-atom-01",
              "title": "পরমাণুর গঠন, ইলেকট্রন বিন্যাস ও আইসোটোপ",
              "band": "P0",
              "priorityRank": 19,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": true,
              "why": "পরমাণুর গঠন রসায়ন ও পদার্থবিজ্ঞানের ভিত্তি; প্রোটন-নিউট্রন-ইলেকট্রন ও আইসোটোপের পার্থক্য থেকে সরাসরি প্রশ্ন হয়।",
              "learn": [
                "পরমাণুর কেন্দ্রে নিউক্লিয়াস: প্রোটন (ধনাত্মক) ও নিউট্রন (নিরপেক্ষ); বাইরে ইলেকট্রন (ঋণাত্মক) শক্তিস্তরে ঘোরে। পারমাণবিক সংখ্যা Z = প্রোটন সংখ্যা = নিরপেক্ষ পরমাণুর ইলেকট্রন সংখ্যা।",
                "ভরসংখ্যা A = প্রোটন + নিউট্রন; নিউট্রন সংখ্যা = A − Z। আইসোটোপে একই Z কিন্তু ভিন্ন A (ভিন্ন নিউট্রন সংখ্যা), যেমন ¹H, ²H, ³H এবং ¹²C ও ¹⁴C।",
                "ইলেকট্রন বিন্যাসে K, L, M, N শেলের সর্বোচ্চ ধারণক্ষমতা ২, ৮, ১৮, ৩২ (2n²); বাইরের শেলের ইলেকট্রনগুলো যোজ্যতা ইলেকট্রন এবং রাসায়নিক ধর্ম নির্ধারণ করে।",
                "আয়ন: ইলেকট্রন হারালে ধনাত্মক ক্যাটায়ন, গ্রহণ করলে ঋণাত্মক অ্যানায়ন হয়। আইসোটোপের রাসায়নিক ধর্ম প্রায় একই, ভর ও কিছু ভৌত ধর্ম ভিন্ন।",
                "উদাহরণ: Na (Z=11): 2, 8, 1; Cl (Z=17): 2, 8, 7; Na⁺ = 2, 8 এবং Cl⁻ = 2, 8, 8—নোবল গ্যাসের স্থিতিশীল বিন্যাস।"
              ],
              "example": {
                "q": "একটি পরমাণুর ভরসংখ্যা ২৩ ও প্রোটন সংখ্যা ১১ হলে নিউট্রন সংখ্যা কত?",
                "options": [
                  "১১",
                  "১২",
                  "২৩",
                  "৩৪"
                ],
                "answer": 1,
                "explanation": "নিউট্রন = A − Z = ২৩ − ১১ = ১২। ১১ হলো প্রোটন ও ইলেকট্রনের সংখ্যা; প্রোটনের সঙ্গে যোগ করলে ২৩ ভরসংখ্যা পাওয়া যায়—তাই বিয়োগ করতে হবে।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Z, A ও আইসোটোপের পার্থক্য লেখো; ¹²C ও ¹⁴C-এর Z, A ও নিউট্রন সংখ্যা বলো।",
                "answer": "Z = প্রোটন সংখ্যা, A = প্রোটন + নিউট্রন; আইসোটোপে Z সমান কিন্তু A ভিন্ন; ¹²C: Z = 6, A = 12, নিউট্রন = 6; ¹⁴C: Z = 6, A = 14, নিউট্রন = 8।"
              }
            },
            {
              "id": "sci-physical-carbon-01",
              "title": "কার্বনের বহুমুখী ব্যবহার ও বন্ধন",
              "band": "P2",
              "priorityRank": 184,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-acid-01",
              "title": "এসিড, ক্ষার, লবণ, pH ও পদার্থের ক্ষয়",
              "band": "P1",
              "priorityRank": 98,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-measure-01",
              "title": "ভৌত রাশি, একক, মাত্রা ও পরিমাপ",
              "band": "P2",
              "priorityRank": 185,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-energy-01",
              "title": "শক্তির উৎস, নবায়নযোগ্য শক্তি ও পারমাণবিক শক্তি",
              "band": "P1",
              "priorityRank": 99,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            }
          ]
        },
        {
          "id": "sci-physical-wave",
          "title": "তরঙ্গ, তড়িৎ ও আধুনিক পদার্থবিজ্ঞান",
          "overview": "চুম্বক, তরঙ্গ-শব্দ-আলো, তাপ ও তড়িৎ।",
          "cards": [
            {
              "id": "sci-physical-magnet-01",
              "title": "চুম্বকত্ব, তড়িৎচুম্বক ও ট্রান্সফরমার",
              "band": "P2",
              "priorityRank": 186,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-wave-01",
              "title": "তরঙ্গ, শব্দ, আলো ও আলোক যন্ত্র",
              "band": "P1",
              "priorityRank": 100,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-heat-01",
              "title": "তাপ, তাপগতিবিদ্যা ও শক্তির রূপান্তর",
              "band": "P2",
              "priorityRank": 187,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            },
            {
              "id": "sci-physical-electricity-01",
              "title": "স্থির ও চল তড়িৎ, তড়িৎ কোষ ও ইলেকট্রনিক্স",
              "band": "P1",
              "priorityRank": 101,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "sci-ch-2",
      "title": "জীব বিজ্ঞান",
      "topics": [
        {
          "id": "sci-biology-cell",
          "title": "কোষ, জিন ও জীববৈচিত্র্য",
          "overview": "কোষ-টিস্যু, জিনতত্ত্ব, শ্রেণিবিন্যাস, সালোকসংশ্লেষণ ও অণুজীব।",
          "cards": [
            {
              "id": "sci-biology-cell-01",
              "title": "কোষ, টিস্যু, অঙ্গ ও অঙ্গতন্ত্র",
              "band": "P1",
              "priorityRank": 102,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-genetics-01",
              "title": "জিনতত্ত্ব, DNA ও বংশগতি",
              "band": "P1",
              "priorityRank": 103,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-taxonomy-01",
              "title": "শ্রেণিবিন্যাস, নামকরণ ও প্রাণি-উদ্ভিদ বৈচিত্র্য",
              "band": "P2",
              "priorityRank": 188,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-photosynthesis-01",
              "title": "সালোকসংশ্লেষণ, শ্বসন ও উদ্ভিদ পুষ্টি",
              "band": "P1",
              "priorityRank": 104,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-microbiology-01",
              "title": "ভাইরাস, ব্যাকটেরিয়া ও মাইক্রোবায়োলজি",
              "band": "P1",
              "priorityRank": 105,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            }
          ]
        },
        {
          "id": "sci-biology-human",
          "title": "মানবদেহ, পুষ্টি ও রোগ",
          "overview": "রক্ত-হৃদপিণ্ড-স্নায়ু, খাদ্য-পুষ্টি, টিকাদান ও সংক্রামক রোগ।",
          "cards": [
            {
              "id": "sci-biology-human-01",
              "title": "রক্ত, রক্তচাপ, হৃদপিণ্ড, স্নায়ু ও হরমোন",
              "band": "P1",
              "priorityRank": 106,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-nutrition-01",
              "title": "খাদ্য, পুষ্টি, ভিটামিন ও অভাবজনিত রোগ",
              "band": "P0",
              "priorityRank": 20,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": true,
              "why": "খাদ্য-পুষ্টি ও ভিটামিনের অভাবজনিত রোগ সাধারণ বিজ্ঞানের সহজ ও উচ্চমূল্যের প্রশ্নের জায়গা; উৎস-অভাব-রোগ একসঙ্গে মনে রাখলে ভুল কমে।",
              "learn": [
                "ছয়টি পুষ্টি উপাদান: শর্করা, প্রোটিন, চর্বি, ভিটামিন, খনিজ লবণ ও পানি। শর্করা-চর্বি শক্তি দেয়, প্রোটিন দেহ গঠন ও মেরামত করে, ভিটামিন-খনিজ নিয়ন্ত্রক ও সুরক্ষাকারী।",
                "চর্বিতে দ্রবণীয় ভিটামিন A, D, E, K; পানিতে দ্রবণীয় B-কমপ্লেক্স ও C। পানি-দ্রবণীয় ভিটামিন প্রস্রাবের সঙ্গে বেরিয়ে যায়, অতি মাত্রার চর্বি-দ্রবণীয় ভিটামিন যকৃতে জমা হতে পারে।",
                "অভাবজনিত রোগ: A—রাতকানা/জেরোফথালমিয়া; B₁ (থায়ামিন)—বেরিবেরি; C—স্কার্ভি; D—রিকেট (শিশু) ও অস্টিওম্যালেশিয়া (বড়দের); K—রক্ততঞ্চনে ব্যাঘাত।",
                "খনিজ: আয়রন—হিমোগ্লোবিন, অভাব রক্তশূন্যতা; আয়োডিন—থাইরয়েড হরমোন, অভাব গলগণ্ড/ক্রেটিনিজম; ক্যালসিয়াম-ফসফরাস—হাড় ও দাঁত; জিংক—বৃদ্ধি ও রোগপ্রতিরোধ।",
                "উৎস: A—গাজর, পেঁপে, সবুজ শাক; C—আমলকী, লেবু, পেয়ারা; D—সূর্যালোক, মাছের তেল; আয়রন—কলিজা, সবুজ শাক; আয়োডিন—আয়োডিনযুক্ত লবণ।"
              ],
              "example": {
                "q": "ভিটামিন C-এর অভাবে কোন রোগ হয়?",
                "options": [
                  "রিকেট",
                  "স্কার্ভি",
                  "বেরিবেরি",
                  "রাতকানা"
                ],
                "answer": 1,
                "explanation": "ভিটামিন C-এর অভাব স্কার্ভি করে—মাড়ি ফোলা ও রক্তপাত, ক্ষত শুকাতে দেরি। রিকেট ভিটামিন D, বেরিবেরি B₁ এবং রাতকানা ভিটামিন A-এর অভাবজনিত রোগ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "A, B₁, C, D ও K-এর অভাবজনিত রোগ এবং C ও D-এর একটি করে উৎস লেখো।",
                "answer": "A—রাতকানা; B₁—বেরিবেরি; C—স্কার্ভি; D—রিকেট; K—রক্ততঞ্চনে ব্যাঘাত; C-এর উৎস আমলকী/লেবু; D-এর উৎস সূর্যালোক/মাছের তেল।"
              }
            },
            {
              "id": "sci-biology-reproduction-01",
              "title": "মা ও শিশু স্বাস্থ্য, টিকাদান ও ভ্যাকসিনেশন",
              "band": "P2",
              "priorityRank": 189,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": false
            },
            {
              "id": "sci-biology-disease-01",
              "title": "সংক্রামক রোগ: HIV/AIDS, TB, পোলিও ও ডেঙ্গু",
              "band": "P0",
              "priorityRank": 21,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-2",
              "ready": true,
              "why": "সংক্রামক রোগের জীবাণু, বাহক ও প্রতিরোধ সাধারণ বিজ্ঞানে চিকিৎসা-সংক্রান্ত প্রশ্নের সহজ নম্বরের জায়গা।",
              "learn": [
                "HIV (হিউম্যান ইমিউনোডেফিসিয়েন্সি ভাইরাস) রক্ত, যৌনসংসর্গ ও মাতৃদুগ্ধের মাধ্যমে ছড়ায় এবং শরীরের CD4+ T-লিম্ফোসাইট নষ্ট করে। দীর্ঘ সময় পর রোগপ্রতিরোধ ভেঙে পড়লে অবস্থাটিকে AIDS বলা হয়; AIDS কোনো আলাদা জীবাণু নয়।",
                "যক্ষ্মা (TB): Mycobacterium tuberculosis ব্যাকটেরিয়া ফুসফুসে আক্রমণ করে; দীর্ঘদিনের কাশ, রক্তমিশ্রিত কফ, জ্বর ও ওজনহ্রাস লক্ষণ; DOTS-ভিত্তিক দীর্ঘমেয়াদি ওষুধ চিকিৎসার মূল।",
                "পোলিও: পোলিওভাইরাস অন্ত্রে সংক্রমণ করে এবং শিশুদের স্নায়ু আক্রান্ত করে পক্ষাঘাত ঘটাতে পারে; টিকা (polio drop/IPV) দিয়ে প্রতিরোধ করা হয়।",
                "ডেঙ্গু: ডেঙ্গু ভাইরাসের বাহক এডিস মশা (Aedes aegypti), যা মূলত দিনের বেলা কামড়ায়। জ্বর, মাথাব্যথা, চোখের পেছনে ব্যথা ও শরীরে দাগ হতে পারে; জমা পানি পরিষ্কার রাখা প্রধান প্রতিরোধ।",
                "স্মরণ: রোগ → জীবাণু → বাহক/ছড়ানোর পথ → প্রতিরোধ। ভাইরাসে অ্যান্টিবায়োটিক কাজ করে না; ব্যাকটেরিয়াজনিত রোগে উপযুক্ত অ্যান্টিবায়োটিক লাগে।"
              ],
              "example": {
                "q": "ডেঙ্গু জ্বরের বাহক কোন মশা?",
                "options": [
                  "Anopheles",
                  "Culex",
                  "Aedes aegypti",
                  "Mansonia"
                ],
                "answer": 2,
                "explanation": "ডেঙ্গু ও চিকুনগুনিয়া এডিস মশা (Aedes aegypti) দিয়ে ছড়ায়, যা মূলত দিনের বেলা কামড়ায়। অ্যানোফিলিস ম্যালেরিয়া এবং কিউলেক্স ফাইলেরিয়াসিসের বাহক।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "HIV, TB, পোলিও ও ডেঙ্গুর জীবাণু এবং একটি করে প্রতিরোধ বা চিকিৎসা-ধাপ লেখো।",
                "answer": "HIV—ভাইরাস, নিরাপদ আচরণ/রক্ত পরীক্ষা; TB—Mycobacterium tuberculosis, DOTS-ভিত্তিক ওষুধ; পোলিও—পোলিওভাইরাস, টিকা; ডেঙ্গু—ডেঙ্গু ভাইরাস, এডিস মশা নিয়ন্ত্রণ।"
              }
            }
          ]
        }
      ]
    },
    {
      "id": "sci-ch-3",
      "title": "আধুনিক বিজ্ঞান",
      "topics": [
        {
          "id": "sci-modern-space",
          "title": "মহাবিশ্ব, পৃথিবী ও মহাকাশ",
          "overview": "মহাবিশ্ব, পৃথিবী-বায়ুমণ্ডল, মহাকাশ ও দুর্যোগ।",
          "cards": [
            {
              "id": "sci-modern-universe-01",
              "title": "মহাবিশ্বের সৃষ্টি, বিগ ব্যাং ও কসমিক রে",
              "band": "P1",
              "priorityRank": 107,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-space-01",
              "title": "নক্ষত্র, ব্ল্যাক হোল, মহাকর্ষ ও মহাকাশ প্রযুক্তি",
              "band": "P2",
              "priorityRank": 190,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-earth-01",
              "title": "পৃথিবীর গঠন, টেকটোনিক প্লেট, ভূমিকম্প ও সুনামি",
              "band": "P2",
              "priorityRank": 191,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-atmosphere-01",
              "title": "বায়ুমণ্ডল, বারিমণ্ডল, জোয়ার-ভাটা ও সমুদ্র",
              "band": "P2",
              "priorityRank": 192,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-disaster-01",
              "title": "ঘূর্ণিঝড়, বন্যা ও দুর্যোগ পূর্বাভাস",
              "band": "P2",
              "priorityRank": 193,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            }
          ]
        },
        {
          "id": "sci-modern-life",
          "title": "জীবন, প্রযুক্তি ও কৃষি",
          "overview": "বিবর্তন, ইলেকট্রনিক্স, আপেক্ষিকতা ও কৃষিপ্রযুক্তি।",
          "cards": [
            {
              "id": "sci-modern-evolution-01",
              "title": "জীবনের উৎপত্তি, বিবর্তন ও সামুদ্রিক জীবন",
              "band": "P3",
              "priorityRank": 232,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-electronics-01",
              "title": "ডায়োড, ট্রানজিস্টর, IC, আপেক্ষিকতা ও ফোটন",
              "band": "P2",
              "priorityRank": 194,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
              "ready": false
            },
            {
              "id": "sci-modern-agriculture-01",
              "title": "এপিকালচার, সেরিকালচার, পিসিকালচার ও হর্টিকালচার",
              "band": "P3",
              "priorityRank": 233,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "sci-pat-3",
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
  "id": "sci-pat-1",
  "subjectId": "science",
  "title": "ভৌত বিজ্ঞান: ধারণা, রাশি ও প্রয়োগ",
  "ready": true,
  "howAsked": "Ask a definition, unit/quantity, chemical property, circuit/magnet rule, or a familiar application of a physical principle.",
  "trap": "SI unit vs practical unit, mass vs weight, speed vs velocity; match the unit before substituting into a formula."
},
    {
  "id": "sci-pat-2",
  "subjectId": "science",
  "title": "জীববিজ্ঞান: কোষ, জিন, শারীরবিদ্যা ও রোগ",
  "ready": true,
  "howAsked": "Ask a cell, tissue or organ function, a genetic term, a vitamin/deficiency pair, a blood/organ fact, or a pathogen–disease link.",
  "trap": "Vitamin source vs deficiency, artery vs vein, virus vs bacterium; check whether the stem asks the cause, the organ or the deficiency."
},
    {
  "id": "sci-pat-3",
  "subjectId": "science",
  "title": "আধুনিক বিজ্ঞান, মহাকাশ ও প্রযুক্তি",
  "ready": false
},
  );
  D.sourceLines.push(
    {
  "id": "sci-src-01",
  "subjectId": "science",
  "text": "ভৌত বিজ্ঞান: পদার্থের অবস্থা, এটমের গঠন, কার্বনের বহুমুখী ব্যবহার, এসিড, ক্ষার, লবণ, পদার্থের ক্ষয়, সাবানের কাজ",
  "cardIds": [
    "sci-physical-matter-01",
    "sci-physical-atom-01",
    "sci-physical-carbon-01",
    "sci-physical-acid-01"
  ]
},
    {
  "id": "sci-src-02",
  "subjectId": "science",
  "text": "ভৌত রাশি এবং এর পরিমাপ, ভৌত বিজ্ঞানের উন্নয়ন, চৌম্বকত্ব, তরঙ্গ এবং শব্দ",
  "cardIds": [
    "sci-physical-measure-01",
    "sci-physical-magnet-01",
    "sci-physical-wave-01"
  ]
},
    {
  "id": "sci-src-03",
  "subjectId": "science",
  "text": "তাপ ও তাপগতি বিদ্যা, আলোর প্রকৃতি, স্থির এবং চল তড়িৎ, ইলেকট্রনিক্স, আধুনিক পদার্থবিজ্ঞান",
  "cardIds": [
    "sci-physical-heat-01",
    "sci-physical-wave-01",
    "sci-physical-electricity-01"
  ]
},
    {
  "id": "sci-src-04",
  "subjectId": "science",
  "text": "শক্তির উৎস এবং এর প্রয়োগ, নবায়নযোগ্য শক্তির উৎস, পারমাণবিক শক্তি, খনিজ উৎস, শক্তির রূপান্তর, আলোক যন্ত্রপাতি",
  "cardIds": [
    "sci-physical-energy-01",
    "sci-physical-heat-01",
    "sci-physical-wave-01"
  ]
},
    {
  "id": "sci-src-05",
  "subjectId": "science",
  "text": "মৌলিক কণা, ধাতব পদার্থ এবং তাদের যৌগসমূহ, অধাতব পদার্থ, জারণ-বিজারণ, তড়িৎ কোষ, অজৈব যৌগ, জৈব যৌগ, তড়িৎ চৌম্বক, ট্রান্সফরমার, এক্স-রে, তেজস্ক্রিয়তা",
  "cardIds": [
    "sci-physical-magnet-01",
    "sci-physical-electricity-01",
    "sci-physical-atom-01"
  ]
},
    {
  "id": "sci-src-06",
  "subjectId": "science",
  "text": "জীব বিজ্ঞান: পদার্থের জীববিজ্ঞান-বিষয়ক ধর্ম, টিস্যু, জেনেটিকস, জীববৈচিত্র্য, এনিম্যাল ডাইভারসিটি, প্লান্ট ডাইভারসিটি, এনিম্যাল টিস্যু, অর্গান এবং অর্গান সিস্টেম",
  "cardIds": [
    "sci-biology-cell-01",
    "sci-biology-genetics-01",
    "sci-biology-taxonomy-01"
  ]
},
    {
  "id": "sci-src-07",
  "subjectId": "science",
  "text": "সালোক সংশ্লেষণ, ভাইরাস, ব্যাকটেরিয়া, জুলোজিক্যাল নমেনক্লেচার, বোটানিক্যাল নমেনক্লেচার, প্রাণিজগৎ, উদ্ভিদ, ফুল, ফল",
  "cardIds": [
    "sci-biology-photosynthesis-01",
    "sci-biology-microbiology-01",
    "sci-biology-taxonomy-01"
  ]
},
    {
  "id": "sci-src-08",
  "subjectId": "science",
  "text": "রক্ত ও রক্ত সঞ্চালন, রক্তচাপ, হৃদপিণ্ড এবং হৃদরোগ, স্নায়ু এবং স্নায়ুরোগ, খাদ্য ও পুষ্টি, ভিটামিন",
  "cardIds": [
    "sci-biology-human-01",
    "sci-biology-nutrition-01"
  ]
},
    {
  "id": "sci-src-09",
  "subjectId": "science",
  "text": "মাইক্রোবায়োলজি, প্লান্ট নিউট্রেশন, পরাগায়ন, রোগজীবাণু, সংক্রামক রোগ",
  "cardIds": [
    "sci-biology-microbiology-01",
    "sci-biology-photosynthesis-01",
    "sci-biology-disease-01"
  ]
},
    {
  "id": "sci-src-10",
  "subjectId": "science",
  "text": "আধুনিক বিজ্ঞান: পৃথিবী সৃষ্টির ইতিহাস, কসমিক রে, ব্ল্যাক হোল, হিগের কণা, বারিমণ্ডল, টাইড, বায়ুমণ্ডল, টেকটোনিক প্লেট, সাইক্লোন, সুনামি, বিবর্তন, সামুদ্রিক জীবন",
  "cardIds": [
    "sci-modern-universe-01",
    "sci-modern-space-01",
    "sci-modern-earth-01",
    "sci-modern-atmosphere-01",
    "sci-modern-disaster-01",
    "sci-modern-evolution-01"
  ]
},
    {
  "id": "sci-src-11",
  "subjectId": "science",
  "text": "মানবদেহ, রোগের কারণ ও প্রতিকার, সংক্রামক রোগ, রোগ জীবাণুর জীবনধারণ, মা ও শিশু স্বাস্থ্য, ইম্যুনাইজেশন এবং ভ্যাকসিনেশন, এইচআইভি, এইডস, টিবি, পোলিও",
  "cardIds": [
    "sci-biology-human-01",
    "sci-modern-evolution-01",
    "sci-biology-nutrition-01",
    "sci-biology-reproduction-01",
    "sci-biology-disease-01"
  ]
},
    {
  "id": "sci-src-12",
  "subjectId": "science",
  "text": "জোয়ার-ভাটা, এপিকালচার, সেরিকালচার, পিসিকালচার, হর্টিকালচার, ডায়োড, ট্রানজিস্টর, আইসি, আপেক্ষিক তত্ত্ব, ফোটন কণা",
  "cardIds": [
    "sci-modern-atmosphere-01",
    "sci-modern-agriculture-01",
    "sci-modern-electronics-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
