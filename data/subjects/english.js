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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
              "ready": false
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
    {"id": "en-pat-1", "subjectId": "english", "title": "Grammar rules and parts of speech in context", "ready": false},
    {"id": "en-pat-2", "subjectId": "english", "title": "Error correction, transformation, idioms and composition", "ready": false},
    {"id": "en-pat-3", "subjectId": "english", "title": "Authors, works, ages and movements", "ready": false},
    {"id": "en-pat-4", "subjectId": "english", "title": "Quotations and speakers", "ready": false},
  );
  D.sourceLines.push(
    {"id": "en-src-01", "subjectId": "english", "text": "A. Parts of Speech: The Noun — The Determiner; The Gender; The Number", "cardIds": ["en-grammar-noun-01", "en-grammar-noun-02"]},
    {"id": "en-src-02", "subjectId": "english", "text": "The Pronoun", "cardIds": ["en-grammar-pronoun-01"]},
    {"id": "en-src-03", "subjectId": "english", "text": "The Verb: Finite (transitive, intransitive); Non-finite (participles, infinitives, gerund); Linking Verb; Phrasal Verb; Modals", "cardIds": ["en-grammar-verb-01", "en-grammar-verb-02", "en-grammar-verb-03", "en-grammar-verb-04"]},
    {"id": "en-src-04", "subjectId": "english", "text": "The Adjective", "cardIds": ["en-grammar-adjadv-01"]},
    {"id": "en-src-05", "subjectId": "english", "text": "The Adverb", "cardIds": ["en-grammar-adjadv-01"]},
    {"id": "en-src-06", "subjectId": "english", "text": "The Preposition", "cardIds": ["en-grammar-prep-01", "en-grammar-prep-02"]},
    {"id": "en-src-07", "subjectId": "english", "text": "The Conjunction", "cardIds": ["en-grammar-conj-01"]},
    {"id": "en-src-08", "subjectId": "english", "text": "B. Idioms & Phrases: Meanings; Kinds; Identifying", "cardIds": ["en-grammar-idiom-01"]},
    {"id": "en-src-09", "subjectId": "english", "text": "C. Clauses: Principal; Subordinate (Noun, Adjective, Adverbial Clause & its types)", "cardIds": ["en-grammar-clause-01", "en-grammar-clause-02"]},
    {"id": "en-src-10", "subjectId": "english", "text": "D. Corrections: Tense; Verb; Preposition; Determiner; Gender; Number; Subject-Verb Agreement", "cardIds": ["en-grammar-corr-01", "en-grammar-corr-02"]},
    {"id": "en-src-11", "subjectId": "english", "text": "E. Sentences & Transformations: Simple, Compound, Complex; Active, Passive; Positive, Comparative, Superlative", "cardIds": ["en-grammar-xform-01"]},
    {"id": "en-src-12", "subjectId": "english", "text": "F. Words: Meanings; Synonyms; Antonyms; Spellings; Usage as various parts of speech; Formation of new words by adding prefixes and suffixes", "cardIds": ["en-grammar-word-01"]},
    {"id": "en-src-13", "subjectId": "english", "text": "G. Composition: Names of parts of paragraphs/letters/applications", "cardIds": ["en-grammar-comp-01"]},
    {"id": "en-src-14", "subjectId": "english", "text": "PART-II: Literature — Names of writers of literary pieces from Elizabethan period to the 21st Century", "cardIds": ["en-lit-elizabethan-01", "en-lit-jacobean-01", "en-lit-metaphysical-01", "en-lit-romantic-01", "en-lit-victorian-01", "en-lit-modern-novel-01", "en-lit-modern-poetry-01", "en-lit-modern-drama-01", "en-lit-21st-01", "en-lit-movements-01", "en-lit-work-01", "en-lit-work-02"]},
    {"id": "en-src-15", "subjectId": "english", "text": "Quotations from drama/poetry of different ages", "cardIds": ["en-lit-quote-01", "en-lit-quote-02", "en-lit-quote-03"]},
  );
})(typeof window !== 'undefined' ? window : globalThis);
