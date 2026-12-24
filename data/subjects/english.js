(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "english",
  "title": "English Language and Literature",
  "titleBn": "ইংরেজি ভাষা ও সাহিত্য",
  "marks": 30,
  "intro": "ইংরেজির ৩০ নম্বরের অর্ধেক ভাষা-ব্যাকরণ, অর্ধেক সাহিত্য। ব্যাকরণে নিয়ম চেনা ও ভুল ধরা, সাহিত্যে লেখক-রচনা-যুগ ও উদ্ধৃতি—এই দুই ট্র্যাকে এগোনো হবে।",
  "chapters": [
    {
      "id": "en-ch-1",
      "title": "PART-I: Language — Grammar in Use",
      "topics": [
        {
          "id": "en-parts-speech",
          "title": "Parts of Speech",
          "overview": "Noun, pronoun, verb, adjective ও adverb-এর পরীক্ষায় আসা নিয়ম।",
          "cards": [
            {
              "id": "en-grammar-noun-01",
              "title": "Determiners: articles, quantifiers and possessives",
              "band": "P0",
              "priorityRank": 3,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Determiners decide whether a noun phrase is general or specific, countable or uncountable, and they control verb agreement in fixed patterns. Sound-based article choice, quantifier agreement and possessive forms resolve both fill-in and error-correction options quickly.",
              "clusters": [
                {
                  "title": "Articles: a, an and the by sound, countability and reference",
                  "minutes": 3,
                  "points": [
                    "Articles mark a noun as non-specific (a/an = one among many) or specific/known (the). Use a/an with a singular countable noun and the for a known, superlative, ordinal or unique item (the sun, the best answer); specific plurals and uncountables also take the (the advice you gave me), but general ones take no article (Books are expensive).",
                    "Choose a or an by the first sound, not the letter: an hour, an honest man, an heir; a university, a European, a one-way street; an MP, an MBA, an X-ray. Trap: a hotel and a house have a pronounced /h/; 'an useful advice' fails on both sound and countability.",
                    "A singular countable noun needs a determiner: My father is a doctor, not My father is doctor. Uncountables such as advice, information, furniture, luggage, news and work take no a/an and no plural -s: some advice, not an advice or advices.",
                    "Use the with unique objects (the sun, the moon), rivers, seas, mountain ranges, deserts and plural country names: the Padma, the Alps, the Sahara, the United States, the Philippines. Use no article with most single countries, cities, continents, lakes and mountains (Bangladesh, Dhaka, Asia, Mount Everest); note the University of Dhaka but Dhaka University.",
                    "Zero article marks general plurals and uncountables (Cats hate water; Honesty pays), languages, meals, sports, games and subjects (She speaks French; I study physics), and purpose phrases such as go to bed, go to school, on foot, by bus. Trap: use the for the building or object itself: He went to the school to meet the headmaster; Sit on the bed, not in bed."
                  ],
                  "check": {
                    "prompt": "Fill in with a, an, the or no article: (a) She waited for ___ hour for ___ taxi. (b) He is ___ university student. (c) ___ honesty is the best policy.",
                    "answer": "(a) an, a; (b) a (university begins with the consonant sound /j/); (c) no article before the abstract noun honesty."
                  }
                },
                {
                  "title": "Quantifiers: countability and verb agreement",
                  "minutes": 3,
                  "points": [
                    "Use many, few and a few with plural countables (many books, a few ideas) and much, little and a little with uncountables (much time, a little sugar). Plenty of, a lot of and lots of take both; a great deal of takes uncountables and a great many takes plural countables.",
                    "A number of + plural noun takes a plural verb (A number of students are absent), but the number of + plural noun takes a singular verb (The number of students is increasing); a great many + plural noun also takes a plural verb.",
                    "Few and little are negative ('hardly any'): Few students passed means almost none passed. A few and a little are positive ('some'): A few students passed means some passed. Trap: only a few stays negative, while quite a few means 'many'.",
                    "Some is normal in affirmatives, offers and requests (Would you like some tea?); any is normal in negatives, questions and conditions (Do you have any money?; If you need any help, call me). In affirmatives any means 'it does not matter which' (Any student can join), and no makes the sentence negative by itself (No student was late).",
                    "Patterns are fixed: enough + noun (enough money), adjective/adverb + enough (old enough), too + adjective/adverb (too tired), too many + plural countable (too many mistakes), too much + uncountable (too much noise). Formal grammar uses fewer with countables (fewer books), less with uncountables (less money), number of with countables and amount of with uncountables."
                  ],
                  "check": {
                    "prompt": "Choose the correct word: (a) A number of students ___ (is/are) absent today. (b) The number of students ___ (is/are) rising. (c) There is ___ (much/many) information in this book.",
                    "answer": "(a) are (a number of = several, plural); (b) is (the number = the figure, singular); (c) much (information is uncountable)."
                  }
                },
                {
                  "title": "Possessives, demonstratives and the another/other and each/both sets",
                  "minutes": 3,
                  "points": [
                    "Possessive determiners (my, our, your, his, her, its, their) stand before a noun; possessive pronouns (mine, ours, yours, his, hers, its, theirs) stand alone: This is my pen; That pen is mine. None of hers, ours, yours, theirs or its takes an apostrophe. Trap: its = possession, it's = it is/has; whose = possession, who's = who is/has.",
                    "Singular nouns take 's (Rina's book); plural nouns ending in -s take the apostrophe alone (the boys' room); irregular plurals take 's (the children's books). Time, distance and measure take 's (a day's work, ten minutes' break), things normally use of (the leg of the table), and the double possessive appears in a friend of mine.",
                    "Joint ownership puts 's on the last noun only (Rahim and Karim's room = one shared room), but separate ownership puts 's on each (Rahim's and Karim's rooms = two rooms). This/that goes with singular or uncountable nouns and these/those with plurals; in comparisons that of and those of replace a repeated noun phrase (The climate of Dhaka is warmer than that of Rajshahi).",
                    "Another is one word with a singular countable noun (another book, not another books). Other is an adjective with plurals or uncountables (other books); the other marks the second of two (the other pen is blue); others is a pronoun (Some came early; others were late); the others means the remaining ones. Use one ... the other for two and one ... another ... the third for three or more.",
                    "Each, every and either take a singular noun and singular verb (Each student has a book; Either answer is acceptable); neither is singular (Neither of the two answers is correct); both takes a plural noun and plural verb. Every views the group as a whole (Every player was given a medal), while each singles out members one by one."
                  ],
                  "check": {
                    "prompt": "Fill in: (a) ___ (Whose/Who's) umbrella is this? (b) ___ (Whose/Who's) coming with us? (c) The dog wagged ___ (its/it's) tail. (d) Neither of the boys ___ (is/are) ready.",
                    "answer": "(a) Whose (possessive); (b) Who's (= who is); (c) its (possessive, no apostrophe); (d) is (neither of + plural noun takes a singular verb)."
                  }
                },
                {
                  "title": "Fixed determiner patterns and exam traps",
                  "minutes": 3,
                  "points": [
                    "'The + adjective' names a class and takes a plural verb: The rich are not always happy; The poor need help. Such adjectives never add -s, and 'the poor is' is wrong when poor people are meant.",
                    "'The + comparative ..., the + comparative ...' expresses parallel change: The more you read, the more you learn. Do not add more twice or drop either the.",
                    "Exclamations use what a/an + adjective + singular countable (What a lovely day!), but what + adjective + uncountable or plural (What lovely weather!; What beautiful flowers!). With such, keep the article only for singular countables (such a nice boy, such fine weather). Trap: 'What a lovely weather!' is wrong because weather is uncountable.",
                    "One of the + superlative + plural noun takes a singular verb (One of the best students is absent). In He is one of the boys who are always late, who refers to boys (plural); in He is the only one of the boys who is always late, who refers to one (singular). Many a + singular noun and more than one + singular noun also take singular verbs (Many a student was absent; More than one boy was punished).",
                    "With fractions and quantifier phrases the verb agrees with the noun after of: Half of the water is gone; Half of the students are absent; Most of the money was spent; None of the students is/are ready (formal grammar prefers is). No one, nobody and nothing take singular verbs."
                  ],
                  "check": {
                    "prompt": "Correct the errors: (a) She gave me many informations. (b) Every students has a book. (c) What a lovely weather! (d) One of the boys are absent.",
                    "answer": "(a) She gave me much/a lot of information. (b) Every student has a book. (c) What lovely weather! (d) One of the boys is absent."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Fill in the blanks: She waited for ___ hour for ___ taxi.",
                  "options": [
                    "an, a",
                    "a, a",
                    "an, an",
                    "a, an"
                  ],
                  "answer": 0,
                  "explanation": "Hour begins with a vowel sound because the h is silent, so it takes an; taxi begins with the consonant sound /t/, so it takes a. The other combinations misapply the sound rule to one or both blanks.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "A number of students is absent today.",
                    "The number of students are increasing every year.",
                    "A number of students are absent today.",
                    "The number of students have increased this year."
                  ],
                  "answer": 2,
                  "explanation": "'A number of students' means 'several students', so the plural verb are is correct. 'The number of students' names the figure and needs a singular verb, so 'are increasing' and 'have increased' are wrong; A wrongly uses 'is' with 'a number of'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She gave me ___ useful advice.",
                  "options": [
                    "many",
                    "a few",
                    "a great many",
                    "a piece of"
                  ],
                  "answer": 3,
                  "explanation": "Advice is uncountable and cannot be counted directly, so the partitive 'a piece of' is correct. Many, a few and a great many all modify plural countable nouns and cannot stand directly before advice.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Neither of the two answers ___ correct.",
                  "options": [
                    "are",
                    "is",
                    "were",
                    "have been"
                  ],
                  "answer": 1,
                  "explanation": "Neither of + plural noun takes a singular verb in formal grammar, so 'is correct' is right. 'Are' and 'were' wrongly treat neither as plural, and 'have been' is plural and past.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "To ___ did you speak yesterday?",
                  "options": [
                    "Whom",
                    "Who",
                    "Whose",
                    "Who's"
                  ],
                  "answer": 0,
                  "explanation": "After the preposition to we need the object form whom. Who is the subject form; whose is possessive and needs a noun; who's is the contraction of 'who is' or 'who has'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "It was ___ lovely weather that we stayed indoors.",
                  "options": [
                    "such a",
                    "so",
                    "such",
                    "such an"
                  ],
                  "answer": 2,
                  "explanation": "Weather is uncountable, so the pattern is such + adjective + uncountable noun without an article. 'Such a' and 'such an' need a singular countable noun, and 'so' would require 'so lovely ... that' with the adjective standing alone.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the rule for choosing a or an, and fill in: ___ hour, ___ university, ___ European, ___ MP, ___ one-way street.",
                  "answer": "Choose by the initial sound, not the letter: an hour (silent h), a university (/j/ sound), a European (/j/ sound), an MP (vowel sound in 'em'), a one-way street (/w/ sound)."
                },
                {
                  "prompt": "Explain the verb agreement in 'A number of students are...' versus 'The number of students is...'.",
                  "answer": "'A number of' means 'several', so it takes a plural verb; 'The number of' means 'the figure/count', so it takes a singular verb."
                },
                {
                  "prompt": "Correct the errors: (a) She gave me many informations. (b) Every students has a book. (c) Its raining and the dog wagged it's tail. (d) Neither of the boys are present.",
                  "answer": "(a) She gave me much/a lot of information. (b) Every student has a book. (c) It's raining and the dog wagged its tail. (d) Neither of the boys is present."
                }
              ]
            },
            {
              "id": "en-grammar-noun-02",
              "title": "Noun: gender, number and countable/uncountable rules",
              "band": "P1",
              "priorityRank": 52,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Noun questions test four connected systems: gender pairs, plural formation, countability and case/agreement. Learning each pattern with its exception list lets you classify a noun at once and reject near-miss options.",
              "clusters": [
                {
                  "title": "Gender: masculine, feminine, common and neuter",
                  "minutes": 3,
                  "points": [
                    "English nouns have four genders: masculine (man, lion, hero), feminine (woman, lioness, heroine), common (child, teacher, friend, cousin, doctor, parent, guest), which denotes either sex, and neuter (table, book, city), which denotes things without sex. Trap: a common-gender noun is not feminine merely because it names a person.",
                    "Many feminines add a suffix: -ess (actress, hostess, lioness, waitress, princess, mistress, empress, duchess, goddess), -ine (heroine) and -trix (executrix). Spelling traps: heroine (female hero) differs from heroin (a drug); waitress and mistress keep double s.",
                    "Many feminines are different words: nephew/niece, dog/bitch, cock/hen, stallion/mare, bull/cow, gander/goose, ram/ewe, boar/sow, drake/duck, fox/vixen, monk/nun, wizard/witch, king/queen, lord/lady, duke/duchess, emperor/empress, prince/princess, sir/madam, bridegroom/bride, widower/widow, bachelor/spinster, son/daughter, brother/sister, uncle/aunt, father/mother.",
                    "Trap forms: hero/heroine (not 'heroin'), fox/vixen (not 'foxess'), monk/nun (not 'monkess'), wizard/witch (not 'wizardess') and dog/bitch (not 'dogess'). Traditional grammar also recognises actor/actress, author/authoress, poet/poetess and manager/manageress, though modern usage often avoids the -ess forms.",
                    "In poetic personification the sun is masculine, while the moon, earth, nature, a ship, a country, liberty and justice are often feminine ('The sun smiled in his strength'). This is a literary convention; in ordinary use such objects stay neuter (The ship lost its mast)."
                  ],
                  "check": {
                    "prompt": "Give the feminine forms of: nephew, bull, horse, monk, hero, wizard, gander.",
                    "answer": "niece, cow, mare, nun, heroine, witch, goose."
                  }
                },
                {
                  "title": "Number: regular, irregular, foreign and compound plurals",
                  "minutes": 3,
                  "points": [
                    "Regular plurals add -s (book/books) and -es after s, x, z, ch, sh and most consonant + o (bus/buses, box/boxes, church/churches, dish/dishes, hero/heroes, potato/potatoes, tomato/tomatoes, mango/mangoes). Exceptions take -s only: pianos, photos, radios, studios, videos, kilos, solos, memos, zoos, bamboos, kangaroos; volcano, tornado and zero allow both.",
                    "Consonant + y becomes -ies (city/cities, baby/babies, lady/ladies), while vowel + y keeps -ys (boy/boys, key/keys, monkey/monkeys, day/days). Most -f/-fe words become -ves (leaf/leaves, knife/knives, wife/wives, life/lives, wolf/wolves, shelf/shelves, thief/thieves, half/halves, calf/calves, loaf/loaves); exceptions keep -s: roofs, chiefs, beliefs, proofs, safes, cliffs, chefs, briefs, gulfs, reefs.",
                    "Irregular plurals: man/men, woman/women, foot/feet, tooth/teeth, goose/geese, mouse/mice, louse/lice, ox/oxen, child/children; brothers (sons) versus brethren (fellow members). Unchanged plurals: sheep, deer, fish (fishes = kinds), species, series, aircraft, spacecraft, offspring, headquarters, means, crossroads, swine, salmon, trout, corps. Numbers stay unchanged after a numeral (two hundred) but take -s in hundreds of, thousands of.",
                    "Foreign plurals: analysis/analyses, crisis/crises, basis/bases, hypothesis/hypotheses, thesis/theses, oasis/oases, axis/axes; criterion/criteria, phenomenon/phenomena; datum/data, medium/media, bacterium/bacteria, memorandum/memoranda, curriculum/curricula, stratum/strata; alumnus/alumni, radius/radii, stimulus/stimuli, nucleus/nuclei, cactus/cacti or cactuses, fungus/fungi, syllabus/syllabi or syllabuses; alumna/alumnae, larva/larvae, formula/formulae or formulas; index/indices or indexes, appendix/appendices or appendixes, matrix/matrices.",
                    "Compound nouns pluralise the chief word: mother-in-law/mothers-in-law, passer-by/passers-by, looker-on/lookers-on, commander-in-chief/commanders-in-chief, runner-up/runners-up, man-of-war/men-of-war, woman-doctor/women-doctors, court-martial/courts-martial, attorney general/attorneys general. Nouns in -ful add -s at the end (handfuls, mouthfuls, cupfuls). Letters and numbers take no apostrophe (MPs, PhDs, 1990s)."
                  ],
                  "check": {
                    "prompt": "Give the plurals of: analysis, criterion, medium, radius, leaf, roof, sheep, mother-in-law, handful, man-of-war.",
                    "answer": "analyses, criteria, media, radii, leaves, roofs, sheep (unchanged), mothers-in-law, handfuls, men-of-war."
                  }
                },
                {
                  "title": "Countable and uncountable nouns, partitives and meaning shifts",
                  "minutes": 3,
                  "points": [
                    "Countable nouns have singular and plural forms, take a/an and many/few, and agree accordingly (a chair, two chairs; The chairs are new). Uncountable nouns have no plural, take no a/an, take much/little and always a singular verb: advice, information, furniture, luggage, baggage, equipment, machinery, news, weather, traffic, work (= employment), homework, knowledge, progress, research, evidence, bread, money, music, poetry, scenery, rubbish, clothing, jewellery, stationery, software, hardware, feedback, accommodation, behaviour, luck, fun, damage.",
                    "Partitives count uncountables: a piece of advice/information/furniture/luggage/equipment/news/bread/paper; an item of news; an article of furniture/clothing; a loaf or slice of bread; a bar of chocolate/soap; a sheet of paper; a lump of sugar; a grain of rice; a drop or glass of water; a cup of tea; a flash of lightning; a peal of thunder; a gust of wind; a burst of applause; a fit of anger; a stroke of luck.",
                    "Many nouns shift meaning between uncountable and countable: paper (material)/papers (documents, newspapers); water/waters (seas); hair/hairs (strands); work/works (writings, factory); room/rooms; glass/glasses (cups, spectacles); iron/irons; wood/woods (forest); sand/sands; air/airs (proud manner); good/goods (merchandise); manner/manners; custom/customs (import duties); spectacle/spectacles; content/contents; time/times; pain/pains (efforts); saving/savings; respect/respects; damage/damages (compensation).",
                    "Normally uncountable nouns take a/an when qualified or particularised: a knowledge of English, a good education, a sudden noise, a business (a firm) versus business (trade), a pity, a shame, a nuisance, a great help, a waste of time, a success (a successful thing) versus success (achievement). Trap: 'What a good news!' is wrong; say What good news! or What a piece of good news!",
                    "Agreement traps: news, mathematics, physics, economics, statistics (the subject), politics (the subject), measles, mumps, rickets, athletics, innings, the United States and the United Nations take singular verbs (The news is good; Mathematics is easy). Police, cattle, people, clergy, vermin, poultry and 'the + adjective' take plural verbs (The police have arrested him; The cattle are grazing). Amounts and distances treated as one unit are singular: Twenty years is a long time."
                  ],
                  "check": {
                    "prompt": "Correct the errors and supply the verb: (a) He gave me two informations. (b) The furnitures are new. (c) What a good news! (d) The news ___ (is/are) shocking. (e) The police ___ (has/have) arrested the thief.",
                    "answer": "(a) He gave me two pieces of information. (b) The furniture is new. (c) What good news! (d) is; (e) have."
                  }
                },
                {
                  "title": "Case, apposition, collectives and plural-only traps",
                  "minutes": 3,
                  "points": [
                    "Nouns have three cases: nominative/subjective for the subject, objective/accusative for the object or object of a preposition, and possessive/genitive for ownership (the boy's bat; She praised the boy; She spoke to the boy). Possessive -s is usual with people and animals, with time, distance and measure (a day's journey, ten minutes' walk), and in phrases such as for goodness' sake; things normally use of (the roof of the house).",
                    "Possessive spelling: singular + 's (the girl's bag, James's book); plural ending in -s + apostrophe only (the girls' bags, the boys' shoes); irregular plural + 's (the children's books, men's shirts). The double possessive appears in a friend of Rahim's, a cousin of mine. Trap: its has no apostrophe, and plurals never take 's (three boys, not three boy's).",
                    "Apposition places two noun phrases for the same person or thing side by side, usually with commas: Rahim, my best friend, is a doctor; Dhaka, the capital of Bangladesh, is a busy city. The verb agrees with the head noun (My friend Rahim is a doctor). In 'Rahim's friend' the friend is someone else; in 'Rahim, my friend, ...' both nouns name Rahim.",
                    "Collective nouns (committee, jury, family, team, class, crowd, audience, government, staff, crew) take a singular verb and pronoun when the group acts as a unit (The committee has issued its report) and a plural verb and pronoun when members act individually (The jury were divided in their opinions; The family are all early risers). In British usage both agreements are accepted according to meaning.",
                    "Plural-form nouns take plural verbs: scissors, trousers, spectacles, glasses, jeans, shorts, pyjamas, pliers, tongs, scales, clothes, thanks, riches, wages, alms, outskirts, surroundings, belongings, congratulations, earnings, goods, premises, savings, stairs (My scissors are sharp; His trousers are torn). With 'a pair of', the verb agrees with pair (A pair of scissors is on the table). Nouns in -s that are singular include news, mathematics, physics, economics, statistics, politics, measles, mumps, summons, innings, means, series, species."
                  ],
                  "check": {
                    "prompt": "Supply the correct verb: (a) The jury ___ (is/are) divided in their opinions. (b) Mathematics ___ (is/are) an interesting subject. (c) The police ___ (has/have) caught the robber. (d) A pair of scissors ___ (is/are) kept in the drawer. (e) My trousers ___ (is/are) new.",
                    "answer": "(a) are (members act individually; 'their' signals this); (b) is (school subject); (c) have (police is plural); (d) is (the pair is the subject); (e) are (trousers is plural)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct plural of 'phenomenon'.",
                  "options": [
                    "phenomenons",
                    "phenomena",
                    "phenomenae",
                    "phenomeni"
                  ],
                  "answer": 1,
                  "explanation": "Phenomenon is a Greek-derived -on noun whose plural is phenomena, like criterion/criteria. 'Phenomenons' applies the wrong English -s ending, 'phenomenae' is an invented form, and 'phenomeni' wrongly treats it as a Latin -us noun.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct plural of 'hero'.",
                  "options": [
                    "heroes",
                    "heros",
                    "heroies",
                    "hero's"
                  ],
                  "answer": 0,
                  "explanation": "Most consonant + o nouns take -es: hero/heroes, potato/potatoes, tomato/tomatoes, mango/mangoes. 'Heros' omits the -e, 'heroies' wrongly treats it like a consonant + y noun, and 'hero's' is a singular possessive or contraction of 'hero is', not a plural.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is grammatically correct?",
                  "options": [
                    "He gave me a valuable advices.",
                    "He gave me a valuable information.",
                    "He gave me a valuable advice.",
                    "He gave me a piece of valuable advice."
                  ],
                  "answer": 3,
                  "explanation": "Advice is uncountable, so it takes no a/an and no plural -s; a piece of advice is the correct partitive form. A wrongly pluralises advice, B puts a before uncountable information, and C puts a before uncountable advice.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct plural of 'mother-in-law'.",
                  "options": [
                    "mother-in-laws",
                    "mothers-in-law",
                    "mother-in-lawes",
                    "mothers-in-laws"
                  ],
                  "answer": 1,
                  "explanation": "In a hyphenated compound noun the chief word takes the plural, so mother becomes mothers while the rest stays unchanged: mothers-in-law, like passers-by and commanders-in-chief. The other options wrongly pluralise the whole compound or the wrong element.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The plural of 'man-of-war' is:",
                  "options": [
                    "man-of-wars",
                    "man-of-war",
                    "men-of-war",
                    "men-of-wars"
                  ],
                  "answer": 2,
                  "explanation": "The compound's chief word 'man' becomes men, giving men-of-war. 'Man-of-wars' and 'men-of-wars' wrongly add -s to the last element, and the unchanged form 'man-of-war' is singular only.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A pair of scissors ___ kept on the table.",
                  "options": [
                    "are",
                    "were",
                    "have been",
                    "is"
                  ],
                  "answer": 3,
                  "explanation": "When 'a pair of' precedes a plural-form noun, the head of the subject is 'pair' (singular), so the verb is singular: is kept. 'Are' and 'were' would agree with scissors alone; 'have been' is plural and would need the singular 'has been' with 'a pair'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name the four genders with one example each, and give the feminine of: bull, gander, monk, nephew, hero, wizard.",
                  "answer": "Masculine (man), feminine (woman), common (child, teacher), neuter (table, book); feminine forms: cow, goose, nun, niece, heroine, witch."
                },
                {
                  "prompt": "Give the plurals of: analysis, criterion, medium, index, radius, leaf, roof, sheep, handful, mother-in-law, passer-by, court-martial.",
                  "answer": "analyses, criteria, media, indices/indexes, radii, leaves, roofs, sheep, handfuls, mothers-in-law, passers-by, courts-martial."
                },
                {
                  "prompt": "Correct the errors: (a) The news are shocking. (b) Mathematics are my favourite subject. (c) I need some furnitures. (d) The police is investigating the case.",
                  "answer": "(a) The news is shocking. (b) Mathematics is my favourite subject. (c) I need some furniture. (d) The police are investigating the case."
                }
              ]
            },
            {
              "id": "en-grammar-pronoun-01",
              "title": "Pronoun: case, agreement and reference",
              "band": "P1",
              "priorityRank": 53,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Pronoun items test case (I/me, who/whom), agreement with antecedents and clear reference. Checking the slot each pronoun fills and applying antecedent rules removes most confusion between look-alike options.",
              "clusters": [
                {
                  "title": "Personal pronoun case: subject, object and comparison",
                  "minutes": 3,
                  "points": [
                    "Subject pronouns (I, we, you, he, she, it, they, who) act as subjects and, formally, after be (It is I who am responsible). Object pronouns (me, us, you, him, her, it, them, whom) act as objects of verbs, prepositions and infinitives: She praised him; between you and me.",
                    "With compound subjects and objects, drop the other noun to test the case: 'He and I are going' reduces to 'I am going', but 'Between you and I' reduces to 'Between I', so use between you and me. Likewise say The teacher praised Rina and me and Let him and me go.",
                    "Use object pronouns after prepositions: between you and me, with him and her, to us, except me, according to her. But and except are prepositions in Everyone except me was invited and Nobody but him knew the answer.",
                    "After than or as, formal grammar uses a subject pronoun with the omitted verb supplied: He is taller than I (am); She works as hard as we (do). Meaning shifts without the verb: 'She likes him more than I' = than I like him; 'than me' = than she likes me.",
                    "Who is a subject pronoun and whom an object pronoun: Who called you?; Whom did you call?; To whom did you speak? With 'do you think', decide by the role inside the clause: Who do you think will win? (subject of will win) versus Whom do you think he will invite? (object of invite)."
                  ],
                  "check": {
                    "prompt": "Fill in: (a) Between you and ___ (I/me), the plan is risky. (b) He is older than ___ (I/me) (formal grammar). (c) ___ (Who/Whom) did you invite? (d) ___ (Who/Whom) called you?",
                    "answer": "(a) me (object of the preposition between); (b) I (am ...); (c) Whom (object of invite); (d) Who (subject of called)."
                  }
                },
                {
                  "title": "Possessives, reflexives and reciprocal pronouns",
                  "minutes": 3,
                  "points": [
                    "Possessive determiners stand before a noun (my, our, your, his, her, its, their + noun: my book); possessive pronouns stand alone (mine, ours, yours, his, hers, its, theirs: The book is mine), and none takes an apostrophe. Trap: it's = it is/has, whose = possessive, while its shows possession and who's = who is/has.",
                    "Reflexives (myself, yourself, himself, herself, itself, ourselves, yourselves, themselves) are used when subject and object are the same person (He hurt himself), after verbs requiring a reflexive object (avail yourself of the chance, absent himself from the meeting, enjoy oneself) and for emphasis (I myself saw it).",
                    "Do not use reflexives in ordinary subject or object slots: say Rahim and I went, not 'Myself and Rahim went', and The teacher praised me, not 'praised myself'. 'We met at the station' already has reciprocal meaning, and 'I feel tired' takes no myself.",
                    "Reciprocals express mutual action: each other for two (Rahim and Karim helped each other) and one another for more than two (The five brothers quarrelled with one another). Modern usage often allows both, but traditional grammar items keep the two-versus-more-than-two distinction; the possessive is each other's.",
                    "The indefinite one keeps one's consistently: One must do one's duty. Use one/ones for countable substitutes (I like the red one) and that/those for uncountables or situations (The weather here is warmer than that of Dhaka). Formal English uses a possessive with gerunds: Excuse my being late."
                  ],
                  "check": {
                    "prompt": "Fill in: (a) ___ (Whose/Who's) coming to the meeting? (b) ___ (Whose/Who's) umbrella is this? (c) The cat cleaned ___ (its/it's) paws. (d) Rahim and Karim helped ___ (each other/one another) in the exam.",
                    "answer": "(a) Who's (= who is); (b) Whose (possessive); (c) its (no apostrophe); (d) each other (traditional rule for two people)."
                  }
                },
                {
                  "title": "Agreement with antecedents: indefinite, compound and collective subjects",
                  "minutes": 3,
                  "points": [
                    "Each, either, neither, everyone, everybody, someone, somebody, anyone, anybody, no one, nobody, nothing, everything and something are singular: Each of the girls has her book; Everyone must do his duty; Neither of the two boys was present. Informal 'everyone ... their' is common, but formal exam grammar expects singular his/her.",
                    "In 'one of the + plural noun + who/that', the verb is plural because who refers to the plural noun: He is one of the boys who are always late. With 'the only one of', the sense is singular: He is the only one of the boys who is always late.",
                    "With either ... or and neither ... nor, the verb agrees with the nearer subject: Either the teacher or the students were present; Neither the students nor the teacher was present. One combined idea joined by and stays singular: Bread and butter is my breakfast; The poet and philosopher is dead (one person).",
                    "As well as, along with, together with, accompanied by, including, besides, in addition to and no less than do not change the real subject: The teacher, along with his students, was present; The students, as well as the teacher, were present; The captain, accompanied by his players, has arrived.",
                    "Collective nouns take a singular verb and pronoun as one unit (The committee has issued its report) and a plural verb and pronoun when members act individually (The jury were divided in their opinions). With fractions and quantifiers the verb follows the noun after of: Most of the water is polluted; None of the money was spent."
                  ],
                  "check": {
                    "prompt": "Supply the correct verb: (a) Neither of the answers ___ (is/are) correct. (b) He is one of the students who ___ (is/are) always punctual. (c) The teacher, together with the students, ___ (was/were) present. (d) The jury ___ (was/were) divided in their opinions.",
                    "answer": "(a) is; (b) are (who = students, plural); (c) was (the subject is teacher); (d) were (the members were divided)."
                  }
                },
                {
                  "title": "Reference, relative pronouns and redundancy",
                  "minutes": 3,
                  "points": [
                    "A pronoun should refer clearly to one antecedent and agree with it in number, person and gender. 'When Rina met Maya, she told her the good news' is ambiguous; rewrite with names: 'When Rina met Maya, Rina told Maya the good news.'",
                    "Who = people as subject (The man who came); whom = people as object (The man whom I met); whose = possession (The boy whose bike was stolen); which = things and animals; that = people or things only in defining clauses. Trap: which is never used for people, and whose is not who's.",
                    "Defining clauses identify the noun, take no commas and allow that (The book that/which I bought is expensive); the object pronoun may be omitted (The book I bought is new), but the subject pronoun may not. Non-defining clauses take commas and use who/which, never that: My father, who is a doctor, lives in Dhaka.",
                    "Which can refer to a whole preceding clause in a non-defining clause: He passed the exam, which surprised everyone. What means 'the thing that': I know what he wants; All that glitters is not gold (not 'All what glitters'). Trap: no resumptive pronoun after a relative object: 'The book which I bought it is new' is wrong.",
                    "Another = one more (another book); other + plural noun (other books); the other = the second of two (the other pen is red); others = other people or things (Some stayed; others left). Avoid double subjects such as 'My father he is a teacher' or 'The girl she came late'."
                  ],
                  "check": {
                    "prompt": "Correct the errors: (a) The book which I read it was good. (b) My friend he is a doctor. (c) Rina told Maya that she had passed. (d) This is the boy which won the prize.",
                    "answer": "(a) The book which I read was good. (b) My friend is a doctor. (c) Rina told Maya that Maya had passed. (d) This is the boy who won the prize."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "Between you and I, this plan will not work.",
                    "The teacher gave the prizes to he and she.",
                    "He and I have finished the project.",
                    "Whom is knocking at the door?"
                  ],
                  "answer": 2,
                  "explanation": "In C, 'He and I' is the compound subject of 'have finished', so subject pronouns are correct. A uses I after between (between you and me); B uses subject pronouns after to (to him and her); D uses whom as subject of is knocking (who is knocking).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "To ___ did you speak yesterday?",
                  "options": [
                    "Whom",
                    "Who",
                    "Whose",
                    "Who's"
                  ],
                  "answer": 0,
                  "explanation": "After the preposition to we need the object pronoun whom. Who is the subject form; whose is possessive and needs a following noun or independent possessive sense; who's is the contraction of who is or who has.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Neither Rahim nor his brothers ___ present at the meeting.",
                  "options": [
                    "was",
                    "is",
                    "were",
                    "has been"
                  ],
                  "answer": 2,
                  "explanation": "With neither ... nor the verb agrees with the nearer subject. 'His brothers' is plural, so 'were' is correct. The singular forms fit only when the nearer subject is singular, as in 'Neither his brothers nor Rahim was present'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He is one of the students who ___ very hard.",
                  "options": [
                    "works",
                    "work",
                    "is working",
                    "has worked"
                  ],
                  "answer": 1,
                  "explanation": "Who refers to plural 'students', not to 'one', so plural 'work' is correct. 'Works', 'is working' and 'has worked' are singular and fit only with 'the only one of the students who works ...'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "Each of the girls have brought her book.",
                    "Everyone must do his or her duty.",
                    "Myself and my brother went to the market.",
                    "The dog wagged it's tail happily."
                  ],
                  "answer": 1,
                  "explanation": "Everyone is singular and takes a singular verb and pronoun, so B is correct. A uses 'have' with singular 'each'; C uses a reflexive as subject (say My brother and I went); D uses it's (= it is/has) for the possessive its.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The teacher, along with his students, ___ the experiment in the laboratory.",
                  "options": [
                    "are performing",
                    "were performing",
                    "have performed",
                    "is performing"
                  ],
                  "answer": 3,
                  "explanation": "'Along with his students' does not change the subject; the verb agrees with the singular 'teacher', giving 'is performing'. 'Are performing', 'were performing' and 'have performed' wrongly agree with the plural 'students'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "List subject, object and possessive pronouns, then fill in: (a) Between you and ___ (I/me), he is wrong. (b) She is taller than ___ (I/me). (c) Let ___ (he/him) and ___ (I/me) go.",
                  "answer": "Subject: I, we, you, he, she, it, they, who; object: me, us, you, him, her, it, them, whom; possessive: my/mine, our/ours, your/yours, his, her/hers, its, their/theirs. (a) me; (b) I; (c) him, me."
                },
                {
                  "prompt": "Explain who, whom, whose and who's with one example each.",
                  "answer": "Who = subject (Who called you?); whom = object, after a preposition or verb (To whom did you speak?); whose = possessive (Whose bag is this?); who's = who is or who has (Who's coming tonight?)."
                },
                {
                  "prompt": "Correct the errors: (a) Each of the boys have his book. (b) He is the only one of the players who play well. (c) The students, as well as the teacher, was absent. (d) I don't mind him coming late (formal).",
                  "answer": "(a) has; (b) who plays well; (c) were absent; (d) I don't mind his coming late."
                }
              ]
            },
            {
              "id": "en-grammar-verb-01",
              "title": "Finite verbs: transitive and intransitive use",
              "band": "P1",
              "priorityRank": 54,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Finite and non-finite forms, transitive-intransitive valency, confusable verb pairs and voice/mood patterns form the core of English verb questions. Sorting each item by verb type and required form turns correction tasks into rule checks.",
              "clusters": [
                {
                  "title": "Finite and non-finite verbs; auxiliaries and agreement anchors",
                  "minutes": 3,
                  "points": [
                    "A finite verb shows tense, person, number and mood and agrees with its subject (She writes; They wrote); every sentence needs one. Non-finite forms lack such agreement: infinitives (to write), gerunds (writing), present participles (writing) and past participles (written).",
                    "Auxiliaries are be, have, do and modals (can, could, may, might, shall, should, will, would, must, ought to, used to, dare, need). In 'He can swim', can is finite and swim is a bare infinitive; in 'She has finished', has is finite and finished is a past participle.",
                    "Agreement anchors: each/every/either/neither + singular noun takes a singular verb; either ... or / neither ... nor agrees with the nearer subject (Neither the teacher nor the students were present); as well as, along with and accompanied by leave the first subject in control (The captain, along with his players, was present).",
                    "Also plural: 'the + adjective' (The poor are helpless), police, cattle, people. Singular: news, mathematics, physics, economics, politics (the subject), measles, mumps, athletics, innings, and amounts treated as one unit (Twenty years is a long time).",
                    "The bare infinitive follows modals (He can sing), had better, would rather, and make, let, see, hear, watch, feel, notice + object in the active voice (He made me laugh; Let him go; I saw her enter). Trap: 'He can sings', 'He made me to laugh' and 'I saw him to enter' are wrong."
                  ],
                  "check": {
                    "prompt": "Correct the errors and name the finite verb: (a) He can sings well. (b) I saw him to enter. (c) He had better to consult a doctor. (d) She was made laugh.",
                    "answer": "(a) He can sing (finite: can). (b) I saw him enter (saw). (c) He had better consult a doctor (had). (d) She was made to laugh (was)."
                  }
                },
                {
                  "title": "Transitive and intransitive verbs; object patterns",
                  "minutes": 3,
                  "points": [
                    "A transitive verb takes a direct object and usually forms the passive (She wrote a letter -> A letter was written). An intransitive verb takes no direct object and normally has no passive (He sleeps). Some verbs are both: The door opened / She opened the door.",
                    "Meaning shifts: The bell rang / She rang the bell; He runs fast / He runs a shop; She grows roses / The child grows quickly; He flew a kite / The bird flew. The transitive use answers 'what?' or 'whom?'.",
                    "Ditransitive pattern (verb + indirect object + direct object): She gave me a book. The indirect object can be rephrased with to or for: She gave a book to me; She bought me a pen -> She bought a pen for me. Verbs: give, send, offer, show, tell, teach, buy, make, throw.",
                    "Complex transitive pattern (verb + object + object complement): They elected him captain; We painted the wall red; The jury found him guilty. The complement describes or renames the object, not the subject. Compare 'The soup smells good' (subject complement) with 'We consider the soup good' (object complement).",
                    "Linking verbs join the subject to a complement: be, become, seem, appear, remain, look, feel, smell, taste, sound, grow, turn, prove. The complement is an adjective or noun, not an adverb: The soup smells good; She feels tired. Compare She looked at the painting (action) with She looked happy (linking)."
                  ],
                  "check": {
                    "prompt": "State transitive or intransitive and name any object: (a) She rang the bell. (b) The bell rang. (c) He runs a shop. (d) The child grows quickly. (e) They elected him captain. (f) The soup smells good.",
                    "answer": "(a) transitive, object 'the bell'; (b) intransitive; (c) transitive, object 'a shop'; (d) intransitive (linking); (e) complex transitive, object 'him'; (f) linking verb, 'good' is a subject complement."
                  }
                },
                {
                  "title": "Confusable verb pairs and principal parts",
                  "minutes": 3,
                  "points": [
                    "lie (recline; intransitive) - lay - lain - lying: He lay on the bed; The book was lying on the table. lay (put; transitive) - laid - laid - laying: She laid the book on the table. Trap: The book is lying, not laying; lie (tell an untruth) is regular: He lied - has lied.",
                    "rise (go up) - rose - risen: The sun rose at six; Prices have risen. raise (lift; transitive) - raised - raised: He raised his hand. sit - sat - sat; set - set - set: She set the vase on the table; The sun sets in the west (intransitive).",
                    "fall (go down; intransitive) - fell - fallen: He fell down. fell (cut down; transitive) - felled - felled: The woodcutter felled the tree. Trap: 'fell' is both the past of fall and the base of transitive fell, so 'The woodcutter fell the tree' is wrong for past time.",
                    "Hang - hung - hung (suspend: The picture hung on the wall) differs from hang - hanged - hanged (execute: The murderer was hanged). Bear - bore - borne (carry, endure, give birth): She has borne three children. Born appears only in the birth passive: He was born in Dhaka.",
                    "Other pairs: find - found - found (discover) versus found - founded - founded (establish); shine - shone - shone (emit light) versus shine - shined - shined (polish); arise - arose - arisen; bid - bid - bid (auction) versus bid - bade - bidden (command). Irregulars: read - read - read; lead - led - led; pay - paid - paid; teach - taught - taught; buy - bought - bought."
                  ],
                  "check": {
                    "prompt": "Fill in: (a) The hen ___ (lay) an egg yesterday. (b) He ___ (lie) on the bed yesterday afternoon. (c) The sun ___ (rise) at six yesterday. (d) The woodcutter ___ (fell) the tree. (e) The murderer was ___ (hang) at dawn.",
                    "answer": "(a) laid; (b) lay; (c) rose; (d) felled; (e) hanged."
                  }
                },
                {
                  "title": "Voice, mood, inversion and tricky verb patterns",
                  "minutes": 3,
                  "points": [
                    "Only transitive verbs form the passive: She wrote a letter -> A letter was written. Ditransitives allow two passives (I was given a book / A book was given to me), and complex transitives keep the complement (He was elected captain). Intransitives have no passive: 'He was slept' is wrong.",
                    "Make, see, hear, watch, feel and notice take a bare infinitive in the active (He made me do it) but restore to in the passive (He was made to do it). Let keeps the bare infinitive in the passive (He was let go). Causative: I had my hair cut.",
                    "Subjunctive: If I were you, I would not go. After demand, suggestion and necessity, use (should) + base form: The doctor insisted that she (should) stay in bed. After 'It is high time' use the past: It is high time you changed your habit.",
                    "Conditionals: Type 1: If it rains, we shall stay at home. Type 2: If I had time, I would help you. Type 3: If I had known, I would have come. Inversion drops if: Had I known, I would have come; Were I you, I would not go. Trap: 'If I would have known' is wrong.",
                    "Inversion follows negative adverbials: Never have I seen such a sight; Hardly had he left when the phone rang; No sooner had he arrived than he was called in. Pairs: no sooner ... than, hardly ... when. Tags take opposite polarity: He is a doctor, isn't he?; Let's go, shall we?; Nobody phoned, did they?"
                  ],
                  "check": {
                    "prompt": "Correct the errors: (a) He was made do it. (b) If I was you, I would not go. (c) Hardly he had left when the phone rang. (d) Let's go, will we? (e) Work hard lest you should not fail.",
                    "answer": "(a) He was made to do it. (b) If I were you, I would not go. (c) Hardly had he left when the phone rang. (d) Let's go, shall we? (e) Work hard lest you should fail (no not after lest)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the sentence in which the verb is used intransitively.",
                  "options": [
                    "She laid the book on the table.",
                    "The baby slept peacefully.",
                    "He raised his hand.",
                    "They elected him captain."
                  ],
                  "answer": 1,
                  "explanation": "In B, slept takes no direct object and cannot be passive, so it is intransitive. A takes the object 'the book', C takes 'his hand', and D takes 'him' plus the complement 'captain' (complex transitive).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The murderer was ___ at dawn.",
                  "options": [
                    "hanged",
                    "hung",
                    "hang",
                    "hanging"
                  ],
                  "answer": 0,
                  "explanation": "For execution the paradigm is hang-hanged-hanged, so 'was hanged' is correct. Hung belongs to hang-hung-hung for suspending objects (The picture was hung on the wall); hang and hanging do not fit 'was + past participle'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The sun ___ in the east and ___ in the west.",
                  "options": [
                    "rises, sets",
                    "raises, sets",
                    "rises, sits",
                    "raises, sits"
                  ],
                  "answer": 0,
                  "explanation": "Rise (rise-rose-risen) is intransitive and means 'go up', so 'rises' fits the sun; set is intransitive for the sun's going down. Raise is transitive and needs an object, and sit means 'take a seat'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "The woodcutter fall the tree yesterday.",
                    "The woodcutter fell the tree yesterday.",
                    "The woodcutter felled the tree yesterday.",
                    "The woodcutter was fell the tree yesterday."
                  ],
                  "answer": 2,
                  "explanation": "The transitive verb fell is fell-felled-felled, so 'felled' is correct for past time. 'Fall' is present; 'fell' in B is past of fall; D uses 'fell' instead of 'felled' and keeps an object after a passive verb.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She had her hair ___ yesterday.",
                  "options": [
                    "to cut",
                    "cutting",
                    "cutted",
                    "cut"
                  ],
                  "answer": 3,
                  "explanation": "The causative 'have + object + past participle' gives 'had her hair cut' (someone else cut it). 'To cut' and 'cutting' do not fit this pattern, and 'cutted' is not a word: cut-cut-cut is unchanged.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "It is high time you ___ your bad habits.",
                  "options": [
                    "change",
                    "changed",
                    "will change",
                    "have changed"
                  ],
                  "answer": 1,
                  "explanation": "After 'It is high time' English uses the past tense with present meaning (or 'for you to change'), so 'changed' is correct. The present, future and present perfect forms do not follow this fixed pattern.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Define finite and non-finite verbs with one example each, and name the main non-finite forms.",
                  "answer": "A finite verb shows tense, person, number and mood and agrees with its subject (She writes; He can swim). A non-finite verb shows no such agreement (to write, writing, written). Forms: infinitive, gerund and participle."
                },
                {
                  "prompt": "Give the principal parts (present - past - past participle) of: lie (recline), lay (put), lie (tell an untruth), rise, raise, sit, set, fall, fell, hang (suspend), hang (execute), bear, found (establish).",
                  "answer": "lie-lay-lain; lay-laid-laid; lie-lied-lied; rise-rose-risen; raise-raised-raised; sit-sat-sat; set-set-set; fall-fell-fallen; fell-felled-felled; hang-hung-hung; hang-hanged-hanged; bear-bore-borne; found-founded-founded."
                },
                {
                  "prompt": "Correct the errors: (a) He discussed about the matter. (b) She married with a doctor. (c) The teacher explained us the lesson. (d) He was made apologize.",
                  "answer": "(a) He discussed the matter. (b) She married a doctor. (c) The teacher explained the lesson to us. (d) He was made to apologize."
                }
              ]
            },
            {
              "id": "en-grammar-verb-02",
              "title": "Non-finites: participles, infinitives and gerunds",
              "band": "P0",
              "priorityRank": 4,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Non-finite verbs cover gerunds, infinitives and participles, and their choice follows fixed verb, preposition and adjective patterns. Grouping those patterns by trigger word and meaning contrast resolves both fill-in items and participle-correction questions.",
              "clusters": [
                {
                  "title": "Gerunds: forms, triggers and meaning contrasts",
                  "minutes": 3,
                  "points": [
                    "A gerund is the -ing form used as a noun: subject (Reading is fun), object of a verb (I enjoy reading) or object of a preposition (good at painting). Formal English uses a possessive before it: His smoking annoyed everyone; Excuse my being late.",
                    "Use a gerund after prepositions, including the to in look forward to, be used to, object to, addicted to and in addition to: I look forward to hearing from you; She is used to working late; He objected to being treated like a child.",
                    "Verbs taking a gerund only: enjoy, avoid, mind, finish, suggest, recommend, consider, admit, deny, postpone, practise, risk, miss, give up, put off, can't help, can't stand, appreciate. Frames: be worth seeing, be busy cooking, it is no use crying, there is no point in arguing, cannot help laughing.",
                    "Stop + gerund = cease (He stopped smoking = quit); stop + infinitive = pause in order to (He stopped to smoke). Remember/forget + gerund = past action (I remember meeting him); + infinitive = required task (Remember to post the letter). Regret + gerund = sorry about the past; + infinitive = sorry to announce (I regret to inform you).",
                    "Go on + gerund = continue; + infinitive = move to a new activity. Try + gerund = experiment (Try restarting the computer); + infinitive = make an effort (He tried to lift the box). Mean + gerund = involve; + infinitive = intend. Need + gerund is passive (The window needs cleaning = needs to be cleaned)."
                  ],
                  "check": {
                    "prompt": "Complete: (a) I look forward to ___ (hear) from you. (b) She is used to ___ (work) late. (c) He stopped ___ (smoke) last year. (d) On the way home he stopped ___ (buy) some fruit. (e) I remember ___ (lock) the door before leaving.",
                    "answer": "(a) hearing; (b) working (accustomed to); (c) smoking (quit); (d) to buy (purpose); (e) locking (past action)."
                  }
                },
                {
                  "title": "Infinitives: forms, trigger verbs and bare infinitive",
                  "minutes": 3,
                  "points": [
                    "The to-infinitive acts as a noun (To err is human) and follows adjectives (eager to learn, easy to read). Patterns: in order to, too + adjective + to (too weak to walk), adjective + enough + to (strong enough to lift it), only to for surprising results (He went only to find the train gone).",
                    "Verbs followed by a to-infinitive: decide, hope, promise, agree, refuse, fail, manage, plan, expect, intend, want, wish, learn, afford, choose, pretend, offer, seem, appear, tend, would like/love/prefer. Examples: She decided to resign; They refused to pay; She managed to finish the work.",
                    "Verb + object + to-infinitive: advise, allow, ask, encourage, expect, forbid, force, get, invite, order, permit, persuade, remind, teach, tell, warn. She advised us to work harder; He reminded me to post the letter. Trap: say She suggested taking a taxi or She suggested that we take a taxi, not 'suggested me to take'.",
                    "Bare infinitive: after modals, had better (You had better see a doctor), would rather, why not (Why not join us?), and make, let, see, hear, watch, feel, notice + object in the active voice (He made me laugh; Let him go; I saw her enter). Help allows both: He helped me (to) clean.",
                    "In the passive, to returns after make, see, hear, watch, feel and notice: He was made to apologize; She was seen to enter. Let keeps the bare infinitive: He was let go. Other forms: perfect (He seems to have forgotten us), passive (This letter is to be typed), negative (He promised not to be late)."
                  ],
                  "check": {
                    "prompt": "Complete: (a) He made me ___ (wait) for an hour. (b) She was made ___ (wait) outside. (c) He seems ___ (forget) our address. (d) The teacher suggested ___ (take) a taxi. (e) She advised us ___ (take) a taxi.",
                    "answer": "(a) wait (make + object); (b) to wait (passive); (c) to have forgotten (earlier action); (d) taking (suggest + gerund); (e) to take (advise + object + to-infinitive)."
                  }
                },
                {
                  "title": "Participles: present, past, perfect, dangling and absolute",
                  "minutes": 3,
                  "points": [
                    "The present participle (-ing) is active or ongoing (a barking dog, the rising sun); the past participle (-ed/-en) is passive or completed (a broken chair, the fallen leaves). Having + past participle shows an earlier action. Participles replace relative clauses: The man standing at the gate is my uncle.",
                    "Participial adjectives: -ing describes the cause of a feeling, -ed the person experiencing it: a tiring journey / tired travellers; an interesting book / interested readers; a frightening noise / a frightened child. Trap: The students were bored, not 'boring'.",
                    "Dangling participle rule: the participle's subject must be the main clause subject. Wrong: Walking along the road, a snake bit him -> Right: Walking along the road, he was bitten by a snake. Wrong: Having finished the work, the lights were switched off -> Right: Having finished the work, he switched them off.",
                    "Accepted sentence adverbs need no reference to the main subject: generally/strictly/roughly speaking, judging by/from, considering, taking everything into consideration. Examples: Generally speaking, the rule holds true; Judging from his face, he is ill. Do not treat these fixed phrases as dangling participles.",
                    "Absolute construction: the participle has its own subject (Weather permitting, we shall play; The sun having set, we returned home). Perception/causative patterns: I saw him crossing the road (in progress) versus I saw him cross the road (complete); I had my car repaired; She could not make herself heard."
                  ],
                  "check": {
                    "prompt": "Correct or complete: (a) Walking along the road, a snake bit him. (b) Having finished the work, the lights were switched off. (c) The film was very bored. (d) Weather ___ (permit), we shall play. (e) The boy ___ (injure) in the accident was taken to hospital.",
                    "answer": "(a) Walking along the road, he was bitten by a snake. (b) Having finished the work, he switched off the lights. (c) The film was very boring. (d) permitting. (e) injured."
                  }
                },
                {
                  "title": "Fixed non-finite patterns and combined traps",
                  "minutes": 3,
                  "points": [
                    "Verb + gerund: enjoy, avoid, mind, finish, suggest, recommend, practise, miss, give up, put off, can't help, can't stand. Verb + infinitive: decide, hope, promise, agree, refuse, fail, manage, plan, expect, intend, want, wish, learn, afford, choose, pretend, offer, seem, appear, tend. Both with little change: begin, start, continue, like, love, hate, prefer.",
                    "Prefer + gerund + to + gerund (I prefer reading to watching TV); prefer + to-infinitive + rather than + bare infinitive (I prefer to read rather than watch TV); would rather + bare infinitive + than + bare infinitive (I would rather read than watch); had better + bare infinitive. Trap: 'I prefer reading than watching TV' is wrong.",
                    "Fixed frames: cannot help + gerund (I cannot help laughing) versus cannot but + bare infinitive (I cannot but laugh); it is no use/no good + gerund; there is no point in + gerund; worth + gerund (The book is worth reading); be busy + gerund; prevent/stop somebody from + gerund; insist on + gerund.",
                    "Question frames: Would you mind + gerund? (Would you mind opening the window?); How about + gerund? (How about going for a walk?); Why not + bare infinitive? (Why not join us?); It is high time + past (It is high time we went). Trap: 'Would you mind to open' is wrong.",
                    "Combined traps: say needs cleaning or needs to be cleaned, not 'needs to clean'; is used to getting up early (accustomed), but used to get up early (past habit); denied taking/having taken the money, not 'denied to take'; suggested waiting or suggested that I wait, not 'suggested me to wait'."
                  ],
                  "check": {
                    "prompt": "Complete or correct: (a) It is no use ___ (cry) over spilt milk. (b) You had better ___ (consult) a doctor. (c) I prefer reading to ___ (watch) TV. (d) The grass needs ___ (cut). (e) Would you mind ___ (open) the door?",
                    "answer": "(a) crying; (b) consult; (c) watching (prefer + gerund + to + gerund); (d) cutting (passive meaning); (e) opening."
                  }
                }
              ],
              "drill": [
                {
                  "q": "I am looking forward to ___ you at the ceremony.",
                  "options": [
                    "see",
                    "seeing",
                    "saw",
                    "be seen"
                  ],
                  "answer": 1,
                  "explanation": "In 'look forward to', to is a preposition, so the gerund seeing is correct. 'See' wrongly treats to as an infinitive marker; 'saw' is a finite past form; 'be seen' is a passive bare infinitive.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She is not used to ___ up early.",
                  "options": [
                    "get",
                    "got",
                    "getting",
                    "to get"
                  ],
                  "answer": 2,
                  "explanation": "Be used to means 'accustomed to'; to is a preposition, so getting is correct. 'Get' is a bare infinitive, 'got' a past form, and 'to get' repeats the infinitive marker.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The teacher made the students ___ the poem twice.",
                  "options": [
                    "to read",
                    "reading",
                    "reads",
                    "read"
                  ],
                  "answer": 3,
                  "explanation": "After make + object in the active voice, use the bare infinitive: made the students read. 'To read' fits only the passive (were made to read); 'reading' and 'reads' do not fit the pattern.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is grammatically correct?",
                  "options": [
                    "Having finished the work, the lights were switched off.",
                    "Walking in the garden, a snake bit him.",
                    "Having finished the work, he switched off the lights.",
                    "Being tired, the work was stopped."
                  ],
                  "answer": 2,
                  "explanation": "A participle must share its subject with the main clause. In C, 'he' finished the work and switched off the lights. In A the lights cannot finish work, in B the snake was not walking, and in D the work cannot be tired.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "It is no use ___ to persuade him; he has already decided.",
                  "options": [
                    "trying",
                    "to try",
                    "try",
                    "tried"
                  ],
                  "answer": 0,
                  "explanation": "The fixed frame 'It is no use' takes a gerund, so 'trying' is correct. 'To try' does not fit this frame, 'try' is a bare infinitive needing a subject, and 'tried' is a past form.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The grass needs ___.",
                  "options": [
                    "cut",
                    "to cut",
                    "being cut",
                    "cutting"
                  ],
                  "answer": 3,
                  "explanation": "Need + gerund has passive sense: the grass needs cutting means it needs to be cut. 'Cut' and 'to cut' would make the grass the agent that cuts; 'being cut' is not used in this pattern.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Complete: (a) I look forward to ___ (hear) from you. (b) She is used to ___ (work) late. (c) He stopped ___ (smoke) five years ago. (d) On the way home, he stopped ___ (buy) some bread.",
                  "answer": "(a) hearing; (b) working; (c) smoking (give up the habit); (d) to buy (pause in order to buy)."
                },
                {
                  "prompt": "Explain the difference: (a) I remember locking / I remembered to lock. (b) He tried opening / He tried to open. (c) I regret saying / I regret to say.",
                  "answer": "(a) Remember + gerund = recall a past action; + infinitive = remember a required task. (b) Try + gerund = experiment; + infinitive = make an effort. (c) Regret + gerund = sorry about the past; + infinitive = sorry to announce now."
                },
                {
                  "prompt": "Correct: (a) Walking along the road, a snake bit him. (b) The teacher advised us taking a taxi. (c) He suggested me to wait. (d) She is used to get up early.",
                  "answer": "(a) Walking along the road, he was bitten by a snake. (b) The teacher advised us to take a taxi. (c) He suggested waiting / suggested that I wait. (d) She is used to getting up early."
                }
              ]
            },
            {
              "id": "en-grammar-verb-03",
              "title": "Linking verbs and phrasal verbs",
              "band": "P1",
              "priorityRank": 55,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Linking verbs decide between an adjective and an adverb after the verb, while phrasal verbs test meaning and pronoun position. This card pairs both rule sets with the traps behind error-correction and fill-in options.",
              "clusters": [
                {
                  "title": "Linking verbs: adjective complements",
                  "minutes": 3,
                  "points": [
                    "A linking verb joins the subject to a complement describing or renaming it and shows no action: be, become, seem, appear, remain, prove, grow, turn, look, feel, smell, taste, sound. The complement is an adjective or noun, never an adverb: “The soup smells good”, not “smells well”.",
                    "Test by replacing the verb with be. “She looked happy” (= seemed happy) is linking and takes the adjective happy; “She looked at the painting” is an action verb with at + object. Compare “He tasted the soup” with “The soup tastes salty”.",
                    "The same verb can work both ways. Linking: “The music sounds loud”; “The cloth feels soft”. Action: “He spoke loudly”; “She gently felt the cloth”. After a linking verb the word describes the subject; after an action verb an -ly adverb describes how the action is done.",
                    "Become, get, grow, turn and go take an adjective naming the new state: “He became angry”; “The leaves turned yellow”; “The milk went sour”. Go signals a negative change: go bad, go blind, go mad, go wrong.",
                    "“Well” is an adverb (“She sings well”) and an adjective only of health (“She is not well”). Quality needs “good”: “The soup tastes good”, not “tastes well”. “I feel well” and “I feel good” are both accepted."
                  ],
                  "check": {
                    "prompt": "Fill in with adjective or adverb: The roses smell ___ (sweet/sweetly). She smelled them ___ (careful/carefully). The milk turned ___ (sour/sourly). The music sounds ___ (loud/loudly).",
                    "answer": "sweet, carefully, sour, loud. Smell, turn and sound are linking verbs taking adjectives; smelled is an action verb taking the adverb carefully."
                  }
                },
                {
                  "title": "Linking constructions: noun complements and like",
                  "minutes": 3,
                  "points": [
                    "Linking verbs also take noun complements: “She became a doctor”; “He remained a loyal friend”. Do not add as after become (“became a doctor”, not “became as a doctor”). Use as for roles and jobs: “He works as a teacher”.",
                    "Seem and appear take an adjective, a noun or to be: “She seems tired”; “She seems (to be) a reliable worker”. “She seems tiredly” is wrong because the word describes her, not the seeming.",
                    "Be takes an adverb only when the complement answers where or when: “She is upstairs”; “The class is over”. A word describing the subject is still an adjective: “She is happy”, not “She is happily”.",
                    "In “There is/are ...” the verb agrees with the following subject: “There is a book”; “There are two books”; “There are many reasons”. Keep and make take object + adjective: “Keep the door open”; “The news made him happy”.",
                    "Use like + noun when a linking verb compares: “He looks like his father”; “It smells like rain”. Without like it states a quality: “He looks tired”. Feel like + noun or gerund means want: “I feel like going out”."
                  ],
                  "check": {
                    "prompt": "Fill in: The rumour sounds ___ thunder. (like/as) He works ___ a cashier. (like/as) The fish went ___ overnight. (bad/badly) The plan seems ___ (sensible/sensibly).",
                    "answer": "like; as; bad (go + adjective for a negative change); sensible (adjective after linking seems)."
                  }
                },
                {
                  "title": "Phrasal verbs: meaning, types and pronoun position",
                  "minutes": 3,
                  "points": [
                    "A phrasal verb is a verb plus a particle (up, out, off, down, away, back, over, on, in) with a meaning beyond the two words: give up = quit; give in = surrender; put off = postpone; call off = cancel; break down = stop working; run out of = exhaust a supply.",
                    "Three patterns: intransitive ones take no object (“The car broke down”); separable ones allow the object before or after the particle (“Turn off the fan” / “Turn the fan off”); inseparable ones keep verb and particle together (“Look after the baby”).",
                    "With separable phrasal verbs a pronoun object must sit between verb and particle: “Turn it off”; “Give them up”; “Pick it up”; “Write it down”. “Turn off it” is wrong. With a full noun both orders work: “Put on your coat” / “Put your coat on”.",
                    "Prepositional verbs (verb + preposition) are inseparable: listen to, look at, wait for, depend on, arrive at, agree with. Three-part verbs are inseparable too: put up with, look forward to, run out of, make up for, come up with. Say “look after her”.",
                    "The particle changes meaning: look up = search in a reference, look up to = respect; take after = resemble, take off = remove; put off = postpone, put out = extinguish; turn up = arrive, turn down = reject; run into = meet by chance."
                  ],
                  "check": {
                    "prompt": "Replace the words in capitals with a phrasal verb: The meeting was CANCELLED. The lift STOPPED WORKING. She RESEMBLES her mother. We must TOLERATE the noise.",
                    "answer": "was called off; broke down; takes after her mother; put up with the noise."
                  }
                },
                {
                  "title": "Phrasal verbs in context: fixed partners and traps",
                  "minutes": 3,
                  "points": [
                    "Phrasal verbs do not front their particle in questions: “What are you looking for?”, not “For what are you looking?”; “Which form do I have to fill in?”. Formal style may front a preposition (“To whom are you speaking?”), but a particle stays at the end.",
                    "Many combinations are fixed and never split: take after, look after, call on, look into, run into, come across, get over, go through, stand for. “She takes after her mother”; “I ran into an old friend”; “The committee will look into the matter”.",
                    "Do not add a preposition the verb does not need: “look after her”, not “look after to her”; “call on the manager”, not “call on to the manager”; “discuss the plan”, not “discuss about the plan”; “enter the room”, not “enter into the room”.",
                    "Watch verbs that change meaning: give up = stop doing (+ gerund: “He gave up smoking”), give away = distribute or reveal; turn out = prove to be, turn up = appear; put on = wear, put away = store, put out = extinguish, put off = postpone.",
                    "Match particles to meanings: hand in = submit; call off = cancel; call for = require; call up = telephone or summon; carry on = continue; carry out = perform; find out = discover; give in = yield; make up for = compensate for; work out = solve.",
                    "The tense ending goes on the verb, not the particle: give up → gave up → given up; put off → put off (past), putting off (double t); run out of → ran out of. Keep pronoun objects inside separable verbs: “She turned it off”."
                  ],
                  "check": {
                    "prompt": "Correct: Please turn off it. She takes her mother after. He gave up to smoke. The teacher called on to the new student.",
                    "answer": "Please turn it off. She takes after her mother. He gave up smoking. The teacher called on the new student (call on takes no extra to)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which sentence uses a linking verb correctly?",
                  "options": [
                    "The soup tastes deliciously.",
                    "The music sounds loudly.",
                    "The soup tastes delicious.",
                    "The flowers smell sweetly."
                  ],
                  "answer": 2,
                  "explanation": "Taste is a linking verb joining the soup to its adjective complement delicious. The other options attach adverbs to linking verbs (tastes deliciously, sounds loudly, smell sweetly); these verbs describe the subject, so they need adjectives: delicious, loud, sweet.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct option: The opening ceremony had to be ___ because of heavy rain.",
                  "options": [
                    "called on",
                    "called at",
                    "called up",
                    "called off"
                  ],
                  "answer": 3,
                  "explanation": "Called off means cancelled, fitting a ceremony stopped by rain. Called on means visited a person or invited someone to speak; called at means visited a place; called up means telephoned or summoned, often for military service.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The committee has promised to ___ the complaint and report back next week.",
                  "options": [
                    "look after",
                    "look into",
                    "look up",
                    "look forward to"
                  ],
                  "answer": 1,
                  "explanation": "Look into means investigate, matching a committee examining a complaint. Look after means take care of; look up means search for information in a reference; look forward to means await with pleasure, which does not fit a complaint.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence places the object pronoun correctly?",
                  "options": [
                    "I ran into him at the railway station yesterday.",
                    "I ran him into at the railway station yesterday.",
                    "I looked up it in the dictionary.",
                    "She gave up it two years ago."
                  ],
                  "answer": 0,
                  "explanation": "Run into (= meet by chance) is inseparable, so the pronoun follows the whole verb: ran into him. Look up and give up are separable, so a pronoun must sit between verb and particle: looked it up, gave it up; the last two options wrongly put it after the particle.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The noise from the construction site was so loud that the residents could not ___ it any longer.",
                  "options": [
                    "put off",
                    "put out",
                    "put on",
                    "put up with"
                  ],
                  "answer": 3,
                  "explanation": "Put up with means tolerate, which fits enduring noise. Put off means postpone; put out means extinguish a fire or light; put on means wear or switch on. Only put up with carries the idea of tolerating something unpleasant.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She was so exhausted after the journey that she did not feel like ___ anything.",
                  "options": [
                    "eat",
                    "to eat",
                    "eating",
                    "ate"
                  ],
                  "answer": 2,
                  "explanation": "In feel like (= want), like is a preposition, so it takes a noun or gerund: feel like eating. Eat and ate are bare or finite forms that cannot follow a preposition, and to eat would wrongly treat like as an infinitive marker.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Explain why “The soup smells good” is correct but “The soup smells well” is not, and contrast “She looked happy” with “She looked at the picture happily”.",
                  "answer": "Smell is a linking verb describing the soup, so it takes the adjective good; well there could only be an adverb, and is an adjective only of health (“She is not well”). Looked happy links the subject to an adjective (she seemed happy); looked at is an action verb with an object, so the adverb happily describes how she looked at the picture."
                },
                {
                  "prompt": "State the placement rule for pronoun objects with separable and inseparable phrasal verbs, and illustrate it with turn off, give up, look after and put up with.",
                  "answer": "With separable phrasal verbs a pronoun object must come between verb and particle: turn it off (not turn off it), give it up. With inseparable phrasal verbs the pronoun comes after the whole verb: look after her (not look her after), put up with it (not put up it with)."
                },
                {
                  "prompt": "Give the meaning of each phrasal verb: call off, call on, look into, run out of, take after, put up with.",
                  "answer": "Call off = cancel; call on = visit a person or invite to speak; look into = investigate; run out of = exhaust a supply of; take after = resemble a parent or relative; put up with = tolerate."
                }
              ]
            },
            {
              "id": "en-grammar-verb-04",
              "title": "Modals: form, function and deduction",
              "band": "P1",
              "priorityRank": 56,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Modal auxiliaries follow strict form rules and carry subtle differences of obligation, permission and deduction. This card pairs those forms with the must/mustn’t/needn’t and must have/should have contrasts that decide exam options.",
              "clusters": [
                {
                  "title": "Modal form rules and semi-modals",
                  "minutes": 3,
                  "points": [
                    "The core modals are can, could, may, might, shall, should, will, would and must. They take no -s in the third person (“She can swim”, not “can swims”), take a bare infinitive without to (“He must go”, not “must to go”), and form questions and negatives without do.",
                    "Modals have no -ing or -ed forms and two modals cannot stand together. Use be able to or have to instead: “She will be able to come” (not “will can come”); “He might have to leave” (not “might must leave”).",
                    "Past meaning is modal + have + past participle: “She must have missed the train”; “You should have told me”. Use the third form: “should have gone”, not “should have went”.",
                    "Negatives add not after the modal: cannot (one word), could not, must not. Ought keeps to: “You ought to apologise”; “Ought I to wait?”. Need and dare can act as modals (“He need not go”; “Dare he jump?”) or as ordinary verbs with do or to (“He doesn’t need to go”).",
                    "Had better and would rather take a bare infinitive: “You had better see a doctor”, not “had better to see”; “You had better not be late”; “I would rather walk than take a crowded bus”."
                  ],
                  "check": {
                    "prompt": "Correct the errors: She cans speak French. He must to leave now. You had better to rest. She will can come tomorrow.",
                    "answer": "She can speak French (no -s on a modal). He must leave now (bare infinitive after must). You had better rest (no to after had better). She will be able to come (no two modals)."
                  }
                },
                {
                  "title": "Ability, permission, requests and offers",
                  "minutes": 3,
                  "points": [
                    "Can marks present ability and general possibility: “She can drive”; “Smoking can cause cancer”. Could marks general past ability: “He could swim when he was five”. For one specific past achievement use was/were able to or managed to: “All the guests were able to escape”.",
                    "Couldn’t covers both general and particular past ability: “He couldn’t finish the paper”. Future and perfect ability use will be able to / have been able to: “She will be able to join us”; “He hasn’t been able to sleep”.",
                    "Permission: can (informal), may (formal), could/might (very polite): “May I come in?”; “Could I borrow your pen?”. Refusal: can’t or mustn’t. Past permission in a particular case: was/were allowed to (“We were allowed to leave early”).",
                    "Requests: Can you, Could you, Would you and Would you mind + gerund (“Would you mind opening the window?”). Polite agreement is “No, not at all”; “Yes, I would” refuses. Could and would here refer to the present.",
                    "Offers and suggestions: Shall I/we ...? (“Shall I carry your bag?”; “Shall we begin?”); Can I ...? Will expresses willingness or a spontaneous decision (“I’ll answer the phone”). Possibility: may, might, could; impossibility: can’t (“That can’t be true”)."
                  ],
                  "check": {
                    "prompt": "Fill in: ___ I use your telephone? (formal permission) Although the test was hard, she ___ finish it in time. (was able to / could) Would you mind ___ (open) the door? He ___ be at home; I saw him leave. (can’t / mustn’t)",
                    "answer": "May; was able to (specific past achievement); opening (gerund after the preposition to in mind); can’t (logical impossibility, whereas mustn’t is prohibition)."
                  }
                },
                {
                  "title": "Obligation, necessity, advice and prohibition",
                  "minutes": 3,
                  "points": [
                    "Must expresses obligation felt by the speaker: “I must finish this tonight”. Have to expresses external obligation from rules or circumstances: “We have to wear a uniform at school”. Past and future: had to / will have to (“I had to leave early yesterday”).",
                    "The negatives are opposites. Mustn’t = prohibition (“You mustn’t smoke here”); needn’t / don’t have to / don’t need to = no obligation (“You needn’t bring your own book”; “You don’t have to come”). “You mustn’t come” forbids; “You don’t have to come” leaves the choice open.",
                    "Needn’t have done = the action was done but was unnecessary (“You needn’t have bought milk”). Didn’t need to do = it was unnecessary and may not have been done. Must have done is never past obligation; the past of obligation must is had to.",
                    "Should and ought to give advice or express expectation: “You should see a doctor”; “He ought to be home by now”. Should have done = unfulfilled duty or regret (“I should have studied harder”); shouldn’t have done = an unwise past action (“You shouldn’t have shouted at her”).",
                    "Must can also express deduction: “He must be ill” = I am certain he is ill; “He has to be at the office by nine” = duty or rule. In the past, deduction is must have been (“She must have been tired”), never had to be."
                  ],
                  "check": {
                    "prompt": "Explain the difference in meaning: (a) You mustn’t leave now. (b) You don’t have to leave now. (c) You needn’t have left so early.",
                    "answer": "(a) Prohibition: you are forbidden to leave. (b) No obligation: leaving is not necessary, but you may leave if you wish. (c) Past unnecessary action: you left early, but it was not necessary."
                  }
                },
                {
                  "title": "Deduction, speculation and habit",
                  "minutes": 3,
                  "points": [
                    "Present deduction: must + bare infinitive for certainty (“The lights are on; he must be at home”). Strong negative deduction is can’t/couldn’t, never mustn’t (“He can’t be at home; I saw him leave”). May, might and could show weaker possibility (“She may be at the airport”).",
                    "Past deduction: must have + V3 = certainty (“The ground is wet; it must have rained last night”); can’t/couldn’t have + V3 = impossibility (“He can’t have finished so quickly”); may/might/could have + V3 = past possibility (“She might have taken the wrong turn”).",
                    "Should have and ought to have express unfulfilled expectation or duty (“The train should have arrived by now”; “You ought to have informed us”). Would have + V3 marks an unreal past result (“I would have called you if I had known”). Might have + V3 can carry reproach (“You might have told me”).",
                    "Should be and ought to be express reasoned expectation (“She should be here within an hour”). Will can express confident present assumption: “That will be the postman”; “This will be the room you are looking for”.",
                    "Used to marks past states and habits (“We used to live in Dhaka”); would marks repeated past actions (“We would play by the river”) but not past states. Be used to + gerund = be accustomed (“She is used to waking early”). Idioms: might as well (“We might as well walk”); can’t help + gerund (“I can’t help laughing”)."
                  ],
                  "check": {
                    "prompt": "Fill in with the correct deduction: The road was closed for three hours yesterday. There ___ an accident. (must be / must have been) She ___ be at home; the lights are off. (mustn’t / can’t)",
                    "answer": "must have been (certainty about a past event); can’t (negative deduction in the present; mustn’t would mean prohibition)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "She can sings well.",
                    "She cans sing well.",
                    "She can sing well.",
                    "She can to sing well."
                  ],
                  "answer": 2,
                  "explanation": "The correct sentence follows both form rules: a modal takes no -s and is followed by a bare infinitive, giving can sing. The first option adds -s to the main verb, the second adds -s to the modal, and the fourth puts to before the bare infinitive.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "You ___ smoke here; it is strictly forbidden by law.",
                  "options": [
                    "needn’t",
                    "don’t have to",
                    "might not",
                    "mustn’t"
                  ],
                  "answer": 3,
                  "explanation": "Mustn’t expresses prohibition, which fits a legal ban on smoking here. Needn’t and don’t have to mean there is no obligation, so they would suggest smoking is allowed; might not expresses a possibility, not a ban.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The road was closed for three hours yesterday. There ___ an accident.",
                  "options": [
                    "must be",
                    "must have been",
                    "had to be",
                    "should have been"
                  ],
                  "answer": 1,
                  "explanation": "The closure is past evidence, so certainty about a past event needs must have + past participle: must have been. Must be is present deduction; had to be expresses past obligation; should have been expresses an expectation that may not have been met.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The baby ___ be hungry; she has just had a full meal.",
                  "options": [
                    "needn’t",
                    "mustn’t",
                    "shouldn’t",
                    "can’t"
                  ],
                  "answer": 3,
                  "explanation": "Can’t expresses logical impossibility, the negative of deduction, which fits a baby who has just eaten. Needn’t expresses absence of obligation, mustn’t expresses prohibition, and shouldn’t gives advice; none states a conclusion from evidence.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "I failed the test. I ___ harder.",
                  "options": [
                    "should have studied",
                    "must have studied",
                    "needn’t have studied",
                    "must study"
                  ],
                  "answer": 0,
                  "explanation": "Should have + past participle expresses an unfulfilled duty or regret: I did not study harder and now regret it. Must have studied states a deduction that I did study, contradicting failure; needn’t have studied says the studying happened but was unnecessary; must study is a present obligation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The fire spread rapidly, but all the guests ___ escape through the back door.",
                  "options": [
                    "can",
                    "must",
                    "were able to",
                    "had to"
                  ],
                  "answer": 2,
                  "explanation": "For a single past achievement, English uses was/were able to or managed to: were able to escape. Could is reserved for general past ability, not one successful occasion. Can is present, must is present deduction or obligation, and had to expresses obligation rather than success.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State four form rules of modal auxiliaries and correct: She cans swim. / He must to go. / You had better to rest. / She will can come.",
                  "answer": "Modals take no -s, take a bare infinitive without to, form negatives and questions without do, and cannot be combined two at a time. Corrections: She can swim. He must go. You had better rest. She will be able to come."
                },
                {
                  "prompt": "Distinguish must, mustn’t, needn’t and don’t have to with examples, then explain needn’t have done versus didn’t need to do.",
                  "answer": "Must = speaker’s strong obligation (“I must go”) or certainty (“He must be ill”); mustn’t = prohibition (“You mustn’t smoke here”); needn’t / don’t have to = no obligation. Needn’t have done = did it, but it was unnecessary; didn’t need to do = it was unnecessary, so probably not done."
                },
                {
                  "prompt": "Give the forms for present and past deduction (certainty, impossibility, possibility) and complete: The ground is wet; it ___ (rain) last night. She ___ (be) at home; the lights are off.",
                  "answer": "Present: must be, can’t/couldn’t be, may/might/could be. Past: must have been, can’t/couldn’t have been, may/might/could have been. It must have rained last night; she can’t be at home."
                }
              ]
            },
            {
              "id": "en-grammar-adjadv-01",
              "title": "Adjective and adverb: position, order and comparison",
              "band": "P2",
              "priorityRank": 151,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Adjective or adverb, adjective order and comparative forms each follow a small set of rules that decides error-correction and fill-in items. This card groups those rules with the irregular forms and position traps.",
              "clusters": [
                {
                  "title": "Adjective or adverb: form and the linking-verb rule",
                  "minutes": 3,
                  "points": [
                    "An adjective describes a noun or pronoun: “a careful driver”; “the book is new”. An adverb modifies a verb, an adjective or another adverb: “She drives carefully”; “an extremely careful driver”; “He runs very fast”.",
                    "Manner adverbs are formed by adding -ly: quick → quickly, careful → carefully. Some words are both adjective and adverb: fast, hard, late, early, high, low, deep, near, right, wrong, straight, long, much: “He runs fast”; “She works hard”.",
                    "Adjectives ending in -ly are never adverbs: friendly, lovely, lonely, likely, ugly, silly, deadly, costly, cowardly, timely. Say “in a friendly way”, not “spoke friendly”; “He is likely to win”. Daily, weekly and monthly are both: “a daily paper”, “published daily”.",
                    "Pairs differ in meaning: hard = with effort, hardly = almost not; late = not on time, lately = recently; high = to a high level, highly = very much; near = close, nearly = almost; deep = to a depth, deeply = very much; most = superlative, mostly = mainly.",
                    "After linking verbs use an adjective describing the subject: “The soup tastes good”; “She looks happy”; “He felt bad about the mistake”. Well is an adverb of manner (“She sings well”) and an adjective only of health (“He is not well today”)."
                  ],
                  "check": {
                    "prompt": "Correct the errors: She sings very good. He drives very fastly. She spoke to me friendly. The soup tastes well. He is never absent.",
                    "answer": "very well; very fast (fast is both adjective and adverb); in a friendly way (friendly is only an adjective); tastes good (adjective after linking verb); never absent is already correct (after be)."
                  }
                },
                {
                  "title": "Position and order of adjectives and adverbs",
                  "minutes": 3,
                  "points": [
                    {
                      "type": "strip",
                      "title": "Adjectives before a noun follow a fixed order",
                      "steps": [
                        {
                          "label": "Opinion",
                          "example": "lovely"
                        },
                        {
                          "label": "Size",
                          "example": "small"
                        },
                        {
                          "label": "Age",
                          "example": "old"
                        },
                        {
                          "label": "Shape",
                          "example": "round"
                        },
                        {
                          "label": "Colour",
                          "example": "brown"
                        },
                        {
                          "label": "Origin",
                          "example": "French"
                        },
                        {
                          "label": "Material",
                          "example": "wooden"
                        },
                        {
                          "label": "Purpose",
                          "example": "dining"
                        }
                      ],
                      "example": "“a lovely small old round brown French wooden dining table”; “a nice new red Italian sports car”; “a big old wooden box”",
                      "contrast": {
                        "good": "an old grey building",
                        "bad": "a grey old building",
                        "note": "Opinion precedes fact."
                      }
                    },
                    "Adjectives come after indefinite pronouns: “something cold”; “nothing new”; “anything interesting”; “somewhere quiet” (not “cold something”). They also follow be and other linking verbs: “The journey was long and tiring”; “She looks tired”.",
                    "Manner adverbs follow the verb, or follow the object of a transitive verb: “She spoke softly”; “He read the letter quickly”; “She speaks English fluently” (not “speaks fluently English”). Do not separate a verb from its direct object with a manner adverb.",
                    "Frequency adverbs go mid-position: before the main verb, after be, after the first auxiliary: “I always get up early”; “He is seldom late”; “She has just left”; “We will never forget”.",
                    "Fronted negative adverbs cause inversion: “Never have I seen such a sight”; “Seldom does he complain”; “Hardly had I arrived when the bell rang”; “No sooner had she left than it began to rain”. Note hardly ... when and no sooner ... than, not hardly ... than."
                  ],
                  "check": {
                    "prompt": "Order the adjectives: a ___ table (wooden/old/small/round). Place the adverbs: She is late for class. (often) He speaks English. (well) I have met him. (never)",
                    "answer": "a small old round wooden table (size–age–shape–material); She is often late for class (after be); He speaks English well (after the object); I have never met him (after have)."
                  }
                },
                {
                  "title": "Comparison: forms, irregulars and structures",
                  "minutes": 3,
                  "points": [
                    "One-syllable adjectives take -er and -est: tall → taller → tallest; large → larger → largest; big → bigger → biggest; dry → drier → driest. Two-syllable adjectives in -y change y to i: happy → happier → happiest. Longer adjectives take more and most: careful → more careful → most careful.",
                    "Irregulars: good/well → better → best; bad/badly → worse → worst; little → less → least; much/many → more → most; far → farther/further → farthest/furthest; old → older/elder → oldest/eldest. Elder and eldest are used only before nouns for family (“my elder sister”); say “older than me”, not “elder than me”.",
                    "Never use a double comparative or superlative: “more better”, “most tallest” and “more happier” are wrong. Use than after a comparative (“He is taller than I am”) and the before a superlative (“She is the tallest of the three”; “the best film I have seen”).",
                    "Equality uses as + adjective/adverb + as: “She is as tall as her sister”; the negative is “not as/so ... as”. Parallel change uses the + comparative, the + comparative: “The harder you work, the luckier you get”; repeated change uses “hotter and hotter”.",
                    "Use less with uncountable nouns and fewer with plural count nouns: “less water”, “fewer books”. Most can mean very: “a most interesting book”. Modify comparatives with much, far, a lot, even, no (“much better”) — never “very better” — and use to after superior, inferior, senior, junior, prior and prefer."
                  ],
                  "check": {
                    "prompt": "Correct: She is more taller than me. This is the most happiest day of my life. He is elder than his brother. This model is superior than that one. There is less students today.",
                    "answer": "She is taller than I am. This is the happiest day of my life. He is older than his brother (elder only before a noun). This model is superior to that one. There are fewer students today."
                  }
                },
                {
                  "title": "Adverb comparison, degree and exam traps",
                  "minutes": 3,
                  "points": [
                    "Short adverbs take -er and -est: fast → faster → fastest; hard → harder → hardest; early → earlier → earliest. Adverbs in -ly take more and most: more carefully, most fluently. Irregular adverbs: well → better → best; badly → worse → worst; little → less → least; much → more → most.",
                    "Better and worse are both adjectives and adverbs: “He is a better player”; “He plays better than his brother”; “I feel better today”. Worst is both superlative adjective and adverb: “the worst day of my life”; “He played worst of all”.",
                    "Very, quite and rather modify positive degree (“very good”); much, far, a lot and even modify comparatives (“much better”). Too comes before an adjective or adverb and implies excess (“too weak to walk”). Enough follows an adjective or adverb but precedes a noun: “strong enough”; “enough money”.",
                    "So ... that and such ... that express result: “He was so tired that he fell asleep”; “It was such a hot day that we stayed indoors”. Patterns: so + adjective/adverb; such + (a/an) + adjective + noun; compare “so hot a day” and “such a hot day”.",
                    "Comment adverbs (fortunately, luckily, surprisingly, frankly) generally come first: “Fortunately, no one was hurt”. Focus adverbs also, only, even and just stand before the word they emphasise: “Only Rahim passed”; “Even the teacher laughed”. Place adverbs follow the verb: “She lives here”."
                  ],
                  "check": {
                    "prompt": "Fill in: He works ___ (hard/hardly) to support his family. She has ___ (late/lately) been very busy. We ___ (near/nearly) missed the train. He is ___ (deep/deeply) moved. The box is ___ (enough heavy/heavy enough).",
                    "answer": "hard (with effort; hardly = almost not); lately (recently); nearly (almost); deeply (very much); heavy enough (enough follows the adjective)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the option that gives the natural order of adjectives: a ___ bag.",
                  "options": [
                    "nice new brown leather",
                    "nice brown new leather",
                    "new nice brown leather",
                    "leather brown new nice"
                  ],
                  "answer": 0,
                  "explanation": "The order is opinion (nice), age (new), colour (brown), material (leather), so the first option is natural. The second puts colour before age, the third puts age before opinion, and the fourth reverses the sequence.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is grammatically correct?",
                  "options": [
                    "The soup tastes well.",
                    "The flowers smell sweetly.",
                    "The theory proved false.",
                    "The milk turned sourly."
                  ],
                  "answer": 2,
                  "explanation": "Proved is a linking verb here and takes the adjective false, which describes the theory. The other options attach adverbs to linking verbs (tastes, smell, turned); these verbs describe the subject, so they need adjectives: tastes good, smell sweet, turned sour.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "She is more taller than her sister.",
                    "She is tallest than her sister.",
                    "She is more tall than her sister.",
                    "She is taller than her sister."
                  ],
                  "answer": 3,
                  "explanation": "The last option uses the one-syllable comparative taller followed by than. The first uses a double comparative (more + taller); the second uses the superlative tallest with than; the third adds more to a short adjective that must take -er.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "This laptop is ___ more expensive than the one I bought last year.",
                  "options": [
                    "very",
                    "much",
                    "too",
                    "most"
                  ],
                  "answer": 1,
                  "explanation": "Much, like far, a lot, even or slightly, can modify a comparative: much more expensive. Very and too modify positive degree (very expensive, too expensive), and most forms a superlative, so it cannot precede more.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct word: ___ students failed the examination this year than last year.",
                  "options": [
                    "Less",
                    "Fewest",
                    "Fewer",
                    "Lesser"
                  ],
                  "answer": 2,
                  "explanation": "Fewer is used with a plural count noun such as students and is the comparative needed with than. Less goes with uncountable nouns (less time); fewest is a superlative and would need the; lesser means lower in importance, as in a lesser writer.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He studied ___ for the scholarship examination and won it.",
                  "options": [
                    "hard",
                    "hardly",
                    "fastly",
                    "lately"
                  ],
                  "answer": 0,
                  "explanation": "Hard is both adjective and adverb, so studied hard means studied with effort and fits winning the scholarship. Hardly means almost not, which contradicts winning; fastly is not a standard word; lately means recently and does not describe effort.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Write the usual order of adjectives before a noun with one full example, and state where adjectives are placed with indefinite pronouns (something, nothing, anything).",
                  "answer": "Opinion–size–age–shape–colour–origin–material–purpose, e.g. a lovely small old round brown French wooden dining table. With indefinite pronouns the adjective comes after the pronoun: something cold, nothing new, anything interesting."
                },
                {
                  "prompt": "Correct: She sings very good. / He drives very fastly. / The soup tastes well. / She is more taller than me. / He is elder than his brother. / This model is superior than that one.",
                  "answer": "She sings very well. He drives very fast. The soup tastes good (linking verb + adjective). She is taller than I am. He is older than his brother (elder is used before a noun: his elder brother). This model is superior to that one."
                },
                {
                  "prompt": "Distinguish each pair with one sentence: hard / hardly, late / lately, high / highly, near / nearly, deep / deeply.",
                  "answer": "He works hard (with effort) / He hardly works (almost not). She arrived late (not on time) / She has been busy lately (recently). The bird flew high (to a high level) / He is highly respected (very much). He lives near the school (close) / He nearly missed the bus (almost). They dug deep (to a depth) / We were deeply moved (very much)."
                }
              ]
            }
          ]
        },
        {
          "id": "en-structure",
          "title": "Prepositions, conjunctions and clauses",
          "overview": "Preposition, conjunction ও clause-এর ব্যবহার ও পার্থক্য।",
          "cards": [
            {
              "id": "en-grammar-prep-01",
              "title": "Prepositions of time, place and movement",
              "band": "P0",
              "priorityRank": 5,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Time, place and movement prepositions are decided by a handful of contrasts such as at/on/in, since/for/by/until and into/onto/off. This card organises those contrasts into rules with examples and the fixed phrases that must be memorised.",
              "clusters": [
                {
                  "title": "Time: at, on, in and duration prepositions",
                  "minutes": 3,
                  "points": [
                    "At with clock times and points in the day: at five o’clock, at noon, at night. On with a day or date: on Monday, on 16 December, on the morning of 5 May. In with a month, year, season or part of the day: in May, in 1971, in winter, in the morning.",
                    "At night = during nights in general, but in the night = during one particular night. Note at the weekend (British) / on the weekend (American), at Christmas (holiday period) / on Christmas Day, and in time (= before it is too late) versus on time (= punctual).",
                    "For + length of time; since + starting point with present perfect or past perfect: “I have known him for ten years”; “I have lived here since 2015”. Never “since ten years”. From pairs with to/till: “from 2005 to 2010”.",
                    "By = not later than a deadline (“Submit the form by Friday”; “I will have finished it by Monday”); until/till = how long a state continues (“Wait here until I return”). Until cannot replace by in a one-time completion.",
                    "During + noun phrase (“during the meeting”); while + clause (“while I was reading”). For + a period replaces during with an activity: “for two hours”, not “during two hours”. Within = before a period ends: “Reply within three days”."
                  ],
                  "check": {
                    "prompt": "Fill in: I have lived in this house ___ 2015. She will finish the work ___ two hours. We must submit the form ___ Friday. He was born ___ the morning of 2 April. The shop is closed ___ Friday afternoon.",
                    "answer": "since (starting point with present perfect); within or in (for a future completion); by (deadline); on (a specific morning); on (the particular afternoon of a Friday)."
                  }
                },
                {
                  "title": "Place: at, in, on and spatial contrasts",
                  "minutes": 3,
                  "points": [
                    "At for a point or small place: at the door, at the station, at the corner. In for an enclosed space or large area: in a box, in the room, in Dhaka, in a row. On for a surface or line: on the table, on the wall, on the left, on the first floor.",
                    "Some places differ: at school = attending school, in the school = inside the building; at sea = on a voyage, in the sea = in the water; in hospital (British) = as a patient, at the hospital = visiting; in bed = resting, on the bed = on the mattress.",
                    "Transport: on a bus, train, plane, bike or horseback, but in a car or taxi; get on/off a bus, get in/out of a car. Over = directly above or covering (“a bridge over the river”); above = higher than (“above the clouds”); under = directly below; below = lower than (“below sea level”).",
                    "Between for two or more things seen individually (“between you and me”; “a treaty between the five countries”); among for a group (“among the crowd”). Use the object pronoun after between. Beside = at the side of; besides = in addition to; opposite = facing (“opposite the post office”, no to).",
                    "In front of = before something (“in front of the building”); in the front of = in the forward part (“in the front of the car”). Over and under also mean more or less than: “over 50 people”, “under 18”."
                  ],
                  "check": {
                    "prompt": "Fill in: She is ___ hospital with fever. The shop is ___ the corner. He lives ___ the third floor. They arrived ___ Dhaka ___ 9 o’clock. The bank is ___ the post office.",
                    "answer": "in (as a patient); at or on (at/on the corner); on (a floor); in, at (arrive in a city, at a clock time); opposite or across from."
                  }
                },
                {
                  "title": "Movement and direction",
                  "minutes": 3,
                  "points": [
                    "To marks destination: go to school, fly to London. Arrive in + city or country, arrive at + building or small place: arrive in Dhaka, arrive at the airport. Get to + place. Home is an adverb: arrive home, get home, go home, without to.",
                    "Into = movement to the inside (“jumped into the pool”); onto = movement to a surface (“jumped onto the table”); out of and off are the opposites for exit (“got out of the car”; “fell off the ladder”).",
                    "Through = inside something from side to side (“through the tunnel”); across = from side to side of a surface (“swam across the river”); along = following the length (“along the river bank”); around = in a circle (“around the fire”); past = beyond (“walked past the bank”).",
                    "Over = movement above or across (“jumped over the wall”); under = beneath (“under the bed”); up/down = vertical movement (“climb up the hill”; “walk down the stairs”). Towards = direction only (“walked towards the station”); toward is the American spelling. From = source (“from Dhaka to Chittagong”).",
                    "By + transport without an article: by bus, by train, by plane, by air, by sea; but on foot, on horseback. With a determiner use in or on: in his car, on the 7 o’clock train. With = tool (“Write with a pen”); by + gerund = method (“He succeeded by working hard”)."
                  ],
                  "check": {
                    "prompt": "Fill in: They arrived ___ the airport ___ 6 a.m. and left ___ London. She got ___ the bus and walked ___ the bridge ___ the other side. He fell ___ his bike and ran ___ the house.",
                    "answer": "at, at, for (arrive at a place, at a time; leave for a destination); off, across, to; off, into."
                  }
                },
                {
                  "title": "Fixed phrases, no-preposition verbs and traps",
                  "minutes": 3,
                  "points": [
                    "Fixed phrases: at present, at once, at last, at least; in fact, in a hurry, in advance, in trouble, in charge of; on purpose, on business, on holiday, on duty, on strike, on fire, on foot, on the whole. In the end = finally; at the end of = at the closing point.",
                    "No preposition before the object: discuss the matter, enter the room, reach home, resemble her mother, marry someone, join a club, accompany me, answer the question, approach the gate, contact the manager, mention the subject. Never “discuss about” or “enter into the room”.",
                    "Special senses: enter into an agreement; join in the game; answer to the manager (= be accountable to); answer for a mistake (= be responsible for); reach an agreement. Explain, describe and say take to before the person: “Explain the rule to me” (not “explain me the rule”).",
                    "Tell, ask, show and give take a person without to: “Tell me the truth”; “Show me the photo”. In relative clauses: “the house in which he lives” or “the house he lives in”; that cannot follow a preposition directly (“the book about which I told you”).",
                    "Learn the pairs: since + point / for + period; by + deadline / until + end point; during + noun / while + clause; in time / on time; made of / made from / made by; composed of; different from or to."
                  ],
                  "check": {
                    "prompt": "Correct: We discussed about the problem. She entered into the classroom. He reached at home late. She is married with a doctor. Please explain me the rule.",
                    "answer": "We discussed the problem. She entered the classroom (enter into only for agreements). He reached home late. She is married to a doctor. Please explain the rule to me."
                  }
                }
              ],
              "drill": [
                {
                  "q": "I have been teaching in this college ___ 2010.",
                  "options": [
                    "for",
                    "since",
                    "from",
                    "by"
                  ],
                  "answer": 1,
                  "explanation": "Since marks a starting point with the present perfect: since 2010. For would need a duration such as for fifteen years; from needs a matching to/till or a past-tense span; by marks a deadline.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He was born ___ 5 May ___ a small village in Sylhet.",
                  "options": [
                    "on / in",
                    "in / at",
                    "at / in",
                    "in / in"
                  ],
                  "answer": 0,
                  "explanation": "A particular date takes on (on 5 May) and a village seen as an area takes in (in a small village). In does not work with a single date, and at is not used for dates.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "I fell asleep during I was watching television.",
                    "I fell asleep during two hours.",
                    "I fell asleep while I was watching television.",
                    "I fell asleep while the film."
                  ],
                  "answer": 2,
                  "explanation": "While is a conjunction followed by a clause with a subject and verb (I was watching). During is a preposition and needs a noun phrase, not a clause or a bare duration (for two hours is needed); the last option has while without a verb.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "You must return the library book ___ Friday; otherwise the fine will increase.",
                  "options": [
                    "until",
                    "since",
                    "during",
                    "by"
                  ],
                  "answer": 3,
                  "explanation": "By means not later than a deadline, fitting a book returned before the fine rises. Until is not used for a one-time completion; since marks a starting point; during is followed by a noun naming a period.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The thief climbed ___ the wall and escaped ___ the woods.",
                  "options": [
                    "over / into",
                    "on / in",
                    "above / into",
                    "over / to"
                  ],
                  "answer": 0,
                  "explanation": "Over shows movement across something high (climbed over the wall); into shows movement to the inside of the woods. On and above do not express crossing the wall; to marks destination but not movement inside.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She is ___ hospital with a broken leg, and her mother is ___ the hospital to see her.",
                  "options": [
                    "at / in",
                    "in / at",
                    "in / in",
                    "on / in"
                  ],
                  "answer": 1,
                  "explanation": "In hospital (British English) means as a patient, fitting the broken leg; at the hospital means visiting or present for a purpose, fitting the mother. At hospital without the article is not the standard patient phrase, and on hospital is impossible.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the rules for at, on and in with time and place, giving two examples for each.",
                  "answer": "Time: at + clock time or point in the day (at 5 p.m., at night); on + day or date (on Monday, on 5 May); in + month, year or season (in June, in 1971). Place: at + point (at the door, at the station); on + surface (on the table, on the wall); in + enclosed space or area (in the box, in Dhaka)."
                },
                {
                  "prompt": "Distinguish with examples: for / since, by / until, during / while, on time / in time.",
                  "answer": "For + duration (for two years), since + starting point (since 2018). By + deadline (by Friday), until + how long something continues (until Friday). During + noun (during the meeting), while + clause (while we were meeting). On time = punctual; in time = before it is too late."
                },
                {
                  "prompt": "Fill in: arrive ___ Dhaka; arrive ___ the airport; get ___ the bus; get ___ a car; jump ___ the pool; walk ___ the bridge; leave ___ London; wait ___ 5 p.m.",
                  "answer": "in; at; on; into; into; across; for; until."
                }
              ]
            },
            {
              "id": "en-grammar-prep-02",
              "title": "Prepositional collocations and common traps",
              "band": "P1",
              "priorityRank": 57,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Prepositional collocations cannot be guessed from meaning alone, and preposition-plus-gerund patterns decide many correction items. This card groups the key adjective, verb and gerund combinations with the errors they are designed to catch.",
              "clusters": [
                {
                  "title": "Adjective + preposition collocations",
                  "minutes": 3,
                  "points": [
                    "At: good at, bad at, clever at, expert at; angry at a thing but angry with a person; annoyed at/about a thing but with a person; surprised at/by; disappointed at a thing but in/with a person. “She is good at mathematics”.",
                    "Of: afraid of, frightened of, fond of, proud of, ashamed of, capable of, incapable of, jealous of, aware of, guilty of, tired of, sick of, sure of, full of, short of. Note capable of + gerund: “capable of doing the work alone”.",
                    "In: interested in, involved in, engaged in, absorbed in, experienced in, rich in, weak in, confident in, successful in. For: famous for, responsible for, suitable for, fit for, good for, bad for, ready for, grateful for, eager for, eligible for, sorry for, anxious for (= eager) but anxious about (= worried).",
                    "To: married to, different from/to, superior to, inferior to, senior to, junior to, prior to, kind to, harmful to, beneficial to, subject to, addicted to, accustomed to, exposed to, allergic to. Never than after superior, senior or junior.",
                    "With and from: satisfied with, bored with, fed up with, busy with, familiar with a thing but familiar to a person; different from, absent from, made from, suffer from; worried about, excited about, curious about."
                  ],
                  "check": {
                    "prompt": "Fill in: She is good ___ English and married ___ an engineer. He apologised ___ me ___ being late. I am looking forward to ___ (hear) from you. He is capable ___ doing it.",
                    "answer": "at; to; to, for; hearing (to is a preposition); of."
                  }
                },
                {
                  "title": "Verb + preposition collocations",
                  "minutes": 3,
                  "points": [
                    "Verb + at: arrive at (a place or decision), look at, laugh at, smile at, knock at/on, point at, shout at (in anger) but shout to (so as to be heard), throw at (to hit) but throw to (so as to catch), hint at.",
                    "Verb + of: accuse of, approve of, consist of, die of (hunger or disease), remind of, suspect of, think of (imagine) but think about (consider), hear of (know of) but hear from (receive news from), inform of, warn of/about.",
                    "Verb + for: apologise to someone for something, thank someone for, apply for (a job), ask for (a thing) but ask a question, wait for, care for, look for, pay for, blame someone for, account for, answer for, leave for (a destination).",
                    "Verb + with/against/about: agree with a person, agree to a plan, agree on a matter; deal with, cope with, interfere with, quarrel with a person about a matter, compare with (differences) or to (liken), compete with rivals for a prize.",
                    "Verb + on: depend on, rely on, count on, insist on, congratulate someone on, concentrate on, comment on, spend time or money on, call on a person, decide on, agree on, act on, base on (“based on a novel”)."
                  ],
                  "check": {
                    "prompt": "Fill in: We congratulate you ___ your success. The accident resulted ___ careless driving. She prefers tea ___ coffee. He was accused ___ stealing. I have not heard ___ him for a month.",
                    "answer": "on; from (result from = be caused by); to (prefer X to Y); of; from (hear from = receive news from)."
                  }
                },
                {
                  "title": "Preposition + gerund, and to as a preposition",
                  "minutes": 3,
                  "points": [
                    "A preposition is followed by a noun, pronoun or gerund, never a bare infinitive: good at swimming, interested in learning, tired of waiting, instead of going, before leaving, by working hard, without saying goodbye, in spite of being ill.",
                    "In fixed expressions to is a preposition and takes a noun or gerund: look forward to, be/get used to, object to, be accustomed to, be addicted to, admit to, in addition to, with a view to, prior to, when it comes to. “I look forward to hearing from you”; “She is used to working late”.",
                    "Elsewhere to is the infinitive marker: want to go, decide to go, hope to see, agree to help, refuse to answer, able to swim, too tired to walk. Contrast “She is used to living alone” (accustomed) with “She used to live alone” (past habit); “He objected to paying” with “He refused to pay”.",
                    "Verb + preposition + gerund: think of buying, dream of winning, insist on paying, apologise for being late, thank someone for helping, accuse someone of stealing, congratulate someone on winning, prevent someone from entering, succeed in passing, decide against buying, give up smoking.",
                    "Adjective and noun patterns: afraid of flying, capable of doing, fond of reading, proud of winning, tired of waiting, interested in joining, good at drawing, famous for singing. Also: there is no point in waiting; worth reading; busy preparing; a knife is used for cutting."
                  ],
                  "check": {
                    "prompt": "Fill in: She is used to ___ (work) late. He used to ___ (work) late. I object to ___ (pay) the fine. He refused ___ (pay) the fine. The film is worth ___ (watch).",
                    "answer": "working (be used to + gerund); work (past habit); paying (object to + gerund); to pay (refuse + infinitive); watching (worth + gerund)."
                  }
                },
                {
                  "title": "No-preposition verbs and standard trap pairs",
                  "minutes": 3,
                  "points": [
                    "No preposition before the object: discuss the matter, enter the room, reach home, resemble her mother, marry someone, accompany me, answer the question, approach the gate, contact the manager. Say “discuss the problem”, not “discuss about the problem”.",
                    "Special senses: enter into an agreement or discussion; join in the game; reach an agreement (no preposition); reply to a letter (but answer a letter); listen to music (but hear music); wait for someone (but await someone); search the room for the key.",
                    "Explain, describe, report, suggest and say need to before the person: “Explain the rule to me” (not “explain me the rule”); “Say it to her”. Tell, ask, show, give and send take a person without to: “Tell me the truth”; “Show me the photo”.",
                    "Avoid these errors: married with a doctor → married to a doctor; senior than me → senior to me; different than → different from/to; capable to do → capable of doing; good in mathematics → good at mathematics; angry on him → angry with him; prefer tea than coffee → prefer tea to coffee; enter into the room → enter the room.",
                    "Pairs that differ: afraid of dogs (fear) but afraid for his life (worried); angry with a person but angry at a thing; good at English (skill) but good for health (beneficial); tired of waiting (fed up) but tired from walking (exhausted); die of hunger but die from a wound; made of wood but made from milk; agree with a person, to a plan, on a price."
                  ],
                  "check": {
                    "prompt": "Correct the errors: discuss about the matter; enter into the classroom; she is married with a doctor; I am interested to learn French; explain me the rule; despite of the rain; reply the letter; he is senior than me.",
                    "answer": "Discuss the matter; enter the classroom; she is married to a doctor; I am interested in learning French; explain the rule to me; despite the rain; reply to the letter; he is senior to me."
                  }
                }
              ],
              "drill": [
                {
                  "q": "She is capable ___ handling the project on her own.",
                  "options": [
                    "to",
                    "of",
                    "for",
                    "in"
                  ],
                  "answer": 1,
                  "explanation": "Capable is followed by of + gerund: capable of handling. To would wrongly treat capable as if it took an infinitive; for and in do not collocate with capable in this sense.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He was accused ___ theft but charged ___ receiving stolen goods.",
                  "options": [
                    "of / with",
                    "for / of",
                    "with / for",
                    "of / for"
                  ],
                  "answer": 0,
                  "explanation": "The standard pairs are accuse someone of something and charge someone with something. For is used with blame and thank, not with accuse or charge; with cannot follow accused.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "I look forward to meet you soon.",
                    "I look forward to met you soon.",
                    "I look forward to meeting you soon.",
                    "I look forward to be meeting you soon."
                  ],
                  "answer": 2,
                  "explanation": "In look forward to, to is a preposition, so it must be followed by a noun or gerund: meeting. Meet is a bare infinitive, met is a past form, and be meeting cannot follow a preposition.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is correct?",
                  "options": [
                    "We discussed about the problem for an hour.",
                    "She entered into the room quietly.",
                    "He reached at home late at night.",
                    "We discussed the problem at length."
                  ],
                  "answer": 3,
                  "explanation": "Discuss takes a direct object with no preposition. The first adds an unnecessary about; the second uses enter into instead of enter the room; the third adds at after reach, which takes no preposition before home.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He apologised ___ the teacher ___ his rude behaviour.",
                  "options": [
                    "with / for",
                    "to / for",
                    "to / about",
                    "for / to"
                  ],
                  "answer": 1,
                  "explanation": "The pattern is apologise to someone for something: apologise to the teacher for his behaviour. With does not mark the person apologised to, about is not the standard complement here, and for cannot introduce the person.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She is not used to ___ at night.",
                  "options": [
                    "worked",
                    "be working",
                    "working",
                    "to work"
                  ],
                  "answer": 2,
                  "explanation": "Be used to means be accustomed to; to is a preposition, so it takes a gerund: used to working. Worked is a past form, be working cannot follow a preposition, and to work would give the past-habit pattern used to work.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Give five adjective + preposition collocations and five verb + preposition collocations, each in a short sentence.",
                  "answer": "Adjective + preposition: good at (“She is good at drawing”), afraid of (“He is afraid of heights”), interested in (“I am interested in history”), married to (“She is married to a doctor”), proud of (“We are proud of you”). Verb + preposition: depend on (“We depend on him”), apologise for (“He apologised for the delay”), congratulate on (“They congratulated her on winning”), insist on (“She insisted on paying”), look after (“He looks after his parents”)."
                },
                {
                  "prompt": "Explain why “look forward to hearing” uses a gerund, distinguish be used to from used to, and list six expressions in which to is a preposition.",
                  "answer": "In look forward to, to is a preposition, and a preposition takes a noun or gerund, so hearing is required. Be used to + gerund means be accustomed (“She is used to waking early”); used to + bare infinitive marks a past habit or state (“She used to wake early”). Prepositional to: look forward to, be used to, object to, in addition to, be accustomed to, with a view to."
                },
                {
                  "prompt": "Correct the errors: discuss about the matter; enter into the classroom; she is married with a doctor; I am interested to learn French; explain me the rule; despite of the rain; reply the letter; he is senior than me.",
                  "answer": "Discuss the matter; enter the classroom; she is married to a doctor; I am interested in learning French; explain the rule to me; despite the rain; reply to the letter; he is senior to me."
                }
              ]
            },
            {
              "id": "en-grammar-conj-01",
              "title": "Conjunctions and correlative pairs",
              "band": "P1",
              "priorityRank": 58,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Conjunctions decide how clauses link, which verb form follows, and whether paired structures stay parallel. This card covers coordinating and subordinating conjunctions, correlative pairs, agreement with either/or and neither/nor, and the double-conjunction errors that appear in correction items.",
              "clusters": [
                {
                  "title": "Coordinating vs subordinating conjunctions",
                  "minutes": 3,
                  "points": [
                    "Coordinating conjunctions — for, and, nor, but, or, yet, so (remember FANBOYS) — join two independent clauses or two items of equal grammatical rank: 'He was tired, but he continued working.' Both clauses in that example could stand alone as sentences.",
                    "A comma goes before the coordinating conjunction when it joins two full clauses; when it joins only two words or phrases, no comma is needed: 'She sings and dances.' A comma splice ('He was tired, he continued') is not repaired unless a conjunction is actually present.",
                    "Subordinating conjunctions — because, although, though, if, unless, when, while, until, since, after, before, as, so that, whenever — introduce a dependent clause and attach it to a main clause: 'We stayed indoors because it was raining.' The dependent clause cannot stand alone.",
                    "When the dependent clause comes first, put a comma after it: 'Because it was raining, we stayed indoors.' When the main clause comes first, no comma is needed: 'We stayed indoors because it was raining.'",
                    "Do not treat a subordinating conjunction like a coordinating one: 'Although he was tired.' is a fragment because the connector makes the clause dependent. 'Although he was tired, he continued.' is complete."
                  ],
                  "check": {
                    "prompt": "Sort these connectors into coordinating and subordinating: but, because, yet, although, so, unless.",
                    "answer": "Coordinating: but, yet, so (with for, and, nor, or). Subordinating: because, although, unless."
                  }
                },
                {
                  "title": "Correlative pairs and parallelism",
                  "minutes": 3,
                  "points": [
                    "Correlative conjunctions are fixed two-part pairs: both ... and, either ... or, neither ... nor, not only ... but also, whether ... or, no sooner ... than, hardly/scarcely ... when, such ... that, so ... that, as ... as.",
                    "The two halves must frame matching grammatical structures (parallelism): 'She is good at both singing and dancing' (gerund + gerund) is correct, but 'She is good at both singing and to dance' is not. After not only ... but also the same form must follow each part: 'He not only wrote the play but also directed it.'",
                    "Keep the fixed pairings: no sooner ... than (not 'no sooner ... when'), hardly/scarcely ... when (not 'hardly ... than'), such + (a/an) + adjective + noun + that, so + adjective/adverb + that. For comparisons use as ... as for equality ('He is as tall as his father') and not so ... as in negative comparisons ('He is not so tall as his brother').",
                    "When no sooner or hardly/scarcely begins a sentence, the first clause takes the past perfect and inversion (auxiliary before subject): 'No sooner had he arrived than the bell rang.' 'Hardly had she entered when the phone rang.'",
                    "Use whether ... or — not either ... or — to present alternatives inside a noun clause: 'I do not know whether he will come or stay.' With 'or not', formal English also prefers whether: 'I do not know whether or not he will come.'"
                  ],
                  "check": {
                    "prompt": "Complete with the correct correlative: ____ had she sat down ____ the phone rang.",
                    "answer": "No sooner had she sat down than the phone rang. (Hardly/scarcely had she sat down when the phone rang is also correct.)"
                  }
                },
                {
                  "title": "Agreement and case with paired conjunctions",
                  "minutes": 3,
                  "points": [
                    "When either ... or, neither ... nor, or not only ... but also joins two subjects, the verb agrees with the subject nearer to it: 'Neither the teacher nor the students were present.' 'Neither the students nor the teacher was present.'",
                    "Both ... and always makes a compound plural subject and takes a plural verb: 'Both the manager and the clerk are responsible.'",
                    "Pronoun case after either/neither also follows the nearer subject: 'Either you or I am to blame' (nearer subject I, so am), and 'Neither he nor they know the answer' (nearer subject they, so know).",
                    "Phrases such as as well as, with, along with, together with and accompanied by do not join subjects: the verb agrees with the first subject only. 'The captain, as well as the players, was honoured.'",
                    "Do not mix the pairs: 'both ... as well as', 'either ... nor' and 'neither ... or' are wrong; each fixed pair must be completed by its own second half: both ... and, either ... or, neither ... nor."
                  ],
                  "check": {
                    "prompt": "Fill in the verbs: Neither the manager nor the clerks ____ (was/were) present. / Both the manager and the clerk ____ (is/are) responsible.",
                    "answer": "were; are."
                  }
                },
                {
                  "title": "Double conjunctions, purpose/result and other traps",
                  "minutes": 3,
                  "points": [
                    "Never use although/though with but, because with so, or unless with not: 'Although he was tired, he continued' (not 'Although ... but'), 'Because he was tired, he stopped' (not 'Because ... so'), 'Unless you hurry, you will miss it' (unless already means if not).",
                    "Lest already carries a negative meaning; it is followed by should + base verb and never by not: 'Work hard lest you should fail.' (not 'lest you should not fail').",
                    "Purpose is expressed by so that or in order that + subject + may/might/can/could: 'Study regularly so that you may pass.' Result is expressed by so + adjective/adverb + that or such + (a/an) + adjective + noun + that: 'It was so hot that we stayed in.' 'It was such a hot day that we stayed indoors.'",
                    "Reason: because, since, as and now that introduce a clause; because of and due to are prepositions and take a noun phrase: 'because it rained' but 'because of the rain'. 'For' is a coordinating conjunction that adds a reason after the main clause.",
                    "Until/till marks time (a limit), while unless marks condition: 'Wait until I return' but 'Do not go unless I return.' With 'no sooner ... than' the earlier clause takes the past perfect: 'No sooner had the bell rung than the students left.'"
                  ],
                  "check": {
                    "prompt": "Correct these sentences: (a) Although he was ill, but he came to school. (b) Work hard lest you should not fail.",
                    "answer": "(a) Although he was ill, he came to school. (b) Work hard lest you should fail."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "Although he was tired, but he continued his work.",
                    "Although he was tired, he continued his work.",
                    "Although he was tired, so he continued his work.",
                    "Although he was tired, and he continued his work."
                  ],
                  "answer": 1,
                  "explanation": "Option B is correct because 'although' alone marks the concession and joins the dependent clause to the main clause. A, C and D add a second conjunction ('but', 'so', 'and') that has no role to play; such double conjunctions are rejected in standard English.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The teacher spoke slowly ____ the students could follow the lesson.",
                  "options": [
                    "so that",
                    "in order to",
                    "lest",
                    "because of"
                  ],
                  "answer": 0,
                  "explanation": "'So that' introduces an adverbial clause of purpose and is followed by subject + modal ('the students could follow'). 'In order to' must be followed by a base verb, not a finite clause; 'lest' means 'for fear that' and requires 'should' after it; 'because of' is a preposition and takes a noun phrase, not a clause.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "No sooner ____ the station than the train left.",
                  "options": [
                    "he reached",
                    "did he reach",
                    "he had reached",
                    "had he reached"
                  ],
                  "answer": 3,
                  "explanation": "The fixed pair is 'no sooner ... than', and the earlier action (reaching) is expressed in the past perfect. Because the negative expression 'no sooner' opens the sentence, inversion puts 'had' before the subject: 'No sooner had he reached the station than the train left.' A and C lack inversion; B uses the wrong tense.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Neither the manager nor his assistants ____ willing to sign the document.",
                  "options": [
                    "was",
                    "is",
                    "were",
                    "has been"
                  ],
                  "answer": 2,
                  "explanation": "With 'neither ... nor', the verb agrees with the nearer subject, 'assistants', which is plural, so 'were' is correct. 'Was', 'is' and 'has been' are all singular forms and would be right only if the nearer subject were singular, as in 'Neither the manager nor his clerk was present.'",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is grammatically correct?",
                  "options": [
                    "She is both intelligent as well as hardworking.",
                    "She is both intelligent but also hardworking.",
                    "She is both intelligent and she is hardworking.",
                    "She is both intelligent and hardworking."
                  ],
                  "answer": 3,
                  "explanation": "D keeps the fixed pair 'both ... and' and balances two adjectives (intelligent, hardworking). A mixes 'both' with 'as well as'; B mixes 'both' with 'but also'; C is not parallel because the second part is a full clause ('she is hardworking') rather than an adjective matching 'intelligent'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "It was ____ a difficult problem that nobody could solve it.",
                  "options": [
                    "so",
                    "very",
                    "such",
                    "too"
                  ],
                  "answer": 2,
                  "explanation": "'Such' comes before 'a + adjective + noun' in the result pattern 'such ... that': 'such a difficult problem that ...'. 'So' needs the order 'so difficult a problem that ...', so 'so a difficult problem' is wrong; 'very' does not license a 'that' result clause, and 'too' takes 'to' plus an infinitive ('too difficult to solve').",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name the seven coordinating conjunctions and give one subordinating conjunction for each of: cause, concession, condition, time, purpose.",
                  "answer": "for, and, nor, but, or, yet, so; cause - because/since/as; concession - although/though/even though; condition - if/unless; time - when/while/until/after/before; purpose - so that/in order that/lest."
                },
                {
                  "prompt": "Fill in the correct verb and explain: Neither the captain nor the players ____ (was/were) satisfied; Both the captain and the coach ____ (was/were) satisfied.",
                  "answer": "were - with neither ... nor the verb agrees with the nearer subject (players, plural); were - both ... and makes a compound plural subject."
                },
                {
                  "prompt": "Correct these sentences: (a) Because he was late, so he missed the bus. (b) Work hard lest you should not fail. (c) No sooner he had left than it rained.",
                  "answer": "(a) Because he was late, he missed the bus. (b) Work hard lest you should fail. (c) No sooner had he left than it rained."
                }
              ]
            },
            {
              "id": "en-grammar-clause-01",
              "title": "Principal, noun and adjective clauses",
              "band": "P0",
              "priorityRank": 6,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Clause identification turns on what the connector does inside the sentence: naming a role for the whole clause, or modifying a noun. This card separates principal, noun and adjective (relative) clauses, fixes the choice of relative pronoun, and gives tests for the classic 'that' traps.",
              "clusters": [
                {
                  "title": "Clause basics and the principal clause",
                  "minutes": 3,
                  "points": [
                    "A clause is a group of words containing a subject and a finite verb; a phrase has no subject-verb pair. 'in the morning' is a phrase, while 'when the morning came' is a clause.",
                    "A principal (main/independent) clause expresses the central idea and can stand alone as a sentence: in 'The bell rang when the students were entering', 'The bell rang' is the principal clause.",
                    "A subordinate (dependent) clause begins with a connector and works as a single part of speech inside the sentence — noun, adjective or adverb. It cannot stand alone as a sentence.",
                    "In a complex sentence the principal clause carries the main statement and at least one subordinate clause supports it; in a compound sentence two or more principal clauses are joined by coordinating conjunctions: 'The bell rang and the students left.'",
                    "In 'The boy who won the prize is my brother', the principal clause is 'The boy is my brother' and 'who won the prize' is subordinate; in 'What he said was true', the noun clause 'What he said' is the subject and 'was true' is the principal clause."
                  ],
                  "check": {
                    "prompt": "Identify the principal clause: 'When the rain stopped, the children ran outside.'",
                    "answer": "'the children ran outside' is the principal clause; 'When the rain stopped' is an adverbial clause of time."
                  }
                },
                {
                  "title": "Noun clauses: functions and connectors",
                  "minutes": 3,
                  "points": [
                    "A noun clause does the work of a noun: subject ('What he said is true'), object of a verb ('I know that she is honest'), complement ('The fact is that he lied'), object of a preposition ('Listen to what he says'), or in apposition ('The news that he won surprised us').",
                    "Connectors: that (adds no meaning of its own and is followed by a complete clause), whether/if (uncertainty), and the wh-words what, who, whom, whose, which, when, where, why, how, whatever, whoever, however.",
                    "'That' can be omitted in an object clause ('I think he will come') but not when the clause is the subject: 'That he will come is certain', not 'He will come is certain.'",
                    "Word order inside a noun clause is statement order (subject + verb), not question order: 'I don't know where he lives' (not 'where does he live'); 'Tell me what he said' (not 'what did he say').",
                    "Whether and if both introduce an indirect yes/no question, but only whether (not if) is used directly after a preposition ('It depends on whether it rains') and before 'or not' in formal style ('whether or not he agrees'). 'If' can also mean 'on condition', which is not a noun-clause meaning.",
                    "After verbs of demanding, suggesting, ordering and recommending — suggest, demand, insist, order, recommend, propose — a that-clause takes the base subjunctive: 'He suggested that she (should) go.'"
                  ],
                  "check": {
                    "prompt": "Identify the noun clause and its function: 'Whoever finishes first will win the prize.'",
                    "answer": "'Whoever finishes first' is a noun clause acting as the subject of 'will win'."
                  }
                },
                {
                  "title": "Adjective (relative) clauses and relative pronouns",
                  "minutes": 3,
                  "points": [
                    "An adjective (relative) clause modifies a noun or pronoun and normally comes immediately after it: 'The book that I bought is new.' It answers 'which one?' about the noun.",
                    "Relative pronouns: who (person, subject), whom (person, object), whose (possession), which (thing or animal), that (person or thing, defining clauses), and the relative adverbs when, where and why after time, place and reason nouns: 'the day when we met', 'the house where he lives'.",
                    "Use who, not that or which, for a person in a non-defining clause: 'My brother, who lives in Dhaka, is a doctor.' 'Whom' is the object form: 'The man whom we met is a teacher' (informal 'who' is also heard).",
                    "Defining (restrictive) clauses give essential information, take no commas and can use that: 'The students who passed were praised.' Non-defining (non-restrictive) clauses add removable information, take commas and cannot use that: 'The students, who passed, were praised' (it is implied that all the students passed).",
                    "After a preposition use which for things and whom for people, not that: 'the pen with which he wrote', 'the girl to whom I spoke'. 'Whose' is the possessive form ('a boy whose father is a doctor'); 'who's' is only the short form of 'who is' or 'who has'.",
                    "'Which' can refer to a whole previous clause in a non-defining clause: 'He passed the exam, which surprised us.'"
                  ],
                  "check": {
                    "prompt": "Identify the adjective clause and the noun it modifies: 'The man whose car was stolen called the police.'",
                    "answer": "'whose car was stolen' is an adjective clause modifying the noun 'man'."
                  }
                },
                {
                  "title": "Telling noun, adjective and adverbial clauses apart",
                  "minutes": 3,
                  "points": [
                    "The same connector can introduce different clause types; the label depends on the function, not on the word. 'That' in 'I know that he is honest' introduces a noun clause (object of know), in 'The book that I lost is new' an adjective clause (modifies book), and in 'He ran so fast that he fell' an adverbial clause of result.",
                    "Replace the clause with 'something' to test a noun clause: 'What he said is true' becomes 'Something is true'; 'I know that he is honest' becomes 'I know something.' If the substitution works, the clause is nominal.",
                    "Position test for adjective clauses: if the clause follows a noun, answers 'which one?' and can be replaced by an adjective ('the girl who sings' = 'the singing girl'), it is adjectival.",
                    "A clause that modifies a verb, adjective or adverb — giving time, cause, condition, purpose, result, concession, manner, place or comparison — is adverbial: 'He left when the bell rang' can be tested by 'He left then.'",
                    "Appositive noun clause vs relative clause: in 'The news that he passed is true' the that-clause states what the news is and is a noun clause in apposition; in 'The news that he told me is true' the clause means 'which he told me' and is an adjective clause. Check whether 'that' hides a 'which'.",
                    "'What' clauses such as 'What he said' are noun clauses (fused relatives meaning 'the thing that he said'); do not call them adjective clauses, because no noun before them is being modified."
                  ],
                  "check": {
                    "prompt": "Name the type of each clause: (a) 'that he will come' in 'I know that he will come'; (b) 'that he lied' in 'The fact that he lied shocked us'; (c) 'where he lives' in 'The house where he lives is old.'",
                    "answer": "(a) noun clause, object of 'know'; (b) noun clause in apposition to 'fact'; (c) adjective clause modifying 'house'."
                  }
                }
              ],
              "drill": [
                {
                  "q": "In the sentence 'The book that you lent me is lost', the clause 'that you lent me' is a/an ____ clause.",
                  "options": [
                    "noun",
                    "adjective",
                    "adverb",
                    "principal"
                  ],
                  "answer": 1,
                  "explanation": "The clause describes the noun 'book' (which book?), so it is an adjective (relative) clause. It is not a noun clause because the whole clause is not the subject or object of a verb (only the pronoun 'that' is the object of 'lent'); it does not modify a verb, so it is not adverbial, and it cannot stand alone, so it is not principal.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence contains a noun clause?",
                  "options": [
                    "I know what he wants.",
                    "The man who called is my uncle.",
                    "He left when the bell rang.",
                    "The pen that I lost was new."
                  ],
                  "answer": 0,
                  "explanation": "In A, 'what he wants' is the object of the verb 'know', so it is a noun clause. B and D contain adjective clauses ('who called' modifies 'man'; 'that I lost' modifies 'pen'), and C contains an adverbial clause of time ('when the bell rang').",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "I don't know where does he live.",
                    "I don't know where does he lives.",
                    "I don't know where he lives.",
                    "I don't know where he live."
                  ],
                  "answer": 2,
                  "explanation": "A noun clause keeps statement word order (subject + verb), so 'where he lives' is correct even after 'I don't know'. A and B keep direct-question inversion with 'does'; D has a subject-verb agreement error ('he live').",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The students, ____ passed the test, were given prizes.",
                  "options": [
                    "which",
                    "whom",
                    "whose",
                    "who"
                  ],
                  "answer": 3,
                  "explanation": "The clause is non-defining (set off by commas) and refers to people, so 'who' is required as the subject of 'passed'. 'Whom' is the object form and cannot be the subject; 'whose' shows possession; 'which' refers to things, not people, in clauses of this kind.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The fact ____ she refused the offer surprised everyone.",
                  "options": [
                    "which",
                    "that",
                    "what",
                    "whether"
                  ],
                  "answer": 1,
                  "explanation": "'That she refused the offer' is a noun clause in apposition to 'fact', stating what the fact is, so 'that' is correct. 'Which' would make it a relative clause, but 'refused' already has its object 'the offer'; 'what' cannot follow the noun 'fact' in this way; 'whether' would express uncertainty, which conflicts with the definite 'the fact'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "This is the reason ____ he gave for being late.",
                  "options": [
                    "because",
                    "why",
                    "that",
                    "when"
                  ],
                  "answer": 2,
                  "explanation": "The clause modifies 'reason' and the connector is the object of 'gave' (he gave the reason), so the relative pronoun 'that' (or 'which') is needed. 'Why' is a relative adverb and would leave 'gave' without its object; 'because' is a subordinating conjunction, not a relative pronoun; 'when' refers to time.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Define a clause and give one example each of a principal clause, a noun clause and an adjective clause.",
                  "answer": "A clause is a group of words with a subject and a finite verb. Principal: 'The bell rang.' Noun: 'What he said is true.' Adjective: 'The book that I bought is new.'"
                },
                {
                  "prompt": "Name the type and function of each clause: (a) 'that he will come' in 'That he will come is certain'; (b) 'who called you' in 'I know the man who called you'; (c) 'where he lives' in 'Tell me where he lives.'",
                  "answer": "(a) noun clause, subject of 'is'; (b) adjective clause modifying 'man'; (c) noun clause, object of 'tell'."
                },
                {
                  "prompt": "Complete with who, whom, whose or which and name the clause type: 'The girl ____ bag was lost is crying.' / 'This is the pen with ____ he wrote the letter.'",
                  "answer": "whose (adjective clause modifying 'girl'); which (adjective clause, preposition + which; 'with that' is not allowed)."
                }
              ]
            },
            {
              "id": "en-grammar-clause-02",
              "title": "Adverbial clauses and their types",
              "band": "P1",
              "priorityRank": 59,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-1",
              "ready": true,
              "why": "Adverbial clauses modify a verb or the whole main clause and are classified by the relation they signal — time, cause, condition, purpose, result, concession, manner or comparison. Recognising the relation and applying the tense rule after time and condition conjunctions settles most identification and error-correction items.",
              "clusters": [
                {
                  "title": "Definition, time, place and reason clauses",
                  "minutes": 3,
                  "points": [
                    "An adverbial clause is a dependent clause that works like an adverb: it tells when, where, why, how, how much or under what condition the action of the main clause happens. It has its own subject and finite verb and begins with a subordinating conjunction.",
                    "Time: when, whenever, while, as, before, after, until/till, as soon as, since, no sooner ... than, hardly/scarcely ... when. 'When the bell rang, the students left.' 'While I was reading, he was writing' presents two ongoing past actions.",
                    "Place: where, wherever. 'Stay where you are.' 'Wherever he goes, people welcome him.'",
                    "Reason/cause: because, since, as, now that, seeing that. 'Because he was ill, he did not attend the class.' Since and as are weaker than because and present a reason already known or assumed: 'Since you are my friend, I will help you.'",
                    "'Because' answers a direct 'why?' and introduces the clause; 'because of' is a preposition that takes a noun ('because of illness'); 'for' is a coordinating conjunction that adds a reason after the main clause: 'He stayed home, for it was raining.'",
                    "'Since' can also mark time ('I have lived here since 2015'); decide from meaning: if 'since' can be replaced by 'because', it is a reason clause; if it marks a starting point, it is a time clause."
                  ],
                  "check": {
                    "prompt": "Name the type of adverbial clause: 'Wait here until I come back.' / 'As he was late, he missed the first class.'",
                    "answer": "time ('until I come back'); reason ('As he was late')."
                  }
                },
                {
                  "title": "Condition, purpose and result clauses",
                  "minutes": 3,
                  "points": [
                    "Condition: if, unless (= if ... not), provided/providing that, as long as, in case, on condition that. 'If he comes, I will go.' 'Unless you hurry, you will miss the train' (never 'unless you do not hurry').",
                    "Purpose: so that, in order that, lest + subject + should, for fear that + should: 'Study regularly so that you may pass' (present/future); 'He worked hard so that he might pass' (past); 'Walk carefully lest you should fall' (never 'lest ... not').",
                    "Result/consequence: so + adjective/adverb + that, such + (a/an) + adjective + noun + that: 'He was so tired that he fell asleep.' 'It was such a hot day that nobody went out.' Result states what actually happened, whereas purpose states an intention, with can/could/may/might.",
                    "So or such: 'so' stands before an adjective, adverb, or 'many/much/few/little + noun' ('so many people that ...'); 'such' stands before a noun phrase, with or without an adjective ('such a beautiful garden that ...', 'such beautiful gardens that ...').",
                    "Degree patterns that rewrite as result clauses: 'He is too weak to walk' = 'He is so weak that he cannot walk'; 'He is strong enough to lift it' = 'He is so strong that he can lift it.'"
                  ],
                  "check": {
                    "prompt": "Complete: He ran ____ fast that he won the race. / ____ a hot day that we stayed indoors. / Walk carefully ____ you should fall.",
                    "answer": "so; Such; lest."
                  }
                },
                {
                  "title": "Concession, manner and comparison clauses",
                  "minutes": 3,
                  "points": [
                    "Concession/contrast: although, though, even though, even if, while, whereas, and however + adjective/adverb + subject + verb: 'Although he worked hard, he failed.' 'However hard he tried, he could not pass.' Never add 'but' after although or though.",
                    "'Even though' accepts a real fact ('Even though it was raining, we played'), while 'even if' is hypothetical ('Even if it rains, we will play'). While/whereas set two facts side by side: 'While my brother likes tea, I prefer coffee.'",
                    "Manner: as, as if, as though, the way: 'Do as I tell you.' 'He talks as if he knew everything.' Use the past subjunctive (knew, were) after as if/as though when the comparison is unreal or imaginary; use the present if the statement may be true.",
                    "Comparison: than follows a comparative ('He is taller than I am'), as ... as marks equality ('She is as tall as her father'), and not so ... as is used in negative comparisons ('He is not so tall as his brother'). In formal English complete the comparison with the subject pronoun or verb: 'He is taller than I (am).'",
                    "'No sooner ... than' and 'hardly/scarcely ... when' introduce time clauses and trigger inversion with the past perfect when they open the sentence: 'No sooner had the train left than it began to rain.' 'Hardly had he sat down when the bell rang.'"
                  ],
                  "check": {
                    "prompt": "Identify the adverbial clause type: 'Although it was raining, they continued the match.' / 'He speaks as if he were the boss.'",
                    "answer": "concession; manner."
                  }
                },
                {
                  "title": "Tense rules, punctuation and reduced clauses",
                  "minutes": 3,
                  "points": [
                    "In a future-time clause introduced by when, until, as soon as, after, before, by the time, if or unless, use the present simple (or present perfect), not 'will': 'When he comes, we will start.' 'I will call you as soon as I have finished.'",
                    "Conditional patterns: present simple in the if-clause with will in the result ('If he studies, he will pass'); past simple with would ('If he studied, he would pass'); past perfect with would have + V3 ('If he had studied, he would have passed').",
                    "A 'will' clause after 'if' is possible only when 'if' means 'whether' and introduces an indirect question (noun clause): 'Ask him if he will come.' The same present-tense rule applies after 'in case': 'Take an umbrella in case it rains.'",
                    "Punctuation: a fronted adverbial clause is followed by a comma ('When the bell rang, the students left'); an adverbial clause placed after the main clause needs no comma ('The students left when the bell rang').",
                    "Reduced adverbial clauses use 'when/while + V-ing' or 'after/before + V-ing' when the subject of both clauses is the same: 'While walking in the garden, I saw a snake.' A dangling participle is wrong: 'Walking in the garden, a snake was seen' says, grammatically, that the snake was walking.",
                    "Distinguish clause from phrase: 'On arriving home, he called me' is a phrase (preposition + gerund) and 'When he arrived home, he called me' is an adverbial clause; both can be swapped in a transformation."
                  ],
                  "check": {
                    "prompt": "Correct: 'When he will come, I will tell him.' / 'If it will rain, we will stay at home.'",
                    "answer": "When he comes, I will tell him. / If it rains, we will stay at home."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which sentence contains an adverbial clause of concession?",
                  "options": [
                    "Although he worked hard, he failed.",
                    "He worked hard so that he could pass.",
                    "As soon as he came, we left.",
                    "If he comes, call me."
                  ],
                  "answer": 0,
                  "explanation": "'Although he worked hard' concedes or contrasts with the main clause 'he failed', so it is a clause of concession. 'So that he could pass' expresses purpose, 'As soon as he came' expresses time, and 'If he comes' expresses condition.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Wait here ____ I return.",
                  "options": [
                    "unless",
                    "lest",
                    "until",
                    "because"
                  ],
                  "answer": 2,
                  "explanation": "'Until' marks the time up to which the waiting continues and fits the sense of the sentence. 'Unless' would make the waiting conditional on not returning and changes the meaning; 'lest' means 'for fear that' and needs 'should' + base verb; 'because' would give a reason rather than a time limit.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "____ you hurry, you will miss the train.",
                  "options": [
                    "If",
                    "Unless",
                    "Although",
                    "Lest"
                  ],
                  "answer": 1,
                  "explanation": "'Unless' means 'if ... not', so 'Unless you hurry, you will miss the train' is logical. 'If' reverses the sense (hurrying would then lead to missing the train); 'Although' and 'Lest' do not fit a condition followed by a result clause, and 'lest' would require 'should' + base verb.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He was ____ tired that he could not walk.",
                  "options": [
                    "such",
                    "very",
                    "too",
                    "so"
                  ],
                  "answer": 3,
                  "explanation": "'So + adjective + that' expresses result: 'so tired that he could not walk'. 'Such' must modify a noun phrase ('such a tired man that ...'); 'very' does not pair with a 'that' result clause; 'too' takes 'to + infinitive' ('too tired to walk').",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Hardly ____ the classroom when the bell rang.",
                  "options": [
                    "he had entered",
                    "had he entered",
                    "he entered",
                    "did he entered"
                  ],
                  "answer": 1,
                  "explanation": "'Hardly ... when' takes the past perfect in the first clause, and the fronted negative word 'hardly' forces inversion, giving 'Hardly had he entered the classroom when the bell rang'. A and C lack inversion (and C has the wrong tense); D is ungrammatical ('did ... entered') and uses the wrong tense.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "If it ____ tomorrow, we will cancel the trip.",
                  "options": [
                    "will rain",
                    "would rain",
                    "rains",
                    "rained"
                  ],
                  "answer": 2,
                  "explanation": "In a future condition clause after 'if', use the present simple, not 'will' or 'would': 'If it rains tomorrow, we will cancel the trip'. 'Rained' would need 'would cancel' in the main clause (unreal present), and 'would rain' does not fit a real condition.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "List the main types of adverbial clauses and give two conjunctions for each of time, reason, purpose, condition, concession and manner/comparison.",
                  "answer": "time - when, while, until, as soon as; reason - because, since, as; purpose - so that, in order that, lest; condition - if, unless, provided that; concession - although, though, even though; manner/comparison - as, as if, than."
                },
                {
                  "prompt": "Correct the errors: (a) Although he was sick, but he came. (b) Unless you do not study, you will fail. (c) I will call you when I will reach home.",
                  "answer": "(a) Although he was sick, he came. (b) Unless you study, you will fail. (c) I will call you when I reach home."
                },
                {
                  "prompt": "State the tense rule for future time and condition clauses and illustrate it with an if-sentence in each pattern: present + will; past + would; past perfect + would have.",
                  "answer": "Use the present (not will) in the if/when clause: 'If he comes, we will start.' 'If he came, we would start.' 'If he had come, we would have started.'"
                }
              ]
            }
          ]
        },
        {
          "id": "en-correction",
          "title": "Corrections, transformations and usage",
          "overview": "ভুল সংশোধন, বাক্য রূপান্তর, idiom ও শব্দভাণ্ডার।",
          "cards": [
            {
              "id": "en-grammar-corr-01",
              "title": "Tense and verb correction",
              "band": "P0",
              "priorityRank": 7,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Tense errors leave clues in the sentence: a time marker, a second verb, a reporting verb or a special pattern such as 'It is high time'. This card trains a scan order — time markers first, then sequence of tenses, then subjunctive frames and verb-form rules — for correction items.",
              "clusters": [
                {
                  "title": "Time markers and tense matching",
                  "minutes": 3,
                  "points": [
                    "Simple past goes with finished, definite past time: yesterday, last night/week/year, ago, in 2010, then, once, and a past 'when' clause. 'I met him last week.' Present perfect cannot take these markers: 'I have met him last week' is wrong.",
                    "Present perfect (have/has + V3) links past to present: just, already, yet, so far, recently, lately, ever, never, since, for (up to now), several times. 'She has already finished the report.' 'Have you ever been to Cox's Bazar?'",
                    "Since + starting point goes with present perfect or present perfect continuous: 'She has been studying here since 2020.' 'For + period' takes present perfect if the period is unfinished ('He has lived here for ten years') and past simple if it is finished ('He lived here for ten years').",
                    "Present perfect continuous (have/has been + V-ing) stresses an activity continuing up to now: 'It has been raining since morning.' Past perfect (had + V3) marks the earlier of two past actions: 'When I reached the station, the train had left.'",
                    "Past perfect continuous (had been + V-ing) shows duration up to a past point: 'He had been working there for five years before he resigned.' Future perfect (will have + V3) shows completion by a future time: 'By next June, I will have graduated.'",
                    "'By the time' + past tense takes past perfect in the main clause; 'by the time' + present takes future perfect: 'By the time we arrived, the film had started.' 'By the time you come, I will have finished.'"
                  ],
                  "check": {
                    "prompt": "Fill in the verbs: I ____ (see) him yesterday. / She ____ (live) in Dhaka since 2018. / The train ____ (leave) before we reached the station.",
                    "answer": "saw; has been living (or has lived); had left."
                  }
                },
                {
                  "title": "Sequence of tenses and reported speech",
                  "minutes": 3,
                  "points": [
                    "When the main verb is past, a reported clause normally shifts one step back: present → past (He said, 'I am tired' → He said that he was tired); past → past perfect (She said, 'I saw him' → She said that she had seen him); will → would; can → could; may → might; shall → should.",
                    "Universal truths, permanent facts and scientific statements do not shift back: 'The teacher said that the earth moves around the sun.' 'He said that honesty is the best policy.'",
                    "A past reporting verb with a simultaneous past state needs only the simple past, not the past perfect: 'He said that he was ill.' Use the past perfect only for an action earlier than the past reporting: 'He said that he had been ill for a month.'",
                    "Reported questions keep statement order and drop do-support: 'He asked me where I lived.' (not 'where did I live'). Reported commands and requests use an infinitive: 'He told me to wait.' 'He asked me not to go.'",
                    "'Wish' and 'if only' take a past tense for an unreal present and a past perfect for regret about the past, whatever the tense of the main verb: 'I wish I knew his address.' 'He wishes he had studied harder.'",
                    "In past narration, a future-in-the-past idea uses would: 'She said that she would come when she had finished the work.' Keep the time clause consistent: the earlier action (finishing) takes the past perfect."
                  ],
                  "check": {
                    "prompt": "Report these: He said, 'I will help you.' / She asked me, 'Where do you live?' / The teacher said, 'The earth is round.'",
                    "answer": "He said that he would help me. / She asked me where I lived. / The teacher said that the earth is round."
                  }
                },
                {
                  "title": "Subjunctive frames: high time, wish, as if, conditionals",
                  "minutes": 3,
                  "points": [
                    "'It is time / It is high time (that) + subject + past simple' (past subjunctive): 'It is high time we changed our habits.' 'It is time we went home.' The present form ('It is high time we change') is wrong; 'It is high time for us to change' is an alternative without a clause.",
                    "Wish + past simple = unreal present: 'I wish I had more time.' Wish + past perfect = past regret: 'I wish I had studied medicine.' Wish + would = future wish or annoyance: 'I wish he would stop shouting.'",
                    "As if / as though with an unreal present take the past simple: 'He talks as if he owned the place.' For an unreal past they take the past perfect: 'He looked as if he had seen a ghost.'",
                    "'If only' follows the same patterns as wish: 'If only I had a car!' (present unreal), 'If only she had told me!' (past regret). 'Hope' uses ordinary tenses: 'I hope he will come' (not 'I hope he would come' for a simple future hope).",
                    "Conditionals: real (If + present simple, will + base verb): 'If he comes, we will start.' Unreal present (If + past simple, would + base verb): 'If he came, we would start.' Unreal past (If + past perfect, would have + V3): 'If he had come, we would have started.'",
                    "'Would rather' takes a base verb and 'than + base verb': 'I would rather walk than take a rickshaw.' When a different person is mentioned, use the past subjunctive: 'I would rather you came tomorrow.'"
                  ],
                  "check": {
                    "prompt": "Correct: 'It is high time we start working.' / 'I wish I know his name.' / 'He talks as if he knows everything.' (he does not know everything)",
                    "answer": "It is high time we started working. / I wish I knew his name. / He talks as if he knew everything."
                  }
                },
                {
                  "title": "Verb-form errors: modals, gerunds, participles, agreement",
                  "minutes": 3,
                  "points": [
                    "After modal auxiliaries (can, could, may, might, shall, should, will, would, must) use the base verb: 'He can swim' (not 'can swims'). 'Had better' and 'would rather' also take the base verb: 'You had better consult a doctor.'",
                    "'Used to' + base verb describes a past habit ('He used to smoke'), but 'be/get used to' + noun or gerund means be accustomed to ('He is used to smoking'). 'Need not' and 'dare not' take the base verb; 'need to' and 'dare to' take the infinitive.",
                    "Verbs followed by a gerund: enjoy, avoid, mind, finish, stop, suggest, consider, deny, postpone, practise, look forward to, cannot help. 'He avoided answering.' Verbs followed by an infinitive: want, decide, hope, promise, refuse, manage, agree, afford, fail. 'He decided to leave.'",
                    "Meaning changes with stop, remember and forget: 'He stopped smoking' (gave up the habit) vs 'He stopped to smoke' (paused in order to smoke); 'I remember locking the door' (a past action recalled) vs 'Remember to lock the door' (a future duty).",
                    "Passive and participle forms: 'The book was written by him' (not 'was write'); 'Having finished the project, she went home' (perfect participle for an earlier action); 'He had his car repaired' (causative have + object + V3).",
                    "Agreement is part of verb correction: 'One of my friends is a doctor'; 'The number of students is rising'; 'A number of students are absent'; 'Neither the teacher nor the students were present.'"
                  ],
                  "check": {
                    "prompt": "Correct the verb forms: (a) He can plays football. (b) I am used to walk in the morning. (c) She avoided to answer my question. (d) It is high time we left.",
                    "answer": "(a) He can play football. (b) I am used to walking in the morning. (c) She avoided answering my question. (d) Already correct."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "I have met him last week.",
                    "I met him last week.",
                    "I had met him last week.",
                    "I am meeting him last week."
                  ],
                  "answer": 1,
                  "explanation": "'Last week' is a definite, finished past time, so the simple past 'met' is required. Present perfect (A) cannot take a finished-time expression; past perfect (C) needs an earlier past reference point; present continuous (D) cannot describe a completed past event marked by 'last week'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "It is high time we ____ our habits.",
                  "options": [
                    "change",
                    "have changed",
                    "changed",
                    "will change"
                  ],
                  "answer": 2,
                  "explanation": "The fixed pattern 'It is high time + subject + past simple (past subjunctive)' expresses present unreal obligation, so 'changed' is correct. The present 'change' is exactly the error the pattern tests; 'have changed' and 'will change' do not fit the subjunctive frame.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "She ____ in this office since 2020.",
                  "options": [
                    "works",
                    "is working",
                    "had worked",
                    "has been working"
                  ],
                  "answer": 3,
                  "explanation": "'Since 2020' marks a starting point that continues to the present, which requires the present perfect continuous (or present perfect): 'has been working'. 'Works' and 'is working' do not connect the past starting point to now; 'had worked' needs a past reference point before which the duration ended.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He said that he ____ tired.",
                  "options": [
                    "was",
                    "is",
                    "has been",
                    "will be"
                  ],
                  "answer": 0,
                  "explanation": "Under the sequence-of-tenses rule, the past reporting verb 'said' shifts the present tense back to the past, so 'was' is correct. 'Is' and 'has been' keep a present tense that clashes with the past frame, and 'will be' refers to the future without a future-time context.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The teacher said that the earth ____ around the sun.",
                  "options": [
                    "moved",
                    "had moved",
                    "was moving",
                    "moves"
                  ],
                  "answer": 3,
                  "explanation": "A universal truth or scientific fact keeps the present simple even after a past reporting verb, so 'moves' is correct. 'Moved', 'had moved' and 'was moving' wrongly backshift a permanent fact as if it were only true in the past.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He avoided ____ my question.",
                  "options": [
                    "to answer",
                    "answering",
                    "answer",
                    "answered"
                  ],
                  "answer": 1,
                  "explanation": "'Avoid' is followed by a gerund, so 'avoided answering' is correct. The infinitive 'to answer' is not used after 'avoid'; the bare verb 'answer' and the past form 'answered' cannot serve as the object of 'avoided'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Correct the verbs: (a) She has gone to Sylhet yesterday. (b) He is studying here since 2020. (c) When we reached the station, the train already left.",
                  "answer": "(a) She went to Sylhet yesterday. (b) He has been studying here since 2020. (c) When we reached the station, the train had already left."
                },
                {
                  "prompt": "Supply the correct form: If he ____ (study) hard, he would pass. / I wish I ____ (know) his address. / It is high time we ____ (start) the work.",
                  "answer": "studied; knew; started."
                },
                {
                  "prompt": "Explain the tense rule in reported speech and convert: He said, 'I am writing a letter.' / He said to me, 'Please wait.'",
                  "answer": "A past reporting verb shifts the present to the past: He said that he was writing a letter. A request is reported with an infinitive: He requested/asked me to wait."
                }
              ]
            },
            {
              "id": "en-grammar-corr-02",
              "title": "Subject–verb agreement, determiner, number and gender correction",
              "band": "P0",
              "priorityRank": 8,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Agreement and determiner errors hide behind interrupting phrases and misleading quantifiers. This card gives a reliable method: find the true subject, decide countability and number, then check the determiner, noun form or pronoun that must match it.",
              "clusters": [
                {
                  "title": "Finding the real subject: subject-verb agreement",
                  "minutes": 3,
                  "points": [
                    "Locate the finite verb, then ask 'who or what does it?' Ignore prepositional or parenthetical phrases between subject and verb: 'The box of pens is on the table.' 'The quality of the mangoes was not good.'",
                    "'One of + plural noun + singular verb': 'One of my friends is a doctor.' Each, every, either, neither, everyone, somebody, nobody, each of and neither of take a singular verb: 'Each of the boys has a book.' 'Neither of the two answers is correct.'",
                    "'A number of + plural noun + plural verb' ('A number of students are absent'), but 'the number of + plural noun + singular verb' ('The number of students is increasing'). 'Many a + singular noun + singular verb': 'Many a student is absent.'",
                    "Either ... or, neither ... nor and not only ... but also take a verb agreeing with the nearer subject: 'Neither the teacher nor the students were present.' Both ... and takes a plural verb. Subjects joined by with, as well as, along with, together with or no less than do not change the number of the first subject: 'The captain, as well as the players, was praised.'",
                    "Nouns plural in form but singular in meaning take singular verbs: news, mathematics, physics, economics, statistics (as a subject), measles, mumps, innings. 'The news is good.' 'Mathematics is my favourite subject.' Politics as a subject is singular, but as opinions it can be plural: 'His politics are left-wing.'",
                    "Collective nouns (team, family, committee, jury, government, crowd) take a singular verb when the group acts as one unit ('The team has won the match') and a plural verb when members act individually ('The team are divided in their opinions')."
                  ],
                  "check": {
                    "prompt": "Correct the verbs: The number of applicants ____ (is/are) increasing. / A number of applicants ____ (is/are) waiting. / Neither the manager nor the clerks ____ (was/were) present.",
                    "answer": "is; are; were."
                  }
                },
                {
                  "title": "Countable and uncountable nouns; quantifiers",
                  "minutes": 3,
                  "points": [
                    "Countable nouns have plural forms and take many, few, a few, fewer and number of: many books, few chairs, fewer mistakes. Uncountable nouns (advice, information, furniture, luggage, equipment, machinery, poetry, scenery, work, evidence, knowledge, progress, traffic, weather, bread, money) have no plural -s and take much, little, a little, less and amount of: much information, less furniture.",
                    "Do not write 'an advice', 'many informations', 'furnitures' or 'equipments'. Use partitives: a piece of advice, items of information, articles of furniture, pieces of equipment. 'Works' means writings or a factory ('the works of Tagore'), not a count of work.",
                    "'Few' and 'little' are negative (= hardly any); 'a few' and 'a little' are positive (= some): 'Few students passed' (almost none) against 'A few students passed' (some passed). 'Only a few' keeps the positive sense of 'some' while stressing smallness.",
                    "Less + uncountable ('less water, less time, less money'); fewer + plural countable ('fewer books, fewer people, fewer mistakes'). In formal usage 'less people' is treated as wrong and 'fewer people' as correct. 'Amount of' goes with uncountables; 'number of' with countables.",
                    "Much is used mainly in negatives and questions in statements ('I don't have much time'); many works in all sentence types with plural countables ('Many people came'). 'A lot of' and 'plenty of' work with both kinds of noun.",
                    "'Each' + singular countable noun can refer to two or more items taken individually ('Each of the two boys has a prize'); 'every' + singular countable noun views three or more items as a group ('Every boy was present') and cannot stand alone as a pronoun: write 'each of the boys' or 'every one of the boys', not 'every of the boys'."
                  ],
                  "check": {
                    "prompt": "Fill in: He gave me ____ (a few/a little) useful advice. / There are ____ (less/fewer) students in this class than before.",
                    "answer": "a little; fewer."
                  }
                },
                {
                  "title": "Determiners, articles and pronoun agreement",
                  "minutes": 3,
                  "points": [
                    "Articles: a/an with singular countable nouns; 'an' before a vowel sound ('an hour, an honest man, an M.A., an umbrella') and 'a' before a consonant sound ('a university, a European, a one-rupee note, a useful book'). The choice follows the sound, not the letter.",
                    "'The' goes with unique things ('the sun'), superlatives ('the best'), ordinals ('the first'), rivers, seas, oceans, mountain ranges and deserts ('the Padma, the Alps, the Sahara'), a whole class ('The cow is a useful animal'), and 'same' ('the same book').",
                    "No article before proper names of persons, countries, cities, single mountains, lakes or islands, languages, meals, games, and abstract nouns used generally (but 'the' stays in names such as the USA, the Netherlands and the Philippines). Institutions used for their normal purpose take no article ('He went to school' as a student), but take 'the' for another purpose or a particular building ('His father went to the school to meet the teacher').",
                    "'One of + plural noun' ('one of the best students'); 'each/every + singular noun'; 'all + plural or uncountable' ('all the students, all the water'); 'both + plural' ('both the boys'); 'either/neither of + plural noun/pronoun + singular verb' ('Neither of the two answers is correct').",
                    "A pronoun must match its antecedent in number, gender and person. 'Each of the girls has brought her own book.' With 'one', keep 'one ... one's': 'One should do one's duty' (not 'One should do his duty' in careful usage).",
                    "Avoid an unclear pronoun reference: in 'When the boy met his teacher, he was happy', 'he' could mean the boy or the teacher, so repeat the noun instead. Institutions are normally 'it/its' in formal English: 'The company offered its employees a bonus' (not 'their')."
                  ],
                  "check": {
                    "prompt": "Insert a/an/the where needed: He is ____ honest man. / ____ sun rises in ____ east. / She plays ____ football.",
                    "answer": "an; The, the; no article (plays football)."
                  }
                },
                {
                  "title": "Number, gender and other agreement traps",
                  "minutes": 3,
                  "points": [
                    "Compound nouns normally pluralise the last element ('boyfriends, grown-ups'), but noun + prepositional phrase compounds pluralise the first noun: 'mothers-in-law, passers-by, commanders-in-chief, men-of-war'. When the second element is man or woman, both parts become plural: 'men servants, women doctors'.",
                    "Numbers used as adjectives stay singular: 'a five-year-old boy', 'a ten-mile journey', 'two hundred books' (not 'two hundreds'), 'three dozen eggs', 'five thousand taka'. Use plural forms before 'of': 'hundreds of people', 'dozens of eggs', 'thousands of books'.",
                    "Pair nouns: 'a pair of shoes/trousers/scissors' as subject takes a singular verb when thought of as one unit ('A pair of trousers is lying on the bed'), but 'trousers' alone is plural ('My trousers are torn'). 'Means' and 'series' are the same in singular and plural: 'Every means has been tried'; 'Several means were tried.'",
                    "Gender pairs: man/woman, boy/girl, actor/actress, host/hostess, waiter/waitress, lion/lioness, hero/heroine, duke/duchess, king/queen, nephew/niece, bridegroom/bride, wizard/witch, sir/madam. 'Bride' pairs with 'bridegroom'. Gender-neutral nouns (baby, child, student, teacher, parent, cousin, friend, doctor) can refer to either sex.",
                    "In personifying style, ships and countries may be called 'she' ('Bangladesh is proud of her sons'); things and animals generally take 'it' unless an animal's sex is known.",
                    "Fractions of phrases: 'One-third of the work is done' (uncountable → singular); 'Two-thirds of the students are present' (plural countable → plural). With 'every ... and every ...' the verb stays singular: 'Every man and every woman has a vote.'"
                  ],
                  "check": {
                    "prompt": "Correct the nouns and numbers: (a) He bought two dozens eggs. (b) My trouser is torn. (c) I saw three women doctor.",
                    "answer": "(a) He bought two dozen eggs. (b) My trousers are torn. (c) I saw three women doctors."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct sentence.",
                  "options": [
                    "One of my friends are a doctor.",
                    "One of my friends is a doctor.",
                    "One of my friend is a doctor.",
                    "One of my friends were a doctor."
                  ],
                  "answer": 1,
                  "explanation": "The pattern is 'one of + plural noun + singular verb': 'One of my friends is a doctor.' A and D use plural verbs ('are', 'were') that agree with 'friends' instead of the head word 'one'; C uses the singular 'friend' where the plural is required after 'one of'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The number of students ____ increasing every year.",
                  "options": [
                    "are",
                    "were",
                    "is",
                    "have been"
                  ],
                  "answer": 2,
                  "explanation": "'The number of' means the total figure and takes a singular verb: 'The number of students is increasing.' 'Are', 'were' and 'have been' would be right with 'a number of students', which means 'several students' and takes a plural verb.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He gave me ____ useful advice.",
                  "options": [
                    "many",
                    "a few",
                    "an",
                    "a little"
                  ],
                  "answer": 3,
                  "explanation": "'Advice' is uncountable, so it takes 'a little'. 'Many' and 'a few' modify plural countable nouns; 'an' cannot modify an uncountable noun, and in any case 'useful' begins with a consonant sound, so 'a useful' would be the form required before a singular countable noun.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Neither the manager nor the clerks ____ present at the meeting.",
                  "options": [
                    "were",
                    "was",
                    "is",
                    "has been"
                  ],
                  "answer": 0,
                  "explanation": "With 'neither ... nor', the verb agrees with the nearer subject, 'clerks', which is plural, so 'were' is correct. 'Was', 'is' and 'has been' are singular forms and would fit only if the nearer subject were singular, as in 'Neither the clerks nor the manager was present.'",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "There are ____ students in this class than in the previous one.",
                  "options": [
                    "less",
                    "little",
                    "fewer",
                    "fewest"
                  ],
                  "answer": 2,
                  "explanation": "'Fewer' is the comparative for plural countable nouns and pairs with 'than': 'fewer students ... than'. 'Less' and 'little' are used with uncountables; 'fewest' is a superlative and cannot be followed by 'than' in this comparison.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "He is ____ honest man and works in ____ university.",
                  "options": [
                    "a; an",
                    "an; a",
                    "an; an",
                    "a; a"
                  ],
                  "answer": 1,
                  "explanation": "'Honest' begins with a vowel sound (the h is silent), so 'an honest man' is correct. 'University' begins with the consonant sound /j/, so 'a university' is correct. This shows that a/an follows sound, not spelling.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Correct these sentences: The number of students are rising. / Neither the manager nor the clerks was present. / The quality of the mangoes were not good.",
                  "answer": "The number of students is rising. / Neither the manager nor the clerks were present (the nearer subject 'clerks' is plural). / The quality of the mangoes was not good (the subject 'quality' is singular)."
                },
                {
                  "prompt": "Fill in with much/many, less/fewer or each/every: There isn't ____ water in the pot. / ____ than ten people attended. / ____ of the two boys has a prize.",
                  "answer": "much; Fewer; Each."
                },
                {
                  "prompt": "Give the plural forms: mother-in-law, passer-by, woman doctor, two dozen, a five-year-old boy.",
                  "answer": "mothers-in-law, passers-by, women doctors, two dozen (unchanged after a number), five-year-old boys (the compound adjective stays singular; the noun pluralises)."
                }
              ]
            },
            {
              "id": "en-grammar-xform-01",
              "title": "Transformation: sentence type, voice and degree",
              "band": "P1",
              "priorityRank": 60,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Transformation items reward pattern recognition rather than free composition: identify the clause structure, keep tense and auxiliaries intact in voice changes, and convert degree with the 'no other' and 'very few' triangles. This card drills each conversion until the moves are mechanical and the classic near-miss options are easy to reject.",
              "clusters": [
                {
                  "title": "Simple, compound and complex: identifying and converting",
                  "minutes": 3,
                  "points": [
                    "A simple sentence has one finite clause (one subject-verb core), even when it contains phrases or non-finite verb forms: 'Having finished his work, he went home' and 'He stood up and left' are both simple. 'He stood up and the guests left' is compound because it has two separate subject-verb cores.",
                    "A compound sentence joins two or more independent (coordinate) clauses with a coordinating conjunction (for, and, nor, but, or, yet, so) or a semicolon: 'He worked hard and passed' / 'He worked hard, so he passed.' Two verbs sharing one subject ('He came and sat down') do not make a compound sentence.",
                    "A complex sentence has one main clause plus at least one subordinate clause: 'Because he worked hard, he passed' (adverbial clause of reason), 'He who works hard succeeds' (adjective clause) and 'I know that he is honest' (noun clause). Removing the subordinate clause leaves a main clause that can still stand alone.",
                    "Simple to compound: expand a phrase or participle into a coordinate clause. 'Being ill, he did not come' becomes 'He was ill, and so he did not come' (or simply 'He was ill, so he did not come'). 'In spite of his poverty, he is honest' becomes 'He is poor, but he is honest.'",
                    "Compound to complex: replace the coordinator with a subordinator that preserves the logic. 'Work hard, or you will fail' becomes 'If you do not work hard, you will fail' (equivalently 'Unless you work hard, you will fail'), and 'He is poor but honest' becomes 'Though he is poor, he is honest.' Remember that 'because of' and 'in spite of' take a noun phrase, not a clause: 'Because of his poverty, he is honest' is simple, while 'Because he is poor, he is honest' is complex."
                  ],
                  "check": {
                    "prompt": "Classify each sentence as simple, compound or complex: (a) Having finished his work, he went home. (b) He finished his work and went home. (c) When he had finished his work, he went home.",
                    "answer": "(a) Simple: one finite verb 'went'; 'Having finished' is a participle phrase. (b) Simple: one subject 'He' with two verbs ('finished' and 'went'). (c) Complex: the subordinate clause 'When he had finished his work' is attached to the main clause 'he went home'."
                  }
                },
                {
                  "title": "Active to passive: tense-by-tense mechanics",
                  "minutes": 3,
                  "points": [
                    {
                      "type": "strip",
                      "title": "Passive transformation in three steps",
                      "steps": [
                        {
                          "label": "Object becomes subject",
                          "example": "the object of the active verb"
                        },
                        {
                          "label": "Verb becomes be + V3",
                          "example": "matching finite form of be + past participle"
                        },
                        {
                          "label": "Old subject becomes the “by” agent",
                          "example": "dropped when unknown, obvious or unimportant"
                        }
                      ],
                      "example": "'They are building a new bridge' becomes 'A new bridge is being built (by them).'"
                    },
                    "Keep the tense exactly: simple present am/is/are + V3; present continuous am/is/are being + V3; present perfect has/have been + V3; simple past was/were + V3; past continuous was/were being + V3; past perfect had been + V3; simple future will be + V3; future perfect will have been + V3; modals (can, must, should) + be + V3. 'They must obey the rules' becomes 'The rules must be obeyed.'",
                    "Progressive tenses work in the present and past continuous ('is building' becomes 'is being built'), but the perfect progressive ('has been building') has no natural passive and must be rephrased. The 'going to' future keeps its shape: 'They are going to repair the road' becomes 'The road is going to be repaired.'",
                    "Verbs with two objects allow two passives: 'They gave me a book' becomes 'I was given a book' (the indirect object as subject is the preferred form) or 'A book was given to me.' With explain, describe, suggest and announce the thing, not the person, must be the passive subject: 'He explained the rule to us' becomes 'The rule was explained to us,' not 'We were explained the rule.'",
                    "Complements and following verbs survive the change: 'They elected him chairman' becomes 'He was elected chairman,' and 'I want him to do it' becomes 'I want it to be done.' After make, see, hear and feel the bare infinitive takes 'to' in the passive: 'They made him work late' becomes 'He was made to work late.' After 'let' use 'be allowed to': 'They let him go' becomes 'He was allowed to go.'"
                  ],
                  "check": {
                    "prompt": "Put into the passive: (a) They are going to repair the road. (b) They made him work late. (c) I want him to do it.",
                    "answer": "(a) The road is going to be repaired. (b) He was made to work late; the 'to' returns after 'made' in the passive. (c) I want it to be done."
                  }
                },
                {
                  "title": "Special passives, questions and verbs without a passive",
                  "minutes": 3,
                  "points": [
                    "Imperatives: 'Open the door' becomes 'Let the door be opened,' and the negative 'Do not open the door' becomes 'Let the door not be opened.' A polite request takes a different frame: 'Please help me' becomes 'You are requested to help me.' Using 'You are requested to...' for a plain command is a common over-correction.",
                    "Wh-questions keep the question word first and invert the auxiliary: 'Who broke the window?' becomes 'By whom was the window broken?'; 'What are you doing?' becomes 'What is being done by you?'; 'Did he write the letter?' becomes 'Was the letter written by him?' Option traps usually keep active word order ('By whom the window was broken?').",
                    "Impersonal reporting passives: 'People say that he is honest' becomes 'It is said that he is honest' or 'He is said to be honest.' For a past event, 'They believe that he died in 1990' becomes 'It is believed that he died in 1990' or 'He is believed to have died in 1990'; the perfect infinitive 'to have died' marks the earlier action.",
                    "Intransitive verbs (sleep, arrive, happen, occur, rise, die) and state or possession verbs (resemble, lack, own, possess, have meaning 'possess', suit meaning 'fit', comprise, consist of, cost) are not used in the passive. 'He resembles his father' and 'The book costs fifty taka' have no passive equivalents in standard English.",
                    "Active forms with passive sense and quasi-passive forms are not true passives: 'This cloth feels soft,' 'The book sells well,' 'The house is under construction,' 'The problem is worth solving' and 'The essay is readable.' 'Get' + V3 (get married, get lost, get hurt, get arrested) is an informal passive-like form and is not the standard passive expected in transformation items."
                  ],
                  "check": {
                    "prompt": "Change the voice: (a) Who wrote this letter? (b) Please help me. (c) They believe that he died in 1990.",
                    "answer": "(a) By whom was this letter written? (b) You are requested to help me. (c) It is believed that he died in 1990. / He is believed to have died in 1990."
                  }
                },
                {
                  "title": "Degree: positive, comparative and superlative triangles",
                  "minutes": 3,
                  "points": [
                    "Core triangle (all are alike, none is higher): 'No other boy in the class is as tall as Rafi' becomes 'Rafi is taller than any other boy in the class' becomes 'Rafi is the tallest boy in the class.' Use 'any other' so that Rafi is excluded from the group he is compared with.",
                    "The 'very few' triangle (a few are equal, the rest are below): 'Very few cities in the world are as old as this' becomes 'This is older than most other cities in the world' becomes 'This is one of the oldest cities in the world.' Superlatives shaped 'one of the + superlative + plural noun' always convert to 'very few ... as ... as.'",
                    "Unequal comparison flips the subject: 'Rafi is not as tall as Karim' becomes 'Karim is taller than Rafi.' 'Karim is as good as Rafi' can become 'Rafi is not better than Karim,' but not 'Rafi is worse than Karim,' which says something stronger than the original.",
                    "Other fixed moves: 'The more you read, the more you learn' keeps its double comparative; 'He is taller than all other boys' becomes 'He is the tallest of all boys' (never 'the tallest of all other boys'); a possessive replaces 'the' before a superlative: 'He is my best friend,' not 'He is my the best friend.'",
                    "Exam traps: double comparatives and superlatives ('more better', 'most tallest') are wrong; use 'than' after a comparative and 'of/in' after a superlative; keep the comparison logical. 'Dhaka is bigger than any city in Bangladesh' is false because Dhaka is itself a city in Bangladesh, so the correct form is 'Dhaka is bigger than any other city in Bangladesh.'"
                  ],
                  "check": {
                    "prompt": "'Dhaka is one of the biggest cities in Bangladesh.' Rewrite it in the positive and comparative degrees.",
                    "answer": "Positive: Very few cities in Bangladesh are as big as Dhaka. Comparative: Dhaka is bigger than most other cities in Bangladesh."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the correct passive form of 'Who broke the window?'",
                  "options": [
                    "Who was broken the window?",
                    "By whom the window was broken?",
                    "Whom was the window broken by?",
                    "By whom was the window broken?"
                  ],
                  "answer": 3,
                  "explanation": "'Who' as the agent becomes 'By whom', and the question keeps auxiliary-before-subject order: 'By whom was the window broken?' Option A makes the window the subject of 'broke' incorrectly; B has statement order ('the window was') inside a question; C uses 'whom' without 'by' and the wrong word order.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct passive form of 'Open the door.'",
                  "options": [
                    "Let the door be opened.",
                    "The door is opened.",
                    "You are requested to open the door.",
                    "The door was opened by you."
                  ],
                  "answer": 0,
                  "explanation": "A plain command in the passive uses 'Let + object + be + past participle', so 'Let the door be opened' is correct. Option B is a statement that loses the command force; C is the pattern for a polite request ('Please open the door'), not a direct order; D changes the tense to the past.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following is the correct simple-sentence form of 'He worked hard and passed the examination'?",
                  "options": [
                    "He worked hard, so he passed the examination.",
                    "He worked hard because he passed the examination.",
                    "Working hard, he passed the examination.",
                    "If he worked hard, he passed the examination."
                  ],
                  "answer": 2,
                  "explanation": "'Working hard, he passed the examination' has only one finite verb ('passed'), so it is simple; 'Working hard' is a participle phrase. Option A is still compound, B and D are complex, and B also reverses the cause-and-effect relation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "'The Padma is the longest river in Bangladesh.' Which sentence is its correct positive-degree transformation?",
                  "options": [
                    "Very few rivers in Bangladesh are as long as the Padma.",
                    "No other river in Bangladesh is as long as the Padma.",
                    "The Padma is longer than any river in Bangladesh.",
                    "No other river in Bangladesh is longer than the Padma."
                  ],
                  "answer": 1,
                  "explanation": "A superlative of the form 'the + superlative + in' converts to 'No other ... as + positive + as': 'No other river in Bangladesh is as long as the Padma.' Option A is the pattern for 'one of the longest rivers'; C is comparative in form and illogical because the Padma is itself a river in Bangladesh; D is a comparative sentence, not positive degree, even though it is true.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following sentences cannot be changed into the passive voice?",
                  "options": [
                    "They elected him chairman.",
                    "She wrote a letter.",
                    "He resembles his father.",
                    "The teacher praised him."
                  ],
                  "answer": 2,
                  "explanation": "'Resemble' is a state verb that is not used in the passive, so 'He resembles his father' has no passive form. The others passivise normally: 'He was elected chairman' (the complement stays), 'A letter was written by her' and 'He was praised by the teacher.'",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correct passive form of 'They made him work all day.'",
                  "options": [
                    "He was made work all day.",
                    "He was made to work all day.",
                    "He was made worked all day.",
                    "He was making to work all day."
                  ],
                  "answer": 1,
                  "explanation": "After 'make' the bare infinitive in the active ('him work') becomes a to-infinitive in the passive: 'He was made to work all day.' Option A drops the required 'to'; C wrongly uses a past participle after 'made'; D keeps the active progressive and is ungrammatical.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Turn 'He is ill. He cannot attend the class.' into (a) a simple sentence, (b) a compound sentence and (c) a complex sentence.",
                  "answer": "(a) Being ill, he cannot attend the class. (b) He is ill, so he cannot attend the class. (c) As he is ill, he cannot attend the class. (Also acceptable for (c): He cannot attend the class because he is ill.)"
                },
                {
                  "prompt": "Change the voice: (a) Please help me. (b) Who wrote this letter? (c) People believe that he died in 1990.",
                  "answer": "(a) You are requested to help me. (b) By whom was this letter written? (c) It is believed that he died in 1990. / He is believed to have died in 1990."
                },
                {
                  "prompt": "'Very few players in the team are as skilled as Salam.' Rewrite it in the comparative and superlative degrees.",
                  "answer": "Comparative: Salam is more skilled than most other players in the team. Superlative: Salam is one of the most skilled players in the team."
                }
              ]
            },
            {
              "id": "en-grammar-idiom-01",
              "title": "Idioms and phrases: meaning, kind and identification",
              "band": "P1",
              "priorityRank": 61,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Idiom items are meaning-in-context questions: the words are fixed, the meaning is figurative, and distractors are built from the literal image or from an idiom sharing the same keyword. This card organises phrasal verbs by their particles, gives the standard idiom meanings, and trains you to identify the kind of expression as well as its sense.",
              "clusters": [
                {
                  "title": "Idiom, phrase and kind: what the item is really testing",
                  "minutes": 3,
                  "points": [
                    "An idiom is a fixed group of words whose figurative meaning cannot be worked out from the individual words: 'to turn a deaf ear' means to refuse to listen, not literally to lose one's hearing. Because the wording is fixed, idioms resist changes of article, number or word order ('kick the bucket,' not 'kick the buckets').",
                    "A phrase is any group of words acting as one grammatical unit without a subject and finite verb ('in spite of', 'look after'); an idiom is defined by its non-literal meaning and may be a phrase, a clause or a whole sentence. Every multi-word idiom is a phrase, but not every phrase is an idiom.",
                    "Kinds: phrasal verbs (verb + particle: give up, break down); prepositional idioms or compound prepositions (in spite of, at daggers drawn, by and large); binomial pairs (safe and sound, bread and butter, pros and cons - fixed order, joined by 'and' or 'or'); similes (as brave as a lion, as white as snow); compound idioms (a bolt from the blue, a white elephant); and proverbs (a stitch in time saves nine - complete sentences giving advice).",
                    "Proverbs and idioms overlap in function but differ in form: a proverb is a full sentence stating a general truth or piece of advice ('Look before you leap'), while an idiom is a word-group that slots into a sentence ('to bell the cat'). 'To cry over spilt milk' is an idiomatic phrase; 'Don't cry over spilt milk' used as an admonition has proverbial force.",
                    "Exam method: read the whole sentence, paraphrase the highlighted expression in plain words first, and only then match an option. Wrong options usually take the literal image (a white elephant = an actual elephant), borrow a neighbouring idiom with the same keyword (let the cat out of the bag versus rain cats and dogs), or reverse the emotion (add fuel to the fire versus pour oil on troubled waters)."
                  ],
                  "check": {
                    "prompt": "Classify each expression: (a) look after, (b) in spite of, (c) safe and sound, (d) as good as gold, (e) a stitch in time saves nine.",
                    "answer": "(a) Phrasal verb; (b) prepositional phrase (compound preposition); (c) binomial pair; (d) simile; (e) proverb."
                  }
                },
                {
                  "title": "Phrasal verbs of look, put, turn, break and give",
                  "minutes": 3,
                  "points": [
                    "Look: look after = take care of; look for = search for; look into = investigate; look over = inspect or examine; look out = beware; look down upon = despise; look up to = respect; look forward to = await with pleasure and take a noun or gerund ('look forward to meeting you'); look up = search for information in a dictionary or reference.",
                    "Put: put off = postpone; put out = extinguish (a fire or light); put on = wear or gain (weight); put up = offer accommodation, build or raise; put up with = tolerate; put down = write down, suppress or humiliate; put forward = propose; put by = save for later.",
                    "Turn: turn down = reject or lower the volume; turn up = arrive, appear or raise the volume; turn out = prove to be or expel; turn over = hand over or overturn; turn into = convert into; turn against = become hostile towards; turn to = seek help from; turn a deaf ear to = refuse to listen.",
                    "Break: break out = begin suddenly (war, disease, fire); break down = stop working, lose emotional control or fail; break into = enter by force; break up = end a relationship or meeting; break off = stop suddenly (talks, an engagement); break through = make a way past a barrier; break in = enter illegally or interrupt.",
                    "Give: give up = quit or abandon; give in = surrender or yield; give away = distribute or betray a secret; give out = distribute or become exhausted; give off = emit (smell, light, heat); give rise to = cause or produce; give back = return; give way to = yield to or be replaced by."
                  ],
                  "check": {
                    "prompt": "Fill in the particle: (a) The fire broke ___ at midnight. (b) She could not put ___ with the noise. (c) He turned ___ my offer of help.",
                    "answer": "(a) out = began suddenly; (b) up = could not tolerate the noise; (c) down = rejected my offer."
                  }
                },
                {
                  "title": "Phrasal verbs of take, make, get, come, call, carry, set, bring and run",
                  "minutes": 3,
                  "points": [
                    "Take and make: take after = resemble a parent; take over = assume control; take off = remove or leave the ground; take up = begin a hobby or occupy space or time; take to = develop a liking for; take in = deceive or understand; take on = undertake work or responsibility; take aback = surprise. Make up = invent, reconcile, compose or compensate ('make up for' = compensate); make out = understand or see clearly; make off with = steal and flee; make for = move towards.",
                    "Get and come: get over = recover from illness or shock; get along or get on with = have a good relationship; get by = manage to survive; get through = pass an examination or finish; get rid of = eliminate; get at = reach or imply; get off = leave a vehicle; get on = board a vehicle. Come across = find or meet by chance; come by = obtain; come about = happen; come up with = think of or produce; come round = regain consciousness or visit; come in for = receive criticism or praise.",
                    "Call and carry: call off = cancel; call on = visit a person or appeal to; call at = visit a place; call for = demand or require; call up = telephone or summon; call in = summon a doctor or withdraw from circulation; call out = shout. Carry on = continue; carry out = execute or fulfil orders or a plan; carry off = win or cause death; carry away = excite so that one loses self-control ('be carried away'); carry about = take with one.",
                    "Set and bring: set off = start a journey or cause an explosion; set out = begin a journey or state clearly; set up = establish or erect; set aside = reserve or annul; set in = begin and seem likely to continue (rain, winter); set about = begin a task; set back = delay or hinder; set down = write down. Bring about = cause; bring up = rear a child or raise a topic; bring out = publish or reveal; bring down = lower or overthrow; bring forward = propose or move to an earlier time.",
                    "Run and go: run out of = exhaust a supply; run over = knock down with a vehicle or overflow; run into = meet by chance or collide with; run after = chase; run through = read quickly or squander; run up = accumulate a bill; run down = lose strength or criticize. Go through = examine or endure; go over = review; go back on = break a promise; go without = manage without; go off = explode, go bad (food) or ring; go on = continue; go by = pass or be guided by."
                  ],
                  "check": {
                    "prompt": "Fill in the missing words: (a) The meeting was called ___ at the last moment. (b) The car ran ___ the dog. (c) He promised to stand by me but went ___ on his word.",
                    "answer": "(a) off = cancelled; (b) over = knocked down; (c) back = broke his promise."
                  }
                },
                {
                  "title": "Idiomatic expressions and the traps built into the options",
                  "minutes": 3,
                  "points": [
                    "Animals and colours: a white elephant = a costly but useless possession; once in a blue moon = very rarely; a bolt from the blue = a sudden, unexpected shock; to show the white feather = to show cowardice; a dark horse = an unexpected winner; to let the cat out of the bag = reveal a secret; to bell the cat = undertake a risky task; to smell a rat = suspect something wrong; a fish out of water = someone uncomfortable and out of place; to rain cats and dogs = rain heavily.",
                    "Body parts: to keep an eye on = watch carefully; the apple of one's eye = a dearest person; to turn a blind eye to = deliberately ignore; to see eye to eye = agree completely; to be all ears = listen eagerly; to have an axe to grind = have a selfish motive; to keep one's head = stay calm; to lose heart = become discouraged; to do something with a heavy heart = do it with sadness; at one's wit's end = completely puzzled and at a loss.",
                    "Money, work and effort: to make both ends meet = live within one's income; to burn the midnight oil = work or study late into the night; to keep body and soul together = manage to stay alive; to be in hot water = be in trouble; to be in the same boat = be in the same difficulty; to pull one's weight = do one's fair share; to take a back seat = accept an inferior or less active role; to play second fiddle = take a subordinate role.",
                    "Situations and actions: to add fuel to the fire = make matters worse; to pour oil on troubled waters = calm a dispute; to nip in the bud = stop something bad at an early stage; to make a mountain out of a molehill = exaggerate a small problem; to cry over spilt milk = regret what cannot be undone; to beat about the bush = avoid coming to the point; to hit the nail on the head = describe the situation exactly; to turn over a new leaf = begin a better way of life; to take to task = reprimand; to carry coals to Newcastle = do something unnecessary because it is already plentiful there.",
                    "Order, confusion and secrecy: at daggers drawn = in bitter enmity; at loggerheads = in disagreement; at sixes and sevens = in disorder or confusion; at the eleventh hour = at the last possible moment; in the nick of time = just in time; in cold blood = deliberately and cruelly; in black and white = in writing or print; in a nutshell = in brief; under a cloud = under suspicion or in disgrace; in the wake of = following closely after; a storm in a tea-cup = great fuss about a trifle; a wet blanket = a person who spoils others' enjoyment."
                  ],
                  "check": {
                    "prompt": "Give the meaning of: a bolt from the blue, to bell the cat, at loggerheads, a wet blanket, to nip in the bud.",
                    "answer": "A sudden and unexpected shock; to undertake a risky task; in disagreement; a person who spoils others' enjoyment; to stop something bad at an early stage."
                  }
                }
              ],
              "drill": [
                {
                  "q": "In the sentence 'He let the cat out of the bag at the party,' the idiom 'let the cat out of the bag' means that he:",
                  "options": [
                    "made a great noise",
                    "started a quarrel",
                    "revealed a secret",
                    "broke his promise"
                  ],
                  "answer": 2,
                  "explanation": "'To let the cat out of the bag' means to reveal a secret, often unintentionally, so option C is correct. Option A confuses it with 'rain cats and dogs' (to rain heavily); B confuses it with 'to fight like cats and dogs' (to quarrel fiercely); D matches no cat idiom.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The new stadium turned out to be a white elephant because nobody could afford its upkeep. Here 'a white elephant' means:",
                  "options": [
                    "a valuable national asset",
                    "a symbol of hard work",
                    "a source of steady income",
                    "a costly but useless possession"
                  ],
                  "answer": 3,
                  "explanation": "'A white elephant' is a possession that is expensive to keep and gives little or no useful return; the clause 'nobody could afford its upkeep' confirms this. Options A and C reverse the meaning, and B takes the white colour as a symbol of purity or hard work, which the idiom does not carry.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The two brothers are at daggers drawn over the family property. The idiom 'at daggers drawn' means:",
                  "options": [
                    "fighting with real weapons",
                    "in bitter enmity",
                    "in complete agreement",
                    "in financial difficulty"
                  ],
                  "answer": 1,
                  "explanation": "'At daggers drawn' means in bitter enmity, ready to quarrel or fight. Option A takes the image literally; C is the opposite ('to see eye to eye'); D confuses the expression with 'in hot water' or 'in the red', which concern trouble or money, not hostility.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The meeting was ______ because the chairman was ill.",
                  "options": [
                    "called off",
                    "called on",
                    "called at",
                    "called up"
                  ],
                  "answer": 0,
                  "explanation": "'Call off' means cancel, which fits a meeting that does not take place. 'Call on' means visit a person or appeal to someone; 'call at' means visit a place; 'call up' means telephone or summon, so none of them expresses cancellation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the meaning of the idiom 'to pour oil on troubled waters'.",
                  "options": [
                    "to make a quarrel worse",
                    "to take advantage of confusion",
                    "to calm a dispute",
                    "to do something unnecessary"
                  ],
                  "answer": 2,
                  "explanation": "'To pour oil on troubled waters' means to calm a dispute or soothe angry feelings. Option A is 'to add fuel to the fire'; B is 'to fish in troubled waters'; D is 'to carry coals to Newcastle'. All three are common distractors because they share the imagery of fire, water or carrying.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following is an example of a binomial pair?",
                  "options": [
                    "look after",
                    "in spite of",
                    "as brave as a lion",
                    "safe and sound"
                  ],
                  "answer": 3,
                  "explanation": "'Safe and sound' is a binomial pair: two words of the same class joined by 'and' in a fixed order. 'Look after' is a phrasal verb, 'in spite of' is a prepositional phrase, and 'as brave as a lion' is a simile.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Give the meanings of: look after, look into, put off, put up with, break down, bring about, call off, carry out.",
                  "answer": "Take care of; investigate; postpone; tolerate; stop working (or lose emotional control); cause; cancel; execute or fulfil."
                },
                {
                  "prompt": "Give the meanings of these idioms: a bolt from the blue, a white elephant, to bell the cat, to nip in the bud, to burn the midnight oil, to make both ends meet, to cry over spilt milk, at one's wit's end.",
                  "answer": "A sudden and unexpected shock; a costly but useless possession; to undertake a risky task; to stop something bad at an early stage; to work or study late into the night; to live within one's income; to regret what cannot be undone; completely puzzled and at a loss."
                },
                {
                  "prompt": "Name the kind of each expression and give its meaning: give up, in spite of, safe and sound, as bold as brass, a stitch in time saves nine, to smell a rat.",
                  "answer": "Phrasal verb = quit or abandon; prepositional phrase (compound preposition) = despite; binomial pair = unharmed and secure; simile = very bold; proverb = timely action prevents a bigger problem; idiom = suspect something wrong."
                }
              ]
            },
            {
              "id": "en-grammar-word-01",
              "title": "Synonyms, antonyms, spellings and word formation",
              "band": "P2",
              "priorityRank": 152,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Vocabulary and spelling items are decided by small details: a synonym that fits the sentence's tone, a confusable pair separated by function, a doubled consonant, or the right suffix for the required word class. This card groups those details into rules and families so that each item can be checked rather than guessed.",
              "clusters": [
                {
                  "title": "Synonyms and antonyms: context first, then the fine difference",
                  "minutes": 3,
                  "points": [
                    "Replace-and-test: put the candidate into the original sentence and check meaning, tone, grammar and collocation. 'He is a candid person' accepts frank or open, while 'a candid photograph' means an unposed one. Most synonym distractors sit in the same general meaning area but differ in strength, formality or part of speech.",
                    "Standard synonym sets: candid = frank/open; diligent = industrious/hard-working; frugal = thrifty/economical; augment = increase; mitigate = alleviate/lessen; obsolete = out of date; lucid = clear; wary = cautious; docile = obedient; tenacious = persistent; meticulous = very careful; gregarious = sociable; reticent = reserved; eloquent = fluent/persuasive; erudite = learned; squander = waste; vigilant = watchful; zealous = enthusiastic.",
                    "Antonyms are commonly formed with negative prefixes: un- (unfair, unhappy), dis- (dishonest, disagree), non- (non-violent), in- (inactive, invisible), im- before b, m, p (imbalance, immortal, impossible), il- before l (illegal, illiterate), ir- before r (irregular, irresponsible), anti- (anti-war), de- (devalue) and under- (underestimate). 'Mis-' (misunderstand) means wrongly, not the opposite.",
                    "Prefix traps: 'invaluable' means priceless, not 'not valuable'; 'inflammable' means easily set on fire, not 'not flammable'; 'infamous' means well known for something bad, not 'not famous'; 'priceless' means extremely valuable. These items look like negatives but are not, and they are common wrong options in antonym questions.",
                    "Antonym pairs to keep straight: frugal - extravagant/wasteful; augment - diminish/reduce; transparent - opaque; benign - harmful/malignant; hostile - friendly; permanent - temporary; voluntary - compulsory; optimist - pessimist; ancient - modern; expand - contract; scarcity - abundance; praise - criticize."
                  ],
                  "check": {
                    "prompt": "Give one synonym and one antonym for each: candid, frugal, augment, obsolete, transparent.",
                    "answer": "candid: frank / evasive (or secretive); frugal: thrifty / extravagant; augment: increase / diminish; obsolete: out of date / modern; transparent: clear / opaque."
                  }
                },
                {
                  "title": "Confusable words, homophones and parts of speech",
                  "minutes": 3,
                  "points": [
                    "affect (verb: to influence) versus effect (noun: result; verb: to bring about); advice (noun) versus advise (verb); practice (noun in British English) versus practise (verb in British English); principal (adjective: main; noun: head of a school) versus principle (noun: rule or belief); stationary (not moving) versus stationery (writing materials).",
                    "complement (that which completes) versus compliment (praise); desert (noun: arid land, stress on the first syllable; verb: to abandon, stress on the second) versus dessert (the sweet course of a meal); loose (not tight) versus lose (to misplace or fail to keep); personal (private) versus personnel (staff); quiet (silent) versus quite (fairly, completely); diary (journal) versus dairy (milk products).",
                    "More pairs: beside (next to) versus besides (in addition to); eligible (qualified) versus illegible (unreadable); eminent (famous) versus imminent (about to happen); altar (place of worship) versus alter (change); canvas (cloth) versus canvass (seek votes); cite (quote) versus site (place) versus sight (vision); council (governing body) versus counsel (advice or a lawyer); dual (twofold) versus duel (a fight); born (given birth) versus borne (carried; past participle of bear).",
                    "Stress separates many noun and verb pairs of two syllables: noun RE-cord, PRE-sent, CON-duct, OB-ject, PRO-duce, EX-port versus verb re-CORD, pre-SENT, con-DUCT, ob-JECT, pro-DUCE, ex-PORT. Some words keep one form across classes: 'fast' (adjective, adverb, verb), 'round' (adjective, noun, verb, preposition, adverb) and 'like' (verb, preposition, noun).",
                    "In sentence-completion items decide the slot before choosing the word: after an article, possessive or adjective you need a noun ('a bad effect', 'his advice'); after 'to' or a modal you need a base verb ('will affect', 'to advise'); before a noun you need an adjective ('effective steps'). A word family such as care, careful, carefully, carefulness, careless, carelessly, carelessness is built by matching the suffix to the slot."
                  ],
                  "check": {
                    "prompt": "Choose the correct word: (a) The medicine had no ___ on the patient. (b) The ___ of the school addressed us. (c) Please ___ me on my success. (d) The snake remained ___ in the grass.",
                    "answer": "(a) effect (noun = result); (b) principal (head of a school); (c) compliment (praise); (d) stationary (not moving)."
                  }
                },
                {
                  "title": "Spelling rules and high-risk spellings",
                  "minutes": 3,
                  "points": [
                    "i before e except after c when the sound is long e: believe, piece, achieve, field; after c: receive, deceive, ceiling, receipt. Exceptions to memorise: seize, weird, leisure, neither, either, foreign, height, forfeit, counterfeit, protein. When the letters do not represent a long e sound the rule does not apply: eight, weigh, neighbour, their, heir.",
                    "A final silent e is dropped before a vowel suffix: make becomes making, write becomes writing, use becomes usable, arrive becomes arrival; it is kept before a consonant suffix (careful, hopeful) and after soft c or g before -able or -ous to preserve the soft sound: noticeable, manageable, courageous. A final y after a consonant becomes i before most suffixes: happy becomes happiness, carry becomes carried, try becomes tried; but carry becomes carrying, try becomes trying, and shy becomes shyness, dry becomes dryness.",
                    "Double the final consonant when a single vowel precedes a final single consonant and the last syllable is stressed: begin becomes beginning, prefer becomes preferred, refer becomes referred, occur becomes occurred, admit becomes admitted, commit becomes committed, forbid becomes forbidden. Do not double when the stress falls earlier or a vowel pair precedes the last consonant: offer becomes offered, visit becomes visited, open becomes opened, suffer becomes suffered, rain becomes raining, show becomes showing, grow becomes growing.",
                    "A final c adds k before -ing or -ed: panic becomes panicked, picnic becomes picnicking, traffic becomes trafficking. British English doubles l after a single vowel in unstressed syllables (travel becomes travelled, cancel becomes cancelled, fulfil becomes fulfilled), while American English usually keeps one l (traveled, canceled). Only 'supersede' ends in -sede; only 'exceed', 'proceed' and 'succeed' end in -ceed; most others (accede, concede, precede, recede, intercede) end in -cede.",
                    "High-risk spellings: accommodation (double c, double m), occurrence (double r, double c), embarrassing (double r, double s), harassment (one r, double s), possession (double s, double s), committee (double m, double t, double e), necessary (one c, double s), separate (sep-a-rate), definitely (de-fin-ite-ly), maintenance (main-ten-ance), pronunciation (from pronounce but pro-nun-ci-a-tion), questionnaire (double n), conscience, rhythm, liaison, bureaucracy, millennium (double l, double n)."
                  ],
                  "check": {
                    "prompt": "Correct these spellings and state the rule involved: recieve, begining, occured, accomodation, seperate.",
                    "answer": "receive (i before e except after c); beginning (double the final n of begin before -ing); occurred (double the final r of occur before -ed); accommodation (double c and double m); separate (-par- not -per-)."
                  }
                },
                {
                  "title": "Word formation: prefixes, suffixes and word families",
                  "minutes": 3,
                  "points": [
                    "Prefixes mostly change meaning and keep the word class: un-, dis-, in-/im-/il-/ir- (not), mis- (wrongly), non- (not), re- (again), pre- (before), post- (after), over- (too much), under- (too little), sub- (under), super- (above), anti- (against), auto- (self), tele- (far), bi- (two), mono- (one), multi- (many), semi- (half), hyper- (excessive), counter- (against).",
                    "Noun suffixes: -ment (movement), -tion/-sion/-ation (decision, revision, education), -ness (kindness), -ity (ability), -ance/-ence (assistance, obedience), -ship (friendship), -hood (childhood), -dom (freedom), -ism (patriotism), -ist (artist), -er/-or/-ar (writer, actor, scholar), -ee (employee = one who receives; compare employer), -age (passage), -ure (failure), -th (growth, length; strength from strong).",
                    "Adjective suffixes: -ful (careful), -less (careless), -ous (famous, dangerous), -ive (active), -able/-ible (comfortable, visible), -al (national), -ic/-ical (historic, historical), -y (rainy), -ary (necessary), -ish (childish), -like (lifelike), -ed/-ing (interested, interesting). Verb suffixes: -ify (simplify), -ize/-ise (modernize), -en (strengthen, widen), -ate (activate). Adverbs are mainly formed with -ly (quickly), with -ward/-wards (onward) and -wise (clockwise).",
                    "-able or -ible: -able is the usual choice with full English words (comfort becomes comfortable, enjoy becomes enjoyable, suit becomes suitable, depend becomes dependable, remark becomes remarkable); -ible is usual with Latin roots that have no free base (visible, possible, sensible, credible, horrible, terrible, eligible). Drop a final silent e (value becomes valuable) and change y to i after a consonant (rely becomes reliable, vary becomes variable).",
                    "Word-class traps: friendly, lonely, lovely, lively, costly, timely, orderly, cowardly and likely are adjectives, not adverbs, despite the -ly ending; form nouns with -ness (friendliness, loneliness) and express the adverb with 'in a ... way'. Also keep apart 'hardly' (scarcely) from 'hard' (the adverb of hard), 'lately' (recently) from 'late', 'highly' (very much) from 'high', and 'deadly' (fatal) from 'dead'."
                  ],
                  "check": {
                    "prompt": "Build the word families: decide (noun and adjective), arrive (noun), care (adjective and adverb), strength (adjective and verb), rely (adjective and noun), friend (adjective and noun).",
                    "answer": "decide: decision, decisive; arrive: arrival; care: careful/careless, carefully/carelessly; strength: strong, strengthen; rely: reliable, reliability; friend: friendly, friendliness."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Choose the synonym of 'meticulous'.",
                  "options": [
                    "careless",
                    "very careful",
                    "very wealthy",
                    "quick-tempered"
                  ],
                  "answer": 1,
                  "explanation": "'Meticulous' means showing great attention to detail, hence very careful. 'Careless' is its opposite; 'very wealthy' confuses it with 'opulent' or 'affluent'; 'quick-tempered' confuses it with 'irritable'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the word that is opposite in meaning to 'transparent'.",
                  "options": [
                    "clear",
                    "obvious",
                    "opaque",
                    "fragile"
                  ],
                  "answer": 2,
                  "explanation": "'Transparent' means allowing light through or easy to see; 'opaque' means not allowing light through, so it is the antonym. 'Clear' and 'obvious' are synonyms in the figurative sense, and 'fragile' is unrelated.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following spellings is correct?",
                  "options": [
                    "acomodation",
                    "accomodation",
                    "acommodation",
                    "accommodation"
                  ],
                  "answer": 3,
                  "explanation": "'Accommodation' has double c and double m. Each other option fails one of these doubles: A has single c and single m, B has single c, and C has single c (though double m).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The medicine had no ______ on the patient.",
                  "options": [
                    "affect",
                    "effect",
                    "effective",
                    "affection"
                  ],
                  "answer": 1,
                  "explanation": "'Effect' is the noun meaning result and fits after 'no'. 'Affect' is a verb meaning to influence, 'effective' is an adjective meaning successful, and 'affection' is a noun meaning fondness, which does not fit the medical context.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The noun form of 'decide' is:",
                  "options": [
                    "deciding",
                    "decisive",
                    "decision",
                    "decidedly"
                  ],
                  "answer": 2,
                  "explanation": "'Decision' is the noun formed with -sion. 'Decisive' is the adjective meaning able to make decisions quickly, 'decidedly' is an adverb, and 'deciding' is the participle or gerund form, not the standard abstract noun.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The ______ reason for his failure was lack of practice.",
                  "options": [
                    "principal",
                    "principle",
                    "principally",
                    "principled"
                  ],
                  "answer": 0,
                  "explanation": "'Principal' as an adjective means main or most important, so 'principal reason' is correct. 'Principle' is a noun meaning a rule or belief; 'principally' is an adverb; 'principled' is an adjective meaning having strong moral principles and does not mean 'main'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Give one synonym for each: candid, diligent, frugal, augment, meticulous, obsolete, lucid, tenacious.",
                  "answer": "Frank (or open); hard-working (or industrious); thrifty (or economical); increase; very careful; out of date; clear; persistent."
                },
                {
                  "prompt": "Form opposites with the correct negative prefix: possible, legal, regular, responsible, honest, obedient, visible. Explain the choice of in-/im-/il-/ir-.",
                  "answer": "Impossible, illegal, irregular, irresponsible, dishonest, disobedient, invisible. im- is used before b, m and p; il- before l; ir- before r; in- elsewhere; un- and dis- are native English prefixes used with many words."
                },
                {
                  "prompt": "Correct these misspellings and state the rule involved: recieve, begining, occured, accomodation, seperate, definately.",
                  "answer": "Receive (i before e except after c); beginning (double n); occurred (double r); accommodation (double c, double m); separate (-par-); definitely (de-fin-ite-ly, no a)."
                }
              ]
            },
            {
              "id": "en-grammar-comp-01",
              "title": "Parts of a paragraph, letter and application",
              "band": "P3",
              "priorityRank": 223,
              "minutes": 15,
              "strengthTags": [
                "english-grammar"
              ],
              "patternId": "en-pat-2",
              "ready": true,
              "why": "Composition items ask you to recognise the named parts of a paragraph, letter or application, to spot the sentence that breaks unity, and to choose the transition or salutation-close pairing that fits the register. This card maps each part to its function and drills the errors that examiners build into the options.",
              "clusters": [
                {
                  "title": "Paragraph: parts and the controlling idea",
                  "minutes": 3,
                  "points": [
                    "A paragraph is a group of related sentences developing one main idea. Its three parts are the topic sentence, the supporting sentences and the concluding sentence; some descriptions add the transitional sentence, which links one paragraph to the next.",
                    "The topic sentence states the controlling idea in a complete sentence with a limited focus: 'Morning exercise has several benefits for students' can be supported, whereas 'Exercise is good' is too broad. It usually opens the paragraph (deductive order) and occasionally closes it (inductive order).",
                    "Supporting sentences develop the controlling idea with reasons, facts, examples, details or statistics, and every one of them must relate to that idea. In a 'which sentence does not belong' item, strike out the sentence that introduces a new subject, a personal anecdote or a detail the topic sentence does not promise.",
                    "The concluding sentence rounds off the paragraph by restating the main idea in fresh words, summarising the points or drawing an inference; it is signposted by expressions such as 'In short', 'Thus', 'To sum up' or 'Therefore'. It should not introduce a new argument or merely repeat the topic sentence word for word.",
                    "Recognise the named parts in a printed paragraph: the first general sentence is normally the topic sentence; middle sentences containing 'first', 'for example', 'moreover' or figures are supporting sentences; a final sentence beginning 'In conclusion' or 'Hence' is the concluding sentence. A one-sentence paragraph has only a topic sentence."
                  ],
                  "check": {
                    "prompt": "Read: 'Morning exercise has several benefits for students. First, it makes the body flexible. Second, it improves blood circulation. Finally, it keeps the mind fresh. Many students, however, prefer to study at night. In short, morning exercise helps both body and mind.' Name the parts and the irrelevant sentence.",
                    "answer": "Topic sentence: the first sentence. Supporting sentences: the 'First', 'Second' and 'Finally' sentences. Concluding sentence: the 'In short' sentence. Irrelevant sentence: 'Many students, however, prefer to study at night,' which shifts from benefits to study habits."
                  }
                },
                {
                  "title": "Unity, coherence and methods of development",
                  "minutes": 3,
                  "points": [
                    "Unity means every sentence develops the one controlling idea; coherence means the sentences are arranged in a clear, logical order and tied together so the reader can follow the thought. Order may be chronological (time), spatial (place), climactic (order of importance) or logical (general to specific, cause to effect, problem to solution).",
                    "Coherence is achieved by repeating key nouns or pronouns, using parallel grammatical structures and choosing transitions that show the exact relation between ideas. Repeating the same idea in different words ('padding') or jumping to a new point without a link weakens coherence.",
                    "Transition groups to recognise: addition (moreover, furthermore, in addition, besides); contrast (however, nevertheless, on the other hand, whereas, in contrast); cause and effect (therefore, consequently, as a result, thus, hence); example (for example, for instance, such as); sequence (first, next, then, finally); conclusion (in short, to sum up, in conclusion); concession (although, though, of course); emphasis (indeed, in fact).",
                    "Punctuation trap: 'however', 'therefore' and 'moreover' are conjunctive adverbs, not coordinating conjunctions, so 'He was tired, however he continued' is a comma splice. Write 'He was tired; however, he continued' or use 'but'. 'For example' introduces a clause or item, while 'such as' introduces examples inside a noun phrase without a comma: 'fruits such as mangoes and jackfruits'.",
                    "Methods of paragraph development include illustration or example, comparison and contrast, cause and effect, classification, definition, process, narration, description and argument. Identify the method from the supporting sentences: 'first, next, then, finally' signals process; 'unlike, whereas, similarly' signals comparison or contrast; 'because, as a result' signals cause and effect."
                  ],
                  "check": {
                    "prompt": "Choose the best transition: 'Heavy rain flooded the main road; ______, the school bus could not leave the depot.' (however / therefore / for example / in addition)",
                    "answer": "'Therefore' (or 'consequently' / 'as a result'): the bus's failure to leave is the result of the flooded road. 'However' would signal a contrast, 'for example' would introduce an illustration, and 'in addition' would add a separate point."
                  }
                },
                {
                  "title": "The formal letter and job application: parts in order",
                  "minutes": 3,
                  "points": [
                    "Standard formal-letter parts in order: (1) sender's address, (2) date, (3) receiver's designation and address, (4) salutation ('Dear Sir' or 'Dear Madam'; 'Dear Sir/Madam' when the name is unknown), (5) subject line, (6) body, (7) complimentary close ('Yours faithfully'), (8) signature, (9) name and (10) enclosures, if any. Follow the order used in your textbook or question; the fixed points are that address and date precede the salutation and that the close and name follow the body.",
                    "The date is written in full under the sender's address ('10 January 2026' or 'January 10, 2026', not '10/1/26' in a formal letter). The receiver's block puts the designation first in official correspondence: 'The Principal, Dhaka College, Dhaka' or 'The Manager, Bata Shoe Company, Tongi'.",
                    "The subject line is a short noun phrase naming the topic, not a full sentence: 'Subject: Application for the post of Assistant Teacher' or 'Subject: Complaint about the irregular supply of drinking water.' Current practice places it after the salutation, though some business formats place it before the salutation; in an examination, follow the convention of the question or textbook.",
                    "The body has three movements: an opening paragraph stating the purpose or source of information, one or two middle paragraphs giving the relevant facts, qualifications or reasons, and a closing paragraph making the request, expressing thanks or promising action. Paragraphs are kept short and left-aligned in block style.",
                    "A job application follows the formal-letter frame: sender's address and date, the advertiser's or company's designation and address, a subject line naming the exact post, salutation, body, 'Yours faithfully', signature and name, and a note such as 'Enclosure: CV, attested copies of certificates'. The body opens with the source of the advertisement ('In response to your advertisement published in The Daily Star on ...'), then states qualifications and experience, shows suitability for the post and closes by requesting an interview."
                  ],
                  "check": {
                    "prompt": "List in order the parts of an application for the post of Office Assistant.",
                    "answer": "Sender's address; date; receiver's designation and address; salutation (Dear Sir/Madam); subject line (Application for the post of Office Assistant); body (source of the advertisement, qualifications and experience, suitability, request for an interview); complimentary close (Yours faithfully); signature; name; enclosures (CV and certificates)."
                  }
                },
                {
                  "title": "Body paragraphs, register and the traps examiners build",
                  "minutes": 3,
                  "points": [
                    "Job-application body: (i) opening - the post applied for, where and when the advertisement appeared, and a one-line statement of interest; (ii) qualifications - degrees, institutions, grades and relevant training; (iii) experience and suitability - past jobs, skills, extra-curricular strengths and why the writer fits the organisation; (iv) closing - a polite request for an interview, a statement of availability and thanks. Do not list every family detail or reproduce the whole CV.",
                    "Formal register: use full forms (cannot, do not, I am), impersonal constructions where suitable ('It is requested that...', 'I would be grateful if...') and measured language. Avoid slang, contractions, exclamation marks, rhetorical questions, emojis and exaggerated claims such as 'I am the best candidate ever'.",
                    "Salutation and close must match: 'Dear Sir/Madam' (name unknown) pairs with 'Yours faithfully'; 'Dear Mr Rahman' or 'Dear Ms Karim' (name known) pairs with 'Yours sincerely'. Personal letters to relatives use 'Dear Rahim' with 'Yours affectionately', 'Yours lovingly' or 'Yours ever' - never in an official letter.",
                    "Common traps: omitting the subject line; writing the date only at the end; placing 'Yours faithfully' before the body or the signature above the close; writing 'Your's faithfully' (there is no apostrophe in 'Yours'); signing only a first name without the block name; adding a postscript (P.S.) to a formal letter; saying 'I saw your advertisement' without source and date; and mixing personal complaints into a job application.",
                    "Related formats: a personal letter has the sender's address, date, a salutation with a name, a chatty body, a close such as 'Yours affectionately' and a signature. An email adds 'To', 'Cc', 'Bcc' and 'Subject', where 'Cc' sends a visible copy to other recipients and 'Bcc' sends a hidden copy. A letter to the editor ends with the sender's name, address and often a designation such as 'Reader, Dhaka'."
                  ],
                  "check": {
                    "prompt": "Your school has no drinking-water supply. Write a suitable subject line and the opening sentence of a letter to the Mayor of your city.",
                    "answer": "Subject line: 'Subject: Shortage of drinking water in our school.' Opening sentence: 'I would like to draw your kind attention to the acute shortage of drinking water in our school.'"
                  }
                }
              ],
              "drill": [
                {
                  "q": "The sentence that states the main idea of a paragraph is called the:",
                  "options": [
                    "supporting sentence",
                    "concluding sentence",
                    "topic sentence",
                    "transitional sentence"
                  ],
                  "answer": 2,
                  "explanation": "The topic sentence announces the controlling idea that the rest of the paragraph develops. Supporting sentences explain or illustrate it, the concluding sentence rounds it off, and a transitional sentence links paragraphs rather than stating the main idea.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "'Morning exercise has several benefits. First, it makes the body flexible. Second, it improves blood circulation. ______, it keeps the mind fresh for the day's work.' Which transition best fills the blank?",
                  "options": [
                    "However",
                    "On the contrary",
                    "Therefore",
                    "Finally"
                  ],
                  "answer": 3,
                  "explanation": "The sentences list benefits in sequence, and the blank introduces the last item, so 'Finally' fits. 'However' and 'On the contrary' signal contrast, which contradicts the additive list; 'Therefore' signals a result, not the last point in a list.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence breaks the unity of a paragraph on 'The benefits of reading newspapers'?",
                  "options": [
                    "Newspapers keep us informed about current affairs.",
                    "Many hawkers sell newspapers at busy street corners.",
                    "They also help us form opinions on public issues.",
                    "Reading newspapers can improve a student's vocabulary."
                  ],
                  "answer": 1,
                  "explanation": "The paragraph is about benefits to the reader; the location and sellers of newspapers do not develop that idea, so option B breaks unity. Options A, C and D each state a distinct benefit (information, opinion, vocabulary) and belong in the paragraph.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A formal letter begins 'Dear Sir/Madam,'. Which complimentary close is most appropriate?",
                  "options": [
                    "Yours faithfully",
                    "Yours affectionately",
                    "Yours lovingly",
                    "Best wishes"
                  ],
                  "answer": 0,
                  "explanation": "When the addressee's name is unknown and the salutation is 'Dear Sir/Madam', the standard formal close is 'Yours faithfully' ('Yours sincerely' is used when the name is known, as in 'Dear Mr Rahman'). 'Yours affectionately' and 'Yours lovingly' belong to personal letters, and 'Best wishes' is informal.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a job application, which part tells the employer where the writer learned about the vacancy?",
                  "options": [
                    "The subject line",
                    "The complimentary close",
                    "The list of enclosures",
                    "The opening paragraph of the body"
                  ],
                  "answer": 3,
                  "explanation": "The opening paragraph of the body names the source and date of the advertisement and states the post applied for. The subject line names the post but not the source; the complimentary close is the formal ending; the enclosure list mentions attached documents such as the CV and certificates.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following should be avoided in a formal letter of complaint?",
                  "options": [
                    "A clear statement of the problem",
                    "Specific dates and facts",
                    "Contractions and slang expressions",
                    "A polite request for action"
                  ],
                  "answer": 2,
                  "explanation": "Formal letters keep a restrained register, so contractions ('can't', 'won't') and slang are out of place; full forms and measured wording are expected. A clear statement of the problem, specific dates and facts, and a polite request for action are all appropriate features of a complaint letter.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name the three main parts of a paragraph and three qualities of a good paragraph.",
                  "answer": "Topic sentence, supporting sentences and concluding sentence; a good paragraph also has unity (one controlling idea), coherence (logical order and clear links) and adequate development (enough supporting detail), with correct grammar and mechanics."
                },
                {
                  "prompt": "List the parts of a formal letter in order.",
                  "answer": "Sender's address; date; receiver's designation and address; salutation; subject line; body (opening, middle and closing paragraphs); complimentary close; signature; name; enclosures (if any)."
                },
                {
                  "prompt": "What are the four movements of a job application's body, and what does the closing paragraph do?",
                  "answer": "Opening - post applied for and where the advertisement appeared; qualifications - degrees, institutions and training; experience and suitability - past work, skills and fitness for the post; closing - a polite request for an interview, availability and thanks, often with a reference to the enclosed CV and certificates."
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "id": "en-ch-2",
      "title": "PART-II: Literature — Writers, Works and Quotations",
      "topics": [
        {
          "id": "en-literature-ages",
          "title": "Writers from Elizabethan to 21st century",
          "overview": "যুগভিত্তিক প্রধান লেখক, তাদের পরিচয় ও সাহিত্য-আন্দোলন।",
          "cards": [
            {
              "id": "en-lit-elizabethan-01",
              "title": "Elizabethan drama and Shakespeare",
              "band": "P1",
              "priorityRank": 62,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Elizabethan drama links period, playwright, playhouse, play and convention. Learn each playwright through his plays and each convention through a contrasting example so the links stay clear.",
              "clusters": [
                {
                  "title": "The Elizabethan stage and its conventions",
                  "minutes": 4,
                  "points": [
                    "Elizabethan drama flourished under Elizabeth I (1558-1603). Playhouses were open-air amphitheatres with a thrust stage, no painted scenery and afternoon performances by daylight, with 'groundlings' standing in the yard and richer spectators seated in galleries.",
                    "The Theatre (1576), built by James Burbage in Shoreditch, was London's first purpose-built playhouse, not the Globe. The Globe was built in 1599 by the Lord Chamberlain's Men using The Theatre's timber, burned down in 1613 during Henry VIII, and was rebuilt in 1614.",
                    "Acting companies were joint-stock fellowships, and boy actors played female roles because women reached the English professional stage only in 1660. In 1603 James I renamed the Lord Chamberlain's Men the King's Men, and the Master of the Revels licensed plays.",
                    "Blank verse (unrhymed iambic pentameter) was the main medium of serious drama, developed for the stage by Marlowe's 'mighty line' in Tamburlaine (c. 1587). Prose served comic, low-life and mad scenes, while rhymed couplets often closed scenes.",
                    "Trap: 1603 marks the company's change of name to the King's Men, not the Globe's opening (1599), and the plays were first collected in the 1623 First Folio, edited by John Heminge and Henry Condell, not during Shakespeare's lifetime."
                  ],
                  "check": {
                    "prompt": "Name London's first purpose-built playhouse (1576) and the year the Globe opened.",
                    "answer": "The Theatre (1576), built by James Burbage in Shoreditch; the Globe opened in 1599."
                  }
                },
                {
                  "title": "Shakespeare's four play groups and characters",
                  "minutes": 3,
                  "points": [
                    "Shakespeare (1564-1616) wrote about 37 plays, grouped as histories, comedies, tragedies and late romances. The 1623 First Folio printed 36 as Mr William Shakespeares Comedies, Histories, & Tragedies; modern editions add Pericles and The Two Noble Kinsmen (with John Fletcher).",
                    "Histories: the Henry VI plays and Richard III, then Richard II, Henry IV Parts 1-2 and Henry V. Falstaff is the comic knight of Henry IV, Prince Hal becomes Henry V, and Richard III cries 'A horse! a horse! my kingdom for a horse!'.",
                    "Comedies: A Midsummer Night's Dream (Oberon, Puck, Bottom), Much Ado About Nothing (Benedick, Beatrice, Dogberry), As You Like It (Rosalind, Jaques), Twelfth Night (Viola, Malvolio, Toby Belch) and The Merchant of Venice (Shylock, Portia). The Merchant of Venice is a comedy; Measure for Measure is a 'problem comedy'.",
                    "Tragedies: Hamlet (Claudius, Gertrude, Ophelia, Polonius, Horatio), Othello (Desdemona, Iago, Cassio), King Lear (Cordelia, Goneril, Regan, Gloucester, Edgar, Edmund), Macbeth (Lady Macbeth, Banquo, Duncan, the witches), Romeo and Juliet and Julius Caesar.",
                    "Late romances: The Tempest (Prospero, Miranda, Ariel, Caliban, Ferdinand), The Winter's Tale (Leontes, Hermione, Perdita, Autolycus), Cymbeline and Pericles. Trap: The Tempest is a romance, not a tragedy, and Malvolio belongs to Twelfth Night."
                  ],
                  "check": {
                    "prompt": "To which group do The Tempest and The Winter's Tale belong, and in which play does Malvolio appear?",
                    "answer": "They are late romances (tragicomedies); Malvolio appears in Twelfth Night."
                  }
                },
                {
                  "title": "Sonnets, narrative poems and verse craft",
                  "minutes": 3,
                  "points": [
                    "Shakespeare's 154 sonnets appeared in Thomas Thorpe's 1609 quarto, probably written in the 1590s, dedicated 'To the onlie begetter of these insuing sonnets Mr. W.H.'; his identity is unknown. Sonnets 1-126 address a fair young man, 127-152 a 'Dark Lady', and 153-154 are allegorical.",
                    "Sonnet 18 ('Shall I compare thee to a summer's day?') promises the youth immortality in verse; Sonnet 116 defines constant love ('Let me not to the marriage of true minds'); Sonnet 130 mocks Petrarchan cliches ('My mistress' eyes are nothing like the sun').",
                    "The Shakespearean sonnet has three quatrains and a couplet, ABAB CDCD EFEF GG. The Petrarchan (Italian) sonnet has an octave and sestet, ABBA ABBA CDE CDE or CDC DCD; the Spenserian sonnet interlocks as ABAB BCBC CDCD EE.",
                    "Venus and Adonis (1593) and The Rape of Lucrece (1594), both dedicated to the Earl of Southampton, were his most reprinted works in his lifetime. 'The Phoenix and the Turtle' appeared in Robert Chester's Love's Martyr (1601).",
                    "Trap: the 1609 quarto was published by Thorpe without Shakespeare's authorisation, and the sonnets are not all addressed to a woman. Shakespeare's patron was Henry Wriothesley, Earl of Southampton, not Queen Elizabeth."
                  ],
                  "check": {
                    "prompt": "Give the rhyme scheme of the Shakespearean sonnet and say whom Sonnet 18 addresses.",
                    "answer": "ABAB CDCD EFEF GG; the fair young man (the 'Fair Youth'), promised immortality in verse."
                  }
                },
                {
                  "title": "Marlowe, Kyd, Jonson and the other Elizabethans",
                  "minutes": 2,
                  "points": [
                    "Christopher Marlowe (1564-1593), a Cambridge graduate killed in a Deptford tavern brawl, created the overreaching tragic hero in Tamburlaine (c. 1587), The Jew of Malta (Barabas), Edward II and Doctor Faustus (c. 1588-92), where Faustus sells his soul to Lucifer through Mephistopheles and is damned.",
                    "Thomas Kyd (1558-1594) established Elizabethan revenge tragedy with The Spanish Tragedy (c. 1580s), in which Hieronimo avenges his son Horatio; it uses a ghost, a play-within-a-play and madness. Trap: Hamlet is Shakespeare's, not Kyd's.",
                    "Ben Jonson (1572-1637), a Jacobean rather than Elizabethan, wrote the 'comedy of humours': Every Man in His Humour (1598), Volpone (1606), The Alchemist (1610) and Bartholomew Fair (1614). His First Folio eulogy calls Shakespeare 'not of an age, but for all time' and 'Sweet Swan of Avon'.",
                    "Robert Greene, author of Pandosto (source of The Winter's Tale), attacked Shakespeare as an 'upstart Crow', and Thomas Dekker wrote The Shoemaker's Holiday (1599). Shakespeare's late collaborator was John Fletcher (Henry VIII, The Two Noble Kinsmen, the lost Cardenio), not Jonson.",
                    "Trap list: Doctor Faustus and The Jew of Malta are Marlowe's; The Spanish Tragedy is Kyd's; Volpone, The Alchemist and Bartholomew Fair are Jonson's. Webster, Middleton and Ford are Jacobean dramatists, so exclude them when an Elizabethan dramatist is asked for."
                  ],
                  "check": {
                    "prompt": "Who wrote Doctor Faustus, and who wrote the revenge play The Spanish Tragedy?",
                    "answer": "Christopher Marlowe; Thomas Kyd."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which London playhouse, built in Shoreditch in 1576 by James Burbage, was the city's first purpose-built theatre?",
                  "options": [
                    "The Rose",
                    "The Theatre",
                    "The Globe",
                    "The Swan"
                  ],
                  "answer": 1,
                  "explanation": "The Theatre (1576) in Shoreditch was London's first purpose-built playhouse. The Globe was built in 1599, The Rose in 1587 for Henslowe's company and The Swan in 1595.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of these Shakespeare plays is classified as a late romance (tragicomedy)?",
                  "options": [
                    "Othello",
                    "King Lear",
                    "The Tempest",
                    "Julius Caesar"
                  ],
                  "answer": 2,
                  "explanation": "The Tempest (c. 1610-11) belongs with the late romances. Othello, King Lear and Julius Caesar are tragedies.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The opening line 'Shall I compare thee to a summer's day?' belongs to which Shakespeare sonnet?",
                  "options": [
                    "Sonnet 130",
                    "Sonnet 116",
                    "Sonnet 73",
                    "Sonnet 18"
                  ],
                  "answer": 3,
                  "explanation": "Sonnet 18 opens with that question and promises the Fair Youth immortality in verse. Sonnet 116 defines true love ('Let me not to the marriage of true minds'), Sonnet 130 mocks Petrarchan cliches, and Sonnet 73 uses autumn and twilight imagery.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who wrote Edward II, The Jew of Malta and Doctor Faustus?",
                  "options": [
                    "Ben Jonson",
                    "Thomas Kyd",
                    "Christopher Marlowe",
                    "John Webster"
                  ],
                  "answer": 2,
                  "explanation": "Marlowe wrote all three, along with Tamburlaine. Jonson wrote Volpone and The Alchemist, Kyd wrote The Spanish Tragedy, and Webster wrote The Duchess of Malfi.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In 1603, under James I, the Lord Chamberlain's Men were renamed:",
                  "options": [
                    "The Admiral's Men",
                    "The Children of the Chapel",
                    "The King's Men",
                    "The Queen's Men"
                  ],
                  "answer": 2,
                  "explanation": "The Lord Chamberlain's Men became the King's Men in 1603 under James I's patronage. The Admiral's Men were the rival company of Henslowe and Alleyn, The Children of the Chapel a boy company, and The Queen's Men an earlier troupe (1583).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which play is a revenge tragedy by Thomas Kyd built around Hieronimo and a play-within-a-play?",
                  "options": [
                    "The Jew of Malta",
                    "The Duchess of Malfi",
                    "The Knight of the Burning Pestle",
                    "The Spanish Tragedy"
                  ],
                  "answer": 3,
                  "explanation": "Kyd's The Spanish Tragedy (c. 1580s) established the revenge formula with Hieronimo, a ghost, a play-within-a-play and madness. The Jew of Malta is Marlowe's, The Duchess of Malfi is Webster's, and The Knight of the Burning Pestle is Beaumont and Fletcher's mock-romance.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name the authors and periods (Elizabethan or Jacobean) of The Spanish Tragedy, Doctor Faustus, Volpone and The Duchess of Malfi.",
                  "answer": "Thomas Kyd (Elizabethan), Christopher Marlowe (Elizabethan), Ben Jonson (Jacobean), John Webster (Jacobean)."
                },
                {
                  "prompt": "Identify the speaker or play: (a) 'To be, or not to be' (b) 'Is this a dagger which I see before me' (c) 'The quality of mercy is not strained' (d) 'All the world's a stage'.",
                  "answer": "(a) Hamlet in Hamlet; (b) Macbeth in Macbeth; (c) Portia in The Merchant of Venice; (d) Jaques in As You Like It."
                },
                {
                  "prompt": "Give the rhyme schemes of the Shakespearean, Petrarchan and Spenserian sonnets and the years the Globe opened and burned down.",
                  "answer": "ABAB CDCD EFEF GG; ABBA ABBA CDE CDE (or CDC DCD); ABAB BCBC CDCD EE; opened 1599, burned down 1613."
                }
              ]
            },
            {
              "id": "en-lit-jacobean-01",
              "title": "Jacobean and Restoration drama",
              "band": "P2",
              "priorityRank": 153,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Jacobean drama (1603-1625) and Restoration drama (from 1660) are distinct theatrical worlds of different playwrights, playhouses and conventions. Revise each play with its author and each convention with its period.",
              "clusters": [
                {
                  "title": "Jacobean drama: revenge, corruption and the darker stage",
                  "minutes": 4,
                  "points": [
                    "Jacobean drama belongs to James I's reign (1603-1625); Caroline drama (1625-1649) follows, and Parliament closed the theatres in 1642. Jacobean tragedy is darker than Elizabethan, favouring revenge, Machiavellian villains, court corruption, lust, poison, madness and moral decay.",
                    "John Webster (c. 1578-c. 1634) wrote The White Devil (1612), based on the Italian murder of Vittoria Accoramboni. The Duchess of Malfi (c. 1613-14) shows the widowed Duchess secretly marrying her steward Antonio Bologna while her brothers Ferdinand and the Cardinal persecute the couple through Bosola.",
                    "In The Duchess of Malfi the Duchess dies saying 'I am Duchess of Malfi still', and the remorseful Ferdinand cries 'Cover her face; mine eyes dazzle; she died young'. Bosola, the malcontent agent, and Cariola, the Duchess's waiting-woman, are key figures.",
                    "Thomas Middleton (1580-1627) wrote The Changeling (1622) with William Rowley: Beatrice-Joanna hires the scarred De Flores to murder her unwanted fiance Alonzo and becomes enslaved to him. Middleton also wrote Women Beware Women and A Game at Chess (1624); The Revenger's Tragedy (1606) is now usually attributed to him, not Cyril Tourneur.",
                    "John Ford (1586-c. 1639) wrote 'Tis Pity She's a Whore (c. 1629-33), set in Parma, where Giovanni's incestuous love for his sister Annabella ends with him entering the feast with her heart on his dagger. John Marston wrote The Malcontent (1603-04) and Cyril Tourneur The Atheist's Tragedy (c. 1609-11).",
                    "Ben Jonson's Jacobean 'comedy of humours' satirises greed and folly: Volpone (1606), with Volpone, Mosca and the legacy-hunters; The Alchemist (1610); and Bartholomew Fair (1614). Beaumont and Fletcher's The Knight of the Burning Pestle (c. 1607) is a burlesque in which a grocer's apprentice, Rafe, plays the knight of the burning pestle."
                  ],
                  "check": {
                    "prompt": "Name the authors of The White Devil, The Changeling and 'Tis Pity She's a Whore.",
                    "answer": "John Webster; Thomas Middleton and William Rowley; John Ford."
                  }
                },
                {
                  "title": "Restoration theatre: reopening, patents and the new stage",
                  "minutes": 3,
                  "points": [
                    "The Puritans closed the theatres in 1642; Charles II's Restoration in 1660 reopened them. Royal patents went to Thomas Killigrew (King's Company, Vere Street then Drury Lane) and Sir William Davenant (Duke's Company, Lincoln's Inn Fields then Dorset Garden); the rivals merged as the United Company in 1682.",
                    "Restoration playhouses were indoor, candlelit theatres with a proscenium arch, changeable painted scenery, stage machinery and an apron projecting into a seated audience. Davenant's The Siege of Rhodes (1656), with painted scenes and music, is often called the first English opera.",
                    "Women appeared on the English professional public stage for the first time: Margaret Hughes is usually credited as the first professional actress, playing Desdemona in Othello at Vere Street in December 1660. Nell Gwyn, a comic actress in Killigrew's company, became famous for 'breeches roles'.",
                    "Heroic drama was rhymed verse drama on love and honour: Dryden's The Conquest of Granada (1670-71), defended in his essay Of Heroic Plays (1672), while his All for Love (1677) uses blank verse. Otway's blank-verse tragedies The Orphan (1680) and Venice Preserved (1682) and Rowe's Jane Shore (1714), the classic 'she-tragedy', are serious verse drama, not comedies of manners.",
                    "Trap: Restoration theatre dates from 1660, not 1603 or 1700; the patent companies and actresses belong to the Restoration, while the Master of the Revels and boy actors belong to the earlier stage. The Licensing Act of 1737 later gave the Lord Chamberlain power to censor plays."
                  ],
                  "check": {
                    "prompt": "Give two features of Restoration theatre that differ from the Elizabethan playhouse.",
                    "answer": "Indoor candlelit theatres with a proscenium arch and painted changeable scenery; actresses played female roles; two royal patent companies held the London monopoly."
                  }
                },
                {
                  "title": "Restoration comedy of manners and its playwrights",
                  "minutes": 3,
                  "points": [
                    "The comedy of manners depicts the witty, cynical, sexually free world of fashionable London after 1660, driven by repartee between witty lovers, rakes, fops, jealous husbands and scheming women. Etherege, Wycherley, Congreve, Vanbrugh, Farquhar and Aphra Behn dominated the 1670s to 1700.",
                    "Sir George Etherege (1634/5-1691) wrote The Comical Revenge (1664) and The Man of Mode; or, Sir Fopling Flutter (1676), whose elegant rake Dorimant, often linked with the Earl of Rochester, pursues Harriet while the fop Sir Fopling Flutter poses.",
                    "William Wycherley (1641-1715) wrote The Country Wife (1675), in which Horner feigns impotence to seduce other men's wives, notably the innocent country wife Margery Pinchwife, while her jealous husband and the fop Sparkish are fooled. His other plays are Love in a Wood (1671), The Gentleman Dancing-Master (1672) and The Plain Dealer (1676).",
                    "William Congreve (1670-1729) wrote The Old Bachelor (1693), The Double-Dealer (1693), Love for Love (1695) and The Way of the World (1700), in which Mirabell and Millamant bargain over marriage (the proviso scene) amid Lady Wishfort, Witwoud and the scheming Fainall. His tragedy The Mourning Bride (1697) contains 'Heav'n has no rage, like love to hatred turn'd, / Nor Hell a fury, like a woman scorn'd'.",
                    "Sir John Vanbrugh (1664-1726), also architect of Blenheim Palace and Castle Howard, wrote The Relapse (1696, with Lord Foppington), The Provoked Wife (1697) and The Confederacy (1705). George Farquhar (1677-1707) wrote The Recruiting Officer (1706) and The Beaux' Stratagem (1707, with Aimwell, Archer and Mrs Sullen); Aphra Behn (c. 1640-1689) wrote The Rover (1677) and the novel Oroonoko (1688)."
                  ],
                  "check": {
                    "prompt": "Match the plays to their authors: The Country Wife, The Way of the World, The Relapse, The Beaux' Stratagem.",
                    "answer": "William Wycherley, William Congreve, Sir John Vanbrugh, George Farquhar."
                  }
                },
                {
                  "title": "Period map, cross-checks and common traps",
                  "minutes": 2,
                  "points": [
                    "Period map: Elizabethan 1558-1603, Jacobean 1603-1625, Caroline 1625-1649 (theatres closed 1642), Interregnum 1649-1660, Restoration 1660-1700. The Revenger's Tragedy (1606) is now usually given to Middleton (older books say Tourneur), The Changeling is Middleton and Rowley, and The Malcontent is Marston's.",
                    "More pairings: The Roaring Girl is Middleton and Dekker; The Shoemaker's Holiday is Dekker's; A Woman Killed with Kindness is Heywood's; The Atheist's Tragedy is Tourneur's; The Maid's Tragedy and Philaster are Beaumont and Fletcher's.",
                    "Title traps: The Rover is Behn's, The Relapse and The Provoked Wife are Vanbrugh's, The Man of Mode is Etherege's, The Country Wife is Wycherley's, The Way of the World is Congreve's, and Venice Preserved is Otway's blank-verse tragedy, not a comedy of manners.",
                    "Jeremy Collier's A Short View of the Immorality and Profaneness of the English Stage (1698) attacked Congreve, Vanbrugh and others and encouraged the rise of sentimental comedy. Dryden was Poet Laureate from 1668 to 1688, and his Mac Flecknoe mocks Thomas Shadwell, who succeeded him as Laureate in 1689."
                  ],
                  "check": {
                    "prompt": "Who wrote The Revenger's Tragedy in modern attribution, and which 1698 pamphlet attacked Restoration comedy?",
                    "answer": "Thomas Middleton (older editions: Cyril Tourneur); A Short View of the Immorality and Profaneness of the English Stage by Jeremy Collier."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who wrote The Duchess of Malfi?",
                  "options": [
                    "Thomas Middleton",
                    "John Ford",
                    "John Webster",
                    "Christopher Marlowe"
                  ],
                  "answer": 2,
                  "explanation": "John Webster wrote The Duchess of Malfi (c. 1613-14) and The White Devil. Middleton wrote The Changeling and A Game at Chess, Ford wrote 'Tis Pity She's a Whore, and Marlowe, an earlier Elizabethan, wrote Doctor Faustus.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In which play does Beatrice-Joanna employ the disfigured De Flores to murder her suitor Alonzo?",
                  "options": [
                    "The White Devil",
                    "The Changeling",
                    "Women Beware Women",
                    "The Duchess of Malfi"
                  ],
                  "answer": 1,
                  "explanation": "The Changeling (1622), by Middleton and Rowley, has Beatrice-Joanna hire De Flores to kill Alonzo and then pay him with herself. The White Devil and The Duchess of Malfi are Webster's tragedies, and Women Beware Women is Middleton's own tragedy.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which play is a Restoration comedy of manners by William Wycherley?",
                  "options": [
                    "The Man of Mode",
                    "The Rover",
                    "The Country Wife",
                    "The Relapse"
                  ],
                  "answer": 2,
                  "explanation": "The Country Wife (1675) is Wycherley's comedy of Horner, Margery Pinchwife and Sparkish. The Man of Mode is Etherege's, The Rover is Aphra Behn's, and The Relapse is Vanbrugh's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What is the name of the fop in Etherege's The Man of Mode?",
                  "options": [
                    "Lord Foppington",
                    "Sparkish",
                    "Sir Fopling Flutter",
                    "Sir Courtly Nice"
                  ],
                  "answer": 2,
                  "explanation": "Sir Fopling Flutter is the fop of Etherege's The Man of Mode (1676). Lord Foppington is the fop of Vanbrugh's The Relapse, Sparkish appears in Wycherley's The Country Wife, and Sir Courtly Nice is the title fop of John Crowne's 1685 comedy.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Restoration dramatist also designed Blenheim Palace and Castle Howard?",
                  "options": [
                    "Sir John Vanbrugh",
                    "William Congreve",
                    "George Etherege",
                    "John Dryden"
                  ],
                  "answer": 0,
                  "explanation": "Sir John Vanbrugh wrote The Relapse and The Provoked Wife and designed Blenheim Palace and Castle Howard. Congreve, Etherege and Dryden were writers only, not architects of those houses.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which play by Beaumont and Fletcher features a grocer's apprentice, Rafe, playing the Knight of the Burning Pestle?",
                  "options": [
                    "Bartholomew Fair",
                    "The Alchemist",
                    "A Chaste Maid in Cheapside",
                    "The Knight of the Burning Pestle"
                  ],
                  "answer": 3,
                  "explanation": "The Knight of the Burning Pestle (c. 1607) is Beaumont and Fletcher's burlesque, in which a grocer's wife thrusts her apprentice Rafe on stage as the knight. Bartholomew Fair and The Alchemist are Jonson's comedies, and A Chaste Maid in Cheapside is Middleton's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name two Jacobean revenge tragedies (other than Hamlet) with their authors, and two Restoration comedies of manners with authors.",
                  "answer": "The Duchess of Malfi and The White Devil (Webster), The Changeling (Middleton and Rowley), 'Tis Pity She's a Whore (Ford); The Country Wife (Wycherley), The Way of the World (Congreve), The Man of Mode (Etherege), The Relapse (Vanbrugh), The Rover (Behn)."
                },
                {
                  "prompt": "What happened to the theatres in 1642 and 1660, and name two consequences of the Restoration for the stage.",
                  "answer": "1642: Parliament closed the theatres, which stayed shut through the Civil War and Interregnum; 1660: Charles II returned and the theatres reopened. Consequences: actresses appeared professionally, two patent companies were created, and indoor candlelit theatres with moveable scenery replaced open-air amphitheatres."
                },
                {
                  "prompt": "Identify the authors of Volpone, The Malcontent, The Knight of the Burning Pestle, The Beaux' Stratagem and The Rover.",
                  "answer": "Ben Jonson; John Marston; Beaumont and Fletcher; George Farquhar; Aphra Behn."
                }
              ]
            },
            {
              "id": "en-lit-metaphysical-01",
              "title": "Metaphysical poets: Donne and Marvell",
              "band": "P2",
              "priorityRank": 154,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Metaphysical poetry items turn on author-work matching and on recognising the conceit, the surprising extended image that carries an argument. Know Donne's secular and religious poems, his circle, and Marvell's lyrics, and most choices can be settled by elimination.",
              "clusters": [
                {
                  "title": "The 'metaphysical' label, its marks and the conceit",
                  "minutes": 4,
                  "points": [
                    "Samuel Johnson popularised the term 'metaphysical poetry' in his Lives of the English Poets (1779-81), objecting in the Life of Cowley that these poets yoked 'the most heterogeneous ideas' together by violence. Dryden earlier (1693) said Donne 'affects the metaphysics'; T. S. Eliot's 1921 essay 'The Metaphysical Poets' revived the label approvingly.",
                    "The label covers chiefly seventeenth-century lyric poets: Donne, Herbert, Marvell, Vaughan, Crashaw, Cowley and Traherne. They formed no school and did not call themselves 'metaphysical'; Carew, Suckling, Lovelace and Herrick are Cavalier poets, not Metaphysicals.",
                    "The defining device is the metaphysical conceit: an ingenious, extended comparison between apparently unlike things, argued out rather than decorative (compass legs for parted lovers, a flea as a marriage bed, a dewdrop for the soul). Donne draws his images from astronomy, alchemy, geography, law and theology.",
                    "Other marks are dramatic, colloquial openings in mid-situation ('For God's sake hold your tongue, and let me love'; 'Busy old fool, unruly sun'), an imagined listener (lover, God, Death, the sun), paradox ('Death, thou shalt die') and wit fused with passion. Short lyrics, songs, sonnets, elegies and verse letters are the preferred forms.",
                    "Traps: 'metaphysical' here does not mean abstract philosophy, and a conceit is sustained rather than a decorative Petrarchan simile. 'No man is an island' and 'For whom the bell tolls' come from Donne's prose Devotions upon Emergent Occasions (1624), not from a poem."
                  ],
                  "check": {
                    "prompt": "Who popularised the term 'metaphysical poets', and what criticism did he make of their imagery?",
                    "answer": "Samuel Johnson, in the Life of Cowley in his Lives of the English Poets (1779-81); he said they yoked heterogeneous ideas by violence together."
                  }
                },
                {
                  "title": "John Donne: life and secular love poetry",
                  "minutes": 3,
                  "points": [
                    "John Donne (1572-1631), born a Roman Catholic, sailed on Essex's Cadiz (1596) and Azores (1597) expeditions and served Sir Thomas Egerton. His secret marriage in 1601 to Egerton's niece Anne More wrecked his career; they had twelve children, and her death in 1617 prompted the Holy Sonnet 'Since she whom I loved hath paid her last debt'.",
                    "Donne took Anglican orders in 1615, became Dean of St Paul's in 1621, and died in 1631 after preaching his last sermon, 'Death's Duel', before Charles I. His poems circulated in manuscript and were first collected in Poems (1633), two years after his death.",
                    "Songs and Sonnets is the posthumous collection of his secular lyrics, including 'The Flea', 'The Sun Rising', 'The Good-Morrow', 'The Canonization' and 'A Valediction: Forbidding Mourning'. Despite the title, none is strictly a sonnet; they are songs and lyrics in varied stanza forms.",
                    "'The Flea' is a three-stanza seduction argument shaped like a syllogism: the flea has sucked both lovers' blood, so it is 'our marriage bed, and marriage temple' and yielding would be no sin. When she moves to kill it, he calls the act murder and sacrilege ('Purpled thy nail in blood of innocence').",
                    "'A Valediction: Forbidding Mourning' asks the lovers to part quietly and compares their two souls to 'stiff twin compasses': the wife is the fixed foot, the travelling husband the moving foot that leans and hearkens after her and circles home. 'The Sun Rising' rebukes the 'busy old fool' sun and makes the lovers' bed the world's centre."
                  ],
                  "check": {
                    "prompt": "In which poem does Donne compare parted lovers to the two legs of a drafting compass, and in which does a flea become 'a marriage bed and temple'?",
                    "answer": "A Valediction: Forbidding Mourning; The Flea."
                  }
                },
                {
                  "title": "Donne's religious verse and the wider Metaphysical circle",
                  "minutes": 3,
                  "points": [
                    "Donne's 19 Holy Sonnets (the first 12 published posthumously in 1633) vary between Petrarchan and English patterns. 'Death, Be Not Proud' (Sonnet X) calls Death a slave to 'fate, chance, kings, and desperate men' and ends 'One short sleep past, we wake eternally, / And death shall be no more; Death, thou shalt die.'",
                    "'Batter My Heart, Three-Person'd God' (Sonnet XIV) uses siege and marriage imagery: reason, God's 'viceroy' in the speaker, is 'captiv'd' by sin, and he begs God to 'break, blow, burn, and make me new', ending 'Except you enthrall me, never shall be free, / Nor ever chaste, except you ravish me.'",
                    "Donne's prose Devotions upon Emergent Occasions (1624) contains Meditation XVII: 'No man is an island, entire of itself ... never send to know for whom the bell tolls; it tolls for thee.' It is devotional prose, not a poem.",
                    "George Herbert (1593-1633), Cambridge Public Orator and rector of Bemerton from 1630, wrote The Temple (1633), published through Nicholas Ferrar's circle at Little Gidding. It includes the shaped poems 'The Altar' and 'Easter Wings' and such lyrics as 'The Collar', 'The Pulley' and 'Love (III)'.",
                    "Henry Vaughan (1621-1695), a Welsh poet who called himself a 'Silurist', wrote Silex Scintillans (1650, enlarged 1655): 'The Retreat' recalls the soul's 'angel-infancy' before birth, anticipating Wordsworth, and 'The World' sees eternity 'like a great ring of pure and endless light'.",
                    "Richard Crashaw wrote the ornate Steps to the Temple (1646) and 'The Weeper', Abraham Cowley The Mistress (1647) and Pindarique Odes (1656), and Thomas Traherne's poems and Centuries of Meditations were first printed only in 1903-08."
                  ],
                  "check": {
                    "prompt": "Which shaped poem by Herbert is arranged like an altar, and which Vaughan poem praises the soul's 'angel-infancy'?",
                    "answer": "'The Altar'; 'The Retreat'."
                  }
                },
                {
                  "title": "Andrew Marvell: the subtle wit",
                  "minutes": 2,
                  "points": [
                    "Andrew Marvell (1621-1678) tutored Mary Fairfax at Nunappleton House (1650-53), worked under Cromwell's Secretary of State John Thurloe from 1657, and sat as MP for Hull from 1659 until his death. His lyrics were published posthumously in Miscellaneous Poems (1681) by his housekeeper Mary Palmer, who claimed to be his widow.",
                    "'To His Coy Mistress' is the classic carpe diem seduction poem, argued in three stages: 'Had we but world enough, and time, / This coyness, lady, were no crime'; 'But at my back I always hear / Time's winged chariot hurrying near'; 'Now therefore' seize love while youth glows 'like morning dew'.",
                    "'The Garden' mocks men who 'amaze' themselves 'to win the palm, the oak, or bays' and finds ecstasy in retreat: 'Annihilating all that's made / To a green thought in a green shade'. It ends 'Two Paradises 'twere in one / To live in Paradise alone.'",
                    "'An Horatian Ode upon Cromwell's Return from Ireland' (1650) praises Cromwell as a 'force of angry Heaven's flame' while honouring Charles I, who 'nothing common did or mean / Upon that memorable scene'. Other poems include 'The Definition of Love', 'On a Drop of Dew', 'Bermudas' and 'Upon Appleton House'.",
                    "Marvell's prose satire The Rehearsal Transpros'd (1672-73) defends religious toleration against Samuel Parker, and his verses on Paradise Lost appeared in the 1674 second edition. Trap: Marvell is younger than Donne and a political poet as well as a Metaphysical wit."
                  ],
                  "check": {
                    "prompt": "Which Marvell poem begins 'Had we but world enough, and time', and which contains 'Annihilating all that's made / To a green thought in a green shade'?",
                    "answer": "'To His Coy Mistress'; 'The Garden'."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who popularised the term 'metaphysical poets' in his Lives of the Poets?",
                  "options": [
                    "Samuel Johnson",
                    "John Dryden",
                    "T. S. Eliot",
                    "William Wordsworth"
                  ],
                  "answer": 0,
                  "explanation": "Samuel Johnson's Life of Cowley (in the Lives of the English Poets, 1779-81) fixed the label. Dryden had earlier (1693) said Donne 'affects the metaphysics', Eliot's 1921 essay revived the term, and Wordsworth's 1800 Preface concerned poetic diction.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What is a metaphysical conceit?",
                  "options": [
                    "A decorative simile borrowed from Petrarch",
                    "An extended, surprising comparison developed through argument",
                    "A four-line refrain closing each stanza",
                    "A strict rhyme scheme used only in sonnets"
                  ],
                  "answer": 1,
                  "explanation": "A metaphysical conceit is an ingenious, extended comparison between apparently unlike things, worked out through argument (a compass for parted lovers, a flea for marriage). A decorative Petrarchan simile is ornamental, and the other options describe stanza or rhyme features.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In Donne's 'A Valediction: Forbidding Mourning', what object's two legs stand for the separated lovers?",
                  "options": [
                    "A pair of scales",
                    "A pair of wings",
                    "A pair of compasses",
                    "A pair of globes"
                  ],
                  "answer": 2,
                  "explanation": "Donne compares the two lovers' souls to 'stiff twin compasses': the wife is the fixed foot, the travelling husband the moving foot that circles back to her. Scales, wings and globes are not the object of this conceit.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which poem by Donne turns a flea that has bitten both speaker and lady into 'our marriage bed, and marriage temple'?",
                  "options": [
                    "The Sun Rising",
                    "The Flea",
                    "The Good-Morrow",
                    "The Canonization"
                  ],
                  "answer": 1,
                  "explanation": "'The Flea' builds a three-part seduction argument on the mingled bloods inside the flea. 'The Sun Rising' rebukes the sun, 'The Good-Morrow' celebrates awakening love as a new world, and 'The Canonization' defends love as a holy vocation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who wrote both 'To His Coy Mistress' and 'An Horatian Ode upon Cromwell's Return from Ireland'?",
                  "options": [
                    "John Donne",
                    "Robert Herrick",
                    "Andrew Marvell",
                    "Abraham Cowley"
                  ],
                  "answer": 2,
                  "explanation": "Andrew Marvell wrote 'To His Coy Mistress', the Horatian ode on Cromwell and 'The Garden'. Donne wrote 'The Flea', Herrick wrote 'To the Virgins, to Make Much of Time', and Cowley wrote The Mistress.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which line is Samuel Johnson's criticism of metaphysical imagery?",
                  "options": [
                    "'The most heterogeneous ideas are yoked by violence together'",
                    "'The language of men really used by men'",
                    "'The spontaneous overflow of powerful feelings'",
                    "'A willing suspension of disbelief'"
                  ],
                  "answer": 0,
                  "explanation": "Johnson's Life of Cowley accuses the metaphysical poets of yoking heterogeneous ideas by violence together. The second and third phrases are Wordsworth's (Preface to Lyrical Ballads) and the fourth is Coleridge's (Biographia Literaria).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name four Metaphysical poets and one work each.",
                  "answer": "John Donne, Songs and Sonnets (or Holy Sonnets); George Herbert, The Temple; Andrew Marvell, 'To His Coy Mistress' (or Miscellaneous Poems); Henry Vaughan, Silex Scintillans; Richard Crashaw, Steps to the Temple; Abraham Cowley, The Mistress."
                },
                {
                  "prompt": "Explain the compass conceit in 'A Valediction: Forbidding Mourning' and the three-stage argument of 'To His Coy Mistress'.",
                  "answer": "The lovers' souls are like the two legs of a pair of compasses: the wife is the fixed foot, the travelling husband the moving foot, which leans and hearkens after her and returns to where it began. 'To His Coy Mistress': if there were world enough and time, coyness would be no crime; but time's winged chariot hurries near and the grave allows no embraces; therefore seize the day."
                },
                {
                  "prompt": "Name Donne's posthumous collection of secular lyrics (Poems, 1633), two Holy Sonnets by opening words, and the prose work containing 'No man is an island'.",
                  "answer": "Songs and Sonnets; 'Death, be not proud' (Sonnet X) and 'Batter my heart, three-person'd God' (Sonnet XIV); Devotions upon Emergent Occasions (1624), Meditation XVII, which also contains 'For whom the bell tolls; it tolls for thee'."
                }
              ]
            },
            {
              "id": "en-lit-romantic-01",
              "title": "Romantic poets: Wordsworth to Keats",
              "band": "P1",
              "priorityRank": 63,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Romanticism items test the link between a poet, a landmark text, a defining term and a date: Lyrical Ballads (1798), the 1800 Preface, the second-generation poets and their odes. Learn the manifestos and signature images, and author-work questions become quick elimination.",
              "clusters": [
                {
                  "title": "Romanticism: background, manifesto and key ideas",
                  "minutes": 4,
                  "points": [
                    "English Romanticism is conventionally dated from Lyrical Ballads (1798) by Wordsworth and Coleridge to about 1832 (some surveys extend it to 1837); Wordsworth, its last major figure, died in 1850. It reacted against Neoclassicism (reason, wit, decorum, the heroic couplet) and drew on precursors such as Gray, Collins, Burns and Blake.",
                    "The American Revolution (1776), the French Revolution of 1789 and the Industrial Revolution shaped the movement. Early Romantics welcomed the Revolution as a dawn of liberty, then were disillusioned by the Terror; industrial cities and poverty darkened later writing (Blake's 'dark Satanic mills').",
                    "Core features: imagination over reason; nature as a living presence; the first-person lyric 'I'; intense emotion; sympathy with common life; the supernatural and the Gothic; the sublime (vastness and awe, theorised by Burke in 1757); childhood and wonder; symbols and experimental verse.",
                    "The Preface to Lyrical Ballads (added in 1800, expanded in 1802) calls poetry 'the spontaneous overflow of powerful feelings: it takes its origin from emotion recollected in tranquillity' and the poet 'a man speaking to men' who chooses 'incidents and situations from common life'.",
                    "Lyrical Ballads (1798), published anonymously in Bristol, had 23 poems, opening with Coleridge's 'The Rime of the Ancient Mariner' and closing with Wordsworth's 'Tintern Abbey'. Wordsworth would make the ordinary new; Coleridge would give supernatural persons 'a semblance of truth' and win 'that willing suspension of disbelief'."
                  ],
                  "check": {
                    "prompt": "Which volume conventionally marks the start of the English Romantic movement, and when was its famous Preface added?",
                    "answer": "Lyrical Ballads (1798) by Wordsworth and Coleridge; the Preface was added in the second edition (1800) and expanded in 1802."
                  }
                },
                {
                  "title": "The first generation: Wordsworth and Coleridge",
                  "minutes": 3,
                  "points": [
                    "Wordsworth (1770-1850) walked through Revolutionary France in 1790-92 and later wrote of his hopes in The Prelude ('Bliss was it in that dawn to be alive, / But to be young was very heaven!'). He met Coleridge in 1795, and from Somerset they produced Lyrical Ballads (1798).",
                    "Wordsworth settled at Dove Cottage, Grasmere (1799), married Mary Hutchinson (1802), moved to Rydal Mount (1813) and succeeded Southey as Poet Laureate in 1843. The Prelude, completed in 1805, was published only in 1850; The Excursion (1814) was part of the planned 'Recluse'.",
                    "'Tintern Abbey' (1798) says the 'aching joys' of boyhood have deepened into 'a presence ... far more deeply interfused' in nature and 'the still, sad music of humanity', and closes by addressing his sister Dorothy. 'Ode: Intimations of Immortality' (1807) ends 'Thoughts that do often lie too deep for tears.'",
                    "Other Wordsworth poems: 'The Solitary Reaper' (1807), 'I Wandered Lonely as a Cloud' (1807, the daffodils, with 'They flash upon that inward eye / Which is the bliss of solitude'), 'My Heart Leaps Up' ('The Child is father of the Man'), 'The World Is Too Much with Us' and the Lucy poems.",
                    "Coleridge (1772-1834), opium addict and author of Biographia Literaria (1817), wrote 'The Rime of the Ancient Mariner' (1798), where the mariner kills the albatross and is cursed until he blesses the water-snakes; 'Kubla Khan' (1816), a 54-line opium-dream fragment interrupted by 'a person on business from Porlock'; 'Christabel' (1816); and 'Dejection: An Ode' (1802)."
                  ],
                  "check": {
                    "prompt": "Who wrote 'Tintern Abbey', and what phrase from Biographia Literaria describes the reader's acceptance of the supernatural in poetry?",
                    "answer": "Wordsworth; Coleridge's 'willing suspension of disbelief for the moment, which constitutes poetic faith'."
                  }
                },
                {
                  "title": "The second generation: Byron, Shelley and Keats",
                  "minutes": 3,
                  "points": [
                    "Byron (1788-1824) became famous with Childe Harold's Pilgrimage I-II (1812); the 'Byronic hero' is a proud, brooding, guilt-ridden outcast. His works include Manfred (1817), 'She Walks in Beauty' (1815) and Don Juan (1819-24, ottava rima); he died at Missolonghi in 1824 aiding Greek independence.",
                    "Shelley (1792-1822) was expelled from Oxford in 1811 for The Necessity of Atheism, eloped with Harriet Westbrook and then with Mary Wollstonecraft Godwin (married 1816), and lived in Italy from 1818. He drowned on 8 July 1822 in the Gulf of Spezia and was buried in the Protestant Cemetery at Rome.",
                    "Shelley's works: Prometheus Unbound (1820, lyrical drama), The Cenci (1819, tragedy), The Masque of Anarchy (1819, after Peterloo), 'Ozymandias' (1818), 'Ode to the West Wind' (1819; 'If Winter comes, can Spring be far behind?'), 'To a Skylark' (1820) and Adonais (1821), a Spenserian elegy on Keats.",
                    "Keats (1795-1821), son of a livery-stable keeper, trained as an apothecary and surgeon before turning poet under Leigh Hunt's encouragement. Poems (1817) included 'On First Looking into Chapman's Homer'; Endymion (1818) opens 'A thing of beauty is a joy for ever'; he died of tuberculosis in Rome in 1821, his gravestone reading 'Here lies One Whose Name was writ in Water'.",
                    "Keats's annus mirabilis of 1819 produced 'The Eve of St. Agnes', 'La Belle Dame sans Merci', 'Lamia', the odes 'Ode to Psyche', 'Ode to a Nightingale', 'Ode on a Grecian Urn', 'Ode on Melancholy' and 'To Autumn' (Winchester), and Hyperion. His letters coined 'negative capability' (remaining 'in uncertainties, Mysteries, doubts, without any irritable reaching after fact and reason'); 'Beauty is truth, truth beauty' closes the 'Urn'."
                  ],
                  "check": {
                    "prompt": "Match the authors: Don Juan, Prometheus Unbound, The Eve of St. Agnes, Childe Harold's Pilgrimage.",
                    "answer": "Byron, Shelley, Keats, Byron."
                  }
                },
                {
                  "title": "Dates, pairings and quotation traps",
                  "minutes": 2,
                  "points": [
                    "Timeline: 1798 Lyrical Ballads; 1800 Preface; 1805 The Prelude completed; 1807 Poems in Two Volumes; 1812 Childe Harold I-II; 1816 Kubla Khan and Christabel published, Frankenstein begun; 1817 Biographia Literaria; 1818 Frankenstein and Endymion; 1819 Peterloo and Keats's odes; 1820 Prometheus Unbound and Keats's Lamia volume; 1821 Keats dies, Adonais; 1822 Shelley drowns; 1824 Byron dies; 1850 Wordsworth dies and The Prelude appears.",
                    "Authorship traps: 'Ode to a Nightingale' and 'To Autumn' are Keats's; 'Ode to the West Wind' and 'To a Skylark' are Shelley's; 'Adonais' is Shelley's elegy on Keats; 'Lycidas' (1637) is Milton's on Edward King; 'In Memoriam A.H.H.' (1850) is Tennyson's on Arthur Hallam; Gray's 'Elegy' appeared in 1751.",
                    "Form checks: Don Juan uses ottava rima (ABABABCC); Adonais and 'The Eve of St. Agnes' use the Spenserian stanza; 'Ozymandias' is a sonnet; 'Ode to the West Wind' is in terza rima; 'Kubla Khan' is a fragment; The Prelude is an autobiographical blank-verse poem in 13 books (1805) or 14 (1850).",
                    "'Willing suspension of disbelief' is Coleridge's (Biographia Literaria, ch. xiv); 'negative capability' and 'the egotistical sublime' (for Wordsworth) are Keats's; 'esemplastic' is Coleridge's word for the unifying imagination. 'Poets are the unacknowledged legislators of the world' is Shelley's; 'The best laid schemes o' mice an' men / Gang aft agley' is Burns's."
                  ],
                  "check": {
                    "prompt": "State the authors of Adonais, The Prelude, Don Juan and Biographia Literaria, and say whom Adonais laments.",
                    "answer": "Shelley, Wordsworth, Byron, Coleridge; Adonais laments John Keats (died 1821)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Lyrical Ballads (1798) was the joint work of:",
                  "options": [
                    "Wordsworth and Coleridge",
                    "Byron and Shelley",
                    "Keats and Leigh Hunt",
                    "Blake and Burns"
                  ],
                  "answer": 0,
                  "explanation": "Wordsworth and Coleridge published Lyrical Ballads in 1798, with Coleridge's 'Ancient Mariner' and Wordsworth's 'Tintern Abbey' among its poems. Byron, Shelley, Keats, Blake and Burns wrote separate works.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who described poetry as 'the spontaneous overflow of powerful feelings'?",
                  "options": [
                    "Coleridge",
                    "Keats",
                    "Shelley",
                    "Wordsworth"
                  ],
                  "answer": 3,
                  "explanation": "Wordsworth wrote this in the Preface to Lyrical Ballads (1800). Coleridge described the 'willing suspension of disbelief', Shelley called poets 'the unacknowledged legislators of the world', and Keats coined 'negative capability'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Keats ode closes with the statement 'Beauty is truth, truth beauty'?",
                  "options": [
                    "Ode to a Nightingale",
                    "Ode on a Grecian Urn",
                    "To Autumn",
                    "Ode on Melancholy"
                  ],
                  "answer": 1,
                  "explanation": "'Ode on a Grecian Urn' (1819) ends with the statement 'Beauty is truth, truth beauty'. 'Ode to a Nightingale' contrasts the immortal bird with mortal man, 'To Autumn' celebrates ripeness and natural process, and 'Ode on Melancholy' dwells on the closeness of joy and sorrow.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which poem is Shelley's pastoral elegy on the death of Keats?",
                  "options": [
                    "Adonais",
                    "Lycidas",
                    "In Memoriam A.H.H.",
                    "Ode to the West Wind"
                  ],
                  "answer": 0,
                  "explanation": "Adonais (1821) is Shelley's pastoral elegy on Keats. Lycidas is Milton's elegy on Edward King, In Memoriam A.H.H. is Tennyson's on Arthur Hallam, and 'Ode to the West Wind' is an ode on nature and revolutionary hope.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In which stanza form is Byron's Don Juan written?",
                  "options": [
                    "Terza rima",
                    "Spenserian stanza",
                    "Ottava rima",
                    "Blank verse"
                  ],
                  "answer": 2,
                  "explanation": "Don Juan uses ottava rima, eight-line iambic pentameter stanzas rhyming ABABABCC. The Spenserian stanza is used in Adonais, terza rima in 'Ode to the West Wind', and blank verse in The Prelude.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What does Keats mean by 'negative capability'?",
                  "options": [
                    "The reader's willing suspension of disbelief",
                    "The poet's power to remain in uncertainties and doubts without irritably reaching after fact and reason",
                    "The ability to create beauty out of painful experience",
                    "Wordsworth's egotistical sublime"
                  ],
                  "answer": 1,
                  "explanation": "Keats used 'negative capability' in a letter to his brothers (December 1817) for the capacity, found in Shakespeare, to remain 'in uncertainties, Mysteries, doubts, without any irritable reaching after fact and reason'. The suspension of disbelief is Coleridge's, and 'the egotistical sublime' is Keats's separate label for Wordsworth.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Name the six chief English Romantic poets and one defining work of each.",
                  "answer": "William Blake (Songs of Innocence and of Experience), William Wordsworth (Lyrical Ballads; The Prelude), Samuel Taylor Coleridge (The Rime of the Ancient Mariner), Byron (Don Juan), Percy Bysshe Shelley (Ode to the West Wind; Adonais), John Keats (Ode to a Nightingale; To Autumn)."
                },
                {
                  "prompt": "Define the willing suspension of disbelief, negative capability and the Byronic hero.",
                  "answer": "Coleridge: the reader's acceptance of the supernatural or improbable for the moment, which constitutes poetic faith; Keats: the poet's ability to remain in uncertainties, mysteries and doubts without any irritable reaching after fact and reason; the Byronic hero: a proud, brooding, guilt-ridden, rebellious outcast, as in Childe Harold or Manfred."
                },
                {
                  "prompt": "Match these poems to their authors: Ozymandias, To Autumn, Kubla Khan, The Solitary Reaper, Don Juan.",
                  "answer": "Shelley, Keats, Coleridge, Wordsworth, Byron."
                }
              ]
            },
            {
              "id": "en-lit-victorian-01",
              "title": "Victorian poets and novelists",
              "band": "P2",
              "priorityRank": 155,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Victorian literature items pair an author with a genre, a title, a pseudonym or a period label. The age's poets (Tennyson, Browning, Arnold and the rest) and its novelists (Dickens, Thackeray, the Brontes, Eliot, Hardy) form two parallel lists that exams cross-test.",
              "clusters": [
                {
                  "title": "The Victorian age and Tennyson, the public poet",
                  "minutes": 4,
                  "points": [
                    "The Victorian period runs from Victoria's accession (1837) to her death (1901), an age of industrialisation, empire, the Great Exhibition (1851), the Crimean War (1853-56) and Darwin's On the Origin of Species (1859), which shook religious faith and fed 'Victorian doubt'.",
                    "Wordsworth was Poet Laureate from 1843 to 1850; Alfred, Lord Tennyson (1809-1892) held the post from 1850 to 1892. At Cambridge Tennyson formed his closest friendship with Arthur Henry Hallam, who died in Vienna in 1833 and became the subject of In Memoriam A.H.H. (1850).",
                    "Tennyson's early poems include 'The Lady of Shalott' (1832), whose cursed heroine sees the world only in a mirror and dies before reaching Camelot after Sir Lancelot appears; Poems (1842) added 'Ulysses', 'Morte d'Arthur', 'Locksley Hall' and 'Break, Break, Break'.",
                    "In Memoriam A.H.H. (published anonymously in 1850) has 131 sections, in quatrains of iambic tetrameter rhyming ABBA (the 'In Memoriam stanza'). It moves from grief to deepened faith ('There lives more faith in honest doubt'; ''Tis better to have loved and lost / Than never to have loved at all').",
                    "Later Tennyson: The Princess (1847, with 'Tears, Idle Tears'); Maud, and Other Poems (1855), collecting 'The Charge of the Light Brigade' (Crimean War, after Balaclava, 1854); Idylls of the King (1859-1885), twelve Arthurian idylls; 'Ulysses' (1842, 'To strive, to seek, to find, and not to yield'); and 'Crossing the Bar' (1889). He died in 1892 and lies in Poets' Corner, Westminster Abbey."
                  ],
                  "check": {
                    "prompt": "Who was Poet Laureate from 1850 to 1892, and in memory of whom was In Memoriam A.H.H. written?",
                    "answer": "Alfred, Lord Tennyson; Arthur Henry Hallam, his Cambridge friend who died in Vienna in 1833."
                  }
                },
                {
                  "title": "Victorian poets: Browning, Barrett Browning, Arnold and the rest",
                  "minutes": 3,
                  "points": [
                    "Robert Browning (1812-1889) perfected the dramatic monologue, in which a single speaker addresses a silent listener and reveals his character through his own words. Dramatic Lyrics (1842) contains 'My Last Duchess' and 'Porphyria's Lover'; Men and Women (1855) includes 'Fra Lippo Lippi' and 'Andrea del Sarto'; The Ring and the Book (1868-69) retells a Roman murder case through twelve conflicting monologues.",
                    "'My Last Duchess' is spoken by the Duke of Ferrara, who shows an envoy his dead wife's portrait and reveals his jealousy and cruelty ('I gave commands; / Then all smiles stopped together'). 'Porphyria's Lover' is a monologue of obsessive possessiveness in which the speaker strangles his lover with her own hair.",
                    "Elizabeth Barrett Browning (1806-1861), the invalid of Wimpole Street who eloped with Browning in 1846, wrote 'The Cry of the Children' (1843), Sonnets from the Portuguese (1850, 44 sonnets including 'How do I love thee? Let me count the ways') and the blank-verse novel-poem Aurora Leigh (1856).",
                    "Matthew Arnold (1822-1888), son of Thomas Arnold of Rugby, wrote 'Sohrab and Rustum' (1853), 'The Scholar-Gipsy' (1853), 'Thyrsis' (1866, elegy on Arthur Hugh Clough) and 'Dover Beach' (1867), where the retreating tide becomes the 'melancholy, long, withdrawing roar' of the Sea of Faith. His prose includes Essays in Criticism (1865) and Culture and Anarchy (1869).",
                    "Other poets: Christina Rossetti wrote 'Goblin Market' (1862); her brother Dante Gabriel Rossetti, leader of the Pre-Raphaelite Brotherhood, wrote 'The Blessed Damozel'; Swinburne's Poems and Ballads (1866) shocked taste; FitzGerald's Rubaiyat of Omar Khayyam (1859) renders Persian quatrains; and Patmore's The Angel in the House (1854-62) idealised the Victorian wife.",
                    "Gerard Manley Hopkins (1844-1889), a Jesuit priest, published nothing in his lifetime; Robert Bridges collected his poems in 1918. Hopkins experimented with 'sprung rhythm' in 'The Windhover', 'God's Grandeur' and 'Pied Beauty'."
                  ],
                  "check": {
                    "prompt": "Match the poems to their authors: 'My Last Duchess', 'Sonnets from the Portuguese', 'Dover Beach', 'Goblin Market'.",
                    "answer": "Robert Browning, Elizabeth Barrett Browning, Matthew Arnold, Christina Rossetti."
                  }
                },
                {
                  "title": "Victorian novelists: Dickens, Thackeray, the Brontës and George Eliot",
                  "minutes": 3,
                  "points": [
                    "Charles Dickens (1812-1870) published novels in monthly parts: The Pickwick Papers (1836-37, his first), Oliver Twist (1837-39, with Fagin and Nancy), Nicholas Nickleby (1838-39), A Christmas Carol (1843), Bleak House (1852-53), Hard Times (1854, set in Coketown), A Tale of Two Cities (1859) and Great Expectations (1860-61, with Pip, Estella, Miss Havisham and Magwitch). The Mystery of Edwin Drood was left unfinished at his death in 1870.",
                    "William Makepeace Thackeray (1811-1863) wrote Vanity Fair: A Novel without a Hero (monthly parts 1847-48, book 1848), a satirical 'puppet show' with Becky Sharp and Amelia Sedley set against the Napoleonic Wars and Waterloo; its title comes from Bunyan's Pilgrim's Progress. His other novels include Pendennis (1848-50), Henry Esmond (1852) and The Newcomes (1853-55).",
                    "Charlotte Brontë (1816-1855) published Jane Eyre in 1847 as Currer Bell: the orphan Jane becomes governess at Thornfield Hall and loves its master Rochester, but the wedding is halted by Richard Mason's revelation that Rochester has a wife, Bertha Mason, confined in the attic; Jane flees and finally marries the maimed Rochester. Her other novels are Shirley (1849), Villette (1853) and the posthumous The Professor (1857).",
                    "Emily Brontë (1818-1848) wrote the single novel Wuthering Heights (1847, as Ellis Bell): the foundling Heathcliff loves Catherine Earnshaw, is degraded by her brother Hindley, and returns wealthy after she marries Edgar Linton. Told through Lockwood and the housekeeper Nelly Dean, it follows his revenge into the next generation.",
                    "Anne Brontë (1820-1849), 'Acton Bell', wrote Agnes Grey (1847) and The Tenant of Wildfell Hall (1848), in which Helen Graham flees her alcoholic, abusive husband Arthur Huntingdon. The sisters first appeared in print as poets, Currer, Ellis and Acton Bell, in Poems (1846).",
                    "George Eliot was Mary Ann Evans (1819-1880), translator of Strauss and Feuerbach and partner of George Henry Lewes; her novels include Adam Bede (1859), The Mill on the Floss (1860), Silas Marner (1861), Romola (1862-63), Middlemarch (1871-72, with Dorothea Brooke, Casaubon, Ladislaw, Lydgate and Rosamond Vincy) and Daniel Deronda (1876). Middlemarch's Finale praises the 'unhistoric acts' on which the growing good of the world depends."
                  ],
                  "check": {
                    "prompt": "Match the pseudonyms Currer, Ellis and Acton Bell to the Brontë sisters, and name the real author of George Eliot.",
                    "answer": "Currer Bell = Charlotte Brontë, Ellis Bell = Emily Brontë, Acton Bell = Anne Brontë; George Eliot was Mary Ann (Marian) Evans."
                  }
                },
                {
                  "title": "Later Victorian novelists, other voices and exam traps",
                  "minutes": 2,
                  "points": [
                    "Thomas Hardy (1840-1928) set his novels in 'Wessex': Far from the Madding Crowd (1874), The Return of the Native (1878), The Mayor of Casterbridge (1886), Tess of the d'Urbervilles (1891) and Jude the Obscure (1895-96, with Jude Fawley and Sue Bridehead). Hostile reaction to Jude led him to turn to poetry, including Wessex Poems (1898) and 'The Darkling Thrush' (1900).",
                    "Wilkie Collins wrote the sensation novels The Woman in White (1859-60, with Anne Catherick and Count Fosco) and The Moonstone (1868, with Sergeant Cuff), often called the first great English detective novel. Lewis Carroll wrote Alice's Adventures in Wonderland (1865); Stevenson wrote Treasure Island (1883) and Dr Jekyll and Mr Hyde (1886); Bram Stoker wrote Dracula (1897).",
                    "Oscar Wilde's The Picture of Dorian Gray (1890, revised 1891) makes a portrait age and bear Dorian's sins while he stays young; after imprisonment in Reading Gaol he wrote The Ballad of Reading Gaol (1898). Other late Victorians include Gissing's New Grub Street (1891), Butler's Erewhon (1872) and posthumous The Way of All Flesh (1903), and Gaskell's Mary Barton (1848).",
                    "Exam traps: Jane Austen (1775-1817) died in the Regency period, so her novels are not Victorian; Wuthering Heights is Emily Brontë's only novel; Vanity Fair appeared in book form in 1848; Jude the Obscure was Hardy's last novel; and The Way of All Flesh was published posthumously in 1903."
                  ],
                  "check": {
                    "prompt": "Which was Thomas Hardy's last novel, and which novels belong to the Brontë sisters?",
                    "answer": "Jude the Obscure (1895-96); Charlotte-Jane Eyre (1847), Shirley (1849), Villette (1853), The Professor (1857); Emily-Wuthering Heights (1847); Anne-Agnes Grey (1847), The Tenant of Wildfell Hall (1848)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who was Poet Laureate from 1850 until 1892?",
                  "options": [
                    "William Wordsworth",
                    "Alfred, Lord Tennyson",
                    "Robert Browning",
                    "Robert Southey"
                  ],
                  "answer": 1,
                  "explanation": "Tennyson succeeded Wordsworth as Poet Laureate in 1850 and held the post until his death in 1892. Wordsworth was Laureate 1843-50, Southey 1813-43, and Browning was never Laureate.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In Memoriam A.H.H. was written in memory of:",
                  "options": [
                    "Arthur Henry Hallam",
                    "Edward King",
                    "Robert Browning",
                    "Charles Dickens"
                  ],
                  "answer": 0,
                  "explanation": "Hallam, Tennyson's Cambridge friend and the fiance of his sister Emily, died in Vienna in 1833. Edward King is mourned in Milton's Lycidas, while Browning and Dickens were Victorian contemporaries, not the poem's subject.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which poem is a dramatic monologue spoken by a Duke showing a portrait of his dead wife to an envoy?",
                  "options": [
                    "Porphyria's Lover",
                    "Fra Lippo Lippi",
                    "My Last Duchess",
                    "Andrea del Sarto"
                  ],
                  "answer": 2,
                  "explanation": "'My Last Duchess' (1842) is Browning's monologue spoken by the Duke of Ferrara. 'Porphyria's Lover' and 'Andrea del Sarto' are also Browning monologues with different speakers, and 'Fra Lippo Lippi' is a monk-painter speaking to the watch.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which novel by George Eliot centres on Dorothea Brooke, the scholar Edward Casaubon and the doctor Tertius Lydgate?",
                  "options": [
                    "Silas Marner",
                    "Daniel Deronda",
                    "The Mill on the Floss",
                    "Middlemarch"
                  ],
                  "answer": 3,
                  "explanation": "Middlemarch (1871-72) interweaves Dorothea Brooke's marriage to Casaubon with Lydgate's marriage to Rosamond Vincy. Silas Marner concerns the weaver and Eppie, Daniel Deronda follows Gwendolen Harleth, and The Mill on the Floss follows Maggie and Tom Tulliver.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who wrote The Tenant of Wildfell Hall?",
                  "options": [
                    "Charlotte Brontë",
                    "Emily Brontë",
                    "Anne Brontë",
                    "George Eliot"
                  ],
                  "answer": 2,
                  "explanation": "Anne Brontë (pseudonym Acton Bell) wrote The Tenant of Wildfell Hall (1848) and Agnes Grey. Charlotte wrote Jane Eyre, Shirley and Villette, Emily wrote Wuthering Heights, and George Eliot wrote Middlemarch.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which poet-priest devised 'sprung rhythm' and wrote 'The Windhover'?",
                  "options": [
                    "John Henry Newman",
                    "Gerard Manley Hopkins",
                    "Robert Browning",
                    "Matthew Arnold"
                  ],
                  "answer": 1,
                  "explanation": "Gerard Manley Hopkins (1844-1889), a Jesuit priest, wrote 'The Windhover', 'God's Grandeur' and 'Pied Beauty', experimenting with sprung rhythm; Robert Bridges collected his poems in 1918. Newman was a cardinal and prose writer, not the author of these poems.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the stanza form of In Memoriam and name three other major poems by Tennyson; say whom the poem mourns.",
                  "answer": "The In Memoriam stanza is a quatrain of iambic tetrameter rhyming ABBA; other poems include 'Ulysses', 'The Lady of Shalott' and 'Crossing the Bar'; it mourns Arthur Henry Hallam, who died in Vienna in 1833."
                },
                {
                  "prompt": "Match these works to their authors: Vanity Fair, Jane Eyre, Wuthering Heights, Middlemarch, The Moonstone, Jude the Obscure.",
                  "answer": "William Makepeace Thackeray, Charlotte Brontë, Emily Brontë, George Eliot, Wilkie Collins, Thomas Hardy."
                },
                {
                  "prompt": "Name four Victorian poets other than Tennyson and Robert Browning, with one work each.",
                  "answer": "Elizabeth Barrett Browning-Sonnets from the Portuguese; Matthew Arnold-'Dover Beach'; Christina Rossetti-'Goblin Market'; Gerard Manley Hopkins-'The Windhover'; Dante Gabriel Rossetti-'The Blessed Damozel'; Swinburne-Poems and Ballads."
                }
              ]
            },
            {
              "id": "en-lit-modern-novel-01",
              "title": "Modern novelists: Conrad, Joyce, Woolf, Orwell, Hemingway",
              "band": "P1",
              "priorityRank": 64,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "This card links five canonical modern novelists: Conrad's moral ambiguity, Joyce's and Woolf's experiments with consciousness, Orwell's political fiction and Hemingway's disciplined understatement. It stresses accurate work-to-author matching, narrative method and commonly confused authors, characters and techniques.",
              "clusters": [
                {
                  "title": "Conrad and Joyce: empire, exile and inner voice",
                  "minutes": 3,
                  "points": [
                    "Joseph Conrad (1857-1924), born Polish as Józef Teodor Konrad Korzeniowski, wrote in English after a merchant-marine career; Heart of Darkness (1899 serial; 1902 book) sends Marlow up the Congo to Kurtz, while Lord Jim (1900) and Nostromo (1904) probe moral failure and imperialism. The Secret Agent (1907) turns London anarchism into dark comedy, and Under Western Eyes (1911) explores Russian exile and betrayal. Trap: Marlow's Congo narrative is framed by an unnamed narrator, so Heart of Darkness is not a simple first-person novel by Conrad.",
                    "Conrad's fiction obsessively tests loyalty, courage and self-deception: 'The Secret Sharer' (1910) makes the double literal, and Kurtz's dying words in Heart of Darkness are 'The horror! the horror!' Later novels include Chance (1913), Victory (1915) and The Shadow-Line (1917). Trap: Conrad was Polish-born, not Russian, and The Secret Agent is a London novel, not a sea story.",
                    "James Joyce (1882-1941), born in Dublin and self-exiled in Trieste, Zurich and Paris, published Dubliners (1914), A Portrait of the Artist as a Young Man (1916), Ulysses (1922) and Finnegans Wake (1939). Ulysses condenses one Dublin day, 16 June 1904, into epic form; it was first published in Paris by Shakespeare and Company, not in Dublin. Trap: Finnegans Wake is a dream-language novel, not a conventional sequel or story collection.",
                    "Ulysses aligns Stephen Dedalus, Leopold Bloom and Molly Bloom with Telemachus, Odysseus and Penelope; Eliot called this ordering 'the mythical method', and Molly's unpunctuated closing monologue is a landmark of interior monologue. A Portrait ends with Stephen's vow to use 'silence, exile, and cunning' and to 'forge in the smithy of my soul the uncreated conscience of my race.' Trap: Bloom, not Stephen, is the wandering Ulysses figure; Stephen is the Telemachean son.",
                    "Dubliners contains fifteen stories moving from childhood through adolescence and maturity to public life, written in what Joyce called 'scrupulous meanness'; 'Araby', 'Eveline' and 'The Dead' are touchstones. Epiphany means a sudden disclosure of truth, while paralysis names the social and spiritual stasis Joyce saw in Dublin. Trap: 'The Dead', added last and the longest story, ends the collection; its central figures are Gabriel and Gretta Conroy."
                  ],
                  "check": {
                    "prompt": "Who narrates the Congo journey in Heart of Darkness, and what are Kurtz's dying words?",
                    "answer": "Marlow narrates the journey inside an unnamed frame narrator's account; Kurtz dies saying 'The horror! the horror!'"
                  }
                },
                {
                  "title": "Virginia Woolf: consciousness, time and art",
                  "minutes": 3,
                  "points": [
                    "Virginia Woolf (1882-1941), daughter of Leslie Stephen and a central Bloomsbury Group figure, argued in A Room of One's Own (1929) that women need money and privacy to write, and in Three Guineas (1938) linked patriarchy with militarism. She drowned herself in 1941; her last novel, Between the Acts, appeared posthumously in 1941. Trap: A Room of One's Own is an extended essay, not a novel, and Woolf's feminism is not a simple demand that women imitate male writers.",
                    "Mrs Dalloway (1925) follows Clarissa Dalloway's June day in London while Septimus Warren Smith, a shell-shocked First World War veteran, hallucinates and eventually kills himself; the two never meet, but his death reaches Clarissa's party. Free indirect discourse and shifting focalisation move fluidly among minds, enacting Woolf's claim in 'Modern Fiction' (1925) that life is 'a luminous halo' rather than a symmetrical series of events. Trap: Clarissa and Septimus are not relatives or lovers; their link is thematic and structural.",
                    "To the Lighthouse (1927) has three parts, 'The Window', 'Time Passes' and 'The Lighthouse', centred on the Ramsay family and guests on the Isle of Skye. In 'Time Passes', Mrs Ramsay, Prue and Andrew die across the years; in the final part James Ramsay finally reaches the lighthouse with his father while the painter Lily Briscoe completes her canvas. The novel fuses elegy, gender critique and a meditation on art's power to hold fleeting experience.",
                    "Orlando (1928), a fantastical biography spanning centuries in which the hero changes sex, is a satirical history of English literature and a tribute to Vita Sackville-West; The Waves (1931) unfolds through six speaking voices—Bernard, Susan, Rhoda, Neville, Jinny and Louis—separated by italic sea interludes, with Percival's death as an offstage centre. In 'Mr. Bennett and Mrs. Brown' (1924) Woolf claimed that 'on or about December 1910 human character changed', attacking the 'materialist' fiction of Bennett, Galsworthy and Wells. Trap: The Waves has no conventional omniscient narrator, and Orlando is a novel, not Woolf's memoir."
                  ],
                  "check": {
                    "prompt": "Name the three parts of To the Lighthouse and the painter who completes her picture.",
                    "answer": "'The Window', 'Time Passes' and 'The Lighthouse'; Lily Briscoe."
                  }
                },
                {
                  "title": "George Orwell: politics, plain style and the dystopian novel",
                  "minutes": 3,
                  "points": [
                    "George Orwell was the pen name of Eric Arthur Blair (1903-1950), born in British India, educated at Eton and a former Imperial Police officer in Burma; Burmese Days (1934) and the essay 'Shooting an Elephant' (1936) examine colonial guilt and bureaucracy. Homage to Catalonia (1938) recounts his service with the POUM militia in the Spanish Civil War and his disillusionment with Stalinist suppression. Trap: Orwell fought in Spain, not the First World War, and he described himself as a democratic socialist, not a Tory or a communist.",
                    "Animal Farm (1945) is a beast fable and political allegory of the Russian Revolution and Stalin's betrayal: Old Major supplies the founding vision, Napoleon becomes the dictator, Snowball is his exiled rival, Boxer the loyal horse and Squealer the propagandist. The pigs gradually revise the commandments until 'All animals are equal, but some animals are more equal than others.' Trap: it is a short novel subtitled 'A Fairy Story', not a children's picture book, and Boxer is not the leader who seizes power.",
                    "Nineteen Eighty-Four (1949) follows Winston Smith, a clerk in Oceania's Ministry of Truth who keeps a diary, loves Julia and is eventually broken by O'Brien in the Ministry of Love. Its vocabulary includes Ingsoc, Big Brother, Newspeak, doublethink, the Thought Police and Room 101, while the Party slogans are 'War is Peace', 'Freedom is Slavery' and 'Ignorance is Strength'. Trap: the novel is a dystopian satire of totalitarianism, not a literal prediction of 1984, and Winston's rebellion fails.",
                    "Orwell's nonfiction includes Down and Out in Paris and London (1933), his first book; The Road to Wigan Pier (1937), commissioned by the Left Book Club, on unemployment in northern England; and the essays 'Politics and the English Language' (1946) and 'Why I Write' (1946). In 'Why I Write' he declares that his serious work since 1936 was written 'against totalitarianism and for democratic socialism', and he famously valued prose that is like a windowpane. Trap: 'Politics and the English Language' attacks vague, euphemistic writing, not fiction as such."
                  ],
                  "check": {
                    "prompt": "In Animal Farm, which characters correspond to Stalin and Trotsky, and what form does the book take?",
                    "answer": "Napoleon corresponds to Stalin and Snowball to Trotsky; the book is a beast fable and allegorical satire of the Russian Revolution and Stalinist betrayal."
                  }
                },
                {
                  "title": "Ernest Hemingway: the omitted iceberg and the code of endurance",
                  "minutes": 3,
                  "points": [
                    "Ernest Hemingway (1899-1961) was born in Illinois, drove an ambulance in Italy during the First World War, reported from Paris in the 1920s, covered the Spanish Civil War and later lived in Key West and Cuba. He received the Pulitzer Prize in 1953 for The Old Man and the Sea (1952) and the Nobel Prize in Literature in 1954; he died by suicide in 1961. Trap: the 'Lost Generation' label came from Gertrude Stein's remark to Hemingway and became the epigraph to The Sun Also Rises; Hemingway did not invent the phrase.",
                    "The Sun Also Rises (1926) follows Jake Barnes, Lady Brett Ashley, Robert Cohn and their expatriate circle from Paris to the Pamplona fiesta and bullfighting; A Farewell to Arms (1929) follows American Frederic Henry and English nurse Catherine Barkley through the Italian front and the retreat from Caporetto in the First World War. Both novels turn romantic aspiration into disciplined, wounded prose. Trap: The Sun Also Rises is set partly in Spain but is not a Spanish Civil War novel; that war informs For Whom the Bell Tolls (1940).",
                    "For Whom the Bell Tolls (1940), titled from John Donne's Meditation XVII, follows American dynamiter Robert Jordan with Republican guerrillas—Pablo, Pilar, Maria and Anselmo—behind fascist lines in Spain. The Old Man and the Sea (1952) is a novella about the Cuban fisherman Santiago, the boy Manolin, a giant marlin and predatory sharks, often read as an allegory of endurance and craft. Trap: Santiago is Cuban, not Spanish, and the novel is not set during the Spanish Civil War.",
                    "Hemingway's 'iceberg theory', or theory of omission, is stated in Death in the Afternoon (1932): a writer who knows his subject may omit what he knows, and the reader still feels it because only one-eighth shows above water; his spare, paratactic prose shapes stories such as 'Hills Like White Elephants' (1927), where abortion is never named, and 'The Snows of Kilimanjaro' and 'The Short Happy Life of Francis Macomber' (both 1936). Trap: his safari memoir Green Hills of Africa (1935) and Paris memoir A Moveable Feast (1964) are nonfiction, and A Moveable Feast appeared posthumously. Death in the Afternoon itself is a nonfiction study of bullfighting, not a novel."
                  ],
                  "check": {
                    "prompt": "Which Hemingway novel follows Frederic Henry and Catherine Barkley, and which work states his 'iceberg' principle?",
                    "answer": "A Farewell to Arms (1929); Death in the Afternoon (1932)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who wrote the novel in which Marlow travels up the Congo to find Kurtz?",
                  "options": [
                    "Joseph Conrad",
                    "James Joyce",
                    "E. M. Forster",
                    "D. H. Lawrence"
                  ],
                  "answer": 0,
                  "explanation": "Heart of Darkness (1899 serial; 1902 book) is Conrad's Congo narrative, with Marlow as internal narrator. Joyce wrote Ulysses and Dubliners, Forster wrote A Passage to India, and Lawrence wrote Sons and Lovers; none centres on Kurtz.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which novel is built around a single Dublin day, 16 June 1904, and parallels Homer's Odyssey?",
                  "options": [
                    "A Portrait of the Artist as a Young Man",
                    "Ulysses",
                    "Dubliners",
                    "Finnegans Wake"
                  ],
                  "answer": 1,
                  "explanation": "Ulysses (1922) follows Stephen Dedalus, Leopold Bloom and Molly Bloom through one Dublin day and aligns them with Telemachus, Odysseus and Penelope. A Portrait is a growth novel, Dubliners a story collection, and Finnegans Wake a dream-language work.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which statement best describes the relationship between Clarissa Dalloway and Septimus Warren Smith in Mrs Dalloway?",
                  "options": [
                    "They are brother and sister",
                    "They are married but estranged",
                    "They never meet, but their separate London days are linked thematically, and Septimus's suicide reaches Clarissa's party",
                    "They meet at a political rally and become lovers"
                  ],
                  "answer": 2,
                  "explanation": "Woolf juxtaposes Clarissa's preparations and Septimus's shell shock until his suicide is reported at her party; they never meet. The other options invent family or romantic ties that the novel does not contain.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Orwell work is a beast fable satirising the Russian Revolution and the betrayal of its ideals?",
                  "options": [
                    "Homage to Catalonia",
                    "The Road to Wigan Pier",
                    "Animal Farm",
                    "Down and Out in Paris and London"
                  ],
                  "answer": 2,
                  "explanation": "Animal Farm (1945) uses the pigs Napoleon, Snowball and Squealer to allegorise Stalin's rise and the corruption of revolutionary ideals. Homage to Catalonia is a Spanish Civil War memoir, The Road to Wigan Pier is reportage and social criticism, and Down and Out is a memoir of poverty.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Hemingway novel follows an American volunteer on the Italian front and his love for a British nurse?",
                  "options": [
                    "The Sun Also Rises",
                    "A Farewell to Arms",
                    "For Whom the Bell Tolls",
                    "To Have and Have Not"
                  ],
                  "answer": 1,
                  "explanation": "A Farewell to Arms (1929) centres on Frederic Henry and Catherine Barkley in Italy during the First World War. The Sun Also Rises follows Jake Barnes and Brett Ashley, For Whom the Bell Tolls is set in the Spanish Civil War, and To Have and Have Not is set in Key West and Cuba.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which statement accurately describes Joyce's Dubliners?",
                  "options": [
                    "It is a blank-verse epic in twelve books",
                    "It is a set of fifteen linked stories moving from childhood to public life, ending with the long story 'The Dead'",
                    "It is a play about Shakespeare's final years",
                    "It is a collection of political essays on Home Rule"
                  ],
                  "answer": 1,
                  "explanation": "Dubliners (1914) comprises fifteen stories, and 'The Dead' is the longest and final story, with Gabriel and Gretta Conroy. It is neither an epic nor a play; Joyce's only surviving play is Exiles (1918), and the book is fiction rather than essays.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Which novel follows Clarissa Dalloway and Septimus Warren Smith on one June day in London, and who wrote it?",
                  "answer": "Mrs Dalloway (1925), by Virginia Woolf."
                },
                {
                  "prompt": "Which Orwell essay argues that vague and euphemistic language corrupts political thought?",
                  "answer": "'Politics and the English Language' (1946)."
                },
                {
                  "prompt": "Which Hemingway novella features the Cuban fisherman Santiago and the boy Manolin?",
                  "answer": "The Old Man and the Sea (1952)."
                }
              ]
            },
            {
              "id": "en-lit-modern-poetry-01",
              "title": "Modern poets: Eliot, Yeats, Auden and Larkin",
              "band": "P2",
              "priorityRank": 156,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "This card covers four major modern poets—Eliot, Yeats, Auden and Larkin—through their careers, landmark poems, techniques and critical ideas. It connects poetic texts to movements such as modernism, the Auden Group and The Movement, and flags commonly confused dates and attributions.",
              "clusters": [
                {
                  "title": "T. S. Eliot: impersonality, myth and the modern wasteland",
                  "minutes": 3,
                  "points": [
                    "T. S. Eliot (1888-1965) was born in St Louis, Missouri, studied at Harvard and Oxford, and settled in England, where he became a British citizen and an Anglo-Catholic in 1927; he edited The Criterion (1922-39) and won the Nobel Prize in Literature in 1948. Trap: Eliot was American-born, not British by birth, and his 1927 conversion and citizenship mark a major turn in his work.",
                    "Prufrock and Other Observations (1917) contains 'The Love Song of J. Alfred Prufrock' (first published 1915), a hesitant dramatic monologue whose speaker has 'measured out my life with coffee spoons', and 'Gerontion' (1920) uses an old man's voice to survey a spiritually exhausted Europe. Trap: Prufrock is a created persona, not Eliot in confession, and the poem is not a conventional love lyric.",
                    "The Waste Land (1922), dedicated to Ezra Pound as 'il miglior fabbro', moves through five sections—'The Burial of the Dead', 'A Game of Chess', 'The Fire Sermon', 'Death by Water' and 'What the Thunder Said'—using collaged voices and allusions from Dante to the Upanishads. Tiresias is the poem's unifying observing consciousness, and the ending 'Shantih shantih shantih' invokes the peace that passes understanding. Trap: it is not one continuous narrative, and its epigraph comes from Petronius's Satyricon, not from Homer.",
                    "'The Hollow Men' (1925) takes epigraphs from Heart of Darkness and Guy Fawkes Day and ends with the world ending 'Not with a bang but a whimper'; the penitential 'Ash-Wednesday' (1930) follows Eliot's 1927 conversion and draws on Dante's Purgatorio. 'Journey of the Magi' (1927) and 'A Song for Simeon' (1928) likewise rework Christian episodes through dramatic speakers. Trap: 'The Hollow Men' is a separate poem, not a section of The Waste Land.",
                    "Four Quartets collects 'Burnt Norton' (1935), 'East Coker' (1940), 'The Dry Salvages' (1941) and 'Little Gidding' (1942) into a 1943 sequence about time, memory, history and 'the still point of the turning world'. Its musical recurrence and Christian-meditative themes crown Eliot's later poetry and helped earn him the 1948 Nobel Prize. Trap: the four poems appeared separately over several years, not together in 1922.",
                    "Eliot's criticism championed impersonality in 'Tradition and the Individual Talent' (1919), defined the 'objective correlative' in 'Hamlet and His Problems' (1919), and described the 'dissociation of sensibility' in 'The Metaphysical Poets' (1921). His plays include Murder in the Cathedral (1935), on Thomas Becket's martyrdom, The Family Reunion (1939) and The Cocktail Party (1949). Trap: the objective correlative belongs to the Hamlet essay, not to 'Tradition and the Individual Talent'."
                  ],
                  "check": {
                    "prompt": "Which five sections make up The Waste Land, and which figure does Eliot's note identify as the poem's most important character?",
                    "answer": "'The Burial of the Dead', 'A Game of Chess', 'The Fire Sermon', 'Death by Water' and 'What the Thunder Said'; Tiresias."
                  }
                },
                {
                  "title": "W. B. Yeats: from Celtic Twilight to the tower and the gyres",
                  "minutes": 3,
                  "points": [
                    "William Butler Yeats (1865-1939), born in Dublin, co-founded the Abbey Theatre in 1904 with Lady Gregory and Edward Martyn, served in the Irish Free State Senate (1922-28) and won the Nobel Prize in Literature in 1923. Trap: Yeats was Irish, not English, and his career moved from ornate Celtic Twilight symbolism to spare, colloquial, modernist verse.",
                    "Early volumes such as The Rose (1893) and The Wind Among the Reeds (1899) draw on Irish myth, folklore and the occult; 'The Lake Isle of Innisfree' (1890), 'When You Are Old' (1891) and 'The Song of Wandering Aengus' (1899) belong to this phase. The Countess Cathleen (published 1892; staged 1899) and Cathleen ni Houlihan (1902, with Lady Gregory) turn Ireland into a demanding feminine symbol. Trap: Maud Gonne was the unrequited love who inspired many early poems, not Yeats's wife; he married George Hyde-Lees in 1917.",
                    "Responsibilities (1914), The Wild Swans at Coole (1917) and Michael Robartes and the Dancer (1921) mark a tougher, more public style; the last contains 'Easter, 1916' and 'The Second Coming'. 'Easter, 1916' commemorates the Easter Rising and repeats 'A terrible beauty is born', while 'The Second Coming' (composed 1919) imagines a 'rough beast' after 'Things fall apart; the centre cannot hold.' Trap: both poems belong to the 1916-21 revolutionary moment; neither is in The Tower (1928).",
                    "The Tower (1928) includes 'Sailing to Byzantium', 'Among School Children' and 'Leda and the Swan', while The Winding Stair (1929) continues his later style. A Vision (1925, revised 1937) sets out his esoteric system of gyres, masks and the Great Wheel, developed from George Hyde-Lees's automatic writing; Byzantium, by contrast, symbolises the permanence of art and the soul against natural decay, and 'Sailing to Byzantium' opens 'That is no country for old men.' Trap: A Vision is a prose/philosophical work, not a poetry collection.",
                    "Last Poems (1939) includes 'Lapis Lazuli', 'The Circus Animals' Desertion' and 'Under Ben Bulben', whose epitaph reads 'Cast a cold eye / On life, on death. / Horseman, pass by!' Yeats died in 1939 and was buried at Drumcliff, County Sligo; 'The Circus Animals' Desertion' looks back on his life's work and ends in 'the foul rag and bone shop of the heart'. Trap: 'The Second Coming' is not a late Last Poems piece; it was collected in Michael Robartes and the Dancer (1921)."
                  ],
                  "check": {
                    "prompt": "Which 1921 collection contains 'Easter, 1916' and 'The Second Coming', and which theatre did Yeats co-found in 1904?",
                    "answer": "Michael Robartes and the Dancer (1921); the Abbey Theatre in Dublin."
                  }
                },
                {
                  "title": "W. H. Auden: public poet, virtuoso and uneasy believer",
                  "minutes": 3,
                  "points": [
                    "W. H. Auden (1907-1973), born in York and educated at Oxford, was the leading poet of the 1930s 'Auden Group' with Stephen Spender, Cecil Day-Lewis and Louis MacNeice; he visited Spain in 1937 and China with Christopher Isherwood in 1938. He emigrated to the United States in 1939, became an American citizen in 1946, and was Oxford Professor of Poetry from 1956 to 1961. Trap: Auden was English-born but American by citizenship after 1946, unlike the Irish Yeats.",
                    "Poems (1930), The Orators (1932) and Look, Stranger! (1936; US title On This Island) mix public warning, Freudian and Marxist diagnosis, and ballad, song and nursery-rhyme forms. Spain (1937) responds to the Spanish Civil War, while Another Time (1940) gathers 'Musée des Beaux Arts', 'In Memory of W. B. Yeats' and 'The Unknown Citizen'. 'In Memory of W. B. Yeats' famously says that poetry 'makes nothing happen', yet ends by affirming poetry as a healing fountain in the deserts of the heart.",
                    "'Musée des Beaux Arts' (in Another Time, 1940) reads Bruegel's Landscape with the Fall of Icarus as proof that suffering occurs unnoticed while 'someone else is eating or opening a window'; 'The Shield of Achilles' (title poem of the 1955 collection) sets Homeric heroism against a modern world of barbed wire and 'an artificial wilderness'. The collection The Shield of Achilles won the National Book Award in 1956. Trap: 'Musée des Beaux Arts' is a meditation on paintings, not a guide to the Brussels museum's collection.",
                    "The Age of Anxiety (1947), a long baroque poem set in a New York bar, won the Pulitzer Prize in 1948; later collections include Nones (1951), Homage to Clio (1960) and About the House (1965). For the Time Being (1944) and The Sea and the Mirror (1944) show Auden's return to Christianity and his dialogue with Shakespeare's The Tempest. Trap: 'The Age of Anxiety' is Auden's poem and later a cultural label; it is not a novel by Orwell or a play by Eliot.",
                    "Auden was a virtuoso technician and collaborator: he wrote plays with Isherwood (The Dog Beneath the Skin, 1935; The Ascent of F6, 1936; On the Frontier, 1938), the libretto for Stravinsky's opera The Rake's Progress (1951) with Chester Kallman, and 'Funeral Blues' ('Stop all the clocks') from The Ascent of F6. His formal range included ballads, blues, cabaret songs, syllabics and villanelles. Trap: 'Funeral Blues' was not written for the film Four Weddings and a Funeral (1994), which later made it famous."
                  ],
                  "check": {
                    "prompt": "Which Auden poem reflects on Bruegel's painting of the fall of Icarus, and which long 1947 poem won the Pulitzer Prize in 1948?",
                    "answer": "'Musée des Beaux Arts'; The Age of Anxiety."
                  }
                },
                {
                  "title": "Philip Larkin: The Movement, ordinariness and the lesser-deceived voice",
                  "minutes": 3,
                  "points": [
                    "Philip Larkin (1922-1985) was born in Coventry, studied at Oxford and worked as a university librarian at Hull from 1955 until his death; he was also a jazz critic for The Daily Telegraph. He wrote two novels, Jill (1946) and A Girl in Winter (1947), but is known for poetry that replaced his early Yeatsian romanticism with Hardy's plainness and Auden's irony. Trap: Larkin was not a Nobel laureate and was never one of the 1950s 'Angry Young Men' playwrights, though he is often linked with Kingsley Amis.",
                    "His four principal collections are The North Ship (1945), The Less Deceived (1955), The Whitsun Weddings (1964) and High Windows (1974); Collected Poems (1988, edited by Anthony Thwaite) and Letters (1992) appeared posthumously. The North Ship is still Romantic and Yeats-influenced, whereas The Less Deceived established his mature, sceptical, colloquial voice. Trap: The Less Deceived is 1955, not 1954, and 'Aubade' (1977) is not in High Windows.",
                    "Larkin is a key figure of The Movement, a label popularised by J. D. Scott in The Spectator (1954) and consolidated by Robert Conquest's anthology New Lines (1956), which also included Kingsley Amis, Thom Gunn, Donald Davie, D. J. Enright and Elizabeth Jennings. The group favoured clarity, irony, empirical observation and anti-romantic scepticism in reaction against 1940s neo-romantic excess. Trap: The Movement was a loose poetry grouping, not Osborne's Royal Court drama or the Angry Young Men.",
                    "'Church Going' (in The Less Deceived) records an agnostic's visit to an empty church and wonders what will survive when belief fades; 'Toads' and 'Poetry of Departures' also come from that collection. The Whitsun Weddings (1964) contains 'The Whitsun Weddings', 'Here', 'MCMXIV' ('Never such innocence again') and 'An Arundel Tomb', which ends with the tentative claim 'What will survive of us is love.' Trap: 'Church Going' is sceptical and unresolved, not a conversion poem, and 'MCMXIV' is about 1914, not the Second World War.",
                    "High Windows (1974) contains 'High Windows', 'This Be the Verse', 'The Old Fools' and 'The Building'; these poems treat ageing, death, sex, class and postwar England with bleak humour and regular stanzas. 'Aubade' (1977), a late poem about the terror of extinction, appeared after High Windows and was collected in Collected Poems (1988), so it is not part of that 1974 volume. Larkin's provincial, unheroic settings and ordinary diction are central to his reputation; 'Deprivation is for me what daffodils were for Wordsworth' is his own summary of his difference from Romanticism."
                  ],
                  "check": {
                    "prompt": "Name Larkin's three mature collections after The North Ship and the 1956 anthology associated with The Movement.",
                    "answer": "The Less Deceived (1955), The Whitsun Weddings (1964) and High Windows (1974); New Lines (1956), edited by Robert Conquest."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who wrote The Waste Land (1922)?",
                  "options": [
                    "W. B. Yeats",
                    "T. S. Eliot",
                    "Ezra Pound",
                    "W. H. Auden"
                  ],
                  "answer": 1,
                  "explanation": "The Waste Land is Eliot's five-part modernist poem. Pound edited it heavily and is addressed in its dedication as 'il miglior fabbro', but he did not write it; Yeats wrote 'The Second Coming', and Auden belongs to the next poetic generation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "'The Second Coming' and 'Easter, 1916' were written by which poet?",
                  "options": [
                    "T. S. Eliot",
                    "W. H. Auden",
                    "Philip Larkin",
                    "W. B. Yeats"
                  ],
                  "answer": 3,
                  "explanation": "Both poems appear in Yeats's Michael Robartes and the Dancer (1921) and respond to the Irish revolutionary years. Eliot wrote The Waste Land, Auden wrote 'Musée des Beaux Arts', and Larkin wrote 'Church Going'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which of the following is NOT one of the four poems collected in Four Quartets?",
                  "options": [
                    "Burnt Norton",
                    "Ash-Wednesday",
                    "East Coker",
                    "Little Gidding"
                  ],
                  "answer": 1,
                  "explanation": "Four Quartets comprises 'Burnt Norton', 'East Coker', 'The Dry Salvages' and 'Little Gidding'. 'Ash-Wednesday' (1930) is a separate conversion poem and is not part of the quartet sequence.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Auden's 'Musée des Beaux Arts' takes its central example of unnoticed suffering from a painting of which subject?",
                  "options": [
                    "The fall of Icarus",
                    "The abduction of Europa",
                    "The Tower of Babel",
                    "The conversion of St Paul"
                  ],
                  "answer": 0,
                  "explanation": "The poem invokes Bruegel's Landscape with the Fall of Icarus, where the ploughman and passing ship ignore Icarus's drowning. The other subjects are not the painting central to this poem.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which collection contains Larkin's 'Church Going', 'Toads' and 'Poetry of Departures'?",
                  "options": [
                    "The North Ship",
                    "The Less Deceived",
                    "The Whitsun Weddings",
                    "High Windows"
                  ],
                  "answer": 1,
                  "explanation": "These poems belong to The Less Deceived (1955), the collection that established Larkin's mature voice. The North Ship (1945) is his early Yeats-influenced volume, The Whitsun Weddings (1964) includes 'MCMXIV' and 'An Arundel Tomb', and High Windows (1974) is his last major collection.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which statement best defines The Movement in 1950s British poetry?",
                  "options": [
                    "A group of British playwrights who dominated the Royal Court after 1956",
                    "A school of poets who rejected irony and cultivated ornate romantic diction",
                    "A loose group of 1950s poets including Larkin, Amis and Gunn, showcased in Robert Conquest's New Lines (1956) and favouring plain diction and sceptical irony",
                    "A Caribbean literary movement founded by Derek Walcott and Kamau Brathwaite"
                  ],
                  "answer": 2,
                  "explanation": "The Movement was a loose poetry grouping associated with New Lines (1956) and poets such as Larkin, Amis, Gunn, Davie and Jennings; it favoured clarity, irony and anti-romantic observation. The Royal Court playwrights were the Angry Young Men, the opposite of ornate romanticism, and Walcott and Brathwaite belong to Caribbean literature.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Which poet wrote 'The Second Coming', and which poet wrote 'The Hollow Men'?",
                  "answer": "W. B. Yeats wrote 'The Second Coming'; T. S. Eliot wrote 'The Hollow Men'."
                },
                {
                  "prompt": "In Auden's 'Musée des Beaux Arts', which painting supplies the central example of suffering overlooked?",
                  "answer": "Pieter Bruegel the Elder's Landscape with the Fall of Icarus."
                },
                {
                  "prompt": "Which Larkin collection contains 'Church Going' and 'Toads'?",
                  "answer": "The Less Deceived (1955)."
                }
              ]
            },
            {
              "id": "en-lit-modern-drama-01",
              "title": "Modern drama: Shaw, Synge, O'Neill and Osborne",
              "band": "P2",
              "priorityRank": 157,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "This card traces modern drama through four playwrights: Shaw's comedy of ideas, Synge's poetic Irish realism, O'Neill's psychological and expressionist experiment, and Osborne's postwar revolt at the Royal Court. It pairs each dramatist with landmark plays, characters, staging methods and theatrical labels that are easily confused.",
              "clusters": [
                {
                  "title": "George Bernard Shaw: the drama of ideas",
                  "minutes": 3,
                  "points": [
                    "George Bernard Shaw (1856-1950), born in Dublin and settled in London from 1876, was a music and drama critic, Fabian socialist and vegetarian who won the Nobel Prize in Literature in 1925 and an Academy Award for the screenplay of the 1938 film Pygmalion. He saw drama as a forum for debate—'Shavian' comedy of ideas—and championed Ibsen's social problem plays in The Quintessence of Ibsenism (1891). Trap: Shaw was Irish-born, not English, and he attacked romantic illusion rather than writing mere propaganda.",
                    "Widowers' Houses (1892), first staged by the Independent Theatre Society, attacks slum landlordism; the volume Plays Unpleasant (1898) also contains The Philanderer and the censored Mrs Warren's Profession, on prostitution and capitalism, while Plays Pleasant (1898) includes Arms and the Man (1894), Candida (1894) and You Never Can Tell (1896). Arms and the Man, set in a Balkan war and titled from Virgil's Aeneid, deflates heroic romance through Raina Petkoff, Sergius Saranoff and the practical Swiss mercenary Captain Bluntschli, the 'chocolate cream soldier'. Trap: Mrs Warren's Profession concerns Mrs Kitty Warren and her daughter Vivie, and it is a play, not a novel.",
                    "Man and Superman (1903), subtitled 'A Comedy and a Philosophy', contains the dream scene 'Don Juan in Hell' and engages Nietzsche's superman and the 'life force' through John Tanner, the reluctant object of Ann Whitefield's pursuit, and his friend Octavius Robinson. The Hell scene debates Don Juan, the Devil, Ana and the Statue in a dramatic counterpart to Mozart's Don Giovanni. Trap: 'Don Juan in Hell' is a dream sequence within the four-act Man and Superman, not a separate play, and the play is a comedy of ideas, not a tragedy.",
                    "Major Barbara (1905) sets Barbara Undershaft of the Salvation Army against her father Andrew Undershaft, a fabulously wealthy arms manufacturer, and his Greek scholar ally Adolphus Cusins; the play argues that poverty, not sin, is the root evil and that money and armaments are morally entangled. The Doctor's Dilemma (1906) satirises medical vanity and professional rivalry through Sir Colenso Ridgeon's choice between the charming artist Louis Dubedat and a more deserving patient. Trap: Andrew Undershaft is Barbara's father, not her husband, and Major Barbara is not an Ibsen play.",
                    "Pygmalion (written 1912; London premiere 1914) turns Ovid's Pygmalion myth and Cinderella into a class and phonetics comedy around Henry Higgins, Eliza Doolittle, Colonel Pickering and Alfred Doolittle; Shaw's prose sequel has Eliza marry Freddy Eynsford Hill, not Higgins. Saint Joan (1923) dramatises Joan of Arc's trial and execution through figures such as Cauchon, Warwick and the Dauphin, and reflects her 1920 canonisation; Back to Methuselah (1921) is a five-play cycle, while The Apple Cart (1929) is a political comedy. Trap: the romantic Higgins-Eliza pairing belongs to the musical My Fair Lady (1956), not to Shaw's printed ending."
                  ],
                  "check": {
                    "prompt": "Which Shaw play includes the dream sequence 'Don Juan in Hell', and which thinker's idea of the superman does it engage?",
                    "answer": "Man and Superman (1903); Friedrich Nietzsche's idea of the superman (alongside the Shavian 'life force')."
                  }
                },
                {
                  "title": "J. M. Synge: Aran speech, folk tragedy and the Playboy riots",
                  "minutes": 3,
                  "points": [
                    "John Millington Synge (1871-1909), born near Dublin to an Anglo-Irish Protestant family, studied at Trinity College Dublin and met W. B. Yeats in Paris in 1896; on Yeats's advice he visited the Aran Islands, whose speech and life shaped his plays. A leading dramatist of the Irish Literary Revival and the Abbey Theatre, he died of Hodgkin's disease at thirty-seven, leaving the prose memoir The Aran Islands (1907) and the posthumous Deirdre of the Sorrows (1910). Trap: Synge was not a peasant native speaker of Irish; he was an educated Anglo-Irish writer who stylised Hiberno-English speech.",
                    "Riders to the Sea (1904) is a one-act prose tragedy in which Maurya, who has already lost her husband and five sons to the sea, loses her last son Bartley; the play's keening, island setting and oracle-like omens give it Greek-tragic force. The Shadow of the Glen (1903) uses the folk motif of a man feigning death to test his wife, while The Well of the Saints (1905) follows the blind beggars Martin and Mary Doul, who are cured and then disillusioned by sight. Trap: Riders to the Sea is a one-act tragedy, not the three-act Playboy of the Western World, and its central figure is Maurya, not Pegeen Mike.",
                    "The Playboy of the Western World premiered at the Abbey Theatre on 26 January 1907 and provoked the 'Playboy riots' over its language and its apparently sympathetic treatment of patricide and rural Irish morality. Christy Mahon arrives at a Mayo shebeen claiming to have killed his father, wins Pegeen Mike's love and local admiration as a heroic storyteller, and loses both when Old Mahon reappears alive. Trap: the play is set in County Mayo, not Dublin, and the riots occurred at the Abbey in Dublin, not in the west of Ireland.",
                    "In the Preface to The Playboy (1907), Synge insists that 'in a good play every speech should be as fully flavoured as a nut or apple' and rejects Ibsenite problem drama for a richer, more joyful peasant art. His stylised English, rhythmically shaped by Aran speech and Irish syntax, mixes lyricism with comic exaggeration and ritual repetition. Trap: Synge wrote in English, not Irish Gaelic, and his plays are not photographic naturalism; they are heightened, poetic realism.",
                    "Deirdre of the Sorrows, left unfinished at Synge's death, was staged by the Abbey in 1910 and reworks the myth of Deirdre, Naisi and Conchubar, with Deirdre choosing love and death over confinement. Synge's other plays include The Tinker's Wedding, a comedy of a priest and tinkers, and his work helped define the Abbey's combination of folk material, lyric speech and tragic vision. Trap: Deirdre of the Sorrows was prepared for production after his death and is not a play by Yeats or Lady Gregory, although Lady Gregory helped complete it."
                  ],
                  "check": {
                    "prompt": "What happened at the premiere of The Playboy of the Western World in 1907, and why?",
                    "answer": "Its Abbey Theatre premiere provoked riots because audiences objected to its language and its apparently sympathetic treatment of patricide and rural Irish morality."
                  }
                },
                {
                  "title": "Eugene O'Neill: expressionism, Greek myth and the Tyrone family",
                  "minutes": 3,
                  "points": [
                    "Eugene O'Neill (1888-1953), born in a New York hotel room to the actor James O'Neill and Ella Quinlan, drew on his seafaring, his family's addictions and his own tuberculosis for his drama; he was awarded the Nobel Prize in Literature in 1936. He won the Pulitzer Prize for Drama four times: Beyond the Horizon (1920), Anna Christie (1922), Strange Interlude (1928) and, posthumously, Long Day's Journey into Night (1957). Trap: O'Neill's 1936 Nobel Prize was not for Long Day's Journey, which was written in 1941 but published and staged only in 1956.",
                    "Beyond the Horizon (1920) is a rural New England tragedy about the brothers Andrew and Robert Mayo and Ruth Atkins; Anna Christie (1922 Pulitzer) follows a former prostitute, her Swedish-American barge-captain father Chris Christopherson and the sailor Mat Burke. The Emperor Jones (1920) uses expressionist scenes and an accelerating drumbeat as the former Pullman porter Brutus Jones flees through a Caribbean forest, while The Hairy Ape (1922) sends the stoker Yank from a liner's engine room to Fifth Avenue and a zoo in search of belonging, and Ah, Wilderness! (1933) turns to nostalgic small-town adolescence. Trap: Yank belongs to The Hairy Ape, not The Emperor Jones, and Brutus Jones is not the protagonist of The Iceman Cometh.",
                    "Desire Under the Elms (1924) transposes the Phaedra-Hippolytus myth to a New England farm, where the old patriarch Ephraim Cabot, his son Eben and his young wife Abbie Putnam are destroyed by desire and infanticide. Mourning Becomes Electra (1931) is a trilogy—Homecoming, The Hunted and The Haunted—that recasts Aeschylus's Oresteia in post-Civil War New England, with Lavinia, Orin, Christine and Ezra Mannon. Trap: Mourning Becomes Electra is a three-play cycle, not a single play, and its model is Greek tragedy, not Shakespeare's Hamlet.",
                    "Strange Interlude (1928 Pulitzer) uses spoken asides to voice characters' hidden thoughts alongside dialogue, following Nina Leeds and the men around her, while The Great God Brown (1926) uses masks to dramatise divided personalities. The Iceman Cometh (written 1939; staged 1946) is a long four-act ensemble play in Harry Hope's bar, where Theodore Hickman ('Hickey') preaches the death of 'pipe dreams' and destroys the derelicts' sustaining illusions. Trap: the 'iceman' of the title is death, not a literal salesman, and Hickey's gospel is the play's central illusion, not the author's prescription.",
                    "Long Day's Journey into Night (written 1941; published and first staged 1956; Pulitzer 1957) follows the Tyrone family—James, Mary, Edmund and Jamie—through one day in 1912, with Mary's morphine addiction, Edmund's tuberculosis, Jamie's alcoholism and James's stinginess, and is dedicated to O'Neill's wife Carlotta Monterey. A Moon for the Misbegotten, written in 1943 and staged on Broadway in 1957, gives Jamie Tyrone a final reckoning with Josie Hogan. Trap: Long Day's Journey is autobiographical fiction, not a memoir, and it appeared after O'Neill's death, not in 1936."
                  ],
                  "check": {
                    "prompt": "Which O'Neill trilogy reworks the Oresteia in post-Civil War New England, and what are its three plays?",
                    "answer": "Mourning Becomes Electra: Homecoming, The Hunted and The Haunted."
                  }
                },
                {
                  "title": "John Osborne: anger, the Royal Court and postwar Britain",
                  "minutes": 3,
                  "points": [
                    "John Osborne (1929-1994), born in London and trained as an actor, became the emblematic 'Angry Young Man' after Look Back in Anger opened at the Royal Court in 1956; his autobiographies A Better Class of Person (1981) and Almost a Gentleman (1991) continue the self-dramatising voice. Trap: 'Angry Young Men' was a journalistic label for a loose group of writers, not a formal school founded by Osborne, and Osborne's own background was lower-middle-class, not aristocratic.",
                    "Look Back in Anger (first performed 8 May 1956 by the English Stage Company at the Royal Court, directed by Tony Richardson) follows Jimmy Porter, a university-educated sweet-stall owner in a cramped Midlands attic, his wife Alison, his friend Cliff Lewis and Alison's friend Helena Charles. Jimmy's rage against class privilege, emotional deadness and Alison's father, Colonel Redfern, is both politically charged and cruel; Alison is pregnant, leaves him, miscarries and returns, while Helena briefly becomes Jimmy's lover. Trap: Kenneth Haigh, not Laurence Olivier, created Jimmy Porter; the ironing board and jazz trumpet are domestic symbols, not weapons.",
                    "The Entertainer (1957) was written for Laurence Olivier, who played Archie Rice, a decaying music-hall comedian performing during the Suez Crisis; its music-hall turns and direct address link Britain's imperial decline to Archie's stale act. Luther (1961) is a historical drama about Martin Luther's rebellion, and Inadmissible Evidence (1964) follows the disintegration of the solicitor Bill Maitland. Trap: Laurence Olivier starred in The Entertainer, not in the first production of Look Back in Anger, and Luther is not a musical.",
                    "A Patriot for Me (1965) dramatises the downfall of Alfred Redl, a homosexual Austro-Hungarian officer and spy, and was staged by the Royal Court as a club performance to evade the Lord Chamberlain's censorship. Epitaph for George Dillon (1958), co-written with Anthony Creighton, follows an unscrupulous would-be playwright, while Osborne won an Academy Award for his screenplay for Tony Richardson's film Tom Jones (1963), adapted from Henry Fielding's novel. Trap: Redl was Austro-Hungarian, not British, and Tom Jones is a film screenplay based on Fielding, not an Osborne novel.",
                    "Osborne's later plays, including West of Suez (1971) and Watch It Come Down (1976), move between declining empire, sexual politics and theatrical self-exposure, though none matched the cultural shock of Look Back in Anger. He also wrote screenplays and adaptations, and his public feuds and marriages became part of the 'angry' legend. Trap: Osborne's importance lies in making postwar British class resentment and emotional violence stageworthy, not in founding the Theatre of the Absurd—a label attached to Beckett, Ionesco and Pinter."
                  ],
                  "check": {
                    "prompt": "Which 1956 Royal Court play made Jimmy Porter the emblem of the Angry Young Men, and who created the role?",
                    "answer": "Look Back in Anger; Kenneth Haigh created Jimmy Porter in the first production."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who wrote Man and Superman, Major Barbara and Pygmalion?",
                  "options": [
                    "John Millington Synge",
                    "George Bernard Shaw",
                    "Eugene O'Neill",
                    "John Osborne"
                  ],
                  "answer": 1,
                  "explanation": "All three are Shaw's comedies of ideas, written between 1903 and 1912. Synge wrote Riders to the Sea and The Playboy of the Western World, O'Neill wrote Desire Under the Elms and Long Day's Journey into Night, and Osborne wrote Look Back in Anger.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The 1907 premiere of The Playboy of the Western World caused a riot mainly because of which features?",
                  "options": [
                    "Its use of blank verse and a Greek chorus",
                    "Its attack on the Abbey Theatre's ownership",
                    "Its language and its apparently sympathetic treatment of patricide and rural Irish life",
                    "Its three-act structure and absence of music"
                  ],
                  "answer": 2,
                  "explanation": "Audiences objected to expressions they considered coarse and to the play's apparent tolerance of Christy Mahon's claimed killing of his father. The play is in stylised prose, not blank verse, and neither its structure nor the Abbey's ownership caused the riot.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Mourning Becomes Electra reworks which Greek dramatic model?",
                  "options": [
                    "Sophocles' Oedipus Rex",
                    "Aeschylus's Oresteia",
                    "Euripides' Medea",
                    "Aristophanes' Lysistrata"
                  ],
                  "answer": 1,
                  "explanation": "O'Neill's trilogy Homecoming, The Hunted and The Haunted recasts Aeschylus's Oresteia in post-Civil War New England. Oedipal and Freudian themes are present, but the structural model is the Oresteia, not Oedipus Rex, Medea or the comedy Lysistrata.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In O'Neill's Long Day's Journey into Night, to what is Mary Tyrone addicted?",
                  "options": [
                    "Gambling",
                    "Morphine",
                    "Alcohol",
                    "Chloroform"
                  ],
                  "answer": 1,
                  "explanation": "Mary Tyrone is addicted to morphine, while her husband James is miserly, Jamie is alcoholic and Edmund has tuberculosis. Alcohol is Jamie's problem, not Mary's, and the other options are not her addiction.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Osborne play centres on Jimmy Porter's rage in a cramped Midlands attic flat?",
                  "options": [
                    "The Entertainer",
                    "Luther",
                    "Inadmissible Evidence",
                    "Look Back in Anger"
                  ],
                  "answer": 3,
                  "explanation": "Look Back in Anger (1956) is the Jimmy Porter play, with Alison, Cliff and Helena. The Entertainer centres on the music-hall performer Archie Rice, Luther on the reformer Martin Luther, and Inadmissible Evidence on the solicitor Bill Maitland.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which pairing of playwright and work is correct?",
                  "options": [
                    "Synge—The Emperor Jones",
                    "Shaw—Riders to the Sea",
                    "O'Neill—The Hairy Ape",
                    "Osborne—Saint Joan"
                  ],
                  "answer": 2,
                  "explanation": "The Hairy Ape (1922), with the stoker Yank, is O'Neill's expressionist play. The Emperor Jones is also O'Neill's, Riders to the Sea is Synge's, and Saint Joan is Shaw's; the options reverse the authors.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Which Shaw play features Henry Higgins, Eliza Doolittle and Colonel Pickering?",
                  "answer": "Pygmalion (written 1912; first staged in London in 1914)."
                },
                {
                  "prompt": "In Synge's Riders to the Sea, which character loses her last son to the sea, and what is the play's setting?",
                  "answer": "Maurya; an island off the west of Ireland (the Aran Islands)."
                },
                {
                  "prompt": "Which O'Neill play uses spoken asides to reveal characters' inner thoughts and won the 1928 Pulitzer Prize?",
                  "answer": "Strange Interlude."
                }
              ]
            },
            {
              "id": "en-lit-21st-01",
              "title": "Postcolonial and contemporary writers",
              "band": "P3",
              "priorityRank": 224,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "This card maps postcolonial theory and major African, Caribbean and South Asian writers alongside contemporary global and diasporic fiction. It focuses on work-to-author matching, foundational concepts, prize-winning novels and the historical contexts that shape postcolonial and twenty-first-century writing.",
              "clusters": [
                {
                  "title": "Postcolonial theory, terms and debates",
                  "minutes": 3,
                  "points": [
                    "The term 'postcolonial' covers writing produced during and after colonial rule that engages the legacies of empire, not merely literature published after independence; key concerns are displacement, identity, language, history and resistance. Bill Ashcroft, Gareth Griffiths and Helen Tiffin's The Empire Writes Back (1989) helped institutionalise the field, replacing the older, often Anglocentric category of 'Commonwealth literature'. Trap: postcolonial literature is not one style or one region; it includes African, Caribbean, South Asian, settler-colonial and diaspora writing.",
                    "Edward Said's Orientalism (1978), drawing on Foucault and Gramsci, argues that Western scholarship, travel writing and art produced a discourse of the 'Orient' as backward, exotic and feminised, thereby serving imperial power; Culture and Imperialism (1993) extends this into 'contrapuntal' readings of canonical Western works. Said was a Palestinian-American professor of comparative literature at Columbia, not a novelist. Trap: 'Orientalism' names a system of knowledge and power, not simply affection for Eastern cultures.",
                    "Gayatri Chakravorty Spivak's 'Can the Subaltern Speak?' (1988) asks whether colonised subjects can be heard within Western representational systems and warns intellectuals against claiming to 'give voice' to the subaltern; she also translated Derrida's Of Grammatology (1976) and fiction by Mahasweta Devi. Homi K. Bhabha's The Location of Culture (1994) develops hybridity, the 'third space', mimicry and ambivalence to show how colonial identity is split and unstable. Trap: subalternity (Spivak) and hybridity (Bhabha) are distinct concepts, and neither is simply a synonym for 'multiculturalism'.",
                    "Frantz Fanon, a Martinican-born psychiatrist, wrote Black Skin, White Masks (1952) on colonial alienation and language, and The Wretched of the Earth (1961) on decolonisation, violence and national culture; Jean-Paul Sartre supplied a preface to the latter. Négritude was a 1930s Francophone Black movement—Aimé Césaire (Cahier d'un retour au pays natal, 1939), Léopold Sédar Senghor and Léon-Gontran Damas—asserting Black cultural value against colonial racism. Trap: Fanon was Caribbean, not Kenyan or Nigerian, and Négritude was Francophone, not an Anglophone African movement.",
                    "Ngũgĩ wa Thiong'o's Decolonising the Mind (1986) argues that language carries culture and renounces English as his creative medium in favour of Gikuyu; Chinua Achebe, by contrast, defended English in 'The African Writer and the English Language' while insisting that African writers must Africanise it. Ashcroft, Griffiths and Tiffin describe this double move as 'abrogation' (refusing the colonial standard) and 'appropriation' (adapting the language to local needs). Trap: Achebe did not urge African writers to abandon English; that is Ngũgĩ's position."
                  ],
                  "check": {
                    "prompt": "Who wrote Orientalism (1978), and what does the book argue?",
                    "answer": "Edward Said; Western representations of 'the Orient' form a discourse shaped by imperial power that constructs the East as an exotic or backward other."
                  }
                },
                {
                  "title": "African writers: history, language and form",
                  "minutes": 3,
                  "points": [
                    "Chinua Achebe (1930-2013), Nigerian, published Things Fall Apart in 1958; it traces Okonkwo's rise and fall in Umuofia as Igbo society encounters British missionaries and colonial administration, and takes its title from Yeats's 'The Second Coming'. No Longer at Ease (1960), Arrow of God (1964) and A Man of the People (1966) extend his critique; his lecture 'An Image of Africa' (1975) attacked Conrad's Heart of Darkness as racist. Trap: Okonkwo kills himself in Things Fall Apart, while Ezeulu is the protagonist of Arrow of God and Obi Okonkwo is the central figure of No Longer at Ease.",
                    "Ngũgĩ wa Thiong'o (born 1938), Kenyan, first published as James Ngugi: Weep Not, Child (1964), The River Between (1965), A Grain of Wheat (1967, on Mau Mau and Uhuru, with Mugo, Kihika, Gikonyo and Mumbi) and Petals of Blood (1977). Detained without trial after Petals of Blood, he turned to writing in Gikuyu: Devil on the Cross (1980) and later Wizard of the Crow (2006) were composed in Gikuyu, and Decolonising the Mind (1986) explains the choice. Trap: Ngũgĩ is Kenyan, not Nigerian, and A Grain of Wheat is not by Achebe or Soyinka.",
                    "Wole Soyinka (born 1934), Nigerian playwright, poet, novelist and critic, won the Nobel Prize in Literature in 1986, the first African to do so; his drama fuses Yoruba cosmology and ritual with modern theatre. Key works include A Dance of the Forests (1960), The Road (1965), Death and the King's Horseman (1975), in which Elesin, Olunde, Iyaloja and the colonial Pilkings confront ritual duty, and the prison memoir The Man Died (1972). Trap: Soyinka's Nobel was 1986, not 1991 (Gordimer's year), and he did not write Things Fall Apart.",
                    "Nadine Gordimer (1923-2014), Nobel 1991, wrote realist anti-apartheid novels including The Conservationist (1974, Booker Prize), Burger's Daughter (1979) and July's People (1981). J. M. Coetzee (born 1940), Nobel 2003, won the Booker for Life & Times of Michael K (1983) and Disgrace (1999), whose David Lurie retreats to the Eastern Cape in post-apartheid South Africa; Doris Lessing (1919-2013), raised in Southern Rhodesia and Nobel 2007, wrote The Grass Is Singing (1950) and The Golden Notebook (1962). Trap: Coetzee became an Australian citizen in 2006, and Disgrace is set after, not during, apartheid.",
                    "Chimamanda Ngozi Adichie (born 1977), Nigerian, wrote Purple Hibiscus (2003), about Kambili and her devout, abusive father Papa Eugene; Half of a Yellow Sun (2006), set during the Biafran War, won the Orange Broadband Prize for Fiction in 2007; and Americanah (2013), on race and migration through Ifemelu and Obinze. Her TED talk 'The Danger of a Single Story' (2009) and essay We Should All Be Feminists (2014) are central to her global public voice. Trap: Purple Hibiscus is her debut novel, and Half of a Yellow Sun is a novel, not a soldier's memoir."
                  ],
                  "check": {
                    "prompt": "Which two novels won J. M. Coetzee the Booker Prize?",
                    "answer": "Life & Times of Michael K (1983) and Disgrace (1999)."
                  }
                },
                {
                  "title": "Caribbean and South Asian anglophone fiction",
                  "minutes": 3,
                  "points": [
                    "Jean Rhys (1890-1979), born in Dominica, wrote Wide Sargasso Sea (1966), a prequel to Jane Eyre giving Antoinette Cosway (the 'madwoman in the attic') a Caribbean girlhood, a marriage to an unnamed Englishman and a critique of creole and colonial power. Derek Walcott (1930-2017), Saint Lucian poet and playwright, won the Nobel Prize in Literature in 1992; his Homeric book-length poem Omeros (1990) follows St Lucian figures Achille, Philoctete and Helen, and his plays include Dream on Monkey Mountain (1967). Trap: Wide Sargasso Sea is a novel, not a critical essay, and Omeros is a poem, not a novel.",
                    "V. S. Naipaul (1932-2018), Trinidad-born British writer of Indian descent, won the Nobel Prize in Literature in 2001; A House for Mr Biswas (1961) follows Mohun Biswas's struggle for a home and independence among the Tulsi family in Trinidad. A Bend in the River (1979), set in an unnamed African state, The Mimic Men (1967) and the Booker-winning In a Free State (1971) explore displacement, mimicry and failed decolonisation. Trap: In a Free State, not A House for Mr Biswas, won the Booker, and Naipaul's Nobel came in 2001.",
                    "Salman Rushdie (born 1947, Bombay) is central to postcolonial magical realism: Midnight's Children (1981) links Saleem Sinai's birth at India's independence to the nation's history and won the Booker Prize, later the 'Booker of Bookers' (1993) and 'Best of the Booker' (2008). Shame (1983) engages Pakistan; The Satanic Verses (1988) brought a fatwa and bans; Haroun and the Sea of Stories (1990) is a fable about storytelling. Trap: Midnight's Children is a novel, and The Satanic Verses is not the work that won the Booker.",
                    "Arundhati Roy (born 1961), raised in Kerala, won the Booker Prize in 1997 for The God of Small Things, set in Ayemenem and told non-chronologically around the twins Rahel and Estha, their mother Ammu, Velutha, Chacko and Baby Kochamma; caste, class and the 'Love Laws' drive the tragedy. Her second novel, The Ministry of Utmost Happiness (2017), moves from Delhi to Kashmir through Anjum, Tilo, Musa and Saddam Hussain; she is also known for essays such as The End of Imagination (1998) and Walking with the Comrades (2011). Trap: The God of Small Things was her only novel until 2017, and the Booker was for that first novel.",
                    "Amitav Ghosh's The Shadow Lines (1988) links Calcutta, London and Dhaka across Partition and won the Sahitya Akademi Award; his Ibis trilogy—Sea of Poppies (2008), River of Smoke (2011) and Flood of Fire (2015)—follows the opium trade, and The Hungry Tide (2004) is set in the Sundarbans. Rohinton Mistry's A Fine Balance (1995) follows Dina Dalal, Ishvar and Om during the Emergency; Michael Ondaatje's The English Patient (1992) shared the Booker Prize with Barry Unsworth's Sacred Hunger and interweaves a burned aviator, nurse Hana, Sikh sapper Kip and thief Caravaggio. Trap: The English Patient is Ondaatje's novel, not a memoir (his memoir is Running in the Family, 1982), and A Fine Balance is by Mistry, not Ghosh.",
                    "Jhumpa Lahiri (born 1967 in London, raised in the United States) won the Pulitzer Prize for Fiction in 2000 for Interpreter of Maladies (1999); The Namesake (2003) follows Ashoke and Ashima Ganguli and their son Gogol/Nikhil, and The Lowland (2013) was Booker-shortlisted. Kiran Desai won the Booker Prize in 2006 for The Inheritance of Loss, set in Kalimpong during the Gorkhaland agitation and in New York, while her mother Anita Desai was shortlisted three times (Clear Light of Day, 1980; In Custody, 1984; Fasting, Feasting, 1999) without winning. Trap: The Namesake is a novel, not the story collection that won the Pulitzer, and Kiran Desai won the Booker, not Anita Desai."
                  ],
                  "check": {
                    "prompt": "Which novel reimagines Charlotte Brontë's Jane Eyre from the perspective of Antoinette Cosway, and who wrote it?",
                    "answer": "Wide Sargasso Sea (1966), by Jean Rhys."
                  }
                },
                {
                  "title": "Contemporary global and diasporic voices",
                  "minutes": 3,
                  "points": [
                    "Kazuo Ishiguro (born 1954 in Nagasaki, moved to Britain in 1960) won the Booker Prize in 1989 for The Remains of the Day, whose butler Stevens narrates his service to Lord Darlington with self-deception and withheld feeling; he received the Nobel Prize in Literature in 2017. Never Let Me Go (2005), narrated by the clone Kathy H., is a dystopian novel, while The Buried Giant (2015) enters Arthurian Britain and Klara and the Sun (2021) follows an Artificial Friend. Trap: The Remains of the Day won the Booker, not the Nobel, and Never Let Me Go is not realistic science reportage.",
                    "Ian McEwan's Atonement (2001) turns on Briony Tallis's false accusation and its retrospective, metafictional narration, and was Booker-shortlisted; McEwan won the Booker for Amsterdam (1998). Julian Barnes won the 2011 Booker for The Sense of an Ending (Tony Webster, Adrian Finn and Veronica), and Hilary Mantel became the first woman to win the Booker twice with Wolf Hall (2009) and Bring Up the Bodies (2012), both narrated in the historical present around Thomas Cromwell. Trap: Atonement did not win the Booker, and Mantel's two wins are for the first two Cromwell novels.",
                    "Margaret Atwood (born 1939, Ottawa) won the Booker for The Blind Assassin (2000) and again for The Testaments (2019, shared with Bernardine Evaristo's Girl, Woman, Other); The Handmaid's Tale (1985) depicts Gilead through Offred's narration, and Oryx and Crake (2003) begins the MaddAddam trilogy. Zadie Smith's White Teeth (2000) follows Archie Jones, Samad Iqbal and their families in multicultural Willesden; On Beauty (2005) reworks E. M. Forster's Howards End and won the Orange Prize for Fiction in 2006. Trap: The Handmaid's Tale is a speculative dystopia, not a historical novel, and On Beauty is Smith's third novel, not her debut.",
                    "Monica Ali's Brick Lane (2003) follows Nazneen from Bangladesh to London's Tower Hamlets; Tahmima Anam's A Golden Age (2007), beginning a Bangladesh Liberation War trilogy completed by The Good Muslim (2011) and The Bones of Grace (2016), centres on Rehana Haque in 1971. Zia Haider Rahman's In the Light of What We Know (2014) spans London, Wall Street, Afghanistan and Bangladesh; Kamila Shamsie's Home Fire (2017) reworks Sophocles' Antigone and won the Women's Prize for Fiction in 2018, while Mohsin Hamid's The Reluctant Fundamentalist (2007) is a dramatic monologue addressed to an American stranger and Exit West (2017) uses magical doors for migration. Trap: Brick Lane is a novel by Monica Ali, not a memoir, and Home Fire is a contemporary Antigone adaptation, not a retelling of Jane Eyre.",
                    "Recent Booker winners extend postcolonial and global themes: Aravind Adiga's The White Tiger (2008) is narrated by chauffeur Balram Halwai in an address to China's premier; Shehan Karunatilaka's Booker-winning The Seven Moons of Maali Almeida (2022) follows a dead Sri Lankan war photographer through a bureaucratic afterlife; and Bernardine Evaristo's Girl, Woman, Other (2019) traces a network of mostly Black British women and shared the prize with Atwood. Trap: The White Tiger is a novel by Adiga, not a film or autobiography, and Girl, Woman, Other is Evaristo's Booker-winning novel, not a collection of essays."
                  ],
                  "check": {
                    "prompt": "Which Booker-winning 2006 novel by Kiran Desai is set partly in Kalimpong during the Gorkhaland agitation and partly in New York?",
                    "answer": "The Inheritance of Loss (2006)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which work is generally credited with inaugurating postcolonial studies through its analysis of Western representations of the Orient?",
                  "options": [
                    "The Location of Culture",
                    "Orientalism",
                    "The Wretched of the Earth",
                    "Decolonising the Mind"
                  ],
                  "answer": 1,
                  "explanation": "Edward Said's Orientalism (1978) analyses Western knowledge and representations of the East as a discourse tied to imperial power. The Location of Culture is Homi Bhabha's 1994 study of hybridity, The Wretched of the Earth is Frantz Fanon's 1961 decolonisation text, and Decolonising the Mind is Ngũgĩ's 1986 language manifesto.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In Things Fall Apart, which character's suicide closes the novel's tragedy after the arrival of British missionaries and colonial authority?",
                  "options": [
                    "Ezeulu",
                    "Obi Okonkwo",
                    "Okonkwo",
                    "Nwoye"
                  ],
                  "answer": 2,
                  "explanation": "Okonkwo, the protagonist of Things Fall Apart, kills himself after his clan fails to resist colonial power. Ezeulu is the protagonist of Arrow of God, Obi Okonkwo is central to No Longer at Ease, and Nwoye is Okonkwo's son who converts to Christianity.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who was the first African writer awarded the Nobel Prize in Literature?",
                  "options": [
                    "Chinua Achebe",
                    "Wole Soyinka",
                    "Ngũgĩ wa Thiong'o",
                    "Nadine Gordimer"
                  ],
                  "answer": 1,
                  "explanation": "Wole Soyinka won the Nobel Prize in Literature in 1986, the first African writer to do so. Achebe and Ngũgĩ never won the Nobel, and Nadine Gordimer, though African, won in 1991, after Soyinka.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which novel uses magical realism to link the birth of its narrator, Saleem Sinai, to India's independence in 1947?",
                  "options": [
                    "A House for Mr Biswas",
                    "Midnight's Children",
                    "The God of Small Things",
                    "The Inheritance of Loss"
                  ],
                  "answer": 1,
                  "explanation": "Salman Rushdie's Midnight's Children (1981) makes Saleem Sinai's birth at the moment of independence a magical allegory of the nation. A House for Mr Biswas is V. S. Naipaul's 1961 novel, The God of Small Things is Arundhati Roy's 1997 novel, and The Inheritance of Loss is Kiran Desai's 2006 novel.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which statement about Kazuo Ishiguro's The Remains of the Day is accurate?",
                  "options": [
                    "It is narrated by a butler, Stevens, whose restrained account reveals his self-deception about Lord Darlington and Miss Kenton",
                    "It is a dystopian novel narrated by a cloned student, Kathy H.",
                    "It won the Nobel Prize in 1989",
                    "It is set mainly in Nagasaki after the Second World War"
                  ],
                  "answer": 0,
                  "explanation": "The Remains of the Day (1989) is narrated by Stevens and won the Booker Prize that year. Never Let Me Go is the Kathy H. novel, Ishiguro's Nobel came in 2017, and his novels A Pale View of Hills and An Artist of the Floating World draw on postwar or prewar Japan rather than The Remains of the Day.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which pairing of author and work is correct?",
                  "options": [
                    "Kiran Desai—The God of Small Things",
                    "Arundhati Roy—The Inheritance of Loss",
                    "Hilary Mantel—Atonement",
                    "Aravind Adiga—The White Tiger"
                  ],
                  "answer": 3,
                  "explanation": "Aravind Adiga's The White Tiger won the Booker Prize in 2008. Kiran Desai wrote The Inheritance of Loss, Arundhati Roy wrote The God of Small Things, Hilary Mantel wrote Wolf Hall and Bring Up the Bodies, and Atonement is by Ian McEwan.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "What is the title of Chinua Achebe's 1958 novel about Okonkwo and Umuofia, and from which poem is its title taken?",
                  "answer": "Things Fall Apart; the title comes from W. B. Yeats's 'The Second Coming'."
                },
                {
                  "prompt": "Which of Achebe and Ngũgĩ defended English as a medium for African writing, and which later rejected it for Gikuyu?",
                  "answer": "Achebe defended English while urging African writers to adapt it; Ngũgĩ later rejected English as his creative medium and turned to Gikuyu."
                },
                {
                  "prompt": "Who wrote The God of Small Things, and which twins are at its centre?",
                  "answer": "Arundhati Roy; Rahel and Estha."
                }
              ]
            },
            {
              "id": "en-lit-movements-01",
              "title": "Literary movements and terms",
              "band": "P3",
              "priorityRank": 225,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "This card connects literary movements from Romanticism to postmodernism with the authors, manifestos and techniques that define them. The final cluster supplies narrative, poetic and dramatic terms needed for definition and example questions, with common confusions flagged throughout.",
              "clusters": [
                {
                  "title": "Nineteenth-century currents: Romanticism, Realism, Naturalism, Aestheticism and Symbolism",
                  "minutes": 3,
                  "points": [
                    "Romanticism (c.1789-1832) exalted imagination, emotion, nature, the sublime, individualism and the supernatural against neoclassical decorum; Wordsworth and Coleridge's Lyrical Ballads (1798), whose 1800 Preface champions ordinary language and emotion 'recollected in tranquillity', is its English manifesto. Blake, Byron, Shelley, Keats and the Gothic novel (Mary Shelley's Frankenstein, 1818; Emily Brontë's Wuthering Heights, 1847) extend its range. Trap: 'romantic' here means imaginative and anti-classical, not simply love poetry.",
                    "Realism, dominant in the mid-to-late nineteenth century, rejects idealisation for detailed, socially grounded representation of ordinary life; Balzac's La Comédie humaine, Flaubert's Madame Bovary (1857), George Eliot's Middlemarch (1871-72), Tolstoy and Dostoevsky are landmarks. Flaubert's impersonal style and Henry James's psychological realism show that realism depends on craft and selection, not mechanical transcription. Trap: realism is not the same as naturalism, though the two overlap.",
                    "Naturalism applies quasi-scientific determinism to fiction: Émile Zola's Le Roman expérimental (1880), drawing on Claude Bernard and Hippolyte Taine's race, milieu and moment, stresses heredity and environment over free will and often depicts poverty and violence frankly. Examples include Zola's Germinal (1885), Stephen Crane's Maggie (1893), Dreiser's Sister Carrie (1900) and Steinbeck's Of Mice and Men (1937); Hardy's Tess of the d'Urbervilles (1891) is often read as naturalistic. Trap: naturalism is an extension of realism with a deterministic theory, not nature writing.",
                    "Aestheticism's slogan 'art for art's sake' (l'art pour l'art), associated with Théophile Gautier and Walter Pater's Studies in the History of the Renaissance (1873), rejects moral or utilitarian tests of art; Oscar Wilde's The Picture of Dorian Gray (1890; revised 1891), The Importance of Being Earnest (1895) and essay 'The Decay of Lying' (1889) embody its epigrammatic wit. Decadence, the fin-de-siècle strain, adds artificiality, excess and ennui, as in Joris-Karl Huysmans's Against Nature (À rebours, 1884) and Aubrey Beardsley's work for The Yellow Book (1894-97). Trap: Aestheticism is not realism with prettier subjects; it programmatically opposes art's subordination to morality.",
                    "French Symbolism—Charles Baudelaire (Les Fleurs du Mal, 1857), Paul Verlaine, Arthur Rimbaud and Stéphane Mallarmé—preferred suggestion, musicality, synaesthesia and 'correspondances' to direct statement; Arthur Symons's The Symbolist Movement in Literature (1899) introduced it to English readers. It shaped Yeats's early poetry and Eliot's allusive method. Trap: Symbolism is not merely the use of symbols in an allegory; it makes indirect suggestion and verbal music the poem's organising principle."
                  ],
                  "check": {
                    "prompt": "Which 1857 Flaubert novel is a landmark of realism, and which 1880 essay by Zola defines the naturalist method?",
                    "answer": "Madame Bovary (1857); Le Roman expérimental (1880)."
                  }
                },
                {
                  "title": "Modernism and the avant-garde",
                  "minutes": 3,
                  "points": [
                    "Modernism (roughly 1890-1940, with 'high modernism' in the 1910s-20s) broke with Victorian realism and romantic convention through fragmentation, interiority, myth, allusion, impersonality and formal experiment; Pound's slogan 'make it new' summarises its avant-garde drive. Canonical works include Eliot's The Waste Land (1922), Joyce's Ulysses (1922), Woolf's Mrs Dalloway (1925), Proust's In Search of Lost Time (1913-27), Kafka's The Trial (1925) and Faulkner's The Sound and the Fury (1929). Trap: modernism is international and crosses genres; it is not simply fiction about modern machines or urban life.",
                    "Imagism (c.1912-17), shaped by T. E. Hulme, Ezra Pound, H. D. and Richard Aldington, demanded direct treatment of the object, no superfluous words and rhythm based on musical phrase rather than metronome; Pound's 'In a Station of the Metro' (1913) and H. D.'s 'Oread' (1915) are touchstones. Vorticism, led by Pound and Wyndham Lewis, expressed machine-age energy through geometric form in the magazine BLAST (1914-15). Trap: Imagism is a compact image-centred poetics; Vorticism is a broader literary and visual avant-garde, not another name for Imagism.",
                    "Italian Futurism began with F. T. Marinetti's 'Manifesto of Futurism' (1909), glorifying speed, machines, violence and novelty; Russian Futurists included Vladimir Mayakovsky and Velimir Khlebnikov. Literary Expressionism, centred in Germany around 1910-25, distorted language and plot to project intense subjective states, as in Georg Kaiser's Gas (1918) and O'Neill's The Hairy Ape (1922), and shared the angular style of German Expressionist cinema (The Cabinet of Dr. Caligari, 1920; Metropolis, 1927). Trap: Futurism is Italian-led and technophile; Expressionism is German-centred and anguished, not a cult of machines.",
                    "Dada began at Zurich's Cabaret Voltaire in 1916 with Tristan Tzara, Hugo Ball and Hans Arp, using nonsense, collage, chance and anti-art provocation against the rationalism that seemed to produce the First World War; Marcel Duchamp's readymades, such as Fountain (1917), belong to its wider international orbit. Surrealism, defined by André Breton's Manifesto of Surrealism (1924), sought the unconscious through automatic writing, dream imagery and startling juxtapositions, drawing on Freud. Trap: Dada's nihilistic anti-art precedes and feeds Surrealism's programme; Breton, not Marinetti, led Surrealism.",
                    "The Harlem Renaissance was an African American cultural flowering centred in 1920s-30s Harlem, catalysed by Alain Locke's anthology The New Negro (1925): Langston Hughes fused blues and jazz with vernacular speech in The Weary Blues (1926), Zora Neale Hurston's Their Eyes Were Watching God (1937) follows Janie Crawford, and Claude McKay, Countee Cullen, Nella Larsen and Jean Toomer (Cane, 1923) broaden the movement. The 'Lost Generation' label, associated with Gertrude Stein's remark to Hemingway and used as the epigraph to The Sun Also Rises (1926), describes American expatriate writers of 1920s Paris—Hemingway, Fitzgerald (The Great Gatsby, 1925), Dos Passos, Cummings and Faulkner—shaped by war disillusionment. Trap: the Harlem Renaissance is not one uniform style (Cullen favoured traditional forms while Hughes pioneered jazz poetry), and the Lost Generation is not the British 1950s Movement."
                  ],
                  "check": {
                    "prompt": "Which 1909 manifesto launched Futurism, and who wrote it?",
                    "answer": "F. T. Marinetti's 'Manifesto of Futurism' (1909)."
                  }
                },
                {
                  "title": "Postwar movements: existentialism to postmodernism",
                  "minutes": 3,
                  "points": [
                    "Jean-Paul Sartre's Being and Nothingness (1943) and lecture Existentialism Is a Humanism (1946) argue that 'existence precedes essence', that humans are radically free and responsible, and that 'bad faith' is self-deception; his works include the novel Nausea (1938) and the play No Exit (1944, 'Hell is other people'). Albert Camus's The Stranger (1942), The Myth of Sisyphus (1942) and The Plague (1947) confront the absurd, though Camus resisted the existentialist label and broke with Sartre; Simone de Beauvoir's The Second Sex (1949) applies existentialist freedom to gender. Trap: Camus is an absurdist often grouped with, but not a disciple of, Sartre.",
                    "Martin Esslin's 1961 study The Theatre of the Absurd popularised a term for postwar plays that discard realistic plot and logical dialogue to stage metaphysical absurdity: Beckett's Waiting for Godot (1953; Vladimir, Estragon, Pozzo, Lucky; Godot never arrives), Endgame (1957) and Happy Days (1961); Ionesco's The Bald Soprano (1950) and Rhinoceros (1959); Genet's The Maids (1947); and Pinter's The Birthday Party (1958) and The Caretaker (1960), whose menacing pauses became known as 'comedy of menace'. Trap: Esslin's label describes a tendency, not a manifesto group, and Waiting for Godot is Beckett's play, not Ionesco's.",
                    "The Beat Generation was a mid-1950s American countercultural current: Allen Ginsberg's Howl (1956) was prosecuted for obscenity in 1957, Jack Kerouac's On the Road (1957) follows Sal Paradise and Dean Moriarty in 'spontaneous prose', and William S. Burroughs's Naked Lunch (1959) is a hallucinatory, non-linear novel. Lawrence Ferlinghetti, Gregory Corso and Gary Snyder also belonged to the circle; open form, jazz rhythm, sexual candour and Buddhist experimentation influenced the 1960s counterculture. Trap: the Beats are American 1950s writers, not the British Angry Young Men or the 1920s Lost Generation.",
                    "In 1950s Britain, 'Angry Young Men' labelled Osborne's Jimmy Porter (Look Back in Anger, 1956) and novelists such as Kingsley Amis (Lucky Jim, 1954), John Braine (Room at the Top, 1957) and Alan Sillitoe (Saturday Night and Sunday Morning, 1958), often provincial, grammar-school-educated men resentful of class privilege; 'kitchen-sink realism' names the working-class domestic settings of Osborne, Shelagh Delaney (A Taste of Honey, 1958) and Arnold Wesker. The Movement was a separate poetry grouping—Larkin, Amis, Thom Gunn, Donald Davie, D. J. Enright, Elizabeth Jennings—anthologised in Robert Conquest's New Lines (1956) and favouring plain, ironic, anti-romantic verse. Trap: The Movement is not a school of playwrights, and 'Angry Young Men' was a journalistic label, not an organised movement.",
                    "Postmodernism, especially from the 1960s, distrusts grand narratives and formal closure, using metafiction, pastiche, parody, intertextuality, irony, non-linear plots and mixtures of high and popular culture; Lyotard's The Postmodern Condition (1979) defines it as 'incredulity toward metanarratives'. Landmark texts include Borges's Ficciones (1944), Nabokov's Pale Fire (1962), Pynchon's The Crying of Lot 49 (1966), Calvino's If on a winter's night a traveler (1979), Eco's The Name of the Rose (1980), Rushdie's Midnight's Children (1981) and Byatt's Possession (1990). Trap: postmodernism is a set of aesthetic and philosophical strategies, not a synonym for all contemporary writing.",
                    "Magical realism presents impossible events matter-of-factly within a realistic historical setting: Alejo Carpentier's 1949 prologue to The Kingdom of This World proposed 'lo real maravilloso', and Gabriel García Márquez's One Hundred Years of Solitude (1967), set in Macondo, made the mode globally famous; Rushdie's Midnight's Children and Ben Okri's The Famished Road (1991) are postcolonial examples. Postcolonial theory analyses empire's cultural legacies through Said's Orientalism (1978), Spivak's 'Can the Subaltern Speak?' (1988) and Bhabha's The Location of Culture (1994). Trap: magical realism is not high fantasy set in invented worlds; its marvels are embedded in recognisable history, and Carpentier's 'marvellous real' is a related Latin American formulation."
                  ],
                  "check": {
                    "prompt": "Which critic popularised the term 'Theatre of the Absurd', and which Beckett play is its best-known example?",
                    "answer": "Martin Esslin; Waiting for Godot (1953)."
                  }
                },
                {
                  "title": "Narrative, poetic and dramatic terms",
                  "minutes": 3,
                  "points": [
                    "Stream of consciousness, a term associated with William James's Principles of Psychology (1890), renders the continuous flow of a character's thoughts and perceptions; interior monologue presents that flow as quoted thought, while free indirect discourse blends third-person narration with a character's idiom without quotation marks. Joyce's Molly Bloom soliloquy in Ulysses, Woolf's Mrs Dalloway and Faulkner's The Sound and the Fury (1929, with Benjy, Quentin, Jason and Dilsey sections) are key examples, and an unreliable narrator such as Stevens in The Remains of the Day forces readers to read against the account. Trap: stream of consciousness is broader than interior monologue, and free indirect discourse is not first-person narration.",
                    "T. S. Eliot's 'Hamlet and His Problems' (1919) defines the 'objective correlative' as a set of objects, a situation or a chain of events that embodies a particular emotion; Viktor Shklovsky's 'Art as Technique' (1917) defines ostranenie ('defamiliarization') as making the familiar strange to renew perception. New Criticism—Cleanth Brooks, John Crowe Ransom, W. K. Wimsatt and Monroe Beardsley—urged close reading of the text as an autonomous verbal object and warned against the 'intentional fallacy' (judging by authorial intention) and the 'affective fallacy' (judging by emotional effect on the reader). Trap: the objective correlative is Eliot's term, and defamiliarization is Shklovsky's, not Coleridge's.",
                    "Bertolt Brecht's epic theatre—The Threepenny Opera (1928), Mother Courage and Her Children (1939), Life of Galileo (1938-39), The Caucasian Chalk Circle (1944)—rejects naturalistic illusion and Aristotelian catharsis in favour of episodic scenes, songs, placards and direct address, using the Verfremdungseffekt ('alienation effect') to make familiar social relations appear strange and changeable. A dramatic monologue, such as Browning's 'My Last Duchess' (1842), Eliot's 'Prufrock' or Duffy's 'Mrs Midas' (The World's Wife, 1999), is spoken by a created character to an implied listener and reveals the speaker's character; a soliloquy is a character thinking aloud alone on stage, as in Hamlet's 'To be, or not to be'. Trap: Brecht's alienation effect is a theatrical device, not the Marxist economic concept of alienation, and a dramatic monologue is not the poet's personal lyric.",
                    "The Bildungsroman ('novel of formation') traces a protagonist's moral and psychological growth, from Goethe's Wilhelm Meister's Apprenticeship (1795-96) through Brontë's Jane Eyre (1847), Dickens's David Copperfield (1850) and Joyce's A Portrait of the Artist as a Young Man (1916); a Künstlerroman focuses on the artist's growth. The picaresque, descended from Spanish picaro ('rogue') narratives such as Lazarillo de Tormes (1554), strings together episodic, satirical adventures, as in Defoe's Moll Flanders (1722) or Smollett's Roderick Random (1748). A dystopia depicts an oppressive future society as warning or satire—Zamyatin's We (1924), Huxley's Brave New World (1932), Orwell's Nineteen Eighty-Four (1949)—whereas Thomas More's Utopia (1516) imagines an ideal commonwealth, and 'dystopia' is often attributed to John Stuart Mill (1868); trap: the picaresque stresses episodic wandering, the Bildungsroman inner development, and 'utopia' means 'no place' (Greek ou-topos).",
                    "Metafiction makes fiction's own storytelling conventions its subject (Sterne's Tristram Shandy, 1759-67; Fowles's The French Lieutenant's Woman, 1969; Calvino's If on a winter's night a traveler, 1979; McEwan's Atonement, 2001), while intertextuality—a term coined by Julia Kristeva in the 1960s from Bakhtin's dialogism—describes how texts echo, revise or parody earlier texts, as Wide Sargasso Sea does with Jane Eyre. In rhetoric, metonymy substitutes an associated idea ('the crown' for monarchy), synecdoche substitutes a part for the whole ('all hands'), and pathetic fallacy, named by John Ruskin in Modern Painters (1856), attributes human feeling to nature. Trap: metonymy works by association, not resemblance (that is metaphor), and pathetic fallacy is not simply another word for personification.",
                    "Blank verse is unrhymed iambic pentameter (Shakespeare's plays; Milton's Paradise Lost, 1667), whereas free verse abandons fixed metre and rhyme (Whitman's Leaves of Grass, 1855); a heroic couplet is a rhymed pair of iambic pentameter lines (Dryden; Pope's The Rape of the Lock, 1712). The Petrarchan sonnet has an octave and sestet (abbaabba + cdecde), the Shakespearean sonnet three quatrains and a couplet (abab cdcd efef gg), and the Spenserian sonnet abab bcbc cdcd ee (Spenser's Amoretti, 1595); an ode is a formal lyric of praise or meditation (Keats's major odes, 1819) and an elegy laments the dead (Tennyson's In Memoriam A.H.H., 1850). Trap: blank verse keeps metre without rhyme, so it is not free verse, and free verse is not merely prose cut into lines."
                  ],
                  "check": {
                    "prompt": "Distinguish metonymy from synecdoche with one example of each.",
                    "answer": "Metonymy substitutes an associated idea (e.g. 'the crown' for the monarchy); synecdoche substitutes a part for the whole (e.g. 'all hands' for workers)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which movement advocated 'art for art's sake' and is represented by Oscar Wilde's The Picture of Dorian Gray?",
                  "options": [
                    "Naturalism",
                    "Imagism",
                    "Aestheticism",
                    "Futurism"
                  ],
                  "answer": 2,
                  "explanation": "Aestheticism, associated with Walter Pater and Oscar Wilde, held that art need not serve morality or utility. Naturalism applied deterministic science to fiction, Imagism demanded precise concrete images, and Futurism celebrated speed, machines and modernity.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which statement best distinguishes naturalism from realism?",
                  "options": [
                    "Naturalism adds a deterministic, quasi-scientific emphasis on heredity and environment to realistic representation",
                    "Naturalism rejects prose fiction for verse drama",
                    "Realism began in the twentieth century as a reaction to naturalism",
                    "Naturalism avoids ordinary or lower-class subjects and focuses on aristocratic salons"
                  ],
                  "answer": 0,
                  "explanation": "Naturalism extends realism with a deterministic, quasi-scientific outlook, often stressing heredity and environment and depicting lower-class life frankly. It is not a rejection of prose, it followed rather than preceded realism, and it did not favour aristocratic salons.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which pairing of movement and text is correct?",
                  "options": [
                    "Surrealism—'Manifesto of Futurism' (1909)",
                    "Imagism—The Waste Land (1922)",
                    "Dadaism—Lyrical Ballads (1798)",
                    "Futurism—'Manifesto of Futurism' (1909)"
                  ],
                  "answer": 3,
                  "explanation": "F. T. Marinetti's 'Manifesto of Futurism' (1909) launched Italian Futurism. Breton's Surrealist Manifesto dates from 1924, The Waste Land is a modernist long poem rather than an Imagist manifesto or collection, and Lyrical Ballads is a Romantic volume by Wordsworth and Coleridge.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which term, associated with Viktor Shklovsky, describes the artistic technique of making the familiar seem strange and new?",
                  "options": [
                    "Objective correlative",
                    "Defamiliarization",
                    "Affective fallacy",
                    "Alienation effect"
                  ],
                  "answer": 1,
                  "explanation": "Defamiliarization (ostranenie) is Shklovsky's Russian Formalist term for renewing perception by making the familiar strange. The objective correlative is Eliot's term, the affective fallacy is Wimsatt and Beardsley's, and the alienation effect is Brecht's related theatrical device.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In Brecht's epic theatre, the Verfremdungseffekt is intended to...",
                  "options": [
                    "immerse the audience in emotional catharsis",
                    "replace dialogue entirely with choral song",
                    "make familiar social relations appear strange so spectators think critically about them",
                    "restore the Aristotelian unities of time, place and action"
                  ],
                  "answer": 2,
                  "explanation": "Brecht's alienation effect disrupts illusion and emotional identification so that social arrangements appear historical and changeable. It works against Aristotelian catharsis and the unities, and it does not replace dialogue with choral song.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which pairing of novel and narrative form is correctly described?",
                  "options": [
                    "Moll Flanders—a Bildungsroman centred on artistic vocation",
                    "A Portrait of the Artist as a Young Man—a Künstlerroman and Bildungsroman tracing Stephen Dedalus's growth",
                    "Tristram Shandy—a straightforward picaresque adventure in strict chronological order",
                    "The Waste Land—a five-part Horatian ode"
                  ],
                  "answer": 1,
                  "explanation": "A Portrait of the Artist as a Young Man traces Stephen Dedalus's growth and artistic vocation, making it both a Bildungsroman and a Künstlerroman. Moll Flanders is picaresque rather than artist-centred, Tristram Shandy is experimental and non-linear, and The Waste Land is a modernist long poem, not a Horatian ode.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Who coined the term 'objective correlative', and in which essay?",
                  "answer": "T. S. Eliot, in 'Hamlet and His Problems' (1919)."
                },
                {
                  "prompt": "Which Russian Formalist concept describes art's power to make the familiar strange?",
                  "answer": "Defamiliarization (ostranenie), associated with Viktor Shklovsky."
                },
                {
                  "prompt": "Which 1967 novel by Gabriel García Márquez made magical realism globally famous, and what is its fictional town?",
                  "answer": "One Hundred Years of Solitude (1967); Macondo."
                }
              ]
            }
          ]
        },
        {
          "id": "en-literature-quotes",
          "title": "Quotations and work–author matching",
          "overview": "নাটক-কবিতার উদ্ধৃতি, চরিত্র ও রচনাপরিচয়।",
          "cards": [
            {
              "id": "en-lit-quote-01",
              "title": "Shakespeare quotations and speakers",
              "band": "P1",
              "priorityRank": 65,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-4",
              "ready": true,
              "why": "Shakespeare quotation questions ask you to pair a line with its speaker or play, and the trap is crediting a line to the playwright or the title character. This card maps the best-attested lines to the exact speaker, act and dramatic moment.",
              "clusters": [
                {
                  "title": "Hamlet: soliloquy, court and graveyard",
                  "minutes": 3,
                  "points": [
                    "“To be, or not to be: that is the question” is Hamlet's Act III Scene 1 soliloquy; “Frailty, thy name is woman!” is his first soliloquy (Act I Scene 2) on Gertrude's remarriage.",
                    "“The lady doth protest too much, methinks” is Queen Gertrude's comment (Act III Scene 2) on the Player Queen, not Hamlet's; Marcellus says “Something is rotten in the state of Denmark” (Act I Scene 4).",
                    "Polonius, not Hamlet, says “Brevity is the soul of wit” (Act II Scene 2) and “This above all: to thine own self be true” (Act I Scene 3).",
                    "“Alas, poor Yorick! I knew him, Horatio” is Hamlet in the graveyard (Act V Scene 1) holding the jester's skull; his last words are “The rest is silence.”"
                  ],
                  "check": {
                    "prompt": "Who speaks “The lady doth protest too much, methinks,” and who speaks “Something is rotten in the state of Denmark”?",
                    "answer": "Queen Gertrude, watching the play-within-a-play in Hamlet (Act III Scene 2); Marcellus, after the Ghost appears (Act I Scene 4)."
                  }
                },
                {
                  "title": "Macbeth and Othello: ambition, guilt and jealousy",
                  "minutes": 3,
                  "points": [
                    "“Fair is foul, and foul is fair” and “Double, double toil and trouble; / Fire burn and cauldron bubble” are chanted by the three Witches (Act I Scene 1; Act IV Scene 1).",
                    "“Is this a dagger which I see before me” is Macbeth's pre-murder hallucination (Act II Scene 1); “Macbeth does murder sleep” is his, while “A little water clears us of this deed” is Lady Macbeth's (Act II Scene 2).",
                    "“Out, damned spot! out, I say!” is Lady Macbeth sleepwalking (Act V Scene 1), a reversal of her earlier confidence; “Tomorrow, and tomorrow, and tomorrow” is Macbeth's Act V Scene 5 speech ending “Signifying nothing.”",
                    "Iago warns Othello “O, beware, my lord, of jealousy! / It is the green-eyed monster” (Act III Scene 3); Othello says “Put out the light, and then put out the light” before killing Desdemona (Act V Scene 2)."
                  ],
                  "check": {
                    "prompt": "Name the speaker of each line: “Out, damned spot! out, I say!”, “Tomorrow, and tomorrow, and tomorrow”, and “O, beware, my lord, of jealousy!”",
                    "answer": "Lady Macbeth (sleepwalking, Macbeth Act V Scene 1); Macbeth (Macbeth Act V Scene 5); Iago (Othello Act III Scene 3)."
                  }
                },
                {
                  "title": "Shakespearean comedy: Arden, Illyria and Belmont",
                  "minutes": 3,
                  "points": [
                    "“All the world's a stage, / And all the men and women merely players” is Jaques's speech in As You Like It (Act II Scene 7); “If music be the food of love, play on” opens Twelfth Night and is Orsino's (Act I Scene 1).",
                    "“The quality of mercy is not strained” is Portia's plea in The Merchant of Venice (Act IV Scene 1), disguised as the lawyer Balthasar; Shylock, not Portia, asks “Hath not a Jew eyes?”",
                    "“All that glisters is not gold” is the scroll's warning in the golden casket in The Merchant of Venice (Act II Scene 7): “glisters,” not “glitters,” and the golden casket is the wrong choice.",
                    "A Midsummer Night's Dream gives Lysander's “The course of true love never did run smooth” and Puck's “Lord, what fools these mortals be!”; The Tempest gives Ariel's “Full fathom five thy father lies” and Prospero's “We are such stuff / As dreams are made on.”"
                  ],
                  "check": {
                    "prompt": "Match speaker to line: “All the world's a stage,” “If music be the food of love, play on,” “The quality of mercy is not strained,” and “Lord, what fools these mortals be!”",
                    "answer": "Jaques (As You Like It); Orsino (Twelfth Night); Portia (The Merchant of Venice); Puck (A Midsummer Night's Dream)."
                  }
                },
                {
                  "title": "Histories, Rome and Verona",
                  "minutes": 3,
                  "points": [
                    "“Now is the winter of our discontent” opens Richard III, spoken by Richard, Duke of Gloucester, and continues “Made glorious summer by this sun of York”; Richard later cries “A horse! a horse! my kingdom for a horse!”",
                    "“Friends, Romans, countrymen, lend me your ears” is Mark Antony's funeral speech in Julius Caesar (Act III Scene 2), after Brutus's “Romans, countrymen, and lovers! hear me for my cause”; Cassius, not Brutus, says “The fault, dear Brutus, is not in our stars.”",
                    "Caesar says “Cowards die many times before their deaths” (Act II Scene 2) and “Et tu, Brute? Then fall, Caesar” (Act III Scene 1); “Uneasy lies the head that wears a crown” is Henry IV's line in Henry IV Part 2, not Henry V's.",
                    "Juliet asks “O Romeo, Romeo! wherefore art thou Romeo?” (Act II Scene 2), where “wherefore” means “why,” not “where”; Mercutio dies with “A plague o' both your houses!” and Escalus closes “For never was a story of more woe.”"
                  ],
                  "check": {
                    "prompt": "Why is “wherefore” in “O Romeo, Romeo! wherefore art thou Romeo?” a common trap, and who speaks “Friends, Romans, countrymen, lend me your ears”?",
                    "answer": "“Wherefore” means “why,” not “where”: Juliet asks why Romeo must be a Montague. The line is Mark Antony's in Julius Caesar, Act III Scene 2."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Who speaks the line “The lady doth protest too much, methinks” and in which play?",
                  "options": [
                    "Hamlet in Hamlet",
                    "Ophelia in Hamlet",
                    "Queen Gertrude in Hamlet",
                    "Portia in The Merchant of Venice"
                  ],
                  "answer": 2,
                  "explanation": "Queen Gertrude says this in Hamlet, Act III Scene 2, watching the Player Queen in the play-within-a-play. Hamlet is a trap because he stages the play; Ophelia is in the scene but does not say it; Portia belongs to another play.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Friends, Romans, countrymen, lend me your ears” is spoken by which character in Julius Caesar?",
                  "options": [
                    "Mark Antony",
                    "Brutus",
                    "Cassius",
                    "Julius Caesar"
                  ],
                  "answer": 0,
                  "explanation": "Mark Antony opens his funeral oration with this line in Act III Scene 2. Brutus speaks earlier in the same scene, beginning “Romans, countrymen, and lovers! hear me for my cause”; Cassius and Caesar do not deliver the funeral speech.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Uneasy lies the head that wears a crown” is spoken by which king, in which play?",
                  "options": [
                    "Richard III in Richard III",
                    "Henry V in Henry V",
                    "Macbeth in Macbeth",
                    "Henry IV in Henry IV Part 2"
                  ],
                  "answer": 3,
                  "explanation": "King Henry IV speaks the line in Henry IV Part 2, Act III Scene 1, lying awake under the cares of kingship. The line is often wrongly attached to Henry V or Richard III; Shakespeare's Henry V is linked instead to “Once more unto the breach” and the “band of brothers” speech.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Out, damned spot! out, I say!” is spoken by Lady Macbeth during which moment of Macbeth?",
                  "options": [
                    "The banquet scene, after Banquo's ghost appears",
                    "The sleepwalking scene, as she tries to wash imagined blood from her hands",
                    "The murder scene, immediately after Duncan's death",
                    "The final battle, before Macbeth is killed"
                  ],
                  "answer": 1,
                  "explanation": "The line comes from Lady Macbeth's sleepwalking in Act V Scene 1, when guilt defeats her earlier claim that “A little water clears us of this deed.” Banquo's ghost appears to Macbeth, not to her, and the final battle concerns Macbeth and Macduff.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“The quality of mercy is not strained” is spoken by Portia in The Merchant of Venice while she is:",
                  "options": [
                    "choosing among the three caskets at Belmont",
                    "disguised as a young lawyer named Balthasar in court",
                    "sailing to Belmont to marry Bassanio",
                    "disguised as a messenger from Padua"
                  ],
                  "answer": 1,
                  "explanation": "Portia speaks the mercy speech in Act IV Scene 1 disguised as the young lawyer Balthasar, pleading with Shylock before the Duke. The casket scene is Act II Scene 7; she is not a messenger; and it is Shylock, not Portia, who demands the pound of flesh.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“The fault, dear Brutus, is not in our stars, / But in ourselves, that we are underlings” is spoken by whom?",
                  "options": [
                    "Julius Caesar",
                    "Brutus",
                    "Cassius",
                    "Mark Antony"
                  ],
                  "answer": 2,
                  "explanation": "Cassius speaks the line in Julius Caesar, Act I Scene 2, persuading Brutus that honour depends on their own action rather than fate. Because the line addresses Brutus, his name is the common misattribution trap; Caesar and Antony are not the speakers.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Give the speaker and play for each line: “To be, or not to be,” “All the world's a stage,” “Friends, Romans, countrymen,” “Out, damned spot,” and “The quality of mercy is not strained.”",
                  "answer": "Hamlet in Hamlet; Jaques in As You Like It; Mark Antony in Julius Caesar; Lady Macbeth in Macbeth; Portia in The Merchant of Venice."
                },
                {
                  "prompt": "Identify the speaker and play for: “The lady doth protest too much, methinks,” “Uneasy lies the head that wears a crown,” “The fault, dear Brutus, is not in our stars,” and “A plague o' both your houses!”",
                  "answer": "Queen Gertrude in Hamlet; King Henry IV in Henry IV Part 2; Cassius in Julius Caesar; Mercutio in Romeo and Juliet."
                },
                {
                  "prompt": "Name the speaker and play: “If music be the food of love, play on,” “Now is the winter of our discontent,” “Cowards die many times before their deaths,” and “O Romeo, Romeo! wherefore art thou Romeo?”",
                  "answer": "Duke Orsino in Twelfth Night; Richard, Duke of Gloucester (later Richard III), in Richard III; Julius Caesar in Julius Caesar; Juliet in Romeo and Juliet."
                }
              ]
            },
            {
              "id": "en-lit-quote-02",
              "title": "Romantic and Victorian quotations",
              "band": "P2",
              "priorityRank": 158,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-4",
              "ready": true,
              "why": "Romantic and Victorian quotation items test the exact poem as well as the poet, and wrong options may be real lines by the same writer. This card groups the highest-value lines by poet, with the context and standard misattributions.",
              "clusters": [
                {
                  "title": "The Romantics I: Wordsworth, Coleridge and Byron",
                  "minutes": 3,
                  "points": [
                    "British Romanticism runs from Lyrical Ballads (1798) by Wordsworth and Coleridge to about 1832; Wordsworth's Preface defines poetry as “the spontaneous overflow of powerful feelings” recollected “in tranquillity.”",
                    "Wordsworth's “I wandered lonely as a cloud” (“Daffodils,” 1807) includes the flowers flashing “upon that inward eye / Which is the bliss of solitude” and closes with “And then my heart with pleasure fills, / And dances with the daffodils”; he also wrote “The Child is father of the Man.”",
                    "Coleridge's The Rime of the Ancient Mariner (1798) is a seven-part ballad: after the Mariner shoots an albatross, Part II gives “Water, water, every where, / Nor any drop to drink.”",
                    "Coleridge's “Kubla Khan” (1816) opens “In Xanadu did Kubla Khan / A stately pleasure-dome decree,” a same-poet trap; Byron's “She Walks in Beauty” opens “She walks in beauty, like the night / Of cloudless climes and starry skies.”"
                  ],
                  "check": {
                    "prompt": "Who published Lyrical Ballads in 1798, what did each contribute, and who wrote “She walks in beauty, like the night”?",
                    "answer": "Wordsworth and Coleridge; Coleridge wrote The Rime of the Ancient Mariner and Wordsworth “Tintern Abbey”; Byron wrote “She Walks in Beauty.”"
                  }
                },
                {
                  "title": "The Romantics II: Keats and Shelley",
                  "minutes": 3,
                  "points": [
                    "Keats's Endymion (1818) opens “A thing of beauty is a joy for ever”; Keats (1795–1821) died in Rome at twenty-five, his requested epitaph “Here lies one whose name was writ in water.”",
                    "“Ode on a Grecian Urn” (1819) closes “Beauty is truth, truth beauty,—that is all / Ye know on earth, and all ye need to know,” and “To Autumn” opens “Season of mists and mellow fruitfulness.”",
                    "“Ode to a Nightingale” opens “My heart aches, and a drowsy numbness pains / My sense” and includes “O for a beaker full of the warm South”; Keats's “negative capability” comes from his letters.",
                    "Shelley's “Ode to the West Wind” (1819) ends “If Winter comes, can Spring be far behind?”; “Ozymandias” (1818) opens “I met a traveller from an antique land” and ends with “the lone and level sands.”"
                  ],
                  "check": {
                    "prompt": "Match quotation to poet and poem: “A thing of beauty is a joy for ever,” “Beauty is truth, truth beauty,” “If Winter comes, can Spring be far behind?”, and “Season of mists and mellow fruitfulness.”",
                    "answer": "Keats, Endymion; Keats, “Ode on a Grecian Urn”; Shelley, “Ode to the West Wind”; Keats, “To Autumn.”"
                  }
                },
                {
                  "title": "Victorian poetry: Tennyson, Browning and Arnold",
                  "minutes": 3,
                  "points": [
                    "Tennyson's In Memoriam A.H.H. (1850) mourns Arthur Henry Hallam and contains “'Tis better to have loved and lost / Than never to have loved at all” and “Tho' Nature, red in tooth and claw”; “Ulysses” ends “To strive, to seek, to find, and not to yield.”",
                    "“The Charge of the Light Brigade” (1854) remembers Balaclava and admits “Some one had blunder'd”; its stanza runs “Theirs not to reason why, / Theirs but to do and die.” Traps: “Theirs,” not “ours”; “do and die,” not “do or die.”",
                    "Browning's “My Last Duchess” (1842) is a dramatic monologue spoken by the Duke of Ferrara to a bride's envoy: “That's my last Duchess painted on the wall, / Looking as if she were alive,” and “I gave commands; / Then all smiles stopped together.”",
                    "Browning's Pippa Passes gives Pippa's song “God's in his heaven— / All's right with the world!”; Matthew Arnold's “Dover Beach” (1867) closes “And we are here as on a darkling plain ... Where ignorant armies clash by night.”"
                  ],
                  "check": {
                    "prompt": "Who is the speaker of “That's my last Duchess painted on the wall,” who sings “God's in his heaven— / All's right with the world!”, and which poem ends “Where ignorant armies clash by night”?",
                    "answer": "The Duke of Ferrara in Browning's “My Last Duchess”; Pippa in Browning's Pippa Passes; Matthew Arnold's “Dover Beach.”"
                  }
                },
                {
                  "title": "Late Victorians and period traps: Rossetti, Hopkins, Hardy",
                  "minutes": 3,
                  "points": [
                    "Christina Rossetti's Goblin Market (1862) has Lizzie save her sister Laura from the goblins' fruit; its closing stanza begins “For there is no friend like a sister / In calm or stormy weather” and ends “To lift one if one totters down, / To strengthen whilst one stands,” and the goblins cry “Come buy, come buy.”",
                    "Gerard Manley Hopkins, a Jesuit priest, wrote “Pied Beauty” (“Glory be to God for dappled things— / For skies of couple-colour as a brinded cow”); his “sprung rhythm” verse was published posthumously in 1918.",
                    "Thomas Hardy wrote Victorian novels such as Tess (1891) and Jude the Obscure (1895), then turned to poetry; “The Darkling Thrush,” written on 31 December 1899, opens “I leant upon a coppice gate / When Frost was spectre-grey.”",
                    "Romanticism runs from about 1789 to 1832 (Lyrical Ballads 1798; First Reform Act 1832); the Victorian age is 1837–1901. Traps: “Beauty is truth, truth beauty” is Keats's “Ode on a Grecian Urn,” not Endymion; “Where ignorant armies clash by night” is Arnold's “Dover Beach,” not Hardy's “The Darkling Thrush.”"
                  ],
                  "check": {
                    "prompt": "Who wrote “Pied Beauty,” what verse technique is it famous for, who wrote “Goblin Market,” and which Hardy poem was written on the last night of 1899?",
                    "answer": "Hopkins; sprung rhythm (published 1918); Christina Rossetti; “The Darkling Thrush.”"
                  }
                }
              ],
              "drill": [
                {
                  "q": "“Water, water, every where, / Nor any drop to drink” comes from which poem?",
                  "options": [
                    "Kubla Khan",
                    "The Rime of the Ancient Mariner",
                    "Ode to the West Wind",
                    "The Prelude"
                  ],
                  "answer": 1,
                  "explanation": "The lines come from Part II of Coleridge's The Rime of the Ancient Mariner, after the Mariner kills the albatross and the ship is becalmed. Kubla Khan is also Coleridge, a same-poet trap; Ode to the West Wind is Shelley's and The Prelude is Wordsworth's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Beauty is truth, truth beauty,—that is all / Ye know on earth, and all ye need to know” are the closing lines of which poem?",
                  "options": [
                    "Endymion",
                    "Ode to a Nightingale",
                    "To Autumn",
                    "Ode on a Grecian Urn"
                  ],
                  "answer": 3,
                  "explanation": "These lines close Keats's “Ode on a Grecian Urn.” Endymion is also by Keats but opens “A thing of beauty is a joy for ever”; To Autumn opens “Season of mists and mellow fruitfulness”; Ode to a Nightingale opens “My heart aches, and a drowsy numbness pains / My sense.”",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Theirs not to reason why, / Theirs but to do and die” appears in which poem?",
                  "options": [
                    "Tennyson's In Memoriam A.H.H.",
                    "Browning's “My Last Duchess”",
                    "Tennyson's “The Charge of the Light Brigade”",
                    "Arnold's “Dover Beach”"
                  ],
                  "answer": 2,
                  "explanation": "Tennyson's “The Charge of the Light Brigade” (1854) honours the cavalry who rode into the “valley of Death” at Balaclava, and the poem concedes “Some one had blunder'd.” In Memoriam is his elegy for Arthur Hallam; “My Last Duchess” is Browning's; “Dover Beach” is Arnold's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who wrote “And we are here as on a darkling plain / Swept with confused alarms of struggle and flight, / Where ignorant armies clash by night”?",
                  "options": [
                    "Robert Browning",
                    "Matthew Arnold",
                    "Thomas Hardy",
                    "Gerard Manley Hopkins"
                  ],
                  "answer": 1,
                  "explanation": "These lines close Matthew Arnold's “Dover Beach” (published 1867). Thomas Hardy wrote “The Darkling Thrush,” a distractor because of the shared word “darkling”; Browning wrote dramatic monologues such as “My Last Duchess,” and Hopkins wrote “Pied Beauty.”",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who is the speaker of “That's my last Duchess painted on the wall, / Looking as if she were alive”?",
                  "options": [
                    "The Duke of Ferrara",
                    "Robert Browning",
                    "The Count's envoy",
                    "The Duchess herself"
                  ],
                  "answer": 0,
                  "explanation": "Browning's “My Last Duchess” (1842) is a dramatic monologue spoken by the Duke of Ferrara, modelled on Alfonso II d'Este. The envoy is the Duke's silent listener, not the speaker; Browning never speaks in his own person here; and the Duchess is dead, present only in her portrait.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Glory be to God for dappled things” is the opening line of which poem?",
                  "options": [
                    "God's Grandeur",
                    "The Windhover",
                    "Pied Beauty",
                    "In Memoriam A.H.H."
                  ],
                  "answer": 2,
                  "explanation": "The line opens Hopkins's “Pied Beauty,” a shortened sonnet praising God for variegated creation (written 1877, published 1918). “God's Grandeur” opens “The world is charged with the grandeur of God”; “The Windhover” describes a falcon; In Memoriam is Tennyson's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Match each line to poet and poem: “I wandered lonely as a cloud”; “Water, water, every where, / Nor any drop to drink”; “She walks in beauty, like the night”; “If Winter comes, can Spring be far behind?”; “A thing of beauty is a joy for ever.”",
                  "answer": "Wordsworth, “I Wandered Lonely as a Cloud” (“Daffodils”); Coleridge, The Rime of the Ancient Mariner; Byron, “She Walks in Beauty”; Shelley, “Ode to the West Wind”; Keats, Endymion."
                },
                {
                  "prompt": "Match each line to poet and poem: “Beauty is truth, truth beauty”; “Season of mists and mellow fruitfulness”; “'Tis better to have loved and lost”; “Theirs not to reason why”; “That's my last Duchess painted on the wall.”",
                  "answer": "Keats, “Ode on a Grecian Urn”; Keats, “To Autumn”; Tennyson, In Memoriam A.H.H.; Tennyson, “The Charge of the Light Brigade”; Browning, “My Last Duchess.”"
                },
                {
                  "prompt": "Match each line to poet and poem: “And we are here as on a darkling plain”; “Glory be to God for dappled things”; “For there is no friend like a sister”; “God's in his heaven— / All's right with the world!”; “To strive, to seek, to find, and not to yield.”",
                  "answer": "Arnold, “Dover Beach”; Hopkins, “Pied Beauty”; Christina Rossetti, Goblin Market; Browning, Pippa Passes (Pippa's song); Tennyson, “Ulysses.”"
                }
              ]
            },
            {
              "id": "en-lit-quote-03",
              "title": "Modern poetry and drama quotations",
              "band": "P2",
              "priorityRank": 159,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-4",
              "ready": true,
              "why": "Modern poetry and drama quotation questions ask for the poet, poem, speaker or play, and distractors may be other works by the same writer. This card pairs well-attested lines with their sources and flags common misattributions.",
              "clusters": [
                {
                  "title": "T.S. Eliot: The Waste Land, The Hollow Men, Prufrock",
                  "minutes": 3,
                  "points": [
                    "The Waste Land (1922), dedicated to Ezra Pound, has five parts from “The Burial of the Dead” to “What the Thunder Said”; it opens “April is the cruellest month” and ends “Shantih shantih shantih.”",
                    "“The Hollow Men” (1925) ends “This is the way the world ends / Not with a bang but a whimper”; its epigraph includes “Mistah Kurtz—he dead” from Conrad's Heart of Darkness.",
                    "“The Love Song of J. Alfred Prufrock” (1915) is a dramatic monologue whose speaker observes “In the room the women come and go / Talking of Michelangelo” and says “I have measured out my life with coffee spoons.”",
                    "Later Eliot: “The Journey of the Magi” (1927) opens “A cold coming we had of it”; Four Quartets includes “In my beginning is my end” (East Coker), and Eliot won the Nobel Prize in 1948."
                  ],
                  "check": {
                    "prompt": "Identify poet and poem: “April is the cruellest month,” “This is the way the world ends / Not with a bang but a whimper,” and “In the room the women come and go / Talking of Michelangelo.”",
                    "answer": "All by T.S. Eliot: The Waste Land; “The Hollow Men”; “The Love Song of J. Alfred Prufrock.”"
                  }
                },
                {
                  "title": "Yeats and Auden: prophecy, elegy and public poetry",
                  "minutes": 3,
                  "points": [
                    "Yeats's “The Second Coming” (1919–20) says “Things fall apart; the centre cannot hold; / Mere anarchy is loosed upon the world” and “The best lack all conviction, while the worst / Are full of passionate intensity”; Achebe took his title from it.",
                    "Yeats's “Easter, 1916” repeats “A terrible beauty is born” for the executed Easter Rising leaders; “Sailing to Byzantium” (1928) opens “That is no country for old men.” Yeats (1865–1939) won the Nobel Prize in 1923 and co-founded the Abbey Theatre in 1904.",
                    "Auden's “Funeral Blues” begins “Stop all the clocks, cut off the telephone,” calls the dead lover “my North, my South, my East and West,” and ends “For nothing now can ever come to any good.”",
                    "Auden's “Musée des Beaux Arts” (1938) begins “About suffering they were never wrong, / The old Masters” and notes “how everything turns away / Quite leisurely from the disaster”; “In Memory of W.B. Yeats” (1939) says “poetry makes nothing happen.”"
                  ],
                  "check": {
                    "prompt": "Match line to poet and poem: “Things fall apart; the centre cannot hold”; “A terrible beauty is born”; “Stop all the clocks, cut off the telephone”; “About suffering they were never wrong, / The old Masters.”",
                    "answer": "Yeats, “The Second Coming”; Yeats, “Easter, 1916”; Auden, “Funeral Blues”; Auden, “Musée des Beaux Arts.”"
                  }
                },
                {
                  "title": "Post-war British poetry: Larkin, Dylan Thomas, Smith, Hughes and Plath",
                  "minutes": 3,
                  "points": [
                    "Philip Larkin's “An Arundel Tomb” (1956; The Whitsun Weddings, 1964), inspired by a tomb in Chichester Cathedral, ends “What will survive of us is love,” qualified by “Our almost-instinct almost true.”",
                    "Larkin's “Church Going” (1955) calls a church “A serious house on serious earth it is”; “This Be The Verse” (High Windows, 1974) blames parents for passing on misery, and “MCMXIV” (1964) ends “Never such innocence again.”",
                    "Dylan Thomas's “Do not go gentle into that good night” (1951, for his dying father) is a villanelle repeating “Rage, rage against the dying of the light”; Stevie Smith's “Not Waving but Drowning” (1957) ends “not waving but drowning.”",
                    "Ted Hughes (1930–1998), Poet Laureate from 1984, wrote “Hawk Roosting” (Lupercal, 1960) and Birthday Letters (1998); Sylvia Plath (1932–1963) wrote “Daddy,” “Lady Lazarus,” Ariel (1965) and the novel The Bell Jar (1963)."
                  ],
                  "check": {
                    "prompt": "Who wrote “What will survive of us is love,” and in which poem? Who wrote “Do not go gentle into that good night,” and what poetic form is it?",
                    "answer": "Philip Larkin, “An Arundel Tomb”; Dylan Thomas, a villanelle."
                  }
                },
                {
                  "title": "Modern drama: Ibsen, Wilde, Shaw, Williams, Miller and Beckett",
                  "minutes": 3,
                  "points": [
                    "Ibsen's A Doll's House (1879) ends with Nora Helmer leaving her husband Torvald; she says “I have been your doll-wife, just as at home I was papa's doll-child.” Ibsen also wrote Ghosts (1881), An Enemy of the People (1882) and Hedda Gabler (1890).",
                    "Wilde's The Importance of Being Earnest (1895) gives Algernon “The truth is rarely pure and never simple” and Lady Bracknell “To lose one parent, Mr Worthing, may be regarded as a misfortune; to lose both looks like carelessness.” Shaw's Pygmalion (1912) has Eliza Doolittle say the difference between a lady and a flower girl “is not how she behaves, but how she's treated.”",
                    "Tennessee Williams's A Streetcar Named Desire (1947) is set in New Orleans; Blanche DuBois tells Mitch “I don't want realism. I want magic!” and exits with “I have always depended on the kindness of strangers.” Arthur Miller's Death of a Salesman (1949) follows Willy Loman in Brooklyn; Linda insists “Attention, attention must be finally paid to such a person,” and Willy tells Biff “I am not a dime a dozen!”",
                    "Beckett's Waiting for Godot (1952) pairs Vladimir and Estragon with Pozzo and Lucky and ends “Yes, let's go.” followed by the stage direction “[They do not move.]”; Osborne's Look Back in Anger (1956) gave the 1950s the “angry young man” in Jimmy Porter."
                  ],
                  "check": {
                    "prompt": "Name the speaker and play: “I don't want realism. I want magic!”, “Attention, attention must be finally paid to such a person”, “The truth is rarely pure and never simple”, and “I have always depended on the kindness of strangers.”",
                    "answer": "Blanche DuBois in A Streetcar Named Desire; Linda Loman in Death of a Salesman; Algernon Moncrieff in The Importance of Being Earnest; Blanche DuBois in A Streetcar Named Desire."
                  }
                }
              ],
              "drill": [
                {
                  "q": "“This is the way the world ends / Not with a bang but a whimper” are the closing lines of which poem?",
                  "options": [
                    "The Waste Land",
                    "The Second Coming",
                    "Musée des Beaux Arts",
                    "The Hollow Men"
                  ],
                  "answer": 3,
                  "explanation": "The lines close T.S. Eliot's “The Hollow Men” (1925). The Waste Land is also Eliot but opens “April is the cruellest month” and ends “Shantih shantih shantih”; “The Second Coming” is Yeats's; “Musée des Beaux Arts” is Auden's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who wrote “Things fall apart; the centre cannot hold; / Mere anarchy is loosed upon the world”?",
                  "options": [
                    "T.S. Eliot",
                    "W.B. Yeats",
                    "W.H. Auden",
                    "Philip Larkin"
                  ],
                  "answer": 1,
                  "explanation": "The lines come from Yeats's “The Second Coming” (1919–20), from which Achebe took the title Things Fall Apart. Eliot wrote The Waste Land and “The Hollow Men”; Auden wrote “Funeral Blues”; Larkin wrote “An Arundel Tomb.”",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“Stop all the clocks, cut off the telephone” is the opening of a famous poem by which writer?",
                  "options": [
                    "Dylan Thomas",
                    "Stephen Spender",
                    "Philip Larkin",
                    "W.H. Auden"
                  ],
                  "answer": 3,
                  "explanation": "The line opens Auden's “Funeral Blues.” Dylan Thomas is the likeliest trap because of “Do not go gentle into that good night”; Spender was a 1930s contemporary of Auden; Larkin wrote “An Arundel Tomb,” not this elegy.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who speaks the line “I don't want realism. I want magic!”?",
                  "options": [
                    "Stella Kowalski in A Streetcar Named Desire",
                    "Blanche DuBois in A Streetcar Named Desire",
                    "Amanda Wingfield in The Glass Menagerie",
                    "Nora Helmer in A Doll's House"
                  ],
                  "answer": 1,
                  "explanation": "Blanche DuBois says this to Mitch in Tennessee Williams's A Streetcar Named Desire. Stella is Blanche's sister in the same play and does not say it; Amanda Wingfield belongs to The Glass Menagerie; Nora Helmer is Ibsen's heroine.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Who speaks the line “Attention, attention must be finally paid to such a person” in Death of a Salesman?",
                  "options": [
                    "Willy Loman",
                    "Charley",
                    "Linda Loman",
                    "Biff Loman"
                  ],
                  "answer": 2,
                  "explanation": "Linda Loman says this to her sons in defence of Willy. Willy is the husband being defended; Charley is the neighbour whose Requiem speech begins “Nobody dast blame this man”; Biff is one of the sons addressed.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "“The truth is rarely pure and never simple” is spoken by which character in The Importance of Being Earnest?",
                  "options": [
                    "Jack Worthing",
                    "Lady Bracknell",
                    "Gwendolen Fairfax",
                    "Algernon Moncrieff"
                  ],
                  "answer": 3,
                  "explanation": "Algernon Moncrieff says this in Act I. Jack Worthing is his friend; Lady Bracknell speaks the handbag line about losing one parent being a misfortune and losing both looking like carelessness; Gwendolen is Algernon's cousin and Jack's beloved.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Match line to poet and poem: “April is the cruellest month”; “Things fall apart; the centre cannot hold”; “Stop all the clocks”; “What will survive of us is love”; “Do not go gentle into that good night.”",
                  "answer": "Eliot, The Waste Land; Yeats, “The Second Coming”; Auden, “Funeral Blues”; Larkin, “An Arundel Tomb”; Dylan Thomas, “Do not go gentle into that good night.”"
                },
                {
                  "prompt": "Identify speaker and play: “I don't want realism. I want magic!”, “Attention, attention must be finally paid to such a person”, “The truth is rarely pure and never simple”, “To lose one parent, Mr Worthing...”, “I have always depended on the kindness of strangers.”",
                  "answer": "Blanche DuBois in A Streetcar Named Desire; Linda Loman in Death of a Salesman; Algernon Moncrieff in The Importance of Being Earnest; Lady Bracknell in the same play; Blanche DuBois again."
                },
                {
                  "prompt": "Answer briefly: who wrote “The Hollow Men”; which play features Vladimir and Estragon; which Ibsen play ends with Nora leaving Torvald; which Wilde play turns on a handbag left at Victoria Station?",
                  "answer": "T.S. Eliot; Beckett's Waiting for Godot; A Doll's House; The Importance of Being Earnest."
                }
              ]
            },
            {
              "id": "en-lit-work-01",
              "title": "Play, character and author matching",
              "band": "P1",
              "priorityRank": 66,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Play–character–author matching is decided by exact pairings, and the usual error is moving a character into another play by the same author. This card maps Shakespeare's plays and then Marlowe, Jonson, Jacobean and modern drama.",
              "clusters": [
                {
                  "title": "Shakespearean tragedy: character webs",
                  "minutes": 3,
                  "points": [
                    "Hamlet (Elsinore): Hamlet, Claudius (uncle and new king, married Gertrude), Gertrude, Polonius, Ophelia, Laertes, Horatio, Fortinbras, the Ghost; Yorick is the dead jester whose skull Hamlet holds.",
                    "Macbeth (Scotland): Macbeth, Lady Macbeth, Banquo and son Fleance, King Duncan and sons Malcolm and Donalbain, Macduff and Lady Macduff, the three Witches; Banquo is a murdered fellow general, not Macbeth's brother, and Macduff kills Macbeth.",
                    "Othello (Venice and Cyprus): Othello, Desdemona, Iago (ensign and villain), Cassio (lieutenant), Emilia (Iago's wife), Roderigo, Brabantio; Cassio is not the traitor, and Emilia hands Iago the handkerchief he uses as false proof.",
                    "King Lear: Lear, Goneril, Regan, Cordelia, Gloucester, sons Edgar (“Poor Tom”) and Edmund (the illegitimate schemer), Kent, the Fool. Romeo and Juliet: Romeo Montague, Juliet Capulet, Mercutio, Tybalt, Benvolio, Friar Laurence, the Nurse, Paris, Prince Escalus."
                  ],
                  "check": {
                    "prompt": "Name one character other than the title character from each of Hamlet, Macbeth, Othello and King Lear.",
                    "answer": "For example: Claudius, Ophelia or Horatio (Hamlet); Lady Macbeth, Banquo or Macduff (Macbeth); Iago, Desdemona or Cassio (Othello); Cordelia, Edmund or Edgar (King Lear)."
                  }
                },
                {
                  "title": "Shakespearean comedy, history and romance",
                  "minutes": 3,
                  "points": [
                    "Comedies: A Midsummer Night's Dream (Oberon, Titania, Puck, Bottom, Hermia, Lysander, Demetrius, Helena); As You Like It (Rosalind as Ganymede, Orlando, Celia, Jaques, Touchstone; Forest of Arden); Twelfth Night (Viola as Cesario, Sebastian, Orsino, Olivia, Malvolio, Feste; Illyria).",
                    "More comedies: Much Ado About Nothing (Benedick, Beatrice, Claudio, Hero, Dogberry); The Merchant of Venice (Shylock, Portia, Antonio, Bassanio, Jessica; Venice and Belmont); The Merry Wives of Windsor (Falstaff). Falstaff appears in Henry IV Parts 1–2 and The Merry Wives, but in Henry V his death is only reported.",
                    "Romances: The Tempest (Prospero, Miranda, Caliban—son of Sycorax—Ariel, Ferdinand, Alonso, Trinculo, Stephano; an island) and The Winter's Tale (Leontes, Hermione, Perdita, Florizel, Polixenes, Paulina, Autolycus; Sicilia and Bohemia), classed as comedies in the First Folio.",
                    "Histories and Roman tragedy: Henry IV Part 1 (Prince Hal, Falstaff, Hotspur, King Henry IV, Northumberland, Glendower); Henry V (Henry V, Fluellen, Pistol, Bardolph, Katherine); Richard III (Richard of Gloucester, Lady Anne, Queen Margaret, Buckingham, Richmond); Julius Caesar (Brutus, Cassius, Antony, Caesar, Octavius, Portia, Calpurnia), classed with the tragedies.",
                    "Canon: Measure for Measure (Duke Vincentio, Angelo, Isabella; Vienna), All's Well That Ends Well and Troilus and Cressida are problem plays; The Taming of the Shrew (Petruchio, Katherine; Padua) and The Comedy of Errors (the twin Antipholuses and Dromios; Ephesus) are comedies. Shakespeare is usually credited with 37 plays and 154 sonnets; the First Folio (1623) has 36 plays and omits Pericles."
                  ],
                  "check": {
                    "prompt": "Which Shakespeare plays do these characters belong to: Rosalind, Viola, Caliban, Petruchio, and Hotspur?",
                    "answer": "As You Like It; Twelfth Night; The Tempest; The Taming of the Shrew; Henry IV Part 1."
                  }
                },
                {
                  "title": "Beyond Shakespeare: Marlowe, Jonson and Jacobean theatre",
                  "minutes": 3,
                  "points": [
                    "Marlowe's Doctor Faustus (c. 1592; A-text 1604, B-text 1616): Faustus, Mephistopheles, Wagner, the Good and Evil Angels, Lucifer, Helen of Troy; Faustus sells his soul for twenty-four years of power and is taken to hell. Mephistopheles serves Faustus; Lucifer is his master.",
                    "Marlowe's other plays: Tamburlaine the Great (Tamburlaine, Zenocrate, Bajazeth), The Jew of Malta (Barabas, Ithamore) and Edward II (Edward II, Gaveston, Mortimer). Marlowe (1564–1593) was killed in a tavern brawl at Deptford; Barabas belongs to The Jew of Malta, not The Merchant of Venice (Shylock).",
                    "Ben Jonson's comedies: Volpone (Volpone, Mosca, Voltore, Corbaccio, Corvino, Celia; Venice), The Alchemist (Subtle, Face, Dol Common, Sir Epicure Mammon, Surly, Ananias; Blackfriars, London), Epicoene (Morose, Epicene, Truewit) and Bartholomew Fair (Ursula, Zeal-of-the-Land Busy, Overdo); Mosca is Volpone's parasite-servant.",
                    "Jacobean tragedy: Webster's The Duchess of Malfi (the Duchess, Antonio, Bosola, Ferdinand, the Cardinal) and The White Devil (Vittoria Corombona, Flamineo, Brachiano); Kyd's The Spanish Tragedy (Hieronimo, Horatio, Bel-imperia, Lorenzo, Balthazar). Jonson's First Folio poem says “He was not of an age, but for all time!”, and Shakespeare acted in Jonson's Every Man in His Humour (1598)."
                  ],
                  "check": {
                    "prompt": "Name the playwright of each work: Doctor Faustus, Volpone, The Duchess of Malfi, The Spanish Tragedy, and The Alchemist.",
                    "answer": "Christopher Marlowe; Ben Jonson; John Webster; Thomas Kyd; Ben Jonson."
                  }
                },
                {
                  "title": "Modern drama: Europe, Ireland, Britain and America",
                  "minutes": 3,
                  "points": [
                    "Ibsen: A Doll's House (1879; Nora Helmer, Torvald, Dr Rank, Krogstad, Mrs Linde), Hedda Gabler (1890; Hedda Tesman, George Tesman, Eilert Løvborg, Thea Elvsted, Judge Brack), Ghosts (1881; Mrs Alving, Osvald, Pastor Manders) and An Enemy of the People (1882; Dr Thomas and Peter Stockmann).",
                    "Shaw: Pygmalion (1912; Eliza Doolittle, Henry Higgins, Colonel Pickering, Alfred Doolittle), Arms and the Man (1894; Raina Petkoff, Captain Bluntschli, Sergius Saranoff, Louka), Saint Joan (1923; Joan, Charles VII, Cauchon, Warwick, Dunois), Major Barbara (1905; Barbara and Andrew Undershaft) and Man and Superman (1903; John Tanner, Ann Whitefield); Pygmalion is the mythic sculptor, not a character.",
                    "Wilde and Irish drama: The Importance of Being Earnest (1895; Jack Worthing, Algernon Moncrieff, Gwendolen Fairfax, Cecily Cardew, Lady Bracknell, Miss Prism), Lady Windermere's Fan (1892; Lady Windermere, Mrs Erlynne, Lord Darlington); Synge's The Playboy of the Western World (1907; Christy Mahon, Pegeen Mike, Widow Quin) and Riders to the Sea (Maurya); O'Casey's Juno and the Paycock (1924; Juno and “Captain” Jack Boyle, Joxer Daly) and The Plough and the Stars (1926; Nora and Jack Clitheroe, Fluther Good).",
                    "Beckett, Osborne and Pinter: Waiting for Godot (Vladimir, Estragon, Pozzo, Lucky), Endgame (Hamm, Clov, Nagg, Nell), Krapp's Last Tape (Krapp), Happy Days (Winnie, Willie); Osborne's Look Back in Anger (1956; Jimmy Porter, Alison, Cliff, Helena, Colonel Redfern); Pinter's The Birthday Party (Stanley, Goldberg, McCann, Meg), The Caretaker (Aston, Davies, Mick) and The Homecoming (Max, Lenny, Teddy, Ruth). Hamm and Clov are in Endgame, not Godot.",
                    "American drama: Miller's Death of a Salesman (1949; Willy, Linda, Biff and Happy Loman, Charley, Uncle Ben), The Crucible (1953; John and Elizabeth Proctor, Abigail Williams, Hale, Danforth, Tituba; Salem, 1692) and A View from the Bridge (1955; Eddie Carbone, Beatrice, Catherine, Rodolpho, Marco, Alfieri); Williams's A Streetcar Named Desire (1947; Blanche DuBois, Stanley and Stella Kowalski, Mitch) and The Glass Menagerie (1944–45; Amanda, Laura and Tom Wingfield); O'Neill's Long Day's Journey into Night (James, Mary, Jamie and Edmund Tyrone) and Albee's Who's Afraid of Virginia Woolf? (George, Martha, Nick, Honey)."
                  ],
                  "check": {
                    "prompt": "Match each play to its author and one central character: A Doll's House, Pygmalion, The Importance of Being Earnest, The Playboy of the Western World, Death of a Salesman, A Streetcar Named Desire.",
                    "answer": "Ibsen — Nora Helmer; Shaw — Eliza Doolittle (or Henry Higgins); Wilde — Jack Worthing (or Algernon Moncrieff); Synge — Christy Mahon (or Pegeen Mike); Miller — Willy Loman; Williams — Blanche DuBois."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which character belongs to Shakespeare's The Tempest?",
                  "options": [
                    "Malvolio",
                    "Iago",
                    "Prospero",
                    "Shylock"
                  ],
                  "answer": 2,
                  "explanation": "Prospero, rightful Duke of Milan and magician, belongs to The Tempest with Miranda, Caliban and Ariel. Malvolio is Olivia's steward in Twelfth Night; Iago is Othello's ensign; Shylock is the moneylender in The Merchant of Venice.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which character belongs to Christopher Marlowe's The Jew of Malta?",
                  "options": [
                    "Shylock",
                    "Barabas",
                    "Mosca",
                    "Volpone"
                  ],
                  "answer": 1,
                  "explanation": "Barabas is the wealthy Jew of Malta in Marlowe's play. Shylock is Shakespeare's Merchant of Venice moneylender, a deliberate same-type trap; Mosca is Volpone's servant and Volpone the title character of Jonson's Volpone.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In Henrik Ibsen's A Doll's House, who is Nora's husband?",
                  "options": [
                    "Dr Rank",
                    "Nils Krogstad",
                    "Judge Brack",
                    "Torvald Helmer"
                  ],
                  "answer": 3,
                  "explanation": "Torvald Helmer, a bank manager, is Nora's husband. Dr Rank is the dying family friend; Krogstad blackmails Nora over her forged signature; Judge Brack belongs to Ibsen's Hedda Gabler.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which play features the characters Vladimir and Estragon?",
                  "options": [
                    "Endgame",
                    "The Caretaker",
                    "The Birthday Party",
                    "Waiting for Godot"
                  ],
                  "answer": 3,
                  "explanation": "Vladimir and Estragon wait for the title figure in Beckett's Waiting for Godot. Endgame, also Beckett's, has Hamm, Clov, Nagg and Nell; The Caretaker (Aston, Davies, Mick) and The Birthday Party (Stanley, Goldberg, McCann) are Pinter's.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Rosalind, Orlando and Jaques are characters in which Shakespeare play?",
                  "options": [
                    "Twelfth Night",
                    "As You Like It",
                    "Much Ado About Nothing",
                    "The Merchant of Venice"
                  ],
                  "answer": 1,
                  "explanation": "They belong to As You Like It, much of it set in the Forest of Arden. Twelfth Night has Viola, Orsino, Olivia and Malvolio; Much Ado has Benedick and Beatrice; The Merchant of Venice has Portia, Shylock and Antonio.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which character does NOT appear on stage in Shakespeare's Henry V, although his death is reported?",
                  "options": [
                    "Fluellen",
                    "Pistol",
                    "Bardolph",
                    "Falstaff"
                  ],
                  "answer": 3,
                  "explanation": "Hostess Quickly reports Falstaff's death in Henry V; he never appears on stage there, though he is major in Henry IV Parts 1–2 and The Merry Wives of Windsor. Fluellen, Pistol and Bardolph appear with Henry's army in Henry V.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Match character to play and author: Prospero, Volpone, Barabas, Doctor Faustus, Bosola.",
                  "answer": "Prospero — The Tempest (Shakespeare); Volpone — Volpone (Jonson); Barabas — The Jew of Malta (Marlowe); Doctor Faustus — Doctor Faustus (Marlowe); Bosola — The Duchess of Malfi (Webster)."
                },
                {
                  "prompt": "Match play to author: A Doll's House, Hedda Gabler, Pygmalion, Saint Joan, The Playboy of the Western World.",
                  "answer": "A Doll's House — Ibsen; Hedda Gabler — Ibsen; Pygmalion — George Bernard Shaw; Saint Joan — Shaw; The Playboy of the Western World — J.M. Synge."
                },
                {
                  "prompt": "Match character to play and playwright: Willy Loman, Blanche DuBois, Nora Helmer, Eliza Doolittle, Jimmy Porter, Vladimir.",
                  "answer": "Willy Loman — Death of a Salesman (Miller); Blanche DuBois — A Streetcar Named Desire (Williams); Nora Helmer — A Doll's House (Ibsen); Eliza Doolittle — Pygmalion (Shaw); Jimmy Porter — Look Back in Anger (Osborne); Vladimir — Waiting for Godot (Beckett)."
                }
              ]
            },
            {
              "id": "en-lit-work-02",
              "title": "Novel, author and setting matching",
              "band": "P2",
              "priorityRank": 160,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": true,
              "why": "Novel, author and setting items are decided by exact place names and authorship. This card maps major British, American and postcolonial novels to authors, characters and settings.",
              "clusters": [
                {
                  "title": "Jane Austen and the Brontë sisters: houses, moors and marriage",
                  "minutes": 3,
                  "points": [
                    "Austen's six novels: Sense and Sensibility (1811), Pride and Prejudice (1813; Longbourn in Hertfordshire, Pemberley in Derbyshire), Mansfield Park (1814), Emma (1815; Highbury), Northanger Abbey (1817) and Persuasion (1817; Bath); Pemberley is Darcy's estate.",
                    "Pride and Prejudice centres on Elizabeth Bennet and Mr Darcy, with Mr Wickham and Lady Catherine de Bourgh; it opens “It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.”",
                    "Other Austen heroines: Elinor and Marianne Dashwood (sense and sensibility), Fanny Price (Mansfield Park), Emma Woodhouse (Highbury), Catherine Morland (Northanger Abbey, Gothic parody) and Anne Elliot (Persuasion, second chance with Captain Wentworth).",
                    "The Brontës used male pen names: Charlotte (Currer Bell) wrote Jane Eyre (1847; Thornfield Hall, where Rochester hides his mad wife Bertha Mason); Emily (Ellis Bell) wrote Wuthering Heights (1847; the Yorkshire moors, narrators Lockwood and Nelly Dean); Anne (Acton Bell) wrote Agnes Grey and The Tenant of Wildfell Hall."
                  ],
                  "check": {
                    "prompt": "Match house to novel and author: Pemberley, Longbourn, Thornfield Hall, Wuthering Heights, Thrushcross Grange, Norland Park.",
                    "answer": "Pemberley and Longbourn — Austen's Pride and Prejudice; Thornfield Hall — Charlotte Brontë's Jane Eyre; Wuthering Heights and Thrushcross Grange — Emily Brontë's Wuthering Heights; Norland Park — Austen's Sense and Sensibility."
                  }
                },
                {
                  "title": "Dickens, George Eliot and the Victorian social novel",
                  "minutes": 3,
                  "points": [
                    "Dickens's Great Expectations (1860–61): Pip, Estella, Miss Havisham and Abel Magwitch, across the Kent marshes, Satis House and London; Magwitch, not Miss Havisham, is Pip's benefactor. A Tale of Two Cities (1859) is set in London and revolutionary Paris.",
                    "More Dickens: Oliver Twist (London workhouse, Fagin's underworld); Bleak House (Esther Summerson, Lady Dedlock, Inspector Bucket, the Jarndyce lawsuit); Hard Times (Coketown, Thomas Gradgrind, “Now, what I want is, Facts”); A Christmas Carol (Ebenezer Scrooge, Tiny Tim); Little Dorrit (the Marshalsea debtors' prison).",
                    "George Eliot (Mary Ann Evans): Middlemarch (1871–72), “A Study of Provincial Life,” is set in a fictional Midlands town with Dorothea Brooke, Casaubon and Will Ladislaw; The Mill on the Floss (1860) sets Maggie and Tom Tulliver at Dorlcote Mill; Silas Marner (1861) sets Silas, his stolen gold and Eppie in Raveloe.",
                    "Other Victorians: Thackeray's Vanity Fair (1847–48) follows Becky Sharp and Amelia Sedley; Collins's The Woman in White (1859–60) has Laura Fairlie, Anne Catherick and Count Fosco, and The Moonstone (1868) has Sergeant Cuff; Gaskell's North and South (1855) takes Margaret Hale to industrial Milton; Frankenstein (1818) is Romantic-era, not Victorian."
                  ],
                  "check": {
                    "prompt": "Which authors created Coketown, Middlemarch, Raveloe, Casterbridge and Christminster?",
                    "answer": "Dickens — Coketown (Hard Times); George Eliot — Middlemarch and Raveloe (Silas Marner); Hardy — Casterbridge (The Mayor of Casterbridge) and Christminster, modelled on Oxford (Jude the Obscure)."
                  }
                },
                {
                  "title": "Hardy's Wessex, Stevenson, Wilde and the American novel",
                  "minutes": 3,
                  "points": [
                    "Thomas Hardy's “Wessex” is fictionalised Dorset: Tess of the d'Urbervilles (1891) follows Tess Durbeyfield with Angel Clare and Alec d'Urberville; The Mayor of Casterbridge (1886) has Michael Henchard sell his wife before rising in Casterbridge (Dorchester); Jude the Obscure (1895) sets Jude and Sue in Christminster (Oxford).",
                    "Stevenson and Wilde: Treasure Island (1883) follows Jim Hawkins aboard the Hispaniola with Long John Silver; Kidnapped (1886) follows David Balfour and Alan Breck Stewart through the Scottish Highlands; Dr Jekyll and Mr Hyde (1886) is narrated through Gabriel Utterson in London. Wilde's The Picture of Dorian Gray (1890) has Dorian Gray, Lord Henry Wotton and Basil Hallward.",
                    "Hawthorne's The Scarlet Letter (1850) is set in Puritan Boston with Hester Prynne (the scarlet A), Arthur Dimmesdale, Roger Chillingworth and Pearl; Melville's Moby-Dick (1851) is narrated by Ishmael and follows Captain Ahab's hunt for the white whale aboard the Pequod; Twain's Huckleberry Finn (1884–85) takes Huck and the enslaved Jim down the Mississippi.",
                    "American twentieth century: Fitzgerald's The Great Gatsby (1925) is set in West Egg, East Egg, the Valley of Ashes and New York with Jay Gatsby and Daisy Buchanan; Steinbeck's Of Mice and Men (1937) sets George and Lennie on a Salinas Valley ranch; Harper Lee's To Kill a Mockingbird (1960) is narrated by Scout Finch in Maycomb, Alabama; Toni Morrison's Beloved (1987) is set near Cincinnati in 1873."
                  ],
                  "check": {
                    "prompt": "Match setting, novel and author: West Egg and the Valley of Ashes; Maycomb, Alabama; the Mississippi from St Petersburg, Missouri; the Congo River; Umuofia; Ayemenem, Kerala.",
                    "answer": "Fitzgerald, The Great Gatsby; Harper Lee, To Kill a Mockingbird; Mark Twain, Adventures of Huckleberry Finn; Conrad, Heart of Darkness; Achebe, Things Fall Apart; Arundhati Roy, The God of Small Things."
                  }
                },
                {
                  "title": "Modern British, European and postcolonial novels",
                  "minutes": 3,
                  "points": [
                    "Conrad's Heart of Darkness (1899; book 1902) is narrated by Marlow, who recounts his journey up the Congo River to Kurtz, whose last words are “The horror! The horror!”; Forster's A Passage to India (1924) is set in Chandrapore and the Marabar Caves with Dr Aziz, Fielding and Adela Quested.",
                    "Modernists: Joyce's Ulysses (1922) follows Leopold Bloom and Stephen Dedalus through Dublin on 16 June 1904; Woolf's Mrs Dalloway (1925) follows Clarissa Dalloway and Septimus Smith through one day in 1923 London; Lawrence's Sons and Lovers (1913) sets Paul Morel in Nottinghamshire, and Lady Chatterley's Lover (1928) pairs Connie, Clifford and gamekeeper Mellors at Wragby.",
                    "Dystopia: Huxley's Brave New World (1932) is set in a future London “World State” with Bernard Marx, Lenina Crowne and John the Savage; Orwell's Animal Farm (1945) turns Manor Farm into a fable of the Russian Revolution (Napoleon, Snowball, Boxer), and Nineteen Eighty-Four (1949) sets Winston Smith and Big Brother in London, Airstrip One, Oceania; Golding's Lord of the Flies (1954) strands Ralph, Jack, Piggy and Simon on an island.",
                    "Postcolonial novels: Achebe's Things Fall Apart (1958) is set in Umuofia with Okonkwo and takes its title from Yeats's “The Second Coming”; Ngũgĩ's Weep Not, Child (1964) follows Njoroge in Kenya during the Mau Mau Emergency; Coetzee's Disgrace (1999) follows David Lurie in Cape Town and the Eastern Cape; Rushdie's Midnight's Children (1981) is narrated by Saleem Sinai, born at the midnight of India's independence on 15 August 1947 in Bombay; Roy's The God of Small Things (1997) is set in Ayemenem, Kerala, with the twins Estha and Rahel; Naipaul's A House for Mr Biswas (1961) is set in Trinidad with Mohun Biswas; Ishiguro's The Remains of the Day (1989) is narrated by the butler Stevens at Darlington Hall, Oxfordshire, in 1956."
                  ],
                  "check": {
                    "prompt": "Match each character to the novel and author: Okonkwo, Saleem Sinai, Stevens, David Lurie, Mohun Biswas, and Estha and Rahel.",
                    "answer": "Okonkwo — Things Fall Apart (Chinua Achebe); Saleem Sinai — Midnight's Children (Salman Rushdie); Stevens — The Remains of the Day (Kazuo Ishiguro); David Lurie — Disgrace (J.M. Coetzee); Mohun Biswas — A House for Mr Biswas (V.S. Naipaul); Estha and Rahel — The God of Small Things (Arundhati Roy)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Wuthering Heights is set mainly in which region?",
                  "options": [
                    "The Kent marshes",
                    "Fictional Wessex",
                    "The Yorkshire moors",
                    "Long Island"
                  ],
                  "answer": 2,
                  "explanation": "Emily Brontë's Wuthering Heights is set on the Yorkshire moors, between Wuthering Heights and Thrushcross Grange. The Kent marshes belong to Great Expectations, Wessex to Hardy's novels, and Long Island to The Great Gatsby.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which novel is set in the fictional town of Maycomb, Alabama?",
                  "options": [
                    "The Grapes of Wrath",
                    "To Kill a Mockingbird",
                    "The Sound and the Fury",
                    "The Great Gatsby"
                  ],
                  "answer": 1,
                  "explanation": "Harper Lee's To Kill a Mockingbird is narrated by Scout Finch in Maycomb, modelled on Monroeville. The Grapes of Wrath moves from Oklahoma to California; The Sound and the Fury is set in Mississippi; The Great Gatsby is set on Long Island and in New York.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Gateshead Hall, Lowood School and Thornfield Hall are settings in which novel?",
                  "options": [
                    "Wuthering Heights",
                    "Middlemarch",
                    "Pride and Prejudice",
                    "Jane Eyre"
                  ],
                  "answer": 3,
                  "explanation": "These are Jane Eyre's successive homes in Charlotte Brontë's novel; at Thornfield Hall she discovers Rochester's imprisoned wife Bertha Mason. Wuthering Heights uses Thrushcross Grange, Pride and Prejudice uses Longbourn and Pemberley, and Middlemarch is a Midlands town.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which novelist created the fictional region of Wessex?",
                  "options": [
                    "Thomas Hardy",
                    "George Eliot",
                    "Charles Dickens",
                    "D. H. Lawrence"
                  ],
                  "answer": 0,
                  "explanation": "Thomas Hardy set Tess, The Mayor of Casterbridge, Far from the Madding Crowd and Jude the Obscure in Wessex, a fictionalised Dorset and south-west England. George Eliot's Middlemarch is a Midlands town; Dickens is linked with London and Kent; Lawrence set Sons and Lovers in Nottinghamshire.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Chinua Achebe's Things Fall Apart is set mainly in which community?",
                  "options": [
                    "Ayemenem, Kerala",
                    "Umuofia, Nigeria",
                    "Maycomb, Alabama",
                    "Chandrapore, India"
                  ],
                  "answer": 1,
                  "explanation": "Things Fall Apart is set in Umuofia, a fictional Igbo village in Nigeria, in the 1890s, where Okonkwo's world is transformed by British missionaries and administrators. Ayemenem belongs to The God of Small Things, Maycomb to To Kill a Mockingbird, Chandrapore to A Passage to India.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The whaling ship Pequod is commanded by Captain Ahab in which novel?",
                  "options": [
                    "Treasure Island",
                    "The Old Man and the Sea",
                    "Moby-Dick",
                    "The Rime of the Ancient Mariner"
                  ],
                  "answer": 2,
                  "explanation": "Herman Melville's Moby-Dick (1851) is narrated by Ishmael and follows Ahab's pursuit of the white whale aboard the Pequod. Treasure Island has the Hispaniola and Long John Silver; The Old Man and the Sea has Santiago in a skiff; The Rime of the Ancient Mariner is a poem, not a novel.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Match setting to novel and author: Longbourn and Pemberley; Gateshead Hall and Thornfield Hall; Wuthering Heights and Thrushcross Grange; Dorlcote Mill; Casterbridge; Christminster.",
                  "answer": "Pride and Prejudice (Austen); Jane Eyre (Charlotte Brontë); Wuthering Heights (Emily Brontë); The Mill on the Floss (George Eliot); The Mayor of Casterbridge (Hardy); Jude the Obscure (Hardy)."
                },
                {
                  "prompt": "Match setting to novel and author: West Egg and the Valley of Ashes; Maycomb, Alabama; the Mississippi from St Petersburg, Missouri; the Congo River; Umuofia; Ayemenem, Kerala.",
                  "answer": "The Great Gatsby (Fitzgerald); To Kill a Mockingbird (Harper Lee); Adventures of Huckleberry Finn (Twain); Heart of Darkness (Conrad); Things Fall Apart (Achebe); The God of Small Things (Arundhati Roy)."
                },
                {
                  "prompt": "Give the author and a key setting: Middlemarch; A Tale of Two Cities; Moby-Dick; The Remains of the Day; Midnight's Children.",
                  "answer": "George Eliot — a fictional Midlands town; Dickens — London and revolutionary Paris; Melville — the whaling ship Pequod; Ishiguro — Darlington Hall, Oxfordshire, in 1956; Rushdie — Bombay around Indian independence in 1947."
                }
              ]
            }
          ]
        }
      ]
    }
  ]
});
  D.patterns.push(
    {
  "id": "en-pat-1",
  "subjectId": "english",
  "title": "Grammar rules and parts of speech in context",
  "ready": true,
  "howAsked": "A short sentence or stem asks you to choose the grammatically correct option, identify the role of a word or phrase, or apply a rule of articles, verbs, prepositions or clauses.",
  "trap": "Options often sound natural but break one rule—subject–verb agreement, article choice, non-finite form or clause connector. Test the rule, not familiarity."
},
    {
  "id": "en-pat-2",
  "subjectId": "english",
  "title": "Error correction, transformation, idioms and composition",
  "ready": true,
  "howAsked": "Find the erroneous part, choose the correct tense or verb form, transform voice/degree/sentence type, or identify the correct idiom or word usage.",
  "trap": "A local fix can create a second error; check the whole sentence for time markers, subject–verb agreement and meaning."
},
    {
  "id": "en-pat-3",
  "subjectId": "english",
  "title": "Authors, works, ages and movements",
  "ready": true,
  "howAsked": "Identify an author by period, a work by author, or a literary movement/term linked to a writer.",
  "trap": "Authors straddle periods and similar titles/pen names appear; check the period named in the stem before choosing the writer."
},
    {
  "id": "en-pat-4",
  "subjectId": "english",
  "title": "Quotations and speakers",
  "ready": true,
  "howAsked": "Complete a famous line or name the speaker or work from a short quotation.",
  "trap": "A line from a play is spoken by a character, not by the playwright; do not confuse the work's title with the speaker's name."
},
  );
  D.sourceLines.push(
    {
  "id": "en-src-01",
  "subjectId": "english",
  "text": "A. Parts of Speech: The Noun — The Determiner; The Gender; The Number",
  "cardIds": [
    "en-grammar-noun-01",
    "en-grammar-noun-02"
  ]
},
    {
  "id": "en-src-02",
  "subjectId": "english",
  "text": "The Pronoun",
  "cardIds": [
    "en-grammar-pronoun-01"
  ]
},
    {
  "id": "en-src-03",
  "subjectId": "english",
  "text": "The Verb: Finite (transitive, intransitive); Non-finite (participles, infinitives, gerund); Linking Verb; Phrasal Verb; Modals",
  "cardIds": [
    "en-grammar-verb-01",
    "en-grammar-verb-02",
    "en-grammar-verb-03",
    "en-grammar-verb-04"
  ]
},
    {
  "id": "en-src-04",
  "subjectId": "english",
  "text": "The Adjective",
  "cardIds": [
    "en-grammar-adjadv-01"
  ]
},
    {
  "id": "en-src-05",
  "subjectId": "english",
  "text": "The Adverb",
  "cardIds": [
    "en-grammar-adjadv-01"
  ]
},
    {
  "id": "en-src-06",
  "subjectId": "english",
  "text": "The Preposition",
  "cardIds": [
    "en-grammar-prep-01",
    "en-grammar-prep-02"
  ]
},
    {
  "id": "en-src-07",
  "subjectId": "english",
  "text": "The Conjunction",
  "cardIds": [
    "en-grammar-conj-01"
  ]
},
    {
  "id": "en-src-08",
  "subjectId": "english",
  "text": "B. Idioms & Phrases: Meanings; Kinds; Identifying",
  "cardIds": [
    "en-grammar-idiom-01"
  ]
},
    {
  "id": "en-src-09",
  "subjectId": "english",
  "text": "C. Clauses: Principal; Subordinate (Noun, Adjective, Adverbial Clause & its types)",
  "cardIds": [
    "en-grammar-clause-01",
    "en-grammar-clause-02"
  ]
},
    {
  "id": "en-src-10",
  "subjectId": "english",
  "text": "D. Corrections: Tense; Verb; Preposition; Determiner; Gender; Number; Subject-Verb Agreement",
  "cardIds": [
    "en-grammar-corr-01",
    "en-grammar-corr-02"
  ]
},
    {
  "id": "en-src-11",
  "subjectId": "english",
  "text": "E. Sentences & Transformations: Simple, Compound, Complex; Active, Passive; Positive, Comparative, Superlative",
  "cardIds": [
    "en-grammar-xform-01"
  ]
},
    {
  "id": "en-src-12",
  "subjectId": "english",
  "text": "F. Words: Meanings; Synonyms; Antonyms; Spellings; Usage as various parts of speech; Formation of new words by adding prefixes and suffixes",
  "cardIds": [
    "en-grammar-word-01"
  ]
},
    {
  "id": "en-src-13",
  "subjectId": "english",
  "text": "G. Composition: Names of parts of paragraphs/letters/applications",
  "cardIds": [
    "en-grammar-comp-01"
  ]
},
    {
  "id": "en-src-14",
  "subjectId": "english",
  "text": "PART-II: Literature — Names of writers of literary pieces from Elizabethan period to the 21st Century",
  "cardIds": [
    "en-lit-elizabethan-01",
    "en-lit-jacobean-01",
    "en-lit-metaphysical-01",
    "en-lit-romantic-01",
    "en-lit-victorian-01",
    "en-lit-modern-novel-01",
    "en-lit-modern-poetry-01",
    "en-lit-modern-drama-01",
    "en-lit-21st-01",
    "en-lit-movements-01",
    "en-lit-work-01",
    "en-lit-work-02"
  ]
},
    {
  "id": "en-src-15",
  "subjectId": "english",
  "text": "Quotations from drama/poetry of different ages",
  "cardIds": [
    "en-lit-quote-01",
    "en-lit-quote-02",
    "en-lit-quote-03"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
