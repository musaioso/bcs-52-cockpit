(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "international",
  "title": "International Affairs",
  "titleBn": "আন্তর্জাতিক বিষয়াবলি",
  "marks": 25,
  "intro": "আন্তর্জাতিক বিষয়াবলি পাঁচটি সমান মানের অধ্যায়ে সাজানো: ইতিহাস-ভূরাজনীতি, নিরাপত্তা, চলমান ঘটনা, পরিবেশ কূটনীতি এবং সংগঠন-অর্থনৈতিক প্রতিষ্ঠান।",
  "chapters": [
    {
      "id": "intl-ch-1",
      "title": "বৈশ্বিক ইতিহাস, ব্যবস্থা ও ভূরাজনীতি",
      "topics": [
        {
          "id": "intl-history",
          "title": "ইতিহাস ও ভূরাজনীতি",
          "overview": "বিশ্বযুদ্ধ, উপনিবেশ-উত্তর ব্যবস্থা এবং অঞ্চলভিত্তিক ভূরাজনীতি।",
          "cards": [
            {
              "id": "intl-history-worldwars-01",
              "title": "বিশ্বযুদ্ধ, ঠান্ডা যুদ্ধ ও নতুন বিশ্বব্যবস্থা",
              "band": "P1",
              "priorityRank": 81,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-history-colonial-01",
              "title": "উপনিবেশবাদ, বিউপনিবেশীকরণ ও তৃতীয় বিশ্ব",
              "band": "P2",
              "priorityRank": 170,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-geopolitics-europe-01",
              "title": "ইউরোপীয় সংহতি ও ন্যাটো-রাশিয়া ভূরাজনীতি",
              "band": "P1",
              "priorityRank": 82,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-geopolitics-asia-01",
              "title": "ইন্দো-প্যাসিফিক ও এশিয়া-প্রশান্ত মহাসাগরীয় ভূরাজনীতি",
              "band": "P1",
              "priorityRank": 83,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-geopolitics-mideast-01",
              "title": "মধ্যপ্রাচ্য, তেল ও আঞ্চলিক দ্বন্দ্ব",
              "band": "P2",
              "priorityRank": 171,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "intl-ch-2",
      "title": "আন্তর্জাতিক নিরাপত্তা ও ক্ষমতা সম্পর্ক",
      "topics": [
        {
          "id": "intl-security",
          "title": "নিরাপত্তা ও ক্ষমতার সম্পর্ক",
          "overview": "সন্ত্রাসবাদ, পারমাণবিক অস্ত্র, জোট ও শান্তিরক্ষা।",
          "cards": [
            {
              "id": "intl-security-terror-01",
              "title": "সন্ত্রাসবাদ, উগ্রবাদ ও বৈশ্বিক নিরাপত্তা",
              "band": "P1",
              "priorityRank": 84,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-security-nuclear-01",
              "title": "পারমাণবিক অস্ত্র, অপ্রসারণ ও কৌশলগত স্থিতিশীলতা",
              "band": "P2",
              "priorityRank": 172,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-security-alliance-01",
              "title": "জোট, সামরিক শক্তি ও আন্তঃরাষ্ট্রীয় ক্ষমতা",
              "band": "P2",
              "priorityRank": 173,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            },
            {
              "id": "intl-security-peace-01",
              "title": "শান্তিরক্ষা, মানবিক হস্তক্ষেপ ও দ্বন্দ্ব নিরসন",
              "band": "P1",
              "priorityRank": 85,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "intl-ch-3",
      "title": "বিশ্বের সাম্প্রতিক ও চলমান ঘটনাপ্রবাহ",
      "topics": [
        {
          "id": "intl-current",
          "title": "চলমান ঘটনা",
          "overview": "চলমান যুদ্ধ-সংকট, নির্বাচন, অর্থনীতি, COP ও উন্নয়ন উদ্যোগ।",
          "cards": [
            {
              "id": "intl-current-conflict-01",
              "title": "চলমান যুদ্ধ ও সংকট: ইউক্রেন, গাজা ও মিয়ানমার",
              "band": "P0",
              "priorityRank": 14,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": true,
              "why": "চলমান যুদ্ধ-সংকট আন্তর্জাতিক বিষয়াবলির সাম্প্রতিক ঘটনাপ্রবাহের একটি গুরুত্বপূর্ণ ক্ষেত্র; তারিখ-অভিনেতা-প্রভাব আলাদা করলে অপশন সহজে বাদ যায়।",
              "learn": [
                "রাশিয়া–ইউক্রেন: ২৪ ফেব্রুয়ারি ২০২২-এ রাশিয়ার পূর্ণমাত্রার সামরিক আক্রমণ শুরু; মূল বিতর্কে আছে ন্যাটো-সম্প্রসারণ, দোনবাস, কৃষ্ণসাগর ও শস্য করিডোর, পশ্চিমা নিষেধাজ্ঞা।",
                "ইসরায়েল–হামাস/গাজা: ৭ অক্টোবর ২০২৩-এর হামলার পর গাজায় যুদ্ধ শুরু; মানবিক সংকট, বন্দি বিনিময়, দুই-রাষ্ট্র বিতর্ক ও আঞ্চলিক ছড়িয়ে পড়া (লেবানন, ইয়েমেন, ইরান) আলোচনার কেন্দ্রে।",
                "মিয়ানমার: ১ ফেব্রুয়ারি ২০২১-এর সামরিক অভ্যুত্থানের পর গৃহযুদ্ধ, রোহিঙ্গা সংকট ও সীমান্ত-অস্থিরতা আঞ্চলিক উদ্বেগ বাড়িয়েছে।",
                "প্রশ্নের প্যাটার্ন: কোন দেশ/গোষ্ঠী/তারিখ/সংস্থা জড়িত, মানবিক বা অর্থনৈতিক প্রভাব কী, শান্তি-প্রচেষ্টা কোন ফোরামে—এই তিন দিক থেকে প্রশ্ন ঘুরতে পারে।",
                "হালনাগাদ: এই কার্ডের তথ্য ১৯ ডিসেম্বর ২০২৬ পর্যন্ত যাচাই করা; ceasefire, নির্বাচন, নিষেধাজ্ঞা বা নতুন সংকট পরীক্ষার আগে সর্বশেষ খবরে মিলিয়ে নিও।"
              ],
              "example": {
                "q": "রাশিয়ার পূর্ণমাত্রার সামরিক আক্রমণ ইউক্রেনে শুরু হয় কোন তারিখে?",
                "options": [
                  "২৪ জানুয়ারি ২০২২",
                  "২৪ ফেব্রুয়ারি ২০২২",
                  "৭ অক্টোবর ২০২৩",
                  "১ ফেব্রুয়ারি ২০২১"
                ],
                "answer": 1,
                "explanation": "২৪ ফেব্রুয়ারি ২০২২। ১ ফেব্রুয়ারি ২০২১ মিয়ানমারের অভ্যুত্থান, ৭ অক্টোবর ২০২৩ গাজা যুদ্ধের সূচনা—তারিখগুলো একসঙ্গে মেলানোই প্রধান ফাঁদ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "তিন সংকটের (ইউক্রেন, গাজা, মিয়ানমার) শুরুর মাইলফলক তারিখ ও একটি করে মূল অভিনেতা বলো।",
                "answer": "ইউক্রেন: ২৪ ফেব্রুয়ারি ২০২২, রাশিয়া বনাম ইউক্রেন ও পশ্চিমা মিত্ররা; গাজা: ৭ অক্টোবর ২০২৩, ইসরায়েল বনাম হামাস; মিয়ানমার: ১ ফেব্রুয়ারি ২০২১, সামরিক জান্তা বনাম গণতন্ত্রপন্থি ও জাতিগত সশস্ত্র গোষ্ঠী।"
              }
            },
            {
              "id": "intl-current-election-01",
              "title": "প্রধান নির্বাচন ও রাজনৈতিক পরিবর্তন",
              "band": "P2",
              "priorityRank": 174,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-current-economy-01",
              "title": "বৈশ্বিক মুদ্রাস্ফীতি, বাণিজ্য ও সরবরাহ শৃঙ্খল",
              "band": "P1",
              "priorityRank": 86,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-current-climate-01",
              "title": "COP ও জলবায়ু সম্মেলনের সাম্প্রতিক সিদ্ধান্ত",
              "band": "P1",
              "priorityRank": 87,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-current-development-01",
              "title": "SDG, বৈশ্বিক দক্ষিণ ও উন্নয়ন উদ্যোগ",
              "band": "P2",
              "priorityRank": 175,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "intl-ch-4",
      "title": "আন্তর্জাতিক পরিবেশগত ইস্যু ও কূটনীতি",
      "topics": [
        {
          "id": "intl-environment",
          "title": "পরিবেশ ইস্যু ও কূটনীতি",
          "overview": "জলবায়ু পরিবর্তন, জীববৈচিত্র্য ও পরিবেশ কূটনীতির নীতি।",
          "cards": [
            {
              "id": "intl-environment-climate-01",
              "title": "জলবায়ু পরিবর্তন, গ্রিনহাউস গ্যাস ও অভিযোজন",
              "band": "P0",
              "priorityRank": 15,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": true,
              "why": "জলবায়ু পরিবর্তন আন্তর্জাতিক বিষয়াবলি ও ভূগোল-পরিবেশ—দুই অংশেই প্রাসঙ্গিক; বাংলাদেশের প্রেক্ষাপটে এর প্রয়োগ গুরুত্বপূর্ণ।",
              "learn": [
                "গ্রিনহাউস গ্যাস (GHG): CO₂, মিথেন (CH₄), নাইট্রাস অক্সাইড (N₂O) ও ফ্লোরিনেটেড গ্যাস; জীবাশ্ম জ্বালানি, বন উজাড় ও কৃষি-শিল্প এগুলোর প্রধান উৎস।",
                "প্রভাব: বৈশ্বিক উষ্ণতা, সমুদ্রপৃষ্ঠের উচ্চতা বৃদ্ধি, হিমবাহ গলন ও চরম আবহাওয়া; বাংলাদেশে উপকূলীয় লবণাক্ততা, নদীভাঙন, বন্যা ও ঘূর্ণিঝড়ের ঝুঁকি বাড়ে।",
                "কাঠামো: UNFCCC (১৯৯২), কিয়োটো প্রোটোকল (১৯৯৭), প্যারিস চুক্তি (২০১৫)—গড় তাপমাত্রা বৃদ্ধি ২°C-এর নিচে রাখা ও ১.৫°C-এর দিকে চেষ্টা; COP হলো বার্ষিক সিদ্ধান্ত-বৈঠক।",
                "দায় ও অর্থায়ন: CBDR (সাধারণ কিন্তু ভিন্নতর দায়), GCF (সবুজ জলবায়ু তহবিল), ক্ষয়-ক্ষতি (loss and damage) তহবিল; NDC-তে প্রতিটি দেশের নিজস্ব প্রতিশ্রুতি থাকে।",
                "অভিযোজন = ঝুঁকি সহনশীলতা বাড়ানো (বাঁধ, লবণসহনশীল ফসল, পূর্বসতর্কতা); প্রশমন = নিঃসরণ কমানো (নবায়নযোগ্য জ্বালানি, বন রক্ষা)।",
                "হালনাগাদ: তথ্য ১৯ ডিসেম্বর ২০২৬ পর্যন্ত যাচাই করা; পরীক্ষার আগে সর্বশেষ COP সিদ্ধান্ত ও বাংলাদেশের NDC হালনাগাদ দেখে নিও।"
              ],
              "example": {
                "q": "প্যারিস চুক্তি কোন বছর গৃহীত হয় এবং এর মূল তাপমাত্রা লক্ষ্য কী?",
                "options": [
                  "২০১৫; বৈশ্বিক গড় তাপমাত্রা বৃদ্ধি ২°C-এর অনেক নিচে রাখা ও ১.৫°C-এর দিকে চেষ্টা",
                  "১৯৯৭; নিঃসরণ ৫% হ্রাস",
                  "১৯৯২; বৃদ্ধি ১.৫°C-এর নিচে রাখা",
                  "২০০৯; বৃদ্ধি ২°C-এর উপরে রাখা"
                ],
                "answer": 0,
                "explanation": "প্যারিস চুক্তি ২০১৫ (COP21)-এ গৃহীত; লক্ষ্য তাপমাত্রা বৃদ্ধি ২°C-এর অনেক নিচে রাখা এবং ১.৫°C-এর দিকে চেষ্টা করা। ১৯৯৭ কিয়োটো প্রোটোকল, ১৯৯২ UNFCCC—বছর মেলানোই প্রধান ফাঁদ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "অভিযোজন ও প্রশমনের পার্থক্য এক লাইনে লেখো এবং প্রতিটির একটি বাংলাদেশি উদাহরণ দাও।",
                "answer": "অভিযোজন = পরিবর্তনের সঙ্গে খাপ খাওয়া ও ঝুঁকি কমানো (বাঁধ, লবণসহনশীল ধান, ঘূর্ণিঝড় আশ্রয়কেন্দ্র); প্রশমন = গ্রিনহাউস গ্যাস নিঃসরণ কমানো (সৌরবিদ্যুৎ, বনসংরক্ষণ, জ্বালানি দক্ষতা)।"
              }
            },
            {
              "id": "intl-environment-biodiversity-01",
              "title": "জীববৈচিত্র্য, বন ও মহাসাগর সংরক্ষণ",
              "band": "P2",
              "priorityRank": 176,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": false
            },
            {
              "id": "intl-environment-diplomacy-01",
              "title": "পরিবেশ কূটনীতি: CBDR, GCF ও ক্ষতিপূরণ",
              "band": "P1",
              "priorityRank": 88,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "intl-ch-5",
      "title": "আন্তর্জাতিক সংগঠন ও বৈশ্বিক অর্থনৈতিক প্রতিষ্ঠান",
      "topics": [
        {
          "id": "intl-organizations",
          "title": "সংগঠন ও বৈশ্বিক অর্থনীতি",
          "overview": "জাতিসংঘ, আর্থিক প্রতিষ্ঠান, আঞ্চলিক জোট, BRICS ও আন্তর্জাতিক আইন।",
          "cards": [
            {
              "id": "intl-organizations-un-01",
              "title": "জাতিসংঘ: কাঠামো, অঙ্গ ও শান্তি-নিরাপত্তা",
              "band": "P0",
              "priorityRank": 16,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
              "ready": true,
              "why": "জাতিসংঘ আন্তর্জাতিক সংগঠনের সবচেয়ে মূল পরীক্ষা-ক্ষেত্র; অঙ্গ, ভোটের নিয়ম ও নিরাপত্তা পরিষদের ক্ষমতা আলাদা জানা দরকার।",
              "learn": [
                "জাতিসংঘ সনদ স্বাক্ষরিত হয় ২৬ জুন ১৯৪৫ (সান ফ্রান্সিসকো) এবং কার্যকর হয় ২৪ অক্টোবর ১৯৪৫; সদর দপ্তর নিউইয়র্ক; সদস্য ১৯৩ (সর্বশেষ দক্ষিণ সুদান, ২০১১; যাচাই ২০২৬-১২-১৯)।",
                "ছয়টি প্রধান অঙ্গ: সাধারণ পরিষদ, নিরাপত্তা পরিষদ, অর্থনৈতিক ও সামাজিক পরিষদ (ECOSOC), অছি পরিষদ (নিষ্ক্রিয়), আন্তর্জাতিক আদালত (ICJ, হেগ) ও সচিবালয়।",
                "নিরাপত্তা পরিষদে ১৫ সদস্য: ৫ স্থায়ী (চীন, ফ্রান্স, রাশিয়া, যুক্তরাজ্য, যুক্তরাষ্ট্র) ও ১০ অস্থায়ী (দুই বছরের জন্য নির্বাচিত)। শান্তি-নিরাপত্তায় এর প্রাথমিক দায়িত্ব; বাস্তব বিষয়ে ৯টি অনুকূল ভোট দরকার এবং স্থায়ী সদস্যের ভেটো আছে।",
                "সাধারণ পরিষদে প্রতিটি সদস্যের এক ভোট; গুরুত্বপূর্ণ বিষয়ে দুই-তৃতীয়াংশ এবং সাধারণ বিষয়ে সাধারণ সংখ্যাগরিষ্ঠতা লাগে। এটি সুপারিশ করে, তবে নিরাপত্তা পরিষদের বাধ্যতামূলক সিদ্ধান্ত নেয় না।",
                "শান্তিরক্ষা মিশন নিরাপত্তা পরিষদের ম্যান্ডেটে পরিচালিত হয়; বাংলাদেশ দীর্ঘদিন ধরে শান্তিরক্ষী প্রেরণে শীর্ষ দেশগুলোর একটি।"
              ],
              "example": {
                "q": "জাতিসংঘের নিরাপত্তা পরিষদে স্থায়ী সদস্য ও মোট সদস্য কত?",
                "options": [
                  "৫ ও ১০",
                  "৫ ও ১৫",
                  "১০ ও ১৫",
                  "৫ ও ২০"
                ],
                "answer": 1,
                "explanation": "নিরাপত্তা পরিষদে ৫ স্থায়ী ও ১০ অস্থায়ী সদস্য, মোট ১৫। বাস্তব বিষয়ে ৯টি অনুকূল ভোট প্রয়োজন এবং স্থায়ী সদস্যের ভেটো চলে; ‘৫ ও ১০’ অপশনটি অস্থায়ী সদস্যকে মোট ভেবে বসানো ফাঁদ।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "জাতিসংঘের ছয়টি প্রধান অঙ্গ এবং নিরাপত্তা পরিষদের সদস্য ও ভোটের মূল নিয়ম বলো।",
                "answer": "সাধারণ পরিষদ, নিরাপত্তা পরিষদ, ECOSOC, অছি পরিষদ, ICJ ও সচিবালয়; নিরাপত্তা পরিষদে ৫ স্থায়ী ও ১০ অস্থায়ী সদস্য, বাস্তব বিষয়ে ৯ ভোট দরকার এবং স্থায়ী সদস্যের ভেটো আছে।"
              }
            },
            {
              "id": "intl-organizations-finance-01",
              "title": "WB, IMF ও WTO: ভূমিকা ও সমালোচনা",
              "band": "P1",
              "priorityRank": 89,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
              "ready": false
            },
            {
              "id": "intl-organizations-regional-01",
              "title": "EU, ASEAN, AU, OIC, SAARC ও BIMSTEC",
              "band": "P1",
              "priorityRank": 90,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
              "ready": false
            },
            {
              "id": "intl-organizations-brics-01",
              "title": "BRICS, G7, G20 ও উদীয়মান অর্থনীতি",
              "band": "P2",
              "priorityRank": 177,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
              "ready": false
            },
            {
              "id": "intl-organizations-treaty-01",
              "title": "প্রধান চুক্তি, আন্তর্জাতিক আদালত ও ICJ",
              "band": "P2",
              "priorityRank": 178,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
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
  "id": "intl-pat-1",
  "subjectId": "international",
  "title": "ইতিহাস, ভূরাজনীতি ও নিরাপত্তা",
  "ready": false
},
    {
  "id": "intl-pat-2",
  "subjectId": "international",
  "title": "সাম্প্রতিক বৈশ্বিক ঘটনাপ্রবাহ",
  "ready": true,
  "howAsked": "Ask the country, actor, date or consequence of a current conflict, election, economic shock, climate summit or development initiative—sometimes through a statement-based stem.",
  "trap": "Stale facts; similar events from different years; options pair a correct actor with a wrong year or place. Check the date in the stem first."
},
    {
  "id": "intl-pat-3",
  "subjectId": "international",
  "title": "পরিবেশ কূটনীতি ও জলবায়ু",
  "ready": true,
  "howAsked": "Identify a treaty, COP, greenhouse gas, climate-finance term, or a Bangladesh-specific climate impact or adaptation example.",
  "trap": "Confusing UNFCCC (1992), Kyoto (1997) and Paris (2015); adaptation vs mitigation; CBDR vs GCF."
},
    {
  "id": "intl-pat-4",
  "subjectId": "international",
  "title": "আন্তর্জাতিক সংস্থা ও অর্থনৈতিক প্রতিষ্ঠান",
  "ready": true,
  "howAsked": "Ask headquarters, membership, voting/decision rule, main function, or a current head/treaty linked to the UN, IMF, World Bank, WTO, a regional bloc or the ICJ.",
  "trap": "World Bank vs IMF mandates (development finance vs balance-of-payments support), General Assembly vs Security Council powers, and headquarters/city pairs are the usual swaps."
},
  );
  D.sourceLines.push(
    {
  "id": "intl-src-01",
  "subjectId": "international",
  "text": "বৈশ্বিক ইতিহাস, আঞ্চলিক ও আন্তর্জাতিক ব্যবস্থা, ভূ-রাজনীতি",
  "cardIds": [
    "intl-history-worldwars-01",
    "intl-history-colonial-01",
    "intl-geopolitics-europe-01",
    "intl-geopolitics-asia-01",
    "intl-geopolitics-mideast-01"
  ]
},
    {
  "id": "intl-src-02",
  "subjectId": "international",
  "text": "আন্তর্জাতিক নিরাপত্তা ও আন্তঃরাষ্ট্রীয় ক্ষমতা সম্পর্ক",
  "cardIds": [
    "intl-security-terror-01",
    "intl-security-nuclear-01",
    "intl-security-alliance-01",
    "intl-security-peace-01"
  ]
},
    {
  "id": "intl-src-03",
  "subjectId": "international",
  "text": "বিশ্বের সাম্প্রতিক ও চলমান ঘটনাপ্রবাহ",
  "cardIds": [
    "intl-current-conflict-01",
    "intl-current-election-01",
    "intl-current-economy-01",
    "intl-current-climate-01",
    "intl-current-development-01"
  ]
},
    {
  "id": "intl-src-04",
  "subjectId": "international",
  "text": "আন্তর্জাতিক পরিবেশগত ইস্যু ও কূটনীতি",
  "cardIds": [
    "intl-environment-climate-01",
    "intl-environment-biodiversity-01",
    "intl-environment-diplomacy-01"
  ]
},
    {
  "id": "intl-src-05",
  "subjectId": "international",
  "text": "আন্তর্জাতিক সংগঠনসমূহ এবং বৈশ্বিক অর্থনৈতিক প্রতিষ্ঠানাদি",
  "cardIds": [
    "intl-organizations-un-01",
    "intl-organizations-finance-01",
    "intl-organizations-regional-01",
    "intl-organizations-brics-01",
    "intl-organizations-treaty-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
