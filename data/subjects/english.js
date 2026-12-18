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
              "ready": true,
              "why": "Noun gender, number and countability rules recur in correction and fill-in items; one clean rule set separates most singular/plural traps.",
              "learn": [
                "Gender: masculine (man, lion, hero), feminine (woman, lioness, heroine), common (child, teacher, friend—either sex), neuter (table, book—no sex). Some feminines use a different word: nephew/niece, dog/bitch, cock/hen, bull/cow, horse/mare, monk/nun.",
                "Regular plurals: add -s; -es after s, x, z, ch, sh and most -o (bus/buses, box/boxes, watch/watches, hero/heroes); consonant + y → -ies (city/cities); -f/-fe → -ves (leaf/leaves, knife/knives).",
                "Irregular plurals: man/men, woman/women, child/children, tooth/teeth, foot/feet, mouse/mice, goose/geese, ox/oxen, louse/lice; same form in singular and plural: sheep, deer, species, series, aircraft, offspring, means, headquarters.",
                "Foreign and tricky plurals: analysis/analyses, crisis/crises, criterion/criteria, phenomenon/phenomena, datum/data, medium/media, index/indices (or indexes), radius/radii, alumnus/alumni; compound nouns pluralise the chief word: mothers-in-law, passers-by, commanders-in-chief.",
                "Countable nouns have singular and plural forms and take a/an or many/few; uncountable nouns have no plural and take much/little (advice, information, furniture, luggage, equipment, news, scenery, work). Some change meaning in the plural: paper/papers, water/waters, hair/hairs, work/works, room/rooms."
              ],
              "example": {
                "q": "Choose the correct plural form: 'mother-in-law'.",
                "options": [
                  "mother-in-laws",
                  "mothers-in-law",
                  "mother-in-lawes",
                  "mothers-in-laws"
                ],
                "answer": 1,
                "explanation": "In a compound noun the chief word takes the plural, so mother becomes mothers and the rest stays unchanged: mothers-in-law. The same pattern gives passers-by and commanders-in-chief.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name the four genders with examples; give plurals of child, tooth, analysis, sheep and mother-in-law; state the countable/uncountable rule with two examples.",
                "answer": "Masculine, feminine, common, neuter; children, teeth, analyses, sheep, mothers-in-law; countable takes a/an and many/few, uncountable takes much/little and no plural (advice, furniture)."
              }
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
              "why": "Pronoun case, agreement and who/whom decisions are staple correction items; they also tighten sentence reference and concise style.",
              "learn": [
                "A pronoun replaces a noun and agrees with its antecedent in number, person and gender. Keep reference clear: 'When Rina met Maya, she...' is ambiguous.",
                "Subject pronouns: I, we, you, he, she, it, they, who. Object pronouns: me, us, you, him, her, it, them, whom—used as objects and after prepositions.",
                "Possessives: my, our, your, his, her, its, their + noun; mine, ours, yours, his, hers, its, theirs stand alone. Reflexives (-self/-selves) point back to the subject: 'He hurt himself.'",
                "Who = subject; whom = object or after prepositions: 'Who called?' / 'Whom did you call?' / 'To whom did you speak?' Whose = possessive; which = things; that = persons or things in defining clauses.",
                "Each, either, neither, everyone, someone, no one are singular: 'Each of the girls has her book.' In 'one of the boys who...', who is plural; in 'the only one who...', it is singular."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "Between you and I, the plan is risky.",
                  "He and I are going to the library.",
                  "The teacher gave the book to she.",
                  "Whom is coming tomorrow?"
                ],
                "answer": 1,
                "explanation": "'He and I' is the compound subject, so the subject pronoun I is correct. After the preposition between we need me; after to we need her; the subject of is coming needs who. Whom is for objects.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "List subject, object and possessive pronouns; explain who vs whom; give one reflexive and one agreement example.",
                "answer": "Subject—I, we, you, he, she, it, they, who; object—me, us, you, him, her, it, them, whom; possessive—my/mine, our/ours, your/yours, his, her/hers, its, their/theirs; who = subject, whom = object; He hurt himself; Each of the girls has her book."
              }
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
              "why": "Recognising finite and transitive–intransitive use prevents passive-voice and lie/lay errors in correction and transformation questions.",
              "learn": [
                "A finite verb shows tense, person, number and mood and agrees with its subject: 'She writes.' Non-finite forms are infinitives (to write), gerunds (writing) and participles (written/writing); they are not the main verb.",
                "A transitive verb takes a direct object and can usually form a passive: 'She wrote a letter' → 'A letter was written by her.' An intransitive verb takes no direct object and normally has no passive: 'He sleeps.'",
                "Many verbs can be both: 'The bell rang' / 'She rang the bell'; 'He runs fast' / 'He runs a shop'; 'She grows roses' / 'The child grows quickly.'",
                "Object patterns: monotransitive (one object); ditransitive (indirect + direct: 'She gave me a book'); complex transitive (object + complement: 'They elected him captain').",
                "Pairs: lie–lay–lain (recline) vs lay–laid–laid (put); rise–rose–risen (go up) vs raise–raised–raised (lift); sit vs set; fall–fell–fallen vs fell–felled–felled."
              ],
              "example": {
                "q": "Choose the sentence in which the verb is used transitively.",
                "options": [
                  "The baby slept peacefully.",
                  "She laid the book on the table.",
                  "He fell down on the road.",
                  "The sun rose at six."
                ],
                "answer": 1,
                "explanation": "'Laid' comes from the transitive verb lay–laid–laid and takes the direct object 'the book'. Slept, fell and rose are intransitive verbs with no direct object.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define finite and non-finite verbs; distinguish transitive and intransitive with one verb used both ways; give forms of lie/lay and rise/raise.",
                "answer": "Finite shows tense/person and agrees with subject; non-finite = infinitive, gerund, participle; transitive takes an object and can be passive, intransitive does not; bell rang/rang the bell; lie–lay–lain vs lay–laid–laid; rise–rose–risen vs raise–raised–raised."
              }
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
              "ready": true,
              "why": "Linking verbs and phrasal verbs are common in error correction; knowing complement type and particle placement fixes both quickly.",
              "learn": [
                "A linking (copular) verb joins the subject to a complement describing or renaming it: be, become, seem, appear, remain, look, feel, smell, taste, sound. The complement is an adjective or noun, not an adverb: 'The soup smells good.'",
                "Compare: 'She looked at the painting' (action + object) / 'She looked happy' (linking + adjective); 'He tasted the soup' (action) / 'The soup tastes salty' (linking).",
                "A phrasal verb is verb + particle with a new meaning: give up = quit, look after = care for, put off = postpone, break down = stop working, carry out = perform.",
                "Separable phrasal verbs put a pronoun object between verb and particle: 'turn off the light' / 'turn it off' (not 'turn off it').",
                "Inseparable phrasal verbs keep the particle next to the verb: 'look after the child' / 'look after him', 'call on the manager', 'put up with the noise'."
              ],
              "example": {
                "q": "Which sentence uses the phrasal verb correctly?",
                "options": [
                  "She looks after her grandmother.",
                  "She looks her grandmother after.",
                  "She looks after to her grandmother.",
                  "She looks after of her grandmother."
                ],
                "answer": 0,
                "explanation": "'Look after' is inseparable: the object comes after the particle, so 'looks after her grandmother' is correct. The other options split the phrasal verb or add an unnecessary preposition.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Explain linking verbs with an adjective complement; distinguish look as an action and linking verb; give three separable and three inseparable phrasal verbs with sentences.",
                "answer": "Linking verb + adjective describes subject (soup smells good); action look needs at + object, linking look takes adjective (looks happy); separable—turn it off, put the book down, give it up; inseparable—look after him, call on her, put up with noise."
              }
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
              "why": "Modals carry permission, obligation and deduction; mastering their form rules and must/mustn't/needn't contrasts answers many grammar items.",
              "learn": [
                "Modals (can, could, may, might, shall, should, will, would, must) never take -s, never follow to (except ought to) and take a bare infinitive: 'She can swim.' Never use two modals together.",
                "Past deduction: modal + have + past participle—'She must have missed the bus' (certainty), 'He might have forgotten' (possibility), 'You should have told me' (unfulfilled duty).",
                "Obligation: must = speaker's strong obligation; have to = external rule; should/ought to = advice. Prohibition = mustn't/can't; no obligation = needn't/don't have to. 'You mustn't smoke' ≠ 'You don't have to smoke.'",
                "Deduction: must be = certainty; can't be = impossibility; may/might/could be = possibility. Past: must have been / can't have been / may have been; expectation: should be.",
                "Permission/requests: can/may (may formal); could/would for polite requests; shall I/we...? for suggestions. Ability: can (present), could (past), be able to elsewhere. Habit: will/would."
              ],
              "example": {
                "q": "She hasn't eaten since morning; she ___ be very hungry.",
                "options": [
                  "must",
                  "mustn't",
                  "needn't",
                  "shouldn't"
                ],
                "answer": 0,
                "explanation": "'Must be' expresses strong logical certainty from the evidence. 'Mustn't' is prohibition, 'needn't' is absence of obligation, and 'shouldn't' gives advice, so none fits the deduction.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State three form rules for modals; distinguish must, have to, mustn't and needn't; give past-deduction examples with must/might/should + have + V3.",
                "answer": "No -s, no to before bare infinitive, no two modals; must = speaker's strong obligation/certainty, have to = external obligation, mustn't = prohibition, needn't = no obligation; must have missed, might have forgotten, should have told."
              }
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
              "why": "Adjective-adverb choice, adjective order and comparison are regular error-correction targets; a few rules settle most options quickly.",
              "learn": [
                "An adjective describes a noun or pronoun; an adverb modifies a verb, adjective or another adverb. After linking verbs (be, seem, feel, look, taste, smell, sound), use an adjective: She looks calm; The soup tastes good.",
                "Adjective order before a noun follows opinion, size, age, shape, colour, origin, material, purpose: a lovely small old round brown French wooden dining table.",
                "Short adjectives take -er/-est (tall, taller, tallest); longer ones take more/most (careful, more careful, most careful). Use than after a comparative and the before a superlative; avoid double forms such as more better.",
                "Irregular forms: good/well/better/best, bad/badly/worse/worst, little/less/least, far/farther or further/farthest or furthest; as ... as shows equality.",
                "Frequency adverbs go mid-position (She often comes late; He is never absent); manner adverbs usually follow the verb or object (She spoke softly); enough follows an adjective or adverb, and too comes before it."
              ],
              "example": {
                "q": "Choose the natural order of adjectives for the blank: a ____ table.",
                "options": [
                  "old small brown round wooden",
                  "round small old wooden brown",
                  "wooden small old round brown",
                  "small old round brown wooden"
                ],
                "answer": 3,
                "explanation": "The usual order is opinion, size, age, shape, colour, origin, material, purpose; here size (small), age (old), shape (round), colour (brown) and material (wooden) give 'small old round brown wooden table'. The other options scramble that sequence.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Write the usual order of adjectives before a noun; correct: She sings more better than her sister. / He is never late. / The soup tastes well.",
                "answer": "Opinion–size–age–shape–colour–origin–material–purpose; She sings better than her sister; He is never late (correct); The soup tastes good."
              }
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
              "ready": true,
              "why": "Prepositional collocations decide correction and fill-in questions; fixed pairs plus gerund rules remove most wrong options.",
              "learn": [
                "A preposition takes a noun, pronoun or gerund, never a bare infinitive: good at swimming, interested in learning, look forward to seeing you. In 'look forward to', to is a preposition.",
                "Fixed pairs: interested in, good/bad at, afraid of, fond of, proud of, capable of, different from/to, similar to, married to, responsible for, famous for.",
                "Verb + preposition: depend on, rely on, insist on, congratulate someone on, apologize to someone for, accuse someone of, prefer X to Y; agree with a person, agree to a plan.",
                "Avoid wrong prepositions: discuss the matter, enter the room (enter into an agreement), reach home, attend the meeting, reply to a letter, listen to music, wait for someone.",
                "Time/place: at night/noon, in the morning, on Monday, on foot, by bus, at home, at/on time; since + point of time, for + duration, by + deadline, during + noun, while + clause."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "She is married with a doctor.",
                  "She is married to a doctor.",
                  "She married with a doctor.",
                  "She is married at a doctor."
                ],
                "answer": 1,
                "explanation": "The state 'married' takes the preposition to: married to a doctor. The verb 'marry' takes a direct object without a preposition ('She married a doctor'), so with and at are wrong here.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Give five adjective/verb + preposition collocations; explain preposition + gerund; correct discuss about, enter into, reach at and married with.",
                "answer": "interested in, good at, afraid of, depend on, congratulate on; preposition + V-ing (good at swimming); discuss the matter, enter the room/enter into an agreement, reach home, married to."
              }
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
              "why": "Conjunctions control clause linkage, parallelism and subject–verb agreement; paired conjunctions are a standard error-correction trap.",
              "learn": [
                "Coordinating conjunctions (for, and, nor, but, or, yet, so) join equal elements or two independent clauses: 'He was tired, but he continued.' Subordinating conjunctions (because, although, if, unless, when, while, until, after, before, as, so that) attach a dependent clause.",
                "Correlative pairs: both...and, either...or, neither...nor, not only...but also, whether...or, no sooner...than, hardly...when, such...that, so...that, as...as. Keep parallel form after each half.",
                "Agreement: with either...or and neither...nor, the verb agrees with the nearer subject—'Neither the teacher nor the students were present.' Both...and takes a plural verb.",
                "Do not double conjunctions: although...but, because...so and unless...not are wrong. Say 'Although he was tired, he continued', 'Because he was tired, he stopped', 'Unless you hurry, you will miss it.'",
                "Purpose/result/comparison: so that + may/might/can; so + adjective + that / such + noun + that; lest + should (never 'lest...not'); than after comparative, as...as in positive degree."
              ],
              "example": {
                "q": "Choose the correct sentence.",
                "options": [
                  "Although he was tired, but he continued.",
                  "He was tired, but he continued.",
                  "Because he was tired, so he stopped.",
                  "Unless you do not hurry, you will miss it."
                ],
                "answer": 1,
                "explanation": "'But' already joins the two clauses, so the sentence is correct. 'Although...but' and 'because...so' double the conjunction, and 'unless' already means 'if not', so 'unless...not' is wrong.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Classify conjunctions with examples; list five correlative pairs; state either/or agreement; correct although...but, because...so and lest...not.",
                "answer": "Coordinating join equal parts (and, but, or, so); subordinating attach dependent clauses (because, although, if, when); both...and, either...or, neither...nor, not only...but also, no sooner...than; verb agrees with nearer subject; drop but/so/not after although/because/unless/lest."
              }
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
              "ready": true,
              "why": "Adverbial clauses label time, cause, condition, purpose, result, concession and manner; naming the relation quickly eliminates wrong conjunctions.",
              "learn": [
                "A clause has a subject and a finite verb. An adverbial clause modifies a verb, adjective or adverb in the main clause and begins with a subordinating conjunction.",
                "Time: when, while, before, after, until, as soon as, since, whenever ('When the bell rang, the students left'). Place: where, wherever. Reason: because, since, as, now that.",
                "Purpose: so that, in order that, lest + should ('Study regularly so that you may pass'). Result: so + adjective + that, such + noun + that. Condition: if, unless, provided that, as long as, in case.",
                "Concession: although, though, even though, while, whereas ('Although it was cold, he went out'). Manner/comparison: as, as if/as though, than, as...as ('He speaks as if he knew everything').",
                "Tense rule: use present, not will, in future time and condition clauses: 'When he comes, we will start.' Do not add but after although or not after unless."
              ],
              "example": {
                "q": "Which sentence contains an adverbial clause of concession?",
                "options": [
                  "Although he worked hard, he failed.",
                  "He worked hard so that he could pass.",
                  "As soon as he came, we left.",
                  "If he comes, call me."
                ],
                "answer": 0,
                "explanation": "'Although he worked hard' concedes or contrasts with the main clause 'he failed'. So that marks purpose, as soon as marks time, and if marks condition.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define an adverbial clause; list six types with conjunctions; give examples of time, condition, purpose, result and concession; state the tense rule after when/if.",
                "answer": "Dependent clause modifying verb/adjective/adverb; time—when, while; place—where; reason—because; purpose—so that/lest; result—so...that; condition—if/unless; concession—although; manner—as/as if; use present not will after when/if."
              }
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
              "ready": true,
              "why": "Transformation questions test sentence type, voice and degree under time pressure; fixed patterns make each conversion mechanical and checkable.",
              "learn": [
                "Simple = one finite clause; compound = two independent clauses joined by and/but/or/so; complex = main clause + subordinate clause. 'He worked hard and passed' ↔ 'Because he worked hard, he passed' ↔ 'Working hard, he passed.'",
                "Active → passive: object becomes subject, use be + past participle, keep tense, add by + agent if useful. 'They are building a bridge' → 'A bridge is being built'; 'They must obey the rules' → 'The rules must be obeyed.'",
                "Special passives: imperative 'Open the door' → 'Let the door be opened'; request 'Please help me' → 'You are requested to help me.'",
                "Degree: 'No other boy is as tall as Rafi' → 'Rafi is taller than any other boy' → 'Rafi is the tallest boy in the class.' With 'very few': 'This is older than most other cities' → 'This is one of the oldest cities.'"
              ],
              "example": {
                "q": "Choose the correct passive form of 'They are building a new bridge.'",
                "options": [
                  "A new bridge is built by them.",
                  "A new bridge is being built by them.",
                  "A new bridge was being built by them.",
                  "A new bridge is being build by them."
                ],
                "answer": 1,
                "explanation": "Present continuous active becomes is/are being + past participle: 'A new bridge is being built.' Option A is simple present passive, C is past continuous, and D uses the bare verb build instead of built.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Convert one sentence into simple, compound and complex; state active-to-passive steps with a modal and an imperative example; transform 'No other boy is as tall as Rafi' into comparative and superlative.",
                "answer": "He worked hard and passed / Because he worked hard, he passed / Working hard, he passed; object → subject + be + V3, modal must be obeyed, imperative let the door be opened; Rafi is taller than any other boy / Rafi is the tallest boy."
              }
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
              "why": "Idioms and phrasal expressions are meaning-in-context items; grouping them by particle and checking the sentence role beats word-by-word guessing.",
              "learn": [
                "An idiom is a fixed group of words with a figurative meaning beyond its literal words: 'to turn a deaf ear' = refuse to listen. A phrase acts as one grammatical unit.",
                "Particle changes meaning: look after = care for; look for = search; look forward to = await; put off = postpone; put up with = tolerate; give up = quit.",
                "More pairs: break out = begin suddenly; break down = stop working; come across = find by chance; get over = recover; take after = resemble.",
                "In context: 'make up one's mind' = decide; 'make out' = understand; 'turn down' = reject; 'turn up' = arrive/appear.",
                "Kinds: phrasal verbs (give up), prepositional idioms (in spite of), binomials (safe and sound), similes (as brave as a lion) and proverbs."
              ],
              "example": {
                "q": "Choose the meaning of the idiom 'to turn a deaf ear'.",
                "options": [
                  "to listen carefully",
                  "to refuse to listen",
                  "to speak loudly",
                  "to lose hearing"
                ],
                "answer": 1,
                "explanation": "'To turn a deaf ear' is figurative: it means to refuse to listen or pay no attention. The literal wording about hearing is the trap, not the idiomatic meaning.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define idiom and phrase; name the kinds; give meanings of look after/into/for/forward to, put off/up with, break out/down, turn down/up and turn a deaf ear.",
                "answer": "Idiom = fixed figurative expression, phrase = words acting as one unit; phrasal verbs, prepositional idioms, binomials, similes, proverbs; care/investigate/search/await; postpone/tolerate; begin suddenly/stop working; reject/arrive; refuse to listen."
              }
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
              "why": "Synonyms, antonyms, spelling rules and word formation appear in vocabulary and error-correction items; context and affixes narrow the choices.",
              "learn": [
                "Use context before choosing a synonym: words share a broad meaning but differ in tone and collocation. Replace the word in the sentence and test whether it sounds natural.",
                "Common prefixes: un- (unfair), in- (invisible), im- before b/m/p (impossible), il- before l (illegal), ir- before r (irregular), dis- (disagree), mis- (misunderstand), re- (rewrite), anti- (anti-war).",
                "Suffixes change word class: -ment/-tion/-ness/-ity form nouns; -ful/-less/-ous/-ive/-able form adjectives (careful, famous, active); -ly usually forms adverbs, but friendly and lonely are adjectives.",
                "Spelling: i before e except after c for long e (receive, ceiling; seize, weird). Double a final consonant when the last syllable is stressed before a vowel suffix: begin → beginning, refer → referred; compare offer → offered.",
                "Confusable pairs: affect (verb, influence) / effect (noun, result); principal (head, main) / principle (rule); stationary (still) / stationery (writing material); advice (noun) / advise (verb); complement (complete) / compliment (praise)."
              ],
              "example": {
                "q": "The new policy will ____ the way we work.",
                "options": [
                  "effect",
                  "affect",
                  "affective",
                  "effective"
                ],
                "answer": 1,
                "explanation": "Affect is the verb meaning 'influence', so 'will affect the way we work' is correct. Effect is usually a noun meaning 'result'; affective is an adjective about emotion, and effective is an adjective meaning 'successful'.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Choose the correct word: affect/effect, principal/principle, stationary/stationery; spell the -ing form of begin and refer; give the noun form of decide and the adjective form of care.",
                "answer": "affect (verb), principal (head/main), stationery (writing material); beginning, referring; decision, careful/careless."
              }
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
              "why": "Paragraph unity, formal letter and application format are fixed-mark composition items; a clear structure avoids the common errors that options test.",
              "learn": [
                "A good paragraph has one controlling idea: a topic sentence states it, supporting sentences give reasons or details, and a concluding sentence rounds it off.",
                "Unity and coherence: remove an irrelevant sentence, arrange sentences logically, and link them with transitions such as however, moreover, therefore and for example instead of repeating the same idea.",
                "A formal letter or job application uses: sender's address, date, receiver's designation and address, salutation (Dear Sir/Madam), subject line, short body paragraphs, closing (Yours faithfully/sincerely) and signature with name.",
                "Use formal, impersonal language in official letters: state the purpose first, give relevant facts in the middle, and end with a polite request. Avoid slang, contractions and unnecessary complaints.",
                "Composition traps: a sentence that merely repeats the topic, an abrupt jump between ideas, two unrelated topics in one paragraph, and informal expressions in a formal application. Check the required tone and format first."
              ],
              "example": {
                "q": "Which sentence is the best topic sentence for a paragraph about the benefits of morning exercise?",
                "options": [
                  "Some people prefer to exercise in the evening.",
                  "Morning exercise has several benefits for students.",
                  "Yesterday I bought a new pair of shoes.",
                  "Exercise can be done in a park or indoors."
                ],
                "answer": 1,
                "explanation": "A topic sentence states the paragraph's controlling idea; 'Morning exercise has several benefits for students' does so clearly and can be supported by reasons. The other sentences are a preference, a personal detail and a general fact that do not set up 'several benefits'.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name the three parts of a paragraph, list the parts of a formal application in order, and describe two common composition errors.",
                "answer": "Topic sentence, supporting sentences, concluding sentence; sender's address, date, receiver's designation and address, salutation, subject, body, closing, signature with name; errors—irrelevant sentence breaking unity and informal tone or two unrelated topics in one paragraph."
              }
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
              "why": "Elizabethan drama links period, playwright, play and convention; Shakespeare questions ask genre, character, theatre or sonnet form.",
              "learn": [
                "Elizabethan drama flourished under Elizabeth I (1558–1603): Shakespeare (1564–1616), Marlowe (1564–1593), Ben Jonson (1572–1637), Kyd and Webster.",
                "Shakespeare's plays fall into histories (Henry V), comedies (Twelfth Night), tragedies (Hamlet, Othello, King Lear, Macbeth) and late romances (The Tempest, The Winter's Tale).",
                "He wrote about 37 plays, 154 sonnets and two narrative poems, Venus and Adonis and The Rape of Lucrece. The Globe Theatre opened in 1599; the Lord Chamberlain's Men became the King's Men in 1603.",
                "Marlowe wrote Tamburlaine and Doctor Faustus; Jonson wrote Volpone and The Alchemist. Elizabethan stages were open-air and thrust; boys played female roles; blank verse was the main medium.",
                "The Shakespearean sonnet has 14 lines, three quatrains and a couplet: ABAB CDCD EFEF GG. The Italian/Petrarchan sonnet has an octave and sestet: ABBAABBA CDECDE."
              ],
              "example": {
                "q": "Which is the rhyme scheme of a Shakespearean sonnet?",
                "options": [
                  "ABAB CDCD EFEF GG",
                  "ABBA ABBA CDE CDE",
                  "AABB CCDD EEFF GG",
                  "ABAB BCBC CDCD EE"
                ],
                "answer": 0,
                "explanation": "The Shakespearean sonnet has three quatrains and a final couplet, giving ABAB CDCD EFEF GG. ABBA ABBA CDE CDE is the Petrarchan pattern; the other options are not standard sonnet schemes.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name Shakespeare's four play groups with examples, two Elizabethan theatre facts, and the rhyme schemes of the English and Italian sonnet.",
                "answer": "Histories—Henry V; comedies—Twelfth Night; tragedies—Hamlet; romances—The Tempest. Globe opened 1599; boys played female roles; blank verse. English sonnet ABAB CDCD EFEF GG; Italian ABBAABBA CDECDE."
              }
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
              "why": "Jacobean revenge tragedy and Restoration comedy are distinct dramatic periods; matching playwright, play and convention is a reliable scoring area.",
              "learn": [
                "Jacobean drama flourished under James I (1603–1625). It is darker than Elizabethan drama, with revenge plots, court corruption, violence and moral decay; public theatres remained popular.",
                "Key Jacobean tragedians: John Webster (The White Devil, The Duchess of Malfi), Thomas Middleton (The Changeling), John Ford ('Tis Pity She's a Whore) and John Marston (The Malcontent).",
                "Ben Jonson dominated Jacobean comedy with Volpone (1606), The Alchemist (1610) and Bartholomew Fair (1614). Beaumont and Fletcher wrote The Knight of the Burning Pestle.",
                "Restoration drama began after Charles II returned in 1660 and reopened the theatres. Patent theatres served London; women appeared on the English professional stage for the first time, and heroic tragedy used rhyming couplets.",
                "Restoration comedy of manners is witty, urban and sexual: Congreve (The Way of the World), Wycherley (The Country Wife), Etherege (The Man of Mode), Vanbrugh (The Relapse) and Aphra Behn (The Rover). Dryden wrote heroic plays."
              ],
              "example": {
                "q": "Which play is a Restoration comedy of manners?",
                "options": [
                  "The Duchess of Malfi",
                  "Volpone",
                  "The Way of the World",
                  "The Spanish Tragedy"
                ],
                "answer": 2,
                "explanation": "Congreve's The Way of the World (1700) is a Restoration comedy of manners. The Duchess of Malfi is Webster's Jacobean tragedy, Volpone is Jonson's Jacobean comedy and The Spanish Tragedy is Kyd's Elizabethan revenge tragedy.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name two Jacobean tragedies with authors, two Jonson comedies, and three Restoration comedies of manners with authors; give two features of Restoration theatre.",
                "answer": "Webster—The Duchess of Malfi, The White Devil; Middleton—The Changeling; Jonson—Volpone, The Alchemist; Congreve—The Way of the World, Wycherley—The Country Wife, Behn—The Rover; theatres reopened 1660, actresses on stage, heroic rhyming plays, witty urban comedy."
              }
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
              "why": "Metaphysical conceits and the poems of Donne and Marvell are precise author-work matching items; knowing the image and its poem settles the choice.",
              "learn": [
                "Metaphysical poetry labels 17th-century poets such as John Donne, George Herbert, Andrew Marvell, Henry Vaughan and Richard Crashaw; Samuel Johnson popularised the term in Lives of the Poets (1779–81).",
                "Its marks are the metaphysical conceit (an extended, surprising comparison), dramatic openings, argumentative structure, intellect mixed with emotion, paradox and imagery from science, geography, religion and daily life.",
                "John Donne (1572–1631): Songs and Sonnets contains 'The Sun Rising', 'The Flea' and 'A Valediction: Forbidding Mourning'; Holy Sonnets include 'Death Be Not Proud'. He became Dean of St Paul's in 1621.",
                "In 'A Valediction: Forbidding Mourning', two lovers' souls are compared to the legs of a drafting compass; 'The Flea' turns a flea bite into an argument for intimacy—classic conceits, not mere decoration.",
                "Andrew Marvell (1621–1678) wrote 'To His Coy Mistress' (carpe diem: 'Had we but world enough, and time'), 'The Garden' and 'An Horatian Ode upon Cromwell's Return from Ireland'."
              ],
              "example": {
                "q": "Which poem uses a drafting compass as a conceit for two lovers?",
                "options": [
                  "A Valediction: Forbidding Mourning",
                  "To His Coy Mistress",
                  "The Flea",
                  "The Garden"
                ],
                "answer": 0,
                "explanation": "Donne's 'A Valediction: Forbidding Mourning' compares the lovers' souls to the two legs of a compass. 'To His Coy Mistress' is Marvell's carpe diem poem, 'The Flea' is Donne's seduction poem and 'The Garden' is Marvell's meditation.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define metaphysical conceit; name two poems each by Donne and Marvell; identify the compass conceit and the term 'carpe diem' poem.",
                "answer": "An extended surprising comparison linking unlike ideas; Donne—The Flea, A Valediction: Forbidding Mourning (compass conceit), Holy Sonnets; Marvell—To His Coy Mistress (carpe diem), The Garden; Johnson popularised the label 'metaphysical'."
              }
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
              "why": "Romantic poets and their manifestos are core author-work matching; Lyrical Ballads and the second-generation poets anchor identification questions.",
              "learn": [
                "Romanticism valued imagination, emotion, nature, the individual and the sublime over neoclassical reason. Lyrical Ballads (1798) by Wordsworth and Coleridge is a landmark volume shaped by the French Revolution.",
                "First generation: Wordsworth (1770–1850; The Prelude, Tintern Abbey, Lucy Poems; Poet Laureate 1843) and Coleridge (1772–1834; The Rime of the Ancient Mariner, Kubla Khan, Biographia Literaria).",
                "Second generation: Byron (1788–1824; Don Juan, Childe Harold's Pilgrimage), Shelley (1792–1822; Ode to the West Wind, To a Skylark, Ozymandias) and Keats (1795–1821; Ode to a Nightingale, Ode on a Grecian Urn, To Autumn, La Belle Dame sans Merci).",
                "William Blake (Songs of Innocence, Songs of Experience) is often linked with the Romantic impulse; Mary Shelley's Frankenstein (1818) belongs to the Gothic-Romantic moment.",
                "Key terms: Wordsworth's plain language and poetry of common life; Coleridge's willing suspension of disbelief; Keats's negative capability; the Byronic hero and the sublime."
              ],
              "example": {
                "q": "Whose collaboration produced Lyrical Ballads in 1798?",
                "options": [
                  "Wordsworth and Coleridge",
                  "Wordsworth and Keats",
                  "Byron and Shelley",
                  "Blake and Burns"
                ],
                "answer": 0,
                "explanation": "Wordsworth and Coleridge published Lyrical Ballads in 1798, including The Rime of the Ancient Mariner and Tintern Abbey. Keats, Byron and Shelley belong to the later Romantic generation.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "State four Romantic features; name a major work of Wordsworth, Coleridge, Byron, Shelley and Keats; define negative capability and willing suspension of disbelief.",
                "answer": "Imagination, emotion, nature, individual, sublime; Wordsworth—The Prelude; Coleridge—Ancient Mariner; Byron—Don Juan; Shelley—Ode to the West Wind; Keats—Ode to a Nightingale; negative capability = accepting uncertainties; suspension of disbelief = accepting the fictional premise."
              }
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
              "why": "Victorian poets, novelists and signature works are standard author-work matching; period labels and genre quickly eliminate distractors.",
              "learn": [
                "The Victorian period (1837–1901) covers Victoria's reign, industrial growth, empire and reform. Tennyson was Poet Laureate from 1850; In Memoriam A.H.H. mourns Arthur Henry Hallam.",
                "Victorian poets: Robert Browning perfected the dramatic monologue in 'My Last Duchess' and 'Porphyria's Lover'; Elizabeth Barrett Browning wrote Sonnets from the Portuguese and Aurora Leigh; Matthew Arnold wrote 'Dover Beach'.",
                "Other poets: Christina Rossetti (Goblin Market), Gerard Manley Hopkins (sprung rhythm; 'The Windhover'), Thomas Hardy, and Pre-Raphaelites Rossetti and Swinburne.",
                "Victorian novelists: Dickens (Oliver Twist, Bleak House, Great Expectations), Thackeray (Vanity Fair), Charlotte Brontë (Jane Eyre), Emily Brontë (Wuthering Heights) and George Eliot/Mary Ann Evans (Middlemarch, Silas Marner).",
                "Later Victorians include Hardy (Tess of the d'Urbervilles, Jude the Obscure), Wilkie Collins (The Woman in White), Lewis Carroll (Alice's Adventures in Wonderland), Stevenson (Treasure Island, Dr Jekyll and Mr Hyde), Oscar Wilde (The Picture of Dorian Gray) and Kipling. Novels often appeared in serial form."
              ],
              "example": {
                "q": "Which novel was written by George Eliot?",
                "options": [
                  "Jane Eyre",
                  "Great Expectations",
                  "Middlemarch",
                  "Wuthering Heights"
                ],
                "answer": 2,
                "explanation": "Middlemarch (1871–72) is George Eliot's novel. Jane Eyre is Charlotte Brontë's, Great Expectations is Charles Dickens's and Wuthering Heights is Emily Brontë's.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Name two Victorian poets with a work each; match four Victorian novels to their authors; explain the dramatic monologue and name its chief Victorian master.",
                "answer": "Tennyson—In Memoriam; Browning—My Last Duchess; Dickens—Great Expectations, Brontë—Jane Eyre, Eliot—Middlemarch, Hardy—Tess; dramatic monologue = a single speaker reveals character while addressing a silent listener, mastered by Browning."
              }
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
              "why": "Modernist novelists pair landmark techniques with landmark novels; stream of consciousness, interior monologue and dystopian fiction separate the main names.",
              "learn": [
                "The modernist novel uses interior monologue, stream of consciousness, non-linear time and multiple perspectives to explore alienation and unstable identity.",
                "Joseph Conrad (1857–1924), Polish-born British writer: Heart of Darkness (1899; Kurtz's 'The horror! The horror!'), Lord Jim (1900), Nostromo (1904), The Secret Agent (1907).",
                "James Joyce (1882–1941), Irish: Dubliners (1914 stories), A Portrait of the Artist as a Young Man (1916), Ulysses (1922; one Dublin day, 16 June 1904, Leopold Bloom), Finnegans Wake (1939).",
                "Virginia Woolf (1882–1941): Mrs Dalloway (1925; Clarissa and Septimus), To the Lighthouse (1927), Orlando (1928), The Waves (1931), A Room of One's Own (1929).",
                "George Orwell (1903–1950; Eric Arthur Blair): Animal Farm (1945), Nineteen Eighty-Four (1949; Winston Smith, Big Brother, Newspeak). Ernest Hemingway (1899–1961): The Old Man and the Sea (1952; Santiago; Nobel 1954), A Farewell to Arms."
              ],
              "example": {
                "q": "Who wrote the modernist novel Ulysses (1922)?",
                "options": [
                  "James Joyce",
                  "Virginia Woolf",
                  "Joseph Conrad",
                  "George Orwell"
                ],
                "answer": 0,
                "explanation": "James Joyce wrote Ulysses, set on a single Dublin day and using stream of consciousness. Woolf wrote Mrs Dalloway and To the Lighthouse; Conrad wrote Heart of Darkness; Orwell wrote Nineteen Eighty-Four.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match each author with two works: Conrad, Joyce, Woolf, Orwell, Hemingway; name two modernist techniques.",
                "answer": "Conrad—Heart of Darkness, Lord Jim; Joyce—Ulysses, Portrait of the Artist; Woolf—Mrs Dalloway, To the Lighthouse; Orwell—Animal Farm, Nineteen Eighty-Four; Hemingway—The Old Man and the Sea, A Farewell to Arms; stream of consciousness, interior monologue."
              }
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
              "why": "Eliot, Yeats, Auden and Larkin anchor modern poetry questions; poem titles, movements and Nobel facts are high-yield matchings.",
              "learn": [
                "Modernist poetry (early 20th century) favoured experimentation, free verse, fragmentation and allusion. T.S. Eliot theorised the objective correlative and impersonality in 'Tradition and the Individual Talent' (1919).",
                "T.S. Eliot (1888–1965): 'The Love Song of J. Alfred Prufrock' (1915), The Waste Land (1922; 'April is the cruellest month'), 'The Hollow Men' and Four Quartets (1943); Nobel Prize 1948.",
                "W.B. Yeats (1865–1939), Irish poet and dramatist, moved from Celtic Twilight lyricism to modern symbolism: 'The Lake Isle of Innisfree', 'Easter, 1916', 'The Second Coming', 'Sailing to Byzantium' and The Tower; Nobel Prize 1923; Abbey Theatre co-founder.",
                "W.H. Auden (1907–1973) wrote socially alert poetry: 'Musée des Beaux Arts', 'In Memory of W.B. Yeats', 'September 1, 1939', 'The Shield of Achilles' and 'Funeral Blues'.",
                "Philip Larkin (1922–1985), a Movement poet, wrote plain, ironic poetry about ordinary life: The Whitsun Weddings, High Windows, 'Church Going', 'An Arundel Tomb' and 'This Be The Verse'."
              ],
              "example": {
                "q": "Which poem opens with the line 'April is the cruellest month'?",
                "options": [
                  "The Second Coming",
                  "Musée des Beaux Arts",
                  "Church Going",
                  "The Waste Land"
                ],
                "answer": 3,
                "explanation": "T.S. Eliot's The Waste Land (1922) opens with that line. The Second Coming is Yeats's poem, Musée des Beaux Arts is Auden's and Church Going is Larkin's.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match a major work to Eliot, Yeats, Auden and Larkin; state the opening line of The Waste Land; name the two Nobel laureates in this group and their years.",
                "answer": "Eliot—The Waste Land, Prufrock, The Hollow Men; Yeats—The Second Coming, Sailing to Byzantium; Auden—Musée des Beaux Arts, Funeral Blues; Larkin—Church Going, The Whitsun Weddings; 'April is the cruellest month'; Eliot 1948 and Yeats 1923."
              }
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
              "why": "Shaw, Synge, O'Neill and Osborne represent four modern dramatic traditions; character, play and movement matching is direct marks.",
              "learn": [
                "Modern drama broke with the well-made play. Henrik Ibsen's problem plays (A Doll's House, Ghosts, Hedda Gabler) and Anton Chekhov's ensemble plays (The Cherry Orchard, Uncle Vanya) shaped realism.",
                "George Bernard Shaw (1856–1950), Irish Fabian and Nobel laureate (1925), wrote plays of ideas: Arms and the Man, Candida, Man and Superman, Major Barbara, Pygmalion and Saint Joan.",
                "J.M. Synge (1871–1909) wrote for the Abbey Theatre in the Irish Literary Revival, using poetic peasant speech: Riders to the Sea and The Playboy of the Western World (1907).",
                "Eugene O'Neill (1888–1953), American Nobel laureate (1936), mixed realism and expressionism: Beyond the Horizon, Mourning Becomes Electra, The Iceman Cometh and Long Day's Journey into Night.",
                "John Osborne's Look Back in Anger (1956) launched the 'Angry Young Men' and kitchen-sink realism with Jimmy Porter. Also: Brecht (epic theatre), Beckett (Waiting for Godot), Miller (Death of a Salesman) and Tennessee Williams (A Streetcar Named Desire)."
              ],
              "example": {
                "q": "Jimmy Porter is the central character of which play?",
                "options": [
                  "Pygmalion",
                  "Look Back in Anger",
                  "Riders to the Sea",
                  "Long Day's Journey into Night"
                ],
                "answer": 1,
                "explanation": "Jimmy Porter is the angry young hero of John Osborne's Look Back in Anger (1956). Pygmalion is Shaw's play with Henry Higgins and Eliza Doolittle, Riders to the Sea is Synge's Aran tragedy and Long Day's Journey into Night is O'Neill's family drama.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match four modern plays to Shaw, Synge, O'Neill and Osborne; name the movement associated with Look Back in Anger; name two plays each by Ibsen and Miller.",
                "answer": "Shaw—Pygmalion, Saint Joan; Synge—Riders to the Sea, The Playboy of the Western World; O'Neill—The Iceman Cometh, Long Day's Journey into Night; Osborne—Look Back in Anger (Angry Young Men, kitchen-sink realism); Ibsen—A Doll's House, Hedda Gabler; Miller—Death of a Salesman, The Crucible."
              }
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
              "why": "Postcolonial writers, their signature works and major awards are direct author–work matching items; colonisation and identity help separate them from earlier writers.",
              "learn": [
                "Postcolonial literature responds to colonial rule and its aftermath, exploring identity, migration and hybrid culture. Key novelists: Chinua Achebe (Things Fall Apart), Ngugi wa Thiong'o and Jean Rhys (Wide Sargasso Sea).",
                "Salman Rushdie's Midnight's Children (1981) uses magical realism and won the Booker Prize; Arundhati Roy's The God of Small Things (1997) won the Booker; V.S. Naipaul won the Nobel Prize in Literature in 2001.",
                "Other Nobel laureates: Derek Walcott (1992, poetry), J.M. Coetzee (2003, South Africa; Disgrace) and Kazuo Ishiguro (2017; The Remains of the Day, Never Let Me Go).",
                "Contemporary writers include Ian McEwan (Atonement), Zadie Smith (White Teeth), Monica Ali (Brick Lane), Jhumpa Lahiri (The Namesake) and Tahmima Anam (A Golden Age).",
                "Terms: magical realism (everyday life mixed with the fantastic), diaspora (a scattered community), orientalism (Edward Said's critique of Western views of the East) and hybridity (Homi Bhabha)."
              ],
              "example": {
                "q": "Who wrote the postcolonial novel Things Fall Apart (1958)?",
                "options": [
                  "Chinua Achebe",
                  "Ngugi wa Thiong'o",
                  "Salman Rushdie",
                  "J.M. Coetzee"
                ],
                "answer": 0,
                "explanation": "Things Fall Apart is Chinua Achebe's first novel, set in Igbo society before and during British colonial arrival. Ngugi wrote Weep Not, Child and Petals of Blood, Rushdie wrote Midnight's Children, and Coetzee wrote Disgrace.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match four postcolonial novels to their authors, name three Nobel laureates in literature with years, and define magical realism and diaspora.",
                "answer": "Achebe—Things Fall Apart, Ngugi—Weep Not, Child, Rushdie—Midnight's Children, Roy—The God of Small Things; Naipaul 2001, Walcott 1992, Coetzee 2003 (or Ishiguro 2017); magical realism mixes everyday life with the fantastic; diaspora is a scattered community living outside its homeland."
              }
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
              "why": "Literary movements and terms link a period to its writers and define how a text is built; these definitions and author-movement pairs are standard objective items.",
              "learn": [
                "Neoclassicism (late 17th–18th century) valued reason, order, wit and imitation of classical models (Pope, Dryden); Romanticism (late 18th–early 19th) turned to imagination, emotion, nature and the sublime.",
                "Realism (19th century) presented ordinary life with social detail (George Eliot, Hardy); Naturalism added heredity, environment and determinism (Zola); Modernism broke with tradition in form and used fragmentation and stream of consciousness.",
                "Modernist landmarks: T.S. Eliot's The Waste Land (1922), James Joyce's Ulysses (1922) and Ezra Pound's phrase 'Make it new'. Postmodernism adds metafiction, intertextuality, pastiche and irony.",
                "Terms: allegory (symbolic narrative), verbal/situational/dramatic irony, metaphor, simile, personification, oxymoron, paradox, hubris, catharsis; soliloquy is a speech alone on stage.",
                "Poetic terms: blank verse is unrhymed iambic pentameter; free verse has no fixed metre or rhyme; a sonnet has 14 lines; an ode is a formal lyric; an elegy mourns the dead; absurd theatre (Waiting for Godot) presents a meaningless world."
              ],
              "example": {
                "q": "A clash of expectations in which the audience knows an important fact that the characters do not is called:",
                "options": [
                  "verbal irony",
                  "simile",
                  "allegory",
                  "dramatic irony"
                ],
                "answer": 3,
                "explanation": "Dramatic irony occurs when the audience knows more than the characters, creating tension. Verbal irony is a contrast between what a speaker says and means; a simile compares with like or as; an allegory is a symbolic narrative.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Define Romanticism, Modernism and Postmodernism, name one writer of each, and distinguish blank verse, free verse, dramatic irony and allegory.",
                "answer": "Romanticism—emotion, nature, imagination (Wordsworth); Modernism—formal experiment and fragmentation (Eliot); Postmodernism—metafiction, pastiche, irony (later 20th century); blank verse—unrhymed iambic pentameter, free verse—no fixed metre or rhyme; dramatic irony—audience knows more than characters; allegory—symbolic narrative."
              }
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
              "why": "Quotation items ask both the play and the speaker; matching the character who says the line prevents the playwright-title confusion trap.",
              "learn": [
                "'To be, or not to be: that is the question' — Prince Hamlet in Hamlet; 'Frailty, thy name is woman!' and 'The lady doth protest too much' are also from Hamlet.",
                "'All the world's a stage, and all the men and women merely players' — Jaques in As You Like It; not Shakespeare or Touchstone.",
                "'Friends, Romans, countrymen, lend me your ears' — Mark Antony in Julius Caesar; 'Cowards die many times before their deaths' is from Julius Caesar.",
                "'Out, damned spot! out, I say!' — Lady Macbeth in Macbeth; 'Tomorrow, and tomorrow, and tomorrow' is Macbeth's; 'The quality of mercy is not strained' — Portia in The Merchant of Venice.",
                "'Romeo, Romeo! wherefore art thou Romeo?' — Juliet in Romeo and Juliet; 'If music be the food of love, play on' — Duke Orsino in Twelfth Night; 'Now is the winter of our discontent' — Richard in Richard III."
              ],
              "example": {
                "q": "Who speaks the line 'All the world's a stage' in As You Like It?",
                "options": [
                  "Jaques",
                  "Hamlet",
                  "Macbeth",
                  "Portia"
                ],
                "answer": 0,
                "explanation": "Jaques speaks the 'All the world's a stage' speech in As You Like It (Act II, Scene VII). The other options are characters from Hamlet, Macbeth and The Merchant of Venice.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Give the speaker and play for: 'To be, or not to be'; 'All the world's a stage'; 'Friends, Romans, countrymen'; 'Out, damned spot'; 'The quality of mercy is not strained'.",
                "answer": "Hamlet—Hamlet; Jaques—As You Like It; Mark Antony—Julius Caesar; Lady Macbeth—Macbeth; Portia—The Merchant of Venice."
              }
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
              "why": "Romantic and Victorian quotation items ask the poem, poet or speaker; distinctive lines connect directly to the author's major works.",
              "learn": [
                "Romantics: Wordsworth—'I wandered lonely as a cloud' ('Daffodils'); Coleridge—'Water, water, every where, / Nor any drop to drink' (The Rime of the Ancient Mariner).",
                "Also: Coleridge—'In Xanadu did Kubla Khan' (Kubla Khan); Byron—'She walks in beauty, like the night' ('She Walks in Beauty'); Shelley—'If Winter comes, can Spring be far behind?' ('Ode to the West Wind').",
                "Keats: 'A thing of beauty is a joy for ever' (Endymion); 'Beauty is truth, truth beauty' ('Ode on a Grecian Urn'); 'Season of mists and mellow fruitfulness' ('To Autumn').",
                "Victorian quotations: Tennyson—''Tis better to have loved and lost / Than never to have loved at all' (In Memoriam) and 'Theirs not to reason why' ('The Charge of the Light Brigade'); Browning—'That's my last Duchess painted on the wall'.",
                "Also: Arnold—'Ignorant armies clash by night' ('Dover Beach'); Hopkins—'Glory be to God for dappled things' ('Pied Beauty'); Christina Rossetti—'For there is no friend like a sister'."
              ],
              "example": {
                "q": "'Water, water, every where, / Nor any drop to drink' is from which poem?",
                "options": [
                  "The Rime of the Ancient Mariner",
                  "Kubla Khan",
                  "Ode to the West Wind",
                  "Dover Beach"
                ],
                "answer": 0,
                "explanation": "The lines come from Coleridge's The Rime of the Ancient Mariner. Kubla Khan is also by Coleridge but a different poem; Ode to the West Wind is Shelley's and Dover Beach is Arnold's.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match five quotations to poet and poem: 'I wandered lonely as a cloud'; 'Nor any drop to drink'; 'Beauty is truth, truth beauty'; 'Theirs not to reason why'; 'Ignorant armies clash by night'.",
                "answer": "Wordsworth—'Daffodils'; Coleridge—The Rime of the Ancient Mariner; Keats—'Ode on a Grecian Urn'; Tennyson—'The Charge of the Light Brigade'; Arnold—'Dover Beach'."
              }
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
              "why": "Modern poetry and drama quotations test exact author, poem or speaker; a small set of lines covers the most identifiable voices.",
              "learn": [
                "T.S. Eliot: 'April is the cruellest month' (The Waste Land); 'This is the way the world ends / Not with a bang but a whimper' ('The Hollow Men').",
                "W.B. Yeats: 'Things fall apart; the centre cannot hold' ('The Second Coming'); 'A terrible beauty is born' ('Easter, 1916'); 'That is no country for old men' ('Sailing to Byzantium').",
                "W.H. Auden: 'Stop all the clocks, cut off the telephone' ('Funeral Blues'); 'About suffering they were never wrong' ('Musée des Beaux Arts').",
                "Drama: Nora in Ibsen's A Doll's House calls herself a 'doll-wife'; Blanche in Williams's A Streetcar Named Desire says 'I don't want realism. I want magic!'; Linda Loman in Miller's Death of a Salesman demands attention for Willy.",
                "Wilde's The Importance of Being Earnest supplies epigrams: 'The truth is rarely pure and never simple' and 'All women become like their mothers. That is their tragedy.' Match the speaker too."
              ],
              "example": {
                "q": "'This is the way the world ends / Not with a bang but a whimper' is from which poem?",
                "options": [
                  "The Waste Land",
                  "The Second Coming",
                  "Musée des Beaux Arts",
                  "The Hollow Men"
                ],
                "answer": 3,
                "explanation": "The lines close T.S. Eliot's 'The Hollow Men' (1925). The Waste Land is also by Eliot but opens 'April is the cruellest month'; The Second Coming is Yeats's and Musée des Beaux Arts is Auden's.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match author/play/poem: 'Things fall apart; the centre cannot hold'; 'Not with a bang but a whimper'; 'Stop all the clocks'; 'What will survive of us is love'; 'I want magic!'.",
                "answer": "Yeats—'The Second Coming'; Eliot—'The Hollow Men'; Auden—'Funeral Blues'; Larkin—'An Arundel Tomb'; Blanche DuBois—Tennessee Williams's A Streetcar Named Desire."
              }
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
              "why": "Work-character-author matching rewards exact pairings; one clear character map separates Shakespearean plays and modern drama in correction-style options.",
              "learn": [
                "Shakespeare map: Hamlet—Hamlet, Claudius, Ophelia; Macbeth—Macbeth, Lady Macbeth, Banquo; Othello—Othello, Desdemona, Iago; King Lear—Lear, Cordelia, Goneril; Romeo and Juliet—Romeo, Juliet, Mercutio.",
                "More Shakespeare: The Merchant of Venice—Shylock, Portia, Antonio; The Tempest—Prospero, Miranda, Caliban, Ariel; Twelfth Night—Viola, Orsino, Olivia, Malvolio; A Midsummer Night's Dream—Oberon, Titania, Puck; As You Like It—Rosalind, Orlando, Jaques.",
                "Christopher Marlowe: Doctor Faustus—Faustus, Mephistopheles; Tamburlaine—Tamburlaine; The Jew of Malta—Barabas. Ben Jonson: Volpone—Volpone, Mosca; The Alchemist—Subtle, Face, Dol Common.",
                "Modern drama: Henrik Ibsen's A Doll's House—Nora Helmer, Torvald Helmer; Hedda Gabler—Hedda; George Bernard Shaw's Pygmalion—Eliza Doolittle, Henry Higgins; Saint Joan—Joan; Arms and the Man—Raina, Bluntschli.",
                "Oscar Wilde's The Importance of Being Earnest—Jack/Ernest, Algernon, Gwendolen, Cecily, Lady Bracknell; Samuel Beckett's Waiting for Godot—Vladimir, Estragon; Arthur Miller's Death of a Salesman—Willy Loman; Tennessee Williams's A Streetcar Named Desire—Blanche DuBois."
              ],
              "example": {
                "q": "Which character belongs to Shakespeare's The Tempest?",
                "options": [
                  "Prospero",
                  "Iago",
                  "Shylock",
                  "Malvolio"
                ],
                "answer": 0,
                "explanation": "Prospero, Miranda, Caliban and Ariel belong to The Tempest. Iago is in Othello, Shylock in The Merchant of Venice and Malvolio in Twelfth Night.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match each character with the work and author: Dr Faustus, Volpone, Nora Helmer, Eliza Doolittle, Willy Loman.",
                "answer": "Dr Faustus—Christopher Marlowe; Volpone—Ben Jonson; Nora Helmer—Henrik Ibsen's A Doll's House; Eliza Doolittle—George Bernard Shaw's Pygmalion; Willy Loman—Arthur Miller's Death of a Salesman."
              }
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
              "why": "Novel-author-setting matching tests exact place names as well as authorship; setting clues make even unfamiliar options traceable.",
              "learn": [
                "Jane Austen's Pride and Prejudice is set in Regency England—Longbourn and Pemberley—with Elizabeth Bennet and Darcy. Charlotte Brontë's Jane Eyre moves through Gateshead, Lowood and Thornfield Hall.",
                "Emily Brontë's Wuthering Heights is set on the Yorkshire moors at Wuthering Heights and Thrushcross Grange. Dickens's Great Expectations is set in Kent marshes and London.",
                "Dickens's Oliver Twist is set in London workhouses and criminal dens; A Tale of Two Cities moves between London and revolutionary Paris. George Eliot's Middlemarch is set in a fictional Midlands town in the 1830s.",
                "Hardy's Tess of the d'Urbervilles is set in fictional Wessex; Melville's Moby-Dick sails on the Pequod under Captain Ahab; Fitzgerald's The Great Gatsby is set in Long Island and New York.",
                "Other settings: Achebe's Things Fall Apart is set in Umuofia, Nigeria; Conrad's Heart of Darkness follows Marlow up the Congo River; Mary Shelley's Frankenstein ranges from Geneva to the Arctic."
              ],
              "example": {
                "q": "Wuthering Heights is set mainly in which region?",
                "options": [
                  "Kent marshes",
                  "Fictional Wessex",
                  "Yorkshire moors",
                  "Long Island"
                ],
                "answer": 2,
                "explanation": "Emily Brontë's Wuthering Heights is set on the Yorkshire moors. Kent marshes belong to Dickens's Great Expectations, Wessex to Hardy's Tess of the d'Urbervilles, and Long Island to Fitzgerald's The Great Gatsby.",
                "sourceType": "bcs-style",
                "sourceYear": ""
              },
              "recall": {
                "prompt": "Match novel to setting: Jane Eyre, Great Expectations, Tess of the d'Urbervilles, The Great Gatsby, Things Fall Apart; give the author of each.",
                "answer": "Jane Eyre—Thornfield/Lowood (Charlotte Brontë); Great Expectations—Kent marshes and London (Dickens); Tess—fictional Wessex (Hardy); The Great Gatsby—Long Island/West Egg (Fitzgerald); Things Fall Apart—Umuofia, Nigeria (Achebe)."
              }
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
