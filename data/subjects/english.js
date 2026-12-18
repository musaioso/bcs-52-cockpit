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
              "why": "Determiners are a high-value English grammar area and also appear inside error-correction items; a few rules remove most option confusion quickly.",
              "learn": [
                "A/an means one among many; the means specific or already known. Use a before consonant sounds and an before vowel sounds: an hour, a university.",
                "A countable singular noun needs a determiner; uncountable nouns take no a/an: information, advice, furniture, equipment.",
                "Quantifiers: many/few for countable nouns; much/little for uncountable nouns; some in affirmatives, any in negatives and questions; each/every + singular; both + plural.",
                "Possessives: my/your/his/her/our/their + noun. Its shows possession; it's = it is/has. Whose shows possession; who's = who is/has.",
                "Fixed patterns: a number of + plural noun + plural verb; the number of + plural noun + singular verb; each of + plural noun + singular verb."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "She gave me an useful advice.",
                  "She gave me a useful advice.",
                  "She gave me some useful advice.",
                  "She gave me many useful advices."
                ],
                "answer": 2,
                "explanation": "Advice is uncountable, so it takes no a/an and has no plural advices. Some useful advice is correct. Useful begins with the consonant sound /j/, so even a countable noun would take a, not an.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Fill in: ___ hour, ___ university, and choose the correct one: much information / many information.",
                "answer": "an hour, a university; much information (information is uncountable)."
              }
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "why": "Gerund vs infinitive and participle errors are core English grammar patterns; one rule set covers both direct MCQs and correction questions.",
              "learn": [
                "A finite verb shows tense and agrees with its subject; a non-finite verb does not: to go, going, gone, written.",
                "Gerund = verb + ing used as a noun: Reading is fun; I enjoy reading. Infinitive = to + verb: I want to read.",
                "Use a gerund after prepositions and expressions such as look forward to, be used to, enjoy, avoid, mind, finish, suggest and worth. Use an infinitive after decide, hope, promise, agree, refuse, fail and manage, and after many adjectives.",
                "Participles modify nouns: a broken chair (past participle), a barking dog (present participle). The doer of the participle must be the subject of the main clause.",
                "Use the bare infinitive after modals and after make/let + object: He made me laugh; I saw her enter. In the passive, to returns: She was made to laugh."
              ],
              "example": {
                "q": "Choose the correct option: I look forward to ___ from you soon.",
                "options": [
                  "hear",
                  "hearing",
                  "heard",
                  "be heard"
                ],
                "answer": 1,
                "explanation": "In look forward to, the word to is a preposition, so it takes a gerund: hearing. The common trap is treating to as the infinitive marker and choosing hear.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Complete: She is used to ___ (work) late. He made me ___ (wait).",
                "answer": "working (to is a preposition here); wait (bare infinitive after make + object)."
              }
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "why": "Prepositions are a high-value English grammar area; time/place rules plus fixed collocations answer many items on sight.",
              "learn": [
                "Time: at a clock time, noon, night or the weekend (BrE); on a day, date or weekday; in a month, year, season or part of the day. Use for + duration, since + starting point, by + deadline, within + period.",
                "Place: at a point or small place (at the door, at school); in an enclosed area, city or country; on a surface, floor or street name.",
                "Movement: to a destination, into an enclosed space, onto a surface, towards a direction, through/across/along/over; from a source, out of a container.",
                "Fixed pairs: good at, afraid of, interested in, proud of, angry with a person / at a thing, married to, depend on, consist of, capable of, prefer X to Y, comply with.",
                "No preposition after enter, discuss, reach, resemble, marry (with a direct object), attack, order or join: discuss the matter, not discuss about the matter."
              ],
              "example": {
                "q": "She has been living in Dhaka ___ 2018 and will stay ___ the end of this year.",
                "options": [
                  "for / by",
                  "since / until",
                  "from / by",
                  "since / since"
                ],
                "answer": 1,
                "explanation": "Since marks a starting point (2018); until marks an end point. For would need a duration such as six years; by means a deadline, not a state continuing up to that time.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Fill in: He is good ___ mathematics, married ___ my cousin, and has worked here ___ 2020.",
                "answer": "at, to, since."
              }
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
              "ready": false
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
              "ready": false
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
              "why": "Clause identification is a standard BCS grammar item and a prerequisite for transformation; the connector’s function decides the label.",
              "learn": [
                "Every clause has a subject and a finite verb. A principal (independent) clause can stand alone; a subordinate clause begins with a connector and works inside the principal clause.",
                "A noun clause does the work of a noun: subject, object, complement or object of a preposition. What he said is true; I know that she is honest; Ask him where he lives.",
                "Common noun-clause connectors: that, whether/if, what, who, whoever, which, when, where, why, how, whatever, whichever.",
                "An adjective (relative) clause modifies a noun or pronoun and follows it: The book that I bought is new; The man who called is my uncle. Connectors include who, whom, whose, which, that, when, where, why.",
                "Test: replace the subordinate clause with something (noun) or check whether it describes the noun just before it (adjective). Do not call every that-clause a noun clause."
              ],
              "example": {
                "q": "In the sentence ‘The book that you lent me is lost’, the clause ‘that you lent me’ is a/an ___ clause.",
                "options": [
                  "noun",
                  "adjective",
                  "adverb",
                  "principal"
                ],
                "answer": 1,
                "explanation": "The clause describes the noun book (which book?), so it is an adjective/relative clause. It is not the object of a verb, so it is not a noun clause.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name the clause type: I know that she is honest. / The girl who sings is my sister.",
                "answer": "Noun clause (object of know); adjective/relative clause modifying girl."
              }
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
              "ready": false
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
              "why": "Tense and verb-correction items are easy points once you scan for time markers, sequence of tenses and subject–verb agreement.",
              "learn": [
                "Look for time markers: since + present perfect or present perfect continuous; ago + past simple; by + past time → past perfect; so far, already, yet, just, recently → present perfect.",
                "Sequence of tenses: a past reporting verb usually takes a past tense in the reported clause (He said that he was tired). Universal truths stay present: The teacher said that the earth moves around the sun.",
                "After It is time / It is high time, use the past subjunctive: It is high time we changed our habits. After wish, as if and as though, use the past subjunctive for an unreal present: I wish I knew his name.",
                "Fix these common strings: I have seen him yesterday → I saw him yesterday; She is studying here since 2020 → She has been studying here since 2020.",
                "Find the real subject before checking agreement: One of my friends is…; The number of students is…; A number of students are…; either/neither + or/nor agrees with the nearer subject."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "I have met him last week.",
                  "I met him last week.",
                  "I had met him last week.",
                  "I am meeting him last week."
                ],
                "answer": 1,
                "explanation": "Last week is a finished past time, so the simple past met is required. Present perfect cannot take a definite finished time; past perfect would need an earlier past reference.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Correct the verbs: She has gone to Sylhet yesterday. / It is high time we start the work.",
                "answer": "She went to Sylhet yesterday. / It is high time we started the work."
              }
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
              "why": "Agreement errors are a core correction type; finding the real subject and checking determiners and numbers fixes many sentences at once.",
              "learn": [
                "Find the real subject and ignore phrases between subject and verb: The box of pens is…; One of the boys is….",
                "Each/every/either/neither + singular verb; both/few/many + plural verb; one of + plural noun + singular verb; a number of + plural noun + plural verb; the number of + plural noun + singular verb.",
                "With either…or and neither…nor, the verb agrees with the nearer subject: Neither the teacher nor the students were present.",
                "Quantifiers: much/little + uncountable; many/few + countable; less + uncountable; fewer + countable; every + singular; all + plural or uncountable.",
                "Collective nouns take a singular verb when acting as one unit and a plural verb when members act individually; pronouns must match their antecedent in number and gender."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "One of my friends are a doctor.",
                  "One of my friends is a doctor.",
                  "One of my friend is a doctor.",
                  "One of my friends were a doctor."
                ],
                "answer": 1,
                "explanation": "The pattern is one of + plural noun + singular verb: One of my friends is a doctor. Options A and D use a wrong verb, while C uses singular friend after one of.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Correct these: The number of students are rising. / Neither the manager nor the clerks was present.",
                "answer": "The number of students is rising. / Neither the manager nor the clerks were present (the nearer subject clerks is plural)."
              }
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
            },
            {
              "id": "en-lit-jacobean-01",
              "title": "Jacobean and Restoration drama",
              "band": "P2",
              "priorityRank": 153,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-metaphysical-01",
              "title": "Metaphysical poets: Donne and Marvell",
              "band": "P2",
              "priorityRank": 154,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-romantic-01",
              "title": "Romantic poets: Wordsworth to Keats",
              "band": "P1",
              "priorityRank": 63,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-victorian-01",
              "title": "Victorian poets and novelists",
              "band": "P2",
              "priorityRank": 155,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-modern-novel-01",
              "title": "Modern novelists: Conrad, Joyce, Woolf, Orwell, Hemingway",
              "band": "P1",
              "priorityRank": 64,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-modern-poetry-01",
              "title": "Modern poets: Eliot, Yeats, Auden and Larkin",
              "band": "P2",
              "priorityRank": 156,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-modern-drama-01",
              "title": "Modern drama: Shaw, Synge, O'Neill and Osborne",
              "band": "P2",
              "priorityRank": 157,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-21st-01",
              "title": "Postcolonial and contemporary writers",
              "band": "P3",
              "priorityRank": 224,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-movements-01",
              "title": "Literary movements and terms",
              "band": "P3",
              "priorityRank": 225,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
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
              "ready": false
            },
            {
              "id": "en-lit-quote-02",
              "title": "Romantic and Victorian quotations",
              "band": "P2",
              "priorityRank": 158,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-4",
              "ready": false
            },
            {
              "id": "en-lit-quote-03",
              "title": "Modern poetry and drama quotations",
              "band": "P2",
              "priorityRank": 159,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-4",
              "ready": false
            },
            {
              "id": "en-lit-work-01",
              "title": "Play, character and author matching",
              "band": "P1",
              "priorityRank": 66,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
              "ready": false
            },
            {
              "id": "en-lit-work-02",
              "title": "Novel, author and setting matching",
              "band": "P2",
              "priorityRank": 160,
              "minutes": 15,
              "strengthTags": [],
              "patternId": "en-pat-3",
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
  "ready": false
},
    {
  "id": "en-pat-4",
  "subjectId": "english",
  "title": "Quotations and speakers",
  "ready": false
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
