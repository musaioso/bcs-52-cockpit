(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "ethics",
  "title": "Ethics, Values and Good Governance",
  "titleBn": "নৈতিকতা, মূল্যবোধ ও সুশাসন",
  "marks": 15,
  "intro": "নৈতিকতা, মূল্যবোধ ও সুশাসনের ১৫ নম্বর ছোট কিন্তু উচ্চ-রিটার্ন সিলেবাস। ধারণা, গুরুত্ব, প্রতিষ্ঠান ও বাংলাদেশ প্রেক্ষাপটে প্রয়োগ—ধাপে ধাপে সাজানো।",
  "chapters": [
    {
      "id": "ethics-ch-1",
      "title": "মূল্যবোধ ও সুশাসনের ধারণা",
      "topics": [
        {
          "id": "ethics-concepts",
          "title": "ধারণা, সম্পর্ক ও মূল্য",
          "overview": "Values ও good governance-এর সংজ্ঞা, সম্পর্ক, উপকার ও অনুপস্থিতির ক্ষতি।",
          "cards": [
            {
              "id": "ethics-values-01",
              "title": "Values: definition, types and sources",
              "band": "P0",
              "priorityRank": 34,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-1",
              "ready": false
            },
            {
              "id": "ethics-governance-01",
              "title": "Good governance: definition, elements and indicators",
              "band": "P0",
              "priorityRank": 35,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-1",
              "ready": false
            },
            {
              "id": "ethics-relation-01",
              "title": "Values and good governance: relation and general perception",
              "band": "P1",
              "priorityRank": 132,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-1",
              "ready": false
            },
            {
              "id": "ethics-benefit-01",
              "title": "Benefits of values and good governance",
              "band": "P2",
              "priorityRank": 213,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-1",
              "ready": false
            },
            {
              "id": "ethics-cost-01",
              "title": "Cost of their absence: corruption, inequality and weak institutions",
              "band": "P2",
              "priorityRank": 214,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "ethics-ch-2",
      "title": "প্রয়োগ, উন্নয়ন ও প্রতিষ্ঠা",
      "topics": [
        {
          "id": "ethics-development",
          "title": "গুরুত্ব, উন্নয়ন ও প্রতিষ্ঠান",
          "overview": "ব্যক্তি-সমাজে গুরুত্ব, জাতীয় উন্নয়ন এবং জবাবদিহি-প্রতিষ্ঠান।",
          "cards": [
            {
              "id": "ethics-importance-01",
              "title": "Importance for the individual, citizen, society and national ideals",
              "band": "P1",
              "priorityRank": 133,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-2",
              "ready": false
            },
            {
              "id": "ethics-development-01",
              "title": "Impact of values and good governance on national development",
              "band": "P1",
              "priorityRank": 134,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-2",
              "ready": false
            },
            {
              "id": "ethics-institutions-01",
              "title": "Establishing values and good governance: institutions and rule of law",
              "band": "P1",
              "priorityRank": 135,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-2",
              "ready": false
            },
            {
              "id": "ethics-accountability-01",
              "title": "Transparency, accountability and corruption control",
              "band": "P1",
              "priorityRank": 136,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-2",
              "ready": false
            }
          ]
        },
        {
          "id": "ethics-society",
          "title": "সমাজ, শিক্ষা ও বাংলাদেশ প্রেক্ষাপট",
          "overview": "সুশীল সমাজ, পরিবার-শিক্ষা ও বাংলাদেশের বাস্তব প্রয়োগ।",
          "cards": [
            {
              "id": "ethics-civil-01",
              "title": "Civil society, media and social movements",
              "band": "P2",
              "priorityRank": 215,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-3",
              "ready": false
            },
            {
              "id": "ethics-education-01",
              "title": "Family, education and socialisation",
              "band": "P2",
              "priorityRank": 216,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-3",
              "ready": false
            },
            {
              "id": "ethics-bangladesh-01",
              "title": "Values and governance in Bangladesh: cases and applications",
              "band": "P3",
              "priorityRank": 237,
              "minutes": 15,
              "strengthTags": [
                "ethics"
              ],
              "patternId": "ethics-pat-3",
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
  "id": "ethics-pat-1",
  "subjectId": "ethics",
  "title": "Values and good governance: concepts, relation, benefits and costs",
  "ready": false
},
    {
  "id": "ethics-pat-2",
  "subjectId": "ethics",
  "title": "Importance, development, accountability and institutional building",
  "ready": false
},
    {
  "id": "ethics-pat-3",
  "subjectId": "ethics",
  "title": "Society, education, civil society and Bangladesh applications",
  "ready": false
},
  );
  D.sourceLines.push(
    {
  "id": "ethics-src-01",
  "subjectId": "ethics",
  "text": "Definition of Values and Good Governance",
  "cardIds": [
    "ethics-values-01",
    "ethics-governance-01"
  ]
},
    {
  "id": "ethics-src-02",
  "subjectId": "ethics",
  "text": "Relation between Values and Good Governance",
  "cardIds": [
    "ethics-relation-01"
  ]
},
    {
  "id": "ethics-src-03",
  "subjectId": "ethics",
  "text": "General Perception of Values and Good Governance",
  "cardIds": [
    "ethics-relation-01"
  ]
},
    {
  "id": "ethics-src-04",
  "subjectId": "ethics",
  "text": "Importance of Values and Good Governance in the life of an individual as a citizen as well as in the making of society and national ideals",
  "cardIds": [
    "ethics-importance-01"
  ]
},
    {
  "id": "ethics-src-05",
  "subjectId": "ethics",
  "text": "Impact of Values and Good Governance in national development",
  "cardIds": [
    "ethics-development-01"
  ]
},
    {
  "id": "ethics-src-06",
  "subjectId": "ethics",
  "text": "How the element of Good Governance and Values can be established in society in a given social context",
  "cardIds": [
    "ethics-institutions-01",
    "ethics-accountability-01",
    "ethics-civil-01",
    "ethics-education-01",
    "ethics-bangladesh-01"
  ]
},
    {
  "id": "ethics-src-07",
  "subjectId": "ethics",
  "text": "The benefit of Values and Good Governance and the cost society pays adversely in their absence",
  "cardIds": [
    "ethics-benefit-01",
    "ethics-cost-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
