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
              "ready": true,
              "why": "কম্পিউটারের গঠন ও মেমোরি-পার্থক্য আইসিটি অংশের মৌলিক প্রশ্ন; CPU-এর অংশ ও প্রাথমিক-সহায়ক মেমোরি আলাদা জানা দরকার।",
              "learn": [
                "CPU (কেন্দ্রীয় প্রক্রিয়াকরণ ইউনিট) কম্পিউটারের মস্তিষ্ক; তিনটি প্রধান অংশ—অ্যারিথমেটিক লজিক ইউনিট (ALU), কন্ট্রোল ইউনিট (CU) ও রেজিস্টার।",
                "ALU যোগ-বিয়োগ-গুণ-ভাগ ও তুলনা করে; কন্ট্রোল ইউনিট নির্দেশ এনে ডিকোড করে অন্য অংশকে কাজের নির্দেশ দেয়; রেজিস্টার CPU-র ভেতরের অতি দ্রুত অস্থায়ী সংরক্ষণ।",
                "গতির ক্রম (দ্রুততম → ধীরতম): রেজিস্টার → ক্যাশ → র‍্যাম (প্রধান, অস্থায়ী—বিদ্যুৎ গেলে মুছে যায়) → রম (স্থায়ী) → সেকেন্ডারি স্টোরেজ (হার্ড ডিস্ক, SSD, পেনড্রাইভ—স্থায়ী ও তুলনামূলক ধীর)।",
                "ক্যাশ মেমোরি CPU ও RAM-এর মধ্যে সেতু; সাধারণত বেশি RAM ও উচ্চ ঘড়ির গতি (GHz) কর্মক্ষমতা বাড়ায়।",
                "হার্ড ডিস্ক চৌম্বকীয় সেকেন্ডারি স্টোরেজ; SSD-তে চলমান যন্ত্রাংশ থাকে না, তাই সাধারণত দ্রুত ও আঘাতসহনশীল। ৮ বিট = ১ বাইট; ২¹⁰ বাইট = ১০২৪ বাইট = ১ কিলোবাইট।"
              ],
              "example": {
                "q": "কম্পিউটারের কোন অংশ হিসাব-নিকাশ ও যৌক্তিক তুলনা করে?",
                "options": [
                  "RAM",
                  "ALU",
                  "হার্ড ডিস্ক",
                  "মনিটর"
                ],
                "answer": 1,
                "explanation": "ALU (অ্যারিথমেটিক লজিক ইউনিট) যোগ-বিয়োগ-গুণ-ভাগ ও তুলনা করে। RAM অস্থায়ী সংরক্ষণ, হার্ড ডিস্ক স্থায়ী সংরক্ষণ এবং মনিটর আউটপুট দেখায়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "CPU-এর তিনটি অংশ ও ALU-র কাজ লেখো; RAM ও ROM-এর দুটি পার্থক্য বলো।",
                "answer": "ALU, কন্ট্রোল ইউনিট ও রেজিস্টার; ALU গাণিতিক ও যৌক্তিক কাজ করে; RAM অস্থায়ী, পড়া-লেখা যায়, বিদ্যুৎ গেলে মুছে যায়—ROM স্থায়ী, সাধারণত পড়া যায়, বিদ্যুৎ গেলে থাকে।"
              }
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
              "ready": true,
              "why": "সংখ্যা পদ্ধতির রূপান্তর আইসিটির হিসাবভিত্তিক প্রশ্ন; বাইনারি-দশমিক-অক্টাল-হেক্সাডেসিমাল সম্পর্ক পরিষ্কার হলে দ্রুত উত্তর হয়।",
              "learn": [
                "দশমিক (base 10): অঙ্ক ০–৯; বাইনারি (base 2): ০, ১; অক্টাল (base 8): ০–৭; হেক্সাডেসিমাল (base 16): ০–৯ ও A–F (A=10, F=15)।",
                "দশমিক → বাইনারি: সংখ্যাকে বারবার ২ দিয়ে ভাগ করে ভাগশেষগুলো নিচ থেকে উপরে সাজাও; যেমন ১৩ = ১১০১₂।",
                "বাইনারি → দশমিক: ডান থেকে অবস্থান n হলে ২ⁿ × অঙ্ক যোগ করো; ১১০১₂ = ৮ + ৪ + ০ + ১ = ১৩।",
                "বাইনারি ↔ অক্টাল: ডান থেকে ৩টি বিটের গ্রুপ (১১০ ১০১ = ৬৫₈); বাইনারি ↔ হেক্সাডেসিমাল: ৪টি বিটের গ্রুপ (১১০১ = D₁₆ = ১৩)।",
                "বিট = এক বাইনারি অঙ্ক; ৪ বিট = ১ নিবল, ৮ বিট = ১ বাইট; ১ বাইটে ২⁸ = ২৫৬টি আলাদা মান (০–২৫৫) রাখা যায়।"
              ],
              "example": {
                "q": "বাইনারি ১০১১০-এর দশমিক মান কত?",
                "options": [
                  "২০",
                  "২২",
                  "২৪",
                  "২৬"
                ],
                "answer": 1,
                "explanation": "১০১১০₂ = ১×১৬ + ০×৮ + ১×৪ + ১×২ + ০×১ = ১৬ + ৪ + ২ = ২২। ডান থেকে ঘাত ২⁰, ২¹, ২², ২³, ২⁴ বসাতে হবে।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "১৩-কে বাইনারি ও হেক্সাডেসিমালে লেখো; ১১০১১০₂-কে অক্টালে রূপান্তর করো।",
                "answer": "১৩ = ১১০১₂ = D₁₆; ১১০১১০₂ = ১১০ | ১১০ = ৬৬₈।"
              }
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
              "ready": true,
              "why": "প্রোগ্রাম, ম্যালওয়্যার ও নিরাপত্তা-ব্যবস্থার পার্থক্য আইসিটি ও দৈনন্দিন প্রযুক্তির প্রশ্নে সরাসরি আসে।",
              "learn": [
                "প্রোগ্রাম = নির্দিষ্ট কাজের জন্য সাজানো নির্দেশসমূহ; সফটওয়্যার = প্রোগ্রাম + সংশ্লিষ্ট ডেটা ও ডকুমেন্টেশন। সিস্টেম সফটওয়্যার (OS, ড্রাইভার) ও অ্যাপ্লিকেশন সফটওয়্যার (ব্রাউজার, ওয়ার্ড প্রসেসর) আলাদা।",
                "কম্পিউটার ভাইরাস একটি ক্ষতিকর প্রোগ্রাম, যা নিজের অনুলিপি তৈরি করে অন্য প্রোগ্রাম বা ফাইলে সংক্রমিত করে এবং সাধারণত হোস্ট প্রোগ্রামের প্রয়োজন হয়। ওয়ার্ম স্বতন্ত্রভাবে নেটওয়ার্কে ছড়াতে পারে।",
                "ম্যালওয়্যার একটি ছাতা-শব্দ: ভাইরাস, ওয়ার্ম, ট্রোজান (ভালো সফটওয়্যারের ছদ্মবেশে ক্ষতি), র্যানসমওয়্যার (ফাইল লক করে মুক্তিপণ দাবি) ও স্পাইওয়্যার (গোপন তথ্য সংগ্রহ)।",
                "ফায়ারওয়াল নেটওয়ার্ক ট্রাফিক নিয়ম অনুযায়ী ফিল্টার করে অবাঞ্ছিত প্রবেশ ঠেকায়; অ্যান্টিভাইরাস পরিচিত ম্যালওয়্যার শনাক্ত ও মুছে ফেলে; হালনাগাদ সফটওয়্যার ও সতর্ক ডাউনলোড প্রতিরোধের মূল।",
                "স্মরণ: ভাইরাস/ওয়ার্ম/ট্রোজান/র্যানসমওয়্যারকে কাজ দিয়ে চেনো; ফায়ারওয়াল নেটওয়ার্কের প্রহরী, অ্যান্টিভাইরাস সংক্রমণ শনাক্তকারী—দুটোকে এক করে ফেলো না।"
              ],
              "example": {
                "q": "ভালো সফটওয়্যারের ছদ্মবেশে কম্পিউটারে প্রবেশ করে ক্ষতিকর কাজ করা ম্যালওয়্যারকে কী বলা হয়?",
                "options": [
                  "ওয়ার্ম",
                  "ট্রোজান হর্স",
                  "র্যানসমওয়্যার",
                  "ফায়ারওয়াল"
                ],
                "answer": 1,
                "explanation": "ট্রোজান নিজেকে দরকারি সফটওয়্যার হিসেবে দেখায়, ব্যবহারকারীকে বিশ্বাস করিয়ে ক্ষতি করে। ওয়ার্ম নিজে নেটওয়ার্কে ছড়ায়, র্যানসমওয়্যার ফাইল লক করে মুক্তিপণ দাবি করে এবং ফায়ারওয়াল একটি নিরাপত্তা-ব্যবস্থা, ম্যালওয়্যার নয়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "ভাইরাস, ওয়ার্ম ও ট্রোজানের পার্থক্য এবং ফায়ারওয়ালের এক লাইনের কাজ লেখো।",
                "answer": "ভাইরাস হোস্টের অনুলিপি/সংক্রমণে ছড়ায়, ওয়ার্ম নিজে নেটওয়ার্কে ছড়ায়, ট্রোজান ভালো সফটওয়্যারের ছদ্মবেশে ক্ষতি করে; ফায়ারওয়াল নেটওয়ার্ক ট্রাফিক নিয়মমতো ফিল্টার করে অবাঞ্ছিত প্রবেশ ঠেকায়।"
              }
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
              "ready": true,
              "why": "ইন্টারনেট ও ওয়েবের মৌলিক ধারণা আইসিটির গুরুত্বপূর্ণ আলোচ্য; Internet, WWW, URL, IP ও HTTP-র পার্থক্য জানা দরকার।",
              "learn": [
                "ইন্টারনেট = পরস্পর সংযুক্ত নেটওয়ার্কের বৈশ্বিক ব্যবস্থা, যা TCP/IP প্রোটোকল ব্যবহার করে। WWW (World Wide Web) = ইন্টারনেটে হাইপারটেক্সট ও লিংক দিয়ে যুক্ত তথ্যের সেবা; ওয়েব ইন্টারনেটের একটি সেবা, পুরো ইন্টারনেট নয়।",
                "URL (Uniform Resource Locator) একটি রিসোর্সের ঠিকানা: scheme (http/https), domain/host, path ও query। ডোমেইন নাম DNS-এর মাধ্যমে IP ঠিকানায় রূপান্তরিত হয়।",
                "HTTP/HTTPS ওয়েব পেজ আদান-প্রদানের প্রোটোকল; HTTPS-এ TLS এনক্রিপশন থাকে। FTP ফাইল স্থানান্তর, SMTP ইমেইল পাঠানো, IMAP/POP3 ইমেইল পড়া এবং DNS নাম-রেজল্যুশন করে।",
                "ব্রাউজার (Chrome, Firefox, Edge) HTTP/HTTPS-এর মাধ্যমে HTML/CSS/JS এনে পেজ রেন্ডার করে; সার্চ ইঞ্জিন ওয়েব ক্রল করে সূচক তৈরি করে—ব্রাউজার নয়।",
                "স্মরণ: Internet ≠ WWW; URL-এর একটি অংশ ডোমেইন নাম; HTTP ≠ HTTPS (HTTPS নিরাপদ); IP ঠিকানা নেটওয়ার্কে ডিভাইসের ঠিকানা।"
              ],
              "example": {
                "q": "নিচের কোনটি ইন্টারনেটে ওয়েব পেজ নিরাপদে পাঠাতে ব্যবহৃত প্রোটোকল?",
                "options": [
                  "HTTP",
                  "HTTPS",
                  "FTP",
                  "SMTP"
                ],
                "answer": 1,
                "explanation": "HTTPS = HTTP + TLS/SSL এনক্রিপশন, তাই তথ্য নিরাপদে আদান-প্রদান হয়। FTP ফাইল স্থানান্তরের এবং SMTP ইমেইল পাঠানোর প্রোটোকল—ওয়েব পেজের জন্য নয়।",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Internet ও WWW-এর পার্থক্য, URL-এর অংশ ও DNS-এর কাজ সংক্ষেপে লেখো।",
                "answer": "ইন্টারনেট নেটওয়ার্কের অবকাঠামো, WWW তার ওপর হাইপারলিংকড তথ্যসেবা; URL-এ scheme, ডোমেইন/হোস্ট, path ও query থাকে; DNS ডোমেইন নামকে IP ঠিকানায় বদলায়।"
              }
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
  "ready": true,
  "howAsked": "Ask an input/output device, CPU/memory unit, number-base conversion, OS function, computer generation/type, malware/firewall or database term.",
  "trap": "Primary vs secondary memory, ROM vs RAM, compiler vs interpreter; in number conversion, check the base subscript before computing."
},
    {
  "id": "ict-pat-2",
  "subjectId": "ict",
  "title": "নেটওয়ার্ক, ইন্টারনেট ও দৈনন্দিন প্রযুক্তি",
  "ready": true,
  "howAsked": "Ask the network size/type, cellular generation, internet/WWW term, email or client–server concept, or a daily-use computing fact.",
  "trap": "Internet vs WWW, LAN vs MAN vs WAN, and 2G/3G/4G meanings; WiMAX is a wireless broadband standard, not a cellular generation."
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
