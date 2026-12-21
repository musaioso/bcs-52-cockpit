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
