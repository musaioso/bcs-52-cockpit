(function (root) {
  'use strict';
  const D = root.BCS_RAW || (root.BCS_RAW = {});
  // Curated topic tests using explicit exam-bank question IDs only.
  D.topicTests = [
    {
      "id": "topic-bangla-grammar",
      "subjectId": "bangla",
      "title": "Bangla Grammar — Topic Test",
      "topicLabel": "ব্যাকরণ, সন্ধি, সমাস ও শব্দ",
      "questionIds": [
        "exam-50-003",
        "exam-50-006",
        "exam-50-008",
        "exam-50-014",
        "exam-50-020",
        "exam-50-024",
        "exam-50-025",
        "exam-50-028"
      ],
      "description": "8 exam-bank questions on ব্যাকরণ, সন্ধি, সমাস ও শব্দ, timed at the exam pace."
    },
    {
      "id": "topic-bangla-literature",
      "subjectId": "bangla",
      "title": "Bangla Literature — Topic Test",
      "topicLabel": "প্রাচীন, মধ্যযুগ ও আধুনিক সাহিত্য",
      "questionIds": [
        "exam-50-005",
        "exam-50-009",
        "exam-50-010",
        "exam-50-011",
        "exam-50-012",
        "exam-50-015",
        "exam-50-021",
        "exam-50-023"
      ],
      "description": "8 exam-bank questions on প্রাচীন, মধ্যযুগ ও আধুনিক সাহিত্য, timed at the exam pace."
    },
    {
      "id": "topic-english-grammar",
      "subjectId": "english",
      "title": "English Grammar & Usage — Topic Test",
      "topicLabel": "Grammar, vocabulary, idioms and transformation",
      "questionIds": [
        "exam-50-039",
        "exam-50-040",
        "exam-50-041",
        "exam-50-045",
        "exam-50-046",
        "exam-50-049",
        "exam-50-053",
        "exam-50-060"
      ],
      "description": "8 exam-bank questions on Grammar, vocabulary, idioms and transformation, timed at the exam pace."
    },
    {
      "id": "topic-english-literature",
      "subjectId": "english",
      "title": "English Literature — Topic Test",
      "topicLabel": "Authors, works, periods and quotations",
      "questionIds": [
        "exam-50-033",
        "exam-50-037",
        "exam-50-038",
        "exam-46-157",
        "exam-46-159",
        "exam-46-161",
        "exam-46-162",
        "exam-46-163"
      ],
      "description": "8 exam-bank questions on Authors, works, periods and quotations, timed at the exam pace."
    },
    {
      "id": "topic-bangladesh-history",
      "subjectId": "bangladesh",
      "title": "Bangladesh History & Constitution — Topic Test",
      "topicLabel": "সংবিধান, ভাষা আন্দোলন ও মুক্তিযুদ্ধ",
      "questionIds": [
        "exam-50-129",
        "exam-50-132",
        "exam-50-136",
        "exam-50-137",
        "exam-50-141",
        "exam-50-150",
        "exam-47-072",
        "exam-46-002"
      ],
      "description": "8 exam-bank questions on সংবিধান, ভাষা আন্দোলন ও মুক্তিযুদ্ধ, timed at the exam pace."
    },
    {
      "id": "topic-bangladesh-economy",
      "subjectId": "bangladesh",
      "title": "Bangladesh Economy, Society & Environment — Topic Test",
      "topicLabel": "অর্থনীতি, জনসংখ্যা, কৃষি ও পরিবেশ",
      "questionIds": [
        "exam-50-134",
        "exam-50-139",
        "exam-50-143",
        "exam-47-078",
        "exam-47-079",
        "exam-47-080",
        "exam-47-083",
        "exam-46-005"
      ],
      "description": "8 exam-bank questions on অর্থনীতি, জনসংখ্যা, কৃষি ও পরিবেশ, timed at the exam pace."
    },
    {
      "id": "topic-international-orgs",
      "subjectId": "international",
      "title": "International Organizations & Treaties — Topic Test",
      "topicLabel": "জাতিসংঘ, জোট, চুক্তি ও বৈশ্বিক ইস্যু",
      "questionIds": [
        "exam-50-151",
        "exam-50-152",
        "exam-50-160",
        "exam-50-162",
        "exam-50-165",
        "exam-50-166",
        "exam-50-168",
        "exam-50-169"
      ],
      "description": "8 exam-bank questions on জাতিসংঘ, জোট, চুক্তি ও বৈশ্বিক ইস্যু, timed at the exam pace."
    },
    {
      "id": "topic-international-affairs",
      "subjectId": "international",
      "title": "International Affairs & Geography — Topic Test",
      "topicLabel": "দেশ, সীমান্ত, যুদ্ধ ও বৈশ্বিক ভূগোল",
      "questionIds": [
        "exam-50-163",
        "exam-50-174",
        "exam-50-175",
        "exam-47-103",
        "exam-47-104",
        "exam-47-109",
        "exam-46-103",
        "exam-46-112"
      ],
      "description": "8 exam-bank questions on দেশ, সীমান্ত, যুদ্ধ ও বৈশ্বিক ভূগোল, timed at the exam pace."
    },
    {
      "id": "topic-science-physical",
      "subjectId": "science",
      "title": "General Science — Physics & Chemistry — Topic Test",
      "topicLabel": "পদার্থ, রসায়ন, শক্তি ও পরিমাপ",
      "questionIds": [
        "exam-50-116",
        "exam-50-123",
        "exam-50-124",
        "exam-47-131",
        "exam-47-133",
        "exam-47-135",
        "exam-46-071",
        "exam-46-072"
      ],
      "description": "8 exam-bank questions on পদার্থ, রসায়ন, শক্তি ও পরিমাপ, timed at the exam pace."
    },
    {
      "id": "topic-science-biology",
      "subjectId": "science",
      "title": "General Science — Biology & Environment — Topic Test",
      "topicLabel": "জীববিজ্ঞান, স্বাস্থ্য, পুষ্টি ও পরিবেশ",
      "questionIds": [
        "exam-50-111",
        "exam-50-113",
        "exam-50-119",
        "exam-50-122",
        "exam-46-073",
        "exam-46-076",
        "exam-46-077",
        "exam-46-078",
        "exam-46-082"
      ],
      "description": "9 exam-bank questions on জীববিজ্ঞান, স্বাস্থ্য, পুষ্টি ও পরিবেশ, timed at the exam pace."
    },
    {
      "id": "topic-ict-fundamentals",
      "subjectId": "ict",
      "title": "ICT — Computer Fundamentals & Number Systems — Topic Test",
      "topicLabel": "কম্পিউটার গঠন, সংখ্যা পদ্ধতি, মেমোরি ও সফটওয়্যার",
      "questionIds": [
        "exam-50-096",
        "exam-50-100",
        "exam-50-103",
        "exam-50-107",
        "exam-47-155",
        "exam-46-087",
        "exam-46-089",
        "exam-46-091"
      ],
      "description": "8 exam-bank questions on কম্পিউটার গঠন, সংখ্যা পদ্ধতি, মেমোরি ও সফটওয়্যার, timed at the exam pace."
    },
    {
      "id": "topic-ict-network",
      "subjectId": "ict",
      "title": "ICT — Networks, Internet & Cyber Security — Topic Test",
      "topicLabel": "নেটওয়ার্ক, ইন্টারনেট, ক্লাউড ও নিরাপত্তা",
      "questionIds": [
        "exam-50-108",
        "exam-47-153",
        "exam-46-093",
        "exam-46-094",
        "exam-46-095",
        "exam-46-096",
        "exam-46-098",
        "exam-46-100"
      ],
      "description": "8 exam-bank questions on নেটওয়ার্ক, ইন্টারনেট, ক্লাউড ও নিরাপত্তা, timed at the exam pace."
    },
    {
      "id": "topic-math-arithmetic-algebra",
      "subjectId": "math",
      "title": "Math — Arithmetic & Algebra — Topic Test",
      "topicLabel": "পাটিগণিত, বীজগণিত, সূচক ও ধারা",
      "questionIds": [
        "exam-50-062",
        "exam-50-071",
        "exam-47-163",
        "exam-47-165",
        "exam-46-031",
        "exam-46-032",
        "exam-46-033",
        "exam-45-071"
      ],
      "description": "8 exam-bank questions on পাটিগণিত, বীজগণিত, সূচক ও ধারা, timed at the exam pace."
    },
    {
      "id": "topic-math-geometry-stats",
      "subjectId": "math",
      "title": "Math — Geometry, Mensuration & Statistics — Topic Test",
      "topicLabel": "জ্যামিতি, পরিমিতি, বিন্যাস-সমাবেশ ও সম্ভাব্যতা",
      "questionIds": [
        "exam-50-061",
        "exam-50-063",
        "exam-50-065",
        "exam-50-074",
        "exam-50-078",
        "exam-50-079",
        "exam-50-080",
        "exam-47-162"
      ],
      "description": "8 exam-bank questions on জ্যামিতি, পরিমিতি, বিন্যাস-সমাবেশ ও সম্ভাব্যতা, timed at the exam pace."
    },
    {
      "id": "topic-geography",
      "subjectId": "geography",
      "title": "Geography, Climate & Disaster — Topic Test",
      "topicLabel": "বাংলাদেশ ও বিশ্বের ভূগোল, জলবায়ু ও দুর্যোগ",
      "questionIds": [
        "exam-50-177",
        "exam-50-178",
        "exam-50-181",
        "exam-50-183",
        "exam-50-185",
        "exam-46-121",
        "exam-46-127",
        "exam-46-129"
      ],
      "description": "8 exam-bank questions on বাংলাদেশ ও বিশ্বের ভূগোল, জলবায়ু ও দুর্যোগ, timed at the exam pace."
    },
    {
      "id": "topic-ethics",
      "subjectId": "ethics",
      "title": "Ethics & Good Governance — Topic Test",
      "topicLabel": "নৈতিকতা, মূল্যবোধ, দর্শন ও সুশাসন",
      "questionIds": [
        "exam-50-186",
        "exam-50-187",
        "exam-50-189",
        "exam-50-190",
        "exam-50-191",
        "exam-50-195",
        "exam-50-197",
        "exam-50-198"
      ],
      "description": "8 exam-bank questions on নৈতিকতা, মূল্যবোধ, দর্শন ও সুশাসন, timed at the exam pace."
    }
  ];
})(typeof window !== 'undefined' ? window : globalThis);
