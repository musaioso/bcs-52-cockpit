(function (root) {
  'use strict';
  const D = root.BCS_RAW || (root.BCS_RAW = {});
  // Reviewed bilingual glossary and per-subject key notes (Plan 8).
  // English and Bangla are both hand-written; UI strings live beside each view.
  D.bilingual = {
    reviewed: '2026-12-26',
    glossary: [
      {
        id: 'exam-hall',
        subjectId: 'general',
        en: 'Exam Hall',
        bn: 'পরীক্ষা হল',
        noteEn: 'The timed exam area for full mocks, subject tests and custom papers.',
        noteBn: 'পূর্ণ মক, বিষয়ভিত্তিক পরীক্ষা ও কাস্টম পত্রের জন্য সময়বদ্ধ পরীক্ষার ঘর।'
      },
      {
        id: 'preliminary',
        subjectId: 'general',
        en: 'Preliminary Examination',
        bn: 'প্রিলিমিনারি পরীক্ষা',
        noteEn: 'The 200-mark MCQ screening exam; the 50th BCS syllabus is the planning basis here.',
        noteBn: '২০০ নম্বরের এমসিকিউ বাছাইপর্বের পরীক্ষা; এখানে পরিকল্পনার ভিত্তি ৫০তম বিসিএস সিলেবাস।'
      },
      {
        id: 'full-mock',
        subjectId: 'general',
        en: 'Full Mock 01',
        bn: 'পূর্ণ মক ০১',
        noteEn: 'A 200-question, 120-minute timed paper with official marks and 0.5 negative marking.',
        noteBn: 'সরকারি নম্বরবণ্টন ও ভুল উত্তরে ০.৫ নেগেটিভ মার্কিংসহ ২০০ প্রশ্নের ১২০ মিনিটের সময়বদ্ধ পত্র।'
      },
      {
        id: 'subject-test',
        subjectId: 'general',
        en: 'Subject Test',
        bn: 'বিষয়ভিত্তিক পরীক্ষা',
        noteEn: 'A timed paper for one subject at its official marks and the 36-second-per-question exam pace.',
        noteBn: 'একটি বিষয়ের সরকারি নম্বর ও প্রতি প্রশ্নে ৩৬ সেকেন্ডের পরীক্ষার গতিতে সময়বদ্ধ পত্র।'
      },
      {
        id: 'negative-marking',
        subjectId: 'general',
        en: 'Negative Marking',
        bn: 'নেগেটিভ মার্কিং',
        noteEn: '0.5 mark is deducted for each wrong answer; unanswered questions score 0.',
        noteBn: 'প্রতিটি ভুল উত্তরে ০.৫ নম্বর কাটা হয়; উত্তর না দেওয়া প্রশ্নে ০ নম্বর।'
      },
      {
        id: 'mistake-book',
        subjectId: 'general',
        en: 'Mistake Book',
        bn: 'ভুলের খাতা',
        noteEn: 'Wrong or skipped exam questions return here until a later attempt answers them correctly.',
        noteBn: 'ভুল বা বাদ দেওয়া পরীক্ষার প্রশ্ন পরে সঠিকভাবে উত্তর না দেওয়া পর্যন্ত এখানে থাকে।'
      },
      {
        id: 'readiness',
        subjectId: 'general',
        en: 'Readiness Dashboard',
        bn: 'প্রস্তুতি ড্যাশবোর্ড',
        noteEn: 'A study-priority view built only from your own cards, reviews and exam attempts; it is not a pass forecast.',
        noteBn: 'শুধু আপনার নিজের কার্ড, পুনরালোচনা ও পরীক্ষার প্রচেষ্টা থেকে তৈরি অগ্রাধিকার-তালিকা; এটি পাসের পূর্বাভাস নয়।'
      },
      {
        id: 'recall-gym',
        subjectId: 'general',
        en: 'Recall Gym',
        bn: 'রিকল জিম',
        noteEn: 'Optional flashcards built from the quick checks and final recalls inside the cards; it never counts toward Today.',
        noteBn: 'কার্ডের দ্রুত যাচাই ও চূড়ান্ত রিকল থেকে তৈরি ঐচ্ছিক ফ্ল্যাশকার্ড; এটি আজকের হিসাবে ধরা হয় না।'
      },
      {
        id: 'spaced-repetition',
        subjectId: 'general',
        en: 'Spaced Repetition',
        bn: 'ব্যবধানভিত্তিক পুনরালোচনা',
        noteEn: 'Recall cards return after 1, 3, 7, 16 and 35 days; Again brings a card back today.',
        noteBn: 'রিকল কার্ড ১, ৩, ৭, ১৬ ও ৩৫ দিন পর ফিরে আসে; Again দিলে কার্ড আজই আবার আসে।'
      },
      {
        id: 'rapid-revision',
        subjectId: 'general',
        en: 'Rapid Revision Shelf',
        bn: 'দ্রুত পুনরালোচনা তাক',
        noteEn: 'Hand-written, printable facts for each subject on its Subject Command Centre.',
        noteBn: 'প্রতিটি বিষয়ের কমান্ড সেন্টারে হাতে লেখা, প্রিন্টযোগ্য তথ্যাবলি।'
      },
      {
        id: 'compiled-past-paper',
        subjectId: 'general',
        en: 'Compiled past paper',
        bn: 'সংকলিত বিগত প্রশ্নপত্র',
        noteEn: 'Questions compiled independently from the 50th and 47th BCS preliminaries; not official BPSC papers.',
        noteBn: '৫০তম ও ৪৭তম বিসিএস প্রিলিমিনারি থেকে স্বতন্ত্রভাবে সংকলিত প্রশ্ন; বিসিএস পিএসসি-র সরকারি প্রশ্নপত্র নয়।'
      },
      {
        id: 'syllabus',
        subjectId: 'general',
        en: 'Syllabus',
        bn: 'সিলেবাস (পাঠ্যসূচি)',
        noteEn: 'The official preliminary syllabus lines, each mapped to cards on the Coverage page.',
        noteBn: 'সরকারি প্রিলিমিনারি সিলেবাসের প্রতিটি লাইন, কভারেজ পাতায় কার্ডের সঙ্গে যুক্ত।'
      },
      {
        id: 'sandhi',
        subjectId: 'bangla',
        en: 'Sandhi',
        bn: 'সন্ধি',
        noteEn: 'Joining two sounds where the end of one word meets the beginning of the next.',
        noteBn: 'দুটি পদের শেষ ও শুরু মিলে নতুন রূপ তৈরি হওয়াকে সন্ধি বলে।'
      },
      {
        id: 'samas',
        subjectId: 'bangla',
        en: 'Samas (compound)',
        bn: 'সমাস',
        noteEn: 'Combining words into one compound term, whose meaning is opened up by a ব্যাসবাক্য.',
        noteBn: 'একাধিক পদ মিলে এক পদ হওয়ার প্রক্রিয়া; ব্যাসবাক্যে এর অর্থ খোলা হয়।'
      },
      {
        id: 'karak',
        subjectId: 'bangla',
        en: 'Karak (case relation)',
        bn: 'কারক',
        noteEn: 'The relation between a noun or pronoun and the verb in a sentence.',
        noteBn: 'বাক্যে বিশেষ্য বা সর্বনামের সঙ্গে ক্রিয়াপদের সম্পর্ক।'
      },
      {
        id: 'charyapad',
        subjectId: 'bangla',
        en: 'Charyapad',
        bn: 'চর্যাপদ',
        noteEn: 'The earliest surviving Bengali literary text, published by Haraprasad Shastri in 1907.',
        noteBn: 'বাংলা সাহিত্যের প্রাচীনতম প্রাপ্ত নিদর্শন, হরপ্রসাদ শাস্ত্রীর সম্পাদনায় ১৯০৭ সালে প্রকাশিত।'
      },
      {
        id: 'gerund',
        subjectId: 'english',
        en: 'Gerund',
        bn: 'জেরান্ড',
        noteEn: 'Verb + ing used as a noun; it can be the subject or object of a sentence.',
        noteBn: 'ক্রিয়ার -ing রূপ যা বাক্যে বিশেষ্যের কাজ করে; কর্তা বা কর্ম হিসেবে বসতে পারে।'
      },
      {
        id: 'clause',
        subjectId: 'english',
        en: 'Clause',
        bn: 'ক্লজ (খণ্ডবাক্য)',
        noteEn: 'A group of words with a subject and predicate; a subordinate clause cannot stand alone.',
        noteBn: 'কর্তা ও ক্রিয়া-সম্পন্ন শব্দগুচ্ছ; অধীনস্থ খণ্ডবাক্য একা বাক্য হিসেবে দাঁড়াতে পারে না।'
      },
      {
        id: 'narration',
        subjectId: 'english',
        en: 'Narration',
        bn: 'উক্তি পরিবর্তন',
        noteEn: 'Changing direct speech into indirect speech while adjusting tense, pronoun and time words.',
        noteBn: 'প্রত্যক্ষ উক্তিকে পরোক্ষ উক্তিতে বদলানো, কাল-সর্বনাম-সময়বাচক শব্দের পরিবর্তনসহ।'
      },
      {
        id: 'idiom',
        subjectId: 'english',
        en: 'Idiom',
        bn: 'ইডিয়ম (বিশিষ্ট অর্থবহ বাক্যবন্ধ)',
        noteEn: 'A fixed expression whose meaning is not the literal sum of its words.',
        noteBn: 'স্থির বাক্যবন্ধ যার অর্থ শব্দগুলোর আক্ষরিক অর্থের যোগফল নয়।'
      },
      {
        id: 'constitution',
        subjectId: 'bangladesh',
        en: 'Constitution',
        bn: 'সংবিধান',
        noteEn: 'Adopted 4 November 1972 and effective 16 December 1972; 153 articles, 11 parts, 7 schedules.',
        noteBn: '১৯৭২ সালের ৪ নভেম্বর গৃহীত ও ১৬ ডিসেম্বর কার্যকর; ১৫৩ অনুচ্ছেদ, ১১ ভাগ, ৭ তফসিল।'
      },
      {
        id: 'fundamental-rights',
        subjectId: 'bangladesh',
        en: 'Fundamental Rights',
        bn: 'মৌলিক অধিকার',
        noteEn: 'Part III, Articles 26–47; enforceable through writ jurisdiction under Article 102.',
        noteBn: 'তৃতীয় ভাগ, ২৬–৪৭ অনুচ্ছেদ; ১০২ অনুচ্ছেদের রিট এখতিয়ারে বলবৎযোগ্য।'
      },
      {
        id: 'liberation-war',
        subjectId: 'bangladesh',
        en: 'Liberation War',
        bn: 'মুক্তিযুদ্ধ',
        noteEn: 'The 1971 war of independence; surrender at Racecourse Maidan on 16 December 1971.',
        noteBn: '১৯৭১ সালের স্বাধীনতার যুদ্ধ; ১৬ ডিসেম্বর ১৯৭১ রেসকোর্স ময়দানে আত্মসমর্পণ।'
      },
      {
        id: 'jatiya-sangsad',
        subjectId: 'bangladesh',
        en: 'Jatiya Sangsad',
        bn: 'জাতীয় সংসদ',
        noteEn: 'Bangladesh’s legislature; laws are made here and the Speaker presides.',
        noteBn: 'বাংলাদেশের আইনসভা; এখানেই আইন প্রণীত হয় এবং স্পিকার সভাপতিত্ব করেন।'
      },
      {
        id: 'united-nations',
        subjectId: 'international',
        en: 'United Nations',
        bn: 'জাতিসংঘ',
        noteEn: 'Founded in 1945; Bangladesh became a member in 1974.',
        noteBn: '১৯৪৫ সালে প্রতিষ্ঠিত; বাংলাদেশ ১৯৭৪ সালে সদস্য হয়।'
      },
      {
        id: 'treaty',
        subjectId: 'international',
        en: 'Treaty',
        bn: 'চুক্তি',
        noteEn: 'A binding written agreement between states governed by international law.',
        noteBn: 'রাষ্ট্রগুলোর মধ্যে আন্তর্জাতিক আইন দ্বারা পরিচালিত বাধ্যতামূলক লিখিত সম্মতি।'
      },
      {
        id: 'geopolitics',
        subjectId: 'international',
        en: 'Geopolitics',
        bn: 'ভূরাজনীতি',
        noteEn: 'How geography, resources and location shape a state’s power and foreign policy.',
        noteBn: 'ভূগোল, সম্পদ ও অবস্থান কীভাবে রাষ্ট্রের ক্ষমতা ও পররাষ্ট্রনীতি গড়ে তা আলোচনা।'
      },
      {
        id: 'diplomacy',
        subjectId: 'international',
        en: 'Diplomacy',
        bn: 'কূটনীতি',
        noteEn: 'Managing relations between states through negotiation, envoys and peaceful means.',
        noteBn: 'আলোচনা, দূত ও শান্তিপূর্ণ উপায়ে রাষ্ট্রগুলোর সম্পর্ক পরিচালনা।'
      },
      {
        id: 'monsoon',
        subjectId: 'geography',
        en: 'Monsoon',
        bn: 'মৌসুমি বায়ু',
        noteEn: 'Seasonal winds that bring most of Bangladesh’s rainfall from June to October.',
        noteBn: 'মৌসুমি বায়ু, যা জুন থেকে অক্টোবর বাংলাদেশের বেশিরভাগ বৃষ্টি আনে।'
      },
      {
        id: 'climate-change',
        subjectId: 'geography',
        en: 'Climate Change',
        bn: 'জলবায়ু পরিবর্তন',
        noteEn: 'Long-term shifts in temperature and weather, driven mainly by greenhouse-gas emissions.',
        noteBn: 'গ্রিনহাউস গ্যাস নির্গমনের কারণে তাপমাত্রা ও আবহাওয়ার দীর্ঘমেয়াদি পরিবর্তন।'
      },
      {
        id: 'disaster-management',
        subjectId: 'geography',
        en: 'Disaster Management',
        bn: 'দুর্যোগ ব্যবস্থাপনা',
        noteEn: 'Preparedness, response and recovery steps before, during and after a hazard.',
        noteBn: 'ঝুঁকির আগে, সময়ে ও পরে প্রস্তুতি, সাড়া ও পুনরুদ্ধারের ধাপ।'
      },
      {
        id: 'sundarbans',
        subjectId: 'geography',
        en: 'Sundarbans',
        bn: 'সুন্দরবন',
        noteEn: 'The world’s largest mangrove forest, shared by Bangladesh and India; Ramsar 1992 and World Heritage 1997.',
        noteBn: 'বিশ্বের বৃহত্তম ম্যানগ্রোভ বন, বাংলাদেশ ও ভারতের মধ্যে বিস্তৃত; রামসার ১৯৯২ ও বিশ্ব ঐতিহ্য ১৯৯৭।'
      },
      {
        id: 'photosynthesis',
        subjectId: 'science',
        en: 'Photosynthesis',
        bn: 'সালোকসংশ্লেষণ',
        noteEn: 'Green plants use sunlight, water and carbon dioxide to make glucose and release oxygen.',
        noteBn: 'সবুজ উদ্ভিদ সূর্যালোক, পানি ও কার্বন ডাই-অক্সাইড থেকে গ্লুকোজ তৈরি করে অক্সিজেন ছাড়ে।'
      },
      {
        id: 'dna',
        subjectId: 'science',
        en: 'DNA',
        bn: 'ডিএনএ',
        noteEn: 'Deoxyribonucleic acid carries genetic information in a double-helix structure.',
        noteBn: 'ডিঅক্সিরাইবোনিউক্লিক অ্যাসিড দ্বি-হেলিক্স গঠনে বংশগত তথ্য বহন করে।'
      },
      {
        id: 'ph',
        subjectId: 'science',
        en: 'pH',
        bn: 'পিএইচ',
        noteEn: 'A 0–14 scale of acidity and alkalinity; below 7 is acidic and above 7 is basic.',
        noteBn: 'অম্লতা-ক্ষারত্বের ০–১৪ মাপকাঠি; ৭-এর নিচে অম্লীয়, ৭-এর উপরে ক্ষারীয়।'
      },
      {
        id: 'ohms-law',
        subjectId: 'science',
        en: 'Ohm’s Law',
        bn: 'ওহমের সূত্র',
        noteEn: 'At constant temperature, V = IR relates voltage, current and resistance.',
        noteBn: 'স্থির তাপমাত্রায় V = IR সম্পর্কে ভোল্টেজ, তড়িৎপ্রবাহ ও রোধের সম্পর্ক।'
      },
      {
        id: 'cpu',
        subjectId: 'ict',
        en: 'CPU',
        bn: 'সিপিইউ (কেন্দ্রীয় প্রক্রিয়াকরণ ইউনিট)',
        noteEn: 'The processor that fetches, decodes and executes instructions; ALU and control unit are its main parts.',
        noteBn: 'নির্দেশ আনে, ব্যাখ্যা করে ও কার্যকর করে; এর মূল অংশ অ্যালু ও নিয়ন্ত্রণ ইউনিট।'
      },
      {
        id: 'ip-address',
        subjectId: 'ict',
        en: 'IP Address',
        bn: 'আইপি ঠিকানা',
        noteEn: 'A numeric address that identifies a device on a network.',
        noteBn: 'নেটওয়ার্কে একটি ডিভাইস চিহ্নিত করার সংখ্যাগত ঠিকানা।'
      },
      {
        id: 'malware',
        subjectId: 'ict',
        en: 'Malware',
        bn: 'ম্যালওয়্যার',
        noteEn: 'Malicious software such as viruses, worms, Trojans and ransomware.',
        noteBn: 'ভাইরাস, ওয়ার্ম, ট্রোজান ও র্যানসমওয়্যারের মতো ক্ষতিকর সফটওয়্যার।'
      },
      {
        id: 'cloud-computing',
        subjectId: 'ict',
        en: 'Cloud Computing',
        bn: 'ক্লাউড কম্পিউটিং',
        noteEn: 'Using computing resources over the internet instead of owning them locally.',
        noteBn: 'স্থানীয়ভাবে না রেখে ইন্টারনেটের মাধ্যমে কম্পিউটিং সেবা ব্যবহার।'
      },
      {
        id: 'lcm',
        subjectId: 'math',
        en: 'LCM',
        bn: 'লসাগু (লঘিষ্ঠ সাধারণ গুণিতক)',
        noteEn: 'The smallest positive number divisible by each given number.',
        noteBn: 'প্রদত্ত সংখ্যাগুলোর প্রত্যেকটি দ্বারা বিভাজ্য ক্ষুদ্রতম ধনাত্মক সংখ্যা।'
      },
      {
        id: 'gcd',
        subjectId: 'math',
        en: 'GCD',
        bn: 'গসাগু (গরিষ্ঠ সাধারণ গুণনীয়ক)',
        noteEn: 'The largest positive number that divides each given number exactly.',
        noteBn: 'প্রদত্ত সংখ্যাগুলোকে নিঃশেষে ভাগ করে এমন বৃহত্তম ধনাত্মক সংখ্যা।'
      },
      {
        id: 'permutation',
        subjectId: 'math',
        en: 'Permutation',
        bn: 'বিন্যাস',
        noteEn: 'An ordered arrangement of items; order matters.',
        noteBn: 'বস্তুর ক্রমানুসারে সাজানো; এখানে ক্রম গুরুত্বপূর্ণ।'
      },
      {
        id: 'probability',
        subjectId: 'math',
        en: 'Probability',
        bn: 'সম্ভাব্যতা',
        noteEn: 'The ratio of favourable outcomes to total equally likely outcomes.',
        noteBn: 'অনুকূল ফলাফল ও সমভাবে সম্ভাব্য মোট ফলাফলের অনুপাত।'
      },
      {
        id: 'analogy',
        subjectId: 'mental',
        en: 'Analogy',
        bn: 'সাদৃশ্য-যুক্তি',
        noteEn: 'Finding the same relationship between two pairs of words or ideas.',
        noteBn: 'দুটি জোড়া শব্দ বা ধারণার মধ্যে একই সম্পর্ক খুঁজে বের করা।'
      },
      {
        id: 'coding-decoding',
        subjectId: 'mental',
        en: 'Coding-Decoding',
        bn: 'সংকেত-সংকেতমোচন',
        noteEn: 'Replacing letters, words or numbers by a rule and finding the pattern.',
        noteBn: 'একটি নিয়ম অনুযায়ী অক্ষর, শব্দ বা সংখ্যা বদলে প্যাটার্ন বের করা।'
      },
      {
        id: 'blood-relations',
        subjectId: 'mental',
        en: 'Blood Relations',
        bn: 'রক্তসম্পর্ক',
        noteEn: 'Puzzle questions about family relationships; drawing a family tree avoids confusion.',
        noteBn: 'পরিবারের সম্পর্ক নিয়ে ধাঁধা; বংশলতিকা আঁকলে বিভ্রান্তি এড়ানো যায়।'
      },
      {
        id: 'direction-sense',
        subjectId: 'mental',
        en: 'Direction Sense',
        bn: 'দিকনির্দেশ জ্ঞান',
        noteEn: 'Tracking turns and distances to find the final direction or displacement.',
        noteBn: 'মোড় ও দূরত্ব হিসাব করে চূড়ান্ত দিক বা সরণ নির্ণয়।'
      },
      {
        id: 'ethics',
        subjectId: 'ethics',
        en: 'Ethics',
        bn: 'নৈতিকতা',
        noteEn: 'Principles that guide right and wrong conduct.',
        noteBn: 'সঠিক ও ভুল আচরণের দিশা দেওয়া নীতি।'
      },
      {
        id: 'values',
        subjectId: 'ethics',
        en: 'Values',
        bn: 'মূল্যবোধ',
        noteEn: 'Deeply held beliefs about what is good, fair and worth preserving.',
        noteBn: 'কোনটি ভালো, ন্যায্য ও রক্ষণীয় সে সম্পর্কে গভীর বিশ্বাস।'
      },
      {
        id: 'good-governance',
        subjectId: 'ethics',
        en: 'Good Governance',
        bn: 'সুশাসন',
        noteEn: 'Transparent, accountable and participatory use of public authority; the World Bank report on it was published in 1992.',
        noteBn: 'স্বচ্ছ, জবাবদিহিমূলক ও অংশগ্রহণমূলকভাবে সরকারি ক্ষমতার ব্যবহার; বিশ্বব্যাংকের প্রতিবেদন প্রকাশিত হয় ১৯৯২ সালে।'
      },
      {
        id: 'accountability',
        subjectId: 'ethics',
        en: 'Accountability',
        bn: 'জবাবদিহি',
        noteEn: 'The duty of office-holders to explain decisions and face consequences.',
        noteBn: 'সিদ্ধান্তের ব্যাখ্যা দেওয়া ও পরিণতি মেনে নেওয়ার দায়িত্ব।'
      }
    ],
    subjects: {
      bangla: {
        keyEn: 'Sandhi, Samas and Karak rules',
        keyBn: 'সন্ধি, সমাস ও কারকের নিয়ম',
        noteEn: 'Learn each grammar rule with two examples, then link writers to works, periods and first-publication years.',
        noteBn: 'প্রতিটি ব্যাকরণের নিয়ম দুটি উদাহরণসহ শিখুন, তারপর লেখককে রচনা, কাল ও প্রথম প্রকাশের সালসঙ্গে মেলান।'
      },
      english: {
        keyEn: 'Function in context',
        keyBn: 'প্রসঙ্গে পদের কাজ',
        noteEn: 'Identify the grammatical function of a word in the sentence before translating it; pair every author with a work and a quotation.',
        noteBn: 'অনুবাদ করার আগে বাক্যে শব্দটির ব্যাকরণগত কাজ চিনুন; প্রতিটি লেখকের সঙ্গে রচনা ও উদ্ধৃতি জুড়ে মনে রাখুন।'
      },
      bangladesh: {
        keyEn: 'Constitution and 1947–1971 timeline',
        keyBn: 'সংবিধান ও ১৯৪৭–১৯৭১ সময়রেখা',
        noteEn: 'Tie every article or amendment to its exact concept, and keep the language movement, 1969 uprising, 1970 election and 1971 war in order.',
        noteBn: 'প্রতিটি অনুচ্ছেদ বা সংশোধনীকে নির্দিষ্ট ধারণার সঙ্গে মেলান; ভাষা আন্দোলন, ১৯৬৯-এর গণঅভ্যুত্থান, ১৯৭০-এর নির্বাচন ও ১৯৭১-এর মুক্তিযুদ্ধের ধারাক্রম মনে রাখুন।'
      },
      international: {
        keyEn: 'Actor–date–place–effect',
        keyBn: 'পক্ষ–তারিখ–স্থান–প্রভাব',
        noteEn: 'Match organisations, treaties and conflicts by actor, date, place and effect; treat fast-changing facts as current-through-dated.',
        noteBn: 'সংস্থা, চুক্তি ও সংঘাতকে পক্ষ, তারিখ, স্থান ও প্রভাব দিয়ে মেলান; দ্রুত বদলানো তথ্যকে হালনাগাদের তারিখসহ দেখুন।'
      },
      geography: {
        keyEn: 'Map plus process',
        keyBn: 'মানচিত্রের সঙ্গে প্রক্রিয়া',
        noteEn: 'Place each location on a mental map, then explain the physical or human process behind it; link climate and disaster terms to Bangladesh examples.',
        noteBn: 'প্রতিটি স্থানকে মানচিত্রে কল্পনা করুন, তারপর তার পেছনের প্রাকৃতিক বা মানবিক প্রক্রিয়া ব্যাখ্যা করুন; জলবায়ু ও দুর্যোগের পরিভাষা বাংলাদেশের উদাহরণের সঙ্গে যুক্ত করুন।'
      },
      science: {
        keyEn: 'Definition, unit and example',
        keyBn: 'সংজ্ঞা, একক ও উদাহরণ',
        noteEn: 'For each law or process, recall the definition, its formula or unit, and one everyday example; keep physical and biological terms separate.',
        noteBn: 'প্রতিটি সূত্র বা প্রক্রিয়ার সংজ্ঞা, তার সূত্র বা একক এবং একটি দৈনন্দিন উদাহরণ মনে রাখুন; ভৌত ও জীববিজ্ঞানের পরিভাষা আলাদা রাখুন।'
      },
      ict: {
        keyEn: 'Concept and current example',
        keyBn: 'ধারণা ও সাম্প্রতিক উদাহরণ',
        noteEn: 'Learn each term by what it does and one modern example; refresh product names, generations and cyber-crime methods before the exam.',
        noteBn: 'প্রতিটি পরিভাষা তার কাজ ও একটি আধুনিক উদাহরণ দিয়ে শিখুন; পরীক্ষার আগে পণ্যের নাম, প্রজন্ম ও সাইবার অপরাধের ধরন হালনাগাদ করুন।'
      },
      math: {
        keyEn: 'Condition before formula',
        keyBn: 'সূত্রের আগে শর্ত',
        noteEn: 'Check the domain or condition first, then apply the formula; recompute worked examples and verify units and rounding.',
        noteBn: 'প্রথমে নিশ্চিত করুন শর্ত বা ডোমেইন ঠিক আছে, তারপর সূত্র প্রয়োগ করুন; উদাহরণ আবার হিসাব করুন এবং একক ও আসন্নমান যাচাই করুন।'
      },
      mental: {
        keyEn: 'Diagram first, shortcut second',
        keyBn: 'আগে চিত্র, পরে শর্টকাট',
        noteEn: 'Draw a quick diagram or table for seating, direction, blood-relation and coding items; use shortcuts only after the setup is clear.',
        noteBn: 'বসার বিন্যাস, দিক, রক্তসম্পর্ক ও কোডিংয়ের প্রশ্নে দ্রুত চিত্র বা ছক আঁকুন; গঠন পরিষ্কার হলেই শর্টকাট ব্যবহার করুন।'
      },
      ethics: {
        keyEn: 'Concept plus Bangladesh example',
        keyBn: 'ধারণা ও বাংলাদেশের উদাহরণ',
        noteEn: 'Define each value or governance principle, then connect it to a constitutional article, institution or Bangladesh example.',
        noteBn: 'প্রতিটি মূল্যবোধ বা সুশাসনের নীতির সংজ্ঞা দিন, তারপর তাকে সংবিধানের অনুচ্ছেদ, প্রতিষ্ঠান বা বাংলাদেশের উদাহরণের সঙ্গে যুক্ত করুন।'
      }
    }
  };
})(typeof window !== 'undefined' ? window : globalThis);
