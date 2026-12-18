(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "ict",
  "title": "Computer and Information Technology",
  "titleBn": "কম্পিউটার ও তথ্য প্রযুক্তি",
  "marks": 15,
  "intro": "কম্পিউটার ও তথ্য প্রযুক্তির ১৫ নম্বর কম্পিউটার অংশ (১০) ও তথ্যপ্রযুক্তি অংশে (৫) সাজানো। প্রযুক্তির সঙ্গে পরীক্ষায় আসা ধারণা ও নিরাপত্তা-প্রশ্নগুলো একসঙ্গে রাখা হয়েছে।",
  "chapters": [
    {
      "id": "ict-ch-1",
      "title": "কম্পিউটার",
      "topics": [
        {
          "id": "ict-computer-fundamentals",
          "title": "পেরিফেরাল, আর্কিটেকচার ও সংখ্যা পদ্ধতি",
          "overview": "হার্ডওয়্যার, কর্মক্ষমতা, সংখ্যা পদ্ধতি ও ব্যবহারক্ষেত্র।",
          "cards": [
            {
              "id": "ict-comp-peripheral-01",
              "title": "কম্পিউটার পেরিফেরাল: কীবোর্ড, মাউস, OCR ও I/O",
              "band": "P1",
              "priorityRank": 108,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-architecture-01",
              "title": "CPU, ALU, কন্ট্রোল ইউনিট, মেমোরি ও হার্ড ডিস্ক",
              "band": "P0",
              "priorityRank": 22,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-performance-01",
              "title": "কম্পিউটারের কর্মক্ষমতা, স্টোরেজ ও একক",
              "band": "P2",
              "priorityRank": 195,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-number-01",
              "title": "সংখ্যা পদ্ধতি ও রূপান্তর",
              "band": "P0",
              "priorityRank": 23,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            }
          ]
        },
        {
          "id": "ict-computer-software",
          "title": "সফটওয়্যার, নিরাপত্তা ও ডেটাবেস",
          "overview": "OS, এমবেডেড, ইতিহাস, ভাইরাস-ফায়ারওয়াল ও ডেটাবেস।",
          "cards": [
            {
              "id": "ict-comp-field-01",
              "title": "কৃষি, স্বাস্থ্য, শিক্ষা, যোগাযোগ ও ক্রীড়ায় কম্পিউটার",
              "band": "P3",
              "priorityRank": 234,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-os-01",
              "title": "অপারেটিং সিস্টেম ও তার কার্যাবলি",
              "band": "P1",
              "priorityRank": 109,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-embedded-01",
              "title": "এমবেডেড কম্পিউটার ও IoT",
              "band": "P2",
              "priorityRank": 196,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-history-01",
              "title": "কম্পিউটারের ইতিহাস ও প্রকারভেদ",
              "band": "P2",
              "priorityRank": 197,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-virus-01",
              "title": "কম্পিউটার প্রোগ্রাম, ভাইরাস, ম্যালওয়্যার ও ফায়ারওয়াল",
              "band": "P0",
              "priorityRank": 24,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            },
            {
              "id": "ict-comp-database-01",
              "title": "ডেটাবেস সিস্টেম ও DBMS",
              "band": "P1",
              "priorityRank": 110,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-1",
              "ready": false
            }
          ]
        }
      ]
    },
    {
      "id": "ict-ch-2",
      "title": "তথ্য প্রযুক্তি",
      "topics": [
        {
          "id": "ict-it-network",
          "title": "নেটওয়ার্ক, ইন্টারনেট ও ই-কমার্স",
          "overview": "নেটওয়ার্ক, সেলুলার প্রজন্ম, ইন্টারনেট ও ডিজিটাল লেনদেন।",
          "cards": [
            {
              "id": "ict-it-ecommerce-01",
              "title": "ই-কমার্স: মডেল, পেমেন্ট ও নিরাপত্তা",
              "band": "P2",
              "priorityRank": 198,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-2",
              "ready": false
            },
            {
              "id": "ict-it-network-01",
              "title": "নেটওয়ার্ক: LAN, MAN, WAN, Wi-Fi ও WiMAX",
              "band": "P1",
              "priorityRank": 111,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-2",
              "ready": false
            },
            {
              "id": "ict-it-cellular-01",
              "title": "সেলুলার ডেটা নেটওয়ার্ক: 2G, 3G, 4G ও প্রজন্ম",
              "band": "P2",
              "priorityRank": 199,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-2",
              "ready": false
            },
            {
              "id": "ict-it-internet-01",
              "title": "ইন্টারনেট, WWW, URL, ব্রাউজার ও প্রোটোকল",
              "band": "P0",
              "priorityRank": 25,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-2",
              "ready": false
            },
            {
              "id": "ict-it-daily-01",
              "title": "ই-মেইল, ফ্যাক্স, ক্লায়েন্ট-সার্ভার ও দৈনন্দিন কম্পিউটিং",
              "band": "P2",
              "priorityRank": 200,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-2",
              "ready": false
            }
          ]
        },
        {
          "id": "ict-it-society",
          "title": "স্মার্টফোন, ক্লাউড, সোশ্যাল মিডিয়া ও সাইবার নিরাপত্তা",
          "overview": "আধুনিক ডিজিটাল সেবা, ক্লাউড, সামাজিক যোগাযোগ ও সাইবার ঝুঁকি।",
          "cards": [
            {
              "id": "ict-it-mobile-01",
              "title": "স্মার্টফোন, মোবাইল ফিচার ও অ্যাপ",
              "band": "P3",
              "priorityRank": 235,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-3",
              "ready": false
            },
            {
              "id": "ict-it-cloud-01",
              "title": "ক্লাউড কম্পিউটিং: IaaS, PaaS, SaaS ও ঝুঁকি",
              "band": "P1",
              "priorityRank": 112,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-3",
              "ready": false
            },
            {
              "id": "ict-it-social-01",
              "title": "সোশ্যাল নেটওয়ার্কিং: ফেসবুক, এক্স ও ইনস্টাগ্রাম",
              "band": "P2",
              "priorityRank": 201,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-3",
              "ready": false
            },
            {
              "id": "ict-it-techgiants-01",
              "title": "গুগল, মাইক্রোসফট, আইবিএম ও প্রযুক্তি সেবা",
              "band": "P3",
              "priorityRank": 236,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-3",
              "ready": false
            },
            {
              "id": "ict-it-robotics-01",
              "title": "রোবোটিক্স, কৃত্রিম বুদ্ধিমত্তা ও সাইবার অপরাধ",
              "band": "P1",
              "priorityRank": 113,
              "minutes": 15,
              "strengthTags": [
                "ict"
              ],
              "patternId": "ict-pat-3",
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
  "id": "ict-pat-1",
  "subjectId": "ict",
  "title": "কম্পিউটার আর্কিটেকচার, সংখ্যা পদ্ধতি, OS ও নিরাপত্তা",
  "ready": false
},
    {
  "id": "ict-pat-2",
  "subjectId": "ict",
  "title": "নেটওয়ার্ক, ইন্টারনেট ও দৈনন্দিন প্রযুক্তি",
  "ready": false
},
    {
  "id": "ict-pat-3",
  "subjectId": "ict",
  "title": "ই-কমার্স, ক্লাউড, সোশ্যাল মিডিয়া ও সাইবার নিরাপত্তা",
  "ready": false
},
  );
  D.sourceLines.push(
    {
  "id": "ict-src-01",
  "subjectId": "ict",
  "text": "Computer Peripherals: Keyboard, Mouse, OCR",
  "cardIds": [
    "ict-comp-peripheral-01"
  ]
},
    {
  "id": "ict-src-02",
  "subjectId": "ict",
  "text": "Computer Architecture: CPU, Hard Disk, ALU",
  "cardIds": [
    "ict-comp-architecture-01"
  ]
},
    {
  "id": "ict-src-03",
  "subjectId": "ict",
  "text": "Computer Performance; Computer in Practical Fields: agriculture, communication, education, health, sports",
  "cardIds": [
    "ict-comp-performance-01",
    "ict-comp-field-01"
  ]
},
    {
  "id": "ict-src-04",
  "subjectId": "ict",
  "text": "Number Systems of Computer; Operating Systems; Embedded Computer",
  "cardIds": [
    "ict-comp-number-01",
    "ict-comp-os-01",
    "ict-comp-embedded-01"
  ]
},
    {
  "id": "ict-src-05",
  "subjectId": "ict",
  "text": "History of Computer; Types of Computers; Computer Program: Virus, Firewall; Database System",
  "cardIds": [
    "ict-comp-history-01",
    "ict-comp-virus-01",
    "ict-comp-database-01"
  ]
},
    {
  "id": "ict-src-06",
  "subjectId": "ict",
  "text": "E-Commerce",
  "cardIds": [
    "ict-it-ecommerce-01"
  ]
},
    {
  "id": "ict-src-07",
  "subjectId": "ict",
  "text": "Cellular Data Network: 2G, 3G, 4G, WiMAX; Computer Network: LAN, MAN, Wi-Fi, WiMAX",
  "cardIds": [
    "ict-it-cellular-01",
    "ict-it-network-01"
  ]
},
    {
  "id": "ict-src-08",
  "subjectId": "ict",
  "text": "Information Technologies in Practical Fields; SmartPhone; World Wide Web - WWW; Internet",
  "cardIds": [
    "ict-it-internet-01",
    "ict-it-mobile-01"
  ]
},
    {
  "id": "ict-src-09",
  "subjectId": "ict",
  "text": "Daily-Use Computing Technology: e-mail, fax; Client-Server Management; Mobile Features",
  "cardIds": [
    "ict-it-daily-01",
    "ict-it-mobile-01"
  ]
},
    {
  "id": "ict-src-10",
  "subjectId": "ict",
  "text": "Tech-Giants Services & News: Google, Microsoft, IBM; Cloud Computing; Social Networking: Facebook, Twitter, Instagram; Robotics; Cyber Crime",
  "cardIds": [
    "ict-it-cloud-01",
    "ict-it-social-01",
    "ict-it-techgiants-01",
    "ict-it-robotics-01"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
