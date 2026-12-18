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
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-security-nuclear-01",
              "title": "পারমাণবিক অস্ত্র, অপ্রসারণ ও কৌশলগত স্থিতিশীলতা",
              "band": "P2",
              "priorityRank": 172,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-security-alliance-01",
              "title": "জোট, সামরিক শক্তি ও আন্তঃরাষ্ট্রীয় ক্ষমতা",
              "band": "P2",
              "priorityRank": 173,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-2",
              "ready": false
            },
            {
              "id": "intl-security-peace-01",
              "title": "শান্তিরক্ষা, মানবিক হস্তক্ষেপ ও দ্বন্দ্ব নিরসন",
              "band": "P1",
              "priorityRank": 85,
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
              "patternId": "intl-pat-3",
              "ready": false
            },
            {
              "id": "intl-current-election-01",
              "title": "প্রধান নির্বাচন ও রাজনৈতিক পরিবর্তন",
              "band": "P2",
              "priorityRank": 174,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": false
            },
            {
              "id": "intl-current-economy-01",
              "title": "বৈশ্বিক মুদ্রাস্ফীতি, বাণিজ্য ও সরবরাহ শৃঙ্খল",
              "band": "P1",
              "priorityRank": 86,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": false
            },
            {
              "id": "intl-current-climate-01",
              "title": "COP ও জলবায়ু সম্মেলনের সাম্প্রতিক সিদ্ধান্ত",
              "band": "P1",
              "priorityRank": 87,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-3",
              "ready": false
            },
            {
              "id": "intl-current-development-01",
              "title": "SDG, বৈশ্বিক দক্ষিণ ও উন্নয়ন উদ্যোগ",
              "band": "P2",
              "priorityRank": 175,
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
              "patternId": "intl-pat-4",
              "ready": false
            },
            {
              "id": "intl-environment-biodiversity-01",
              "title": "জীববৈচিত্র্য, বন ও মহাসাগর সংরক্ষণ",
              "band": "P2",
              "priorityRank": 176,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
              "ready": false
            },
            {
              "id": "intl-environment-diplomacy-01",
              "title": "পরিবেশ কূটনীতি: CBDR, GCF ও ক্ষতিপূরণ",
              "band": "P1",
              "priorityRank": 88,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "intl-pat-4",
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
              "ready": false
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
    {"id": "intl-pat-1", "subjectId": "international", "title": "ইতিহাস, ভূরাজনীতি ও নিরাপত্তা", "ready": false},
    {"id": "intl-pat-2", "subjectId": "international", "title": "সাম্প্রতিক বৈশ্বিক ঘটনাপ্রবাহ", "ready": false},
    {"id": "intl-pat-3", "subjectId": "international", "title": "পরিবেশ কূটনীতি ও জলবায়ু", "ready": false},
    {"id": "intl-pat-4", "subjectId": "international", "title": "আন্তর্জাতিক সংস্থা ও অর্থনৈতিক প্রতিষ্ঠান", "ready": false},
  );
  D.sourceLines.push(
    {"id": "intl-src-01", "subjectId": "international", "text": "বৈশ্বিক ইতিহাস, আঞ্চলিক ও আন্তর্জাতিক ব্যবস্থা, ভূ-রাজনীতি", "cardIds": ["intl-history-worldwars-01", "intl-history-colonial-01", "intl-geopolitics-europe-01", "intl-geopolitics-asia-01", "intl-geopolitics-mideast-01"]},
    {"id": "intl-src-02", "subjectId": "international", "text": "আন্তর্জাতিক নিরাপত্তা ও আন্তঃরাষ্ট্রীয় ক্ষমতা সম্পর্ক", "cardIds": ["intl-security-terror-01", "intl-security-nuclear-01", "intl-security-alliance-01", "intl-security-peace-01"]},
    {"id": "intl-src-03", "subjectId": "international", "text": "বিশ্বের সাম্প্রতিক ও চলমান ঘটনাপ্রবাহ", "cardIds": ["intl-current-conflict-01", "intl-current-election-01", "intl-current-economy-01", "intl-current-climate-01", "intl-current-development-01"]},
    {"id": "intl-src-04", "subjectId": "international", "text": "আন্তর্জাতিক পরিবেশগত ইস্যু ও কূটনীতি", "cardIds": ["intl-environment-climate-01", "intl-environment-biodiversity-01", "intl-environment-diplomacy-01"]},
    {"id": "intl-src-05", "subjectId": "international", "text": "আন্তর্জাতিক সংগঠনসমূহ এবং বৈশ্বিক অর্থনৈতিক প্রতিষ্ঠানাদি", "cardIds": ["intl-organizations-un-01", "intl-organizations-finance-01", "intl-organizations-regional-01", "intl-organizations-brics-01", "intl-organizations-treaty-01"]},
  );
})(typeof window !== 'undefined' ? window : globalThis);
