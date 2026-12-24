(function (root) {
  const D = root.BCS_RAW || (root.BCS_RAW = { subjects: [], patterns: [], sourceLines: [] });
  D.subjects.push({
  "id": "mental",
  "title": "Mental Ability",
  "titleBn": "মানসিক দক্ষতা",
  "marks": 15,
  "intro": "মানসিক দক্ষতার ১৫ নম্বর ছয়টি দক্ষতার ক্ষেত্রে সাজানো। এখানে নিয়ম শেখার চেয়ে প্যাটার্ন চেনা ও সময়ের মধ্যে নির্ভুল উত্তর বেশি জরুরি।",
  "chapters": [
    {
      "id": "mental-ch-1",
      "title": "যৌক্তিক ও বিশ্লেষণী দক্ষতা",
      "topics": [
        {
          "id": "mental-verbal",
          "title": "ভাষাগত যুক্তি",
          "overview": "Analogy, classification, series, coding-decoding, blood relations, direction ও seating।",
          "cards": [
            {
              "id": "mental-verbal-01",
              "title": "Analogy ও classification",
              "band": "P0",
              "priorityRank": 32,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Analogy and odd-one-out questions give quick marks when you name the exact relationship before reading the options; the same habit of stating a rule in a few words sharpens coding and series work.",
              "clusters": [
                {
                  "title": "Analogy: name the relationship before reading options",
                  "minutes": 3,
                  "points": [
                    "An analogy A : B :: C : D states that A is related to B in the same way C is related to D. Read ':' as 'is to' and '::' as 'in the same way as'; the task is to find one relationship that fits both pairs.",
                    "State the relation in two or three words before reading the options: Book : Library is object : place where it is kept; Doctor : Hospital is professional : workplace; Sculptor : Statue is creator : created work. Then apply the same phrase, in the same direction, to C : ?.",
                    "Direction matters: Book : Library :: Painting : ? needs a place where a painting is kept or displayed, so Museum fits; Artist, Brush and Canvas name the maker or materials. Reversing the first pair gives Library : Book (place : object), which does not match the stem.",
                    "When two options fit loosely, make the relation more specific. For Sculptor : Statue :: Architect : ?, creator : created work selects Building; a blueprint is only a plan, an engineer is another profession, and a mason builds from designs rather than creating them.",
                    "Beware pairs that share a topic but not the relation: car : garage is object : storage place, so pen : paper fails because a pen is used on paper, not stored in it; pen : box or book : shelf would match. Write the relation down and eliminate every option that cannot complete the sentence."
                  ],
                  "check": {
                    "prompt": "Complete and name the relation: Sculptor : Statue :: Architect : ? (Blueprint / Building / Engineer / Mason)",
                    "answer": "Building; creator : created work. An architect designs a building; a blueprint is a plan, an engineer is another profession and a mason builds from designs."
                  }
                },
                {
                  "title": "Core relationship types used in analogies",
                  "minutes": 3,
                  "points": [
                    "Meaning relations: synonym (happy : joyful), antonym (hot : cold) and degree or intensity (warm : hot :: cool : cold, moderate to extreme). Keep the direction of intensity identical in both pairs.",
                    "Part and whole, member and group: wheel : bicycle is part : whole; soldier : army is member : group; army : soldier is group : member. Identify which word is the container before matching the second pair.",
                    "Worker, workplace, tool and product: doctor : hospital is professional : workplace; carpenter : saw is worker : tool; farmer : crop is worker : product; author : book is creator : creation. Workplace, tool and product are different relations even when the pairs concern one occupation.",
                    "Cause and effect, material and product, unit and quantity, young and adult: rain : flood, cotton : cloth, dozen : twelve and cow : calf. Cotton : cloth is raw material : finished product; reversing it to cloth : cotton breaks the order.",
                    "Function and order-sensitive pairs: knife : cut and pen : write are tool : function; doctor : patient is professional : served person, while patient : doctor reverses it. A tool : function pair must be matched by another tool : function pair, not by an adjective such as sharp."
                  ],
                  "check": {
                    "prompt": "Name each relation: (a) wheel : bicycle, (b) cotton : cloth, (c) knife : cut, (d) puppy : dog.",
                    "answer": "(a) part : whole; (b) raw material : finished product; (c) tool : function; (d) young : adult."
                  }
                },
                {
                  "title": "Classification and odd-one-out items",
                  "minutes": 3,
                  "points": [
                    "In an odd-one-out item, three or four words or groups share a property and the answer lacks it. State the shared property before choosing; an unfamiliar word is not automatically the outlier.",
                    "Check semantic categories first: living or non-living, flower or fruit, metal or non-metal, mammal, bird or reptile, energy or object, capital city, or unit of the same quantity. In Coal, Copper, Iron, Silver, coal is the odd one out because the other three are metals.",
                    "Prefer a narrower family when it fits three items: Tiger, Lion, Leopard, Wolf makes wolf the odd one out because the first three are felines while the wolf is a canine; Rose, Lotus, Lily, Mango makes mango the odd one out because it is a fruit among flowers.",
                    "For letter groups, test vowels, consonants, alphabet positions or repetition: A, E, I, O is the odd group beside B, C, D, F; J, K, L, M; and R, S, T, V, since it is the only all-vowel group while the others contain only consonants.",
                    "For pair classification, write each pair's relation: in cow : calf, dog : puppy and cat : kitten it is adult : young, so hen : egg (adult : product) is the odd pair. Eliminate options that obviously share the category and choose the property that excludes exactly one option."
                  ],
                  "check": {
                    "prompt": "Which is the odd one out and why: Tiger, Lion, Leopard, Wolf? And Rose, Lotus, Lily, Mango?",
                    "answer": "Wolf is the odd one out because it is a canine while tiger, lion and leopard are felines; mango is the odd one out because it is a fruit while rose, lotus and lily are flowers."
                  }
                },
                {
                  "title": "Worked examples and exam strategy",
                  "minutes": 3,
                  "points": [
                    "Worked analogy: Pencil : Write :: Knife : ?. Write is a pencil's function, so the relation is tool : function and Cut matches. Sharp describes a knife but is not its function, so it changes the relation even though it is associated with the word.",
                    "Worked analogy: Needle : Sew :: Saw : ?. A needle is a tool for sewing and a saw is a tool for cutting; reject cloth or tailor, which describe material or worker, when the first pair names tool and action.",
                    "Worked odd-one-out: Rose, Lotus, Marigold, Mango. Rose, lotus and marigold are flowers, while mango is a fruit; when a plant word is shared, the precise category flower versus fruit decides the answer.",
                    "Use word class as a tie-breaker: in rose : flower the pair is thing : category, so flower : beautiful fails because it pairs a noun with a property and changes the relation. Both pairs in an analogy should preserve the same word-class pattern.",
                    "Spend little time on single-step analogies and mark an item with two plausible relations for review. The mark comes from the relation that fits all the given words, not from the option that merely sounds most sophisticated."
                  ],
                  "check": {
                    "prompt": "Why is Sharp wrong and Cut right for Pencil : Write :: Knife : ?",
                    "answer": "Write is the function of a pencil, so Cut preserves tool : function. Sharp only describes a property of a knife and breaks the relation."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Sculptor : Statue :: Architect : ?",
                  "options": [
                    "Blueprint",
                    "Building",
                    "Engineer",
                    "Mason"
                  ],
                  "answer": 1,
                  "explanation": "A sculptor creates a statue, so creator : created work points to Building, which an architect designs. Blueprint is only a plan, Engineer is another profession, and Mason builds from designs; none fills creator : created work.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Doctor : Patient :: Lawyer : ?",
                  "options": [
                    "Court",
                    "Judge",
                    "Client",
                    "Law"
                  ],
                  "answer": 2,
                  "explanation": "A doctor serves a patient, so a lawyer serves a Client. Court is a workplace, Judge is a fellow professional and Law is the field; none names the person served.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Dog : Puppy :: Kangaroo : ?",
                  "options": [
                    "Cub",
                    "Kid",
                    "Calf",
                    "Joey"
                  ],
                  "answer": 3,
                  "explanation": "Puppy is a dog's young, so adult : young gives Joey for a kangaroo. Cub suits bears or lions, Kid suits goats and Calf suits cattle; only Joey keeps the relation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which is the odd one out: Coal, Copper, Iron, Silver?",
                  "options": [
                    "Coal",
                    "Copper",
                    "Iron",
                    "Silver"
                  ],
                  "answer": 0,
                  "explanation": "Copper, iron and silver are metals, while coal is a non-metal fuel. Coal alone lacks the shared metal property, so it is the odd one out.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which is the odd one out: Tiger, Wolf, Lion, Leopard?",
                  "options": [
                    "Tiger",
                    "Wolf",
                    "Lion",
                    "Leopard"
                  ],
                  "answer": 1,
                  "explanation": "Tiger, lion and leopard are felines, while the wolf is a canine. The wolf is the only non-feline option, so it is the odd one out.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which is the odd one out: Rose, Lotus, Mango, Lily?",
                  "options": [
                    "Rose",
                    "Lotus",
                    "Mango",
                    "Lily"
                  ],
                  "answer": 2,
                  "explanation": "Rose, lotus and lily are flowers, while mango is a fruit. Mango alone breaks the flower category, so it is the odd one out.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Explain the reading order in 'A : B :: C : D' and give the relation for Book : Library :: Painting : Museum.",
                  "answer": "A is to B as C is to D: A relates to B in the same way C relates to D. Book : Library :: Painting : Museum is object : place where it is kept or displayed; Artist, Brush and Canvas are used in making a painting, not keeping it."
                },
                {
                  "prompt": "Name the relationship: (a) wheel : bicycle, (b) cotton : cloth, (c) knife : cut, (d) puppy : dog.",
                  "answer": "(a) part : whole; (b) raw material : finished product; (c) tool : function; (d) young : adult."
                },
                {
                  "prompt": "Explain the odd-one-out test and apply it to Tiger, Lion, Leopard, Wolf.",
                  "answer": "Name the property shared by three options and find the one lacking it: tiger, lion and leopard are felines while the wolf is a canine, so the wolf is the odd one out."
                }
              ]
            },
            {
              "id": "mental-verbal-02",
              "title": "Series, coding-decoding ও blood relations",
              "band": "P1",
              "priorityRank": 127,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Letter and number series, coding-decoding and blood relations follow a small set of rules that can be checked line by line; writing the rule or family tree keeps a quick item from turning into a time sink.",
              "clusters": [
                {
                  "title": "Letter and number series: check gaps first",
                  "minutes": 3,
                  "points": [
                    "Fix the alphabet map A = 1, B = 2, ..., Z = 26 and write each letter's number under it when the jumps are unclear. A, C, F, J, O becomes 1, 3, 6, 10, 15, which exposes the pattern at once.",
                    "Check consecutive differences first: equal differences mean an arithmetic progression, while differences that grow by a fixed amount give the next gap. For 1, 3, 6, 10, 15 the gaps are +2, +3, +4, +5, so the next gap is +6 and 15 + 6 = 21 = U.",
                    "If one gap fails, inspect odd and even positions separately as two interleaved series. Also test reverse-alphabet pairs A with Z, B with Y, C with X and D with W, whose positions sum to 27; thus AZ, BY, CX, DW continues with EV.",
                    "Recognise perfect squares 1, 4, 9, 16, 25, 36, cubes 1, 8, 27, 64, 125 and products n(n + 1): 2, 6, 12, 20, 30, 42. For 2, 6, 12, 20, 30 the gaps are 4, 6, 8, 10, so the next gap is 12 and the next term is 42.",
                    "For larger jumps test mixed rules such as 'multiply by 2 and add 1': 2, 5, 11, 23, 47 follows ×2 + 1 at every step, so the next term is 95. A rule must hold on every given term; repeating only the last gap in 2, 6, 12, 20, 30 gives the trap value 40."
                  ],
                  "check": {
                    "prompt": "Find the next terms and rules: (a) A, C, F, J, O, ? (b) 2, 5, 11, 23, 47, ?",
                    "answer": "(a) U, since positions 1, 3, 6, 10, 15 have gaps +2, +3, +4, +5 and 15 + 6 = 21; (b) 95, since each term is twice the previous term plus 1."
                  }
                },
                {
                  "title": "Coding-decoding: find the rule and apply it correctly",
                  "minutes": 3,
                  "points": [
                    "Decide first whether the code uses a fixed letter shift, reversal, adjacent-letter swap, opposite-alphabet substitution or alphabet-position numbers. Compare the sample word and its code letter by letter instead of reading the code as an ordinary word.",
                    "For a uniform shift, check the jump on every letter: MOTHER becomes NPUIFS by moving each letter one step forward (M to N, O to P, T to U, H to I, E to F, R to S). Applying +1 to FATHER gives GBUIFS.",
                    "For opposite-alphabet coding, pair A with Z, B with Y, C with X and so on; paired positions sum to 27. CAT becomes XZG: C (3) with X (24), A (1) with Z (26) and T (20) with G (7).",
                    "Reversal writes a word backwards (DELHI becomes IHLED); adjacent-pair swap exchanges letters 1 with 2, 3 with 4 and so on (PENS becomes EPSN). For number codes, test position sums such as CAT = 3 + 1 + 20 = 24.",
                    "For mixed conditional codes, classify each letter first. If vowels move +2 and consonants move −1, BOOK becomes AQQJ: B to A, O to Q, O to Q, K to J. Decoding reverses the direction (a +1 code is decoded by −1), so never reuse the encoding shift unchanged."
                  ],
                  "check": {
                    "prompt": "If MOTHER is coded as NPUIFS, what is FATHER? Under opposite-alphabet coding (A with Z, B with Y, ...), what is CAT?",
                    "answer": "GBUIFS (each letter +1: F to G, A to B, T to U, H to I, E to F, R to S). Opposite-alphabet coding gives CAT as XZG."
                  }
                },
                {
                  "title": "Blood relations: draw the family tree before answering",
                  "minutes": 3,
                  "points": [
                    "Sketch squares for males, circles for females, a horizontal line for a marriage and vertical lines down to children. Put grandparents at the top, parents in the middle and the speaker with siblings at the bottom; do not guess gender from a name.",
                    "Translate phrases from the inside out: 'my father's mother' is the paternal grandmother, 'my mother's brother' the maternal uncle, and 'my father's only son' the speaker himself when the speaker is male. Without 'only', 'my father's son' could be the speaker or a brother.",
                    "The word 'only' removes alternatives. 'My mother's only daughter' is the speaker if she is female, otherwise her only sister; 'my father's only son's sister' is therefore the speaker's sister for a male speaker. Check the speaker's gender before choosing.",
                    "Track generations in long chains: if A is B's sister, C is B's mother, D is C's father and E is D's mother, then D is B's maternal grandfather and E is B's great-grandmother, while A stays B's sister. Relations by marriage take 'in-law'; a cousin is a child of an uncle or aunt, never a sibling.",
                    "Do not invent unstated relatives. 'Pointing to a woman, Ravi says she is the only daughter of my mother's father' means Ravi's mother: his mother's father is his maternal grandfather, whose only daughter is Ravi's mother. Choosing sister or maternal aunt assumes another daughter, whom the clue excludes."
                  ],
                  "check": {
                    "prompt": "Pointing to a woman, Ravi says, 'She is the only daughter of my mother's father.' How is she related to Ravi?",
                    "answer": "Ravi's mother: his mother's father is his maternal grandfather, and that grandfather's only daughter is Ravi's mother."
                  }
                },
                {
                  "title": "Mixed sets and time control",
                  "minutes": 3,
                  "points": [
                    "In coded blood-relation items, symbols (+, −, ×, ÷) are defined inside each question. Translate every symbol using those printed definitions, draw the family tree, then answer the relation asked; never carry definitions from a previous question.",
                    "When letters and numbers alternate, split them into two streams: A1, C4, E9, G16 has letters A, C, E, G, I (+2 each time) and square numbers 1, 4, 9, 16, 25, so the next term is I25.",
                    "For shift questions, use options to eliminate fast: compute the first letter of the expected code, drop options that miss it, then check the letter where the survivors differ. This is faster and safer than coding the whole word several times.",
                    "In mixed items underline 'only', 'pointing to', 'introducing' and 'of' before starting. 'Pointing to a photograph' asks for the relation between the speaker and the person shown, so finish with that relation, not with an intermediate one such as 'father'.",
                    "Settle single-rule series and uniform-shift codes first. If a family tree still has two possible shapes after about a minute, mark the item and move on; a fresh diagram on returning is clearer than adding more marks to the first one."
                  ],
                  "check": {
                    "prompt": "Split the series and find the next term: A1, C4, E9, G16, ?",
                    "answer": "I25: the letters advance by two places (A, C, E, G, I) and the numbers are the squares 1, 4, 9, 16, 25."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Find the next term: 2, 3, 5, 8, 12, ?",
                  "options": [
                    "16",
                    "17",
                    "18",
                    "19"
                  ],
                  "answer": 1,
                  "explanation": "The differences are +1, +2, +3 and +4, so the next difference is +5 and 12 + 5 = 17. 16 repeats the previous gap of 4, while 18 and 19 assume larger gaps that the sequence does not support.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Find the next term: A, C, F, J, O, ?",
                  "options": [
                    "S",
                    "T",
                    "U",
                    "V"
                  ],
                  "answer": 2,
                  "explanation": "The positions are 1, 3, 6, 10, 15 with gaps +2, +3, +4, +5. The next gap is +6, so 15 + 6 = 21 = U. T repeats the gap of 5, S uses a gap of 4, and V overshoots to a gap of 7.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a certain code PENCIL is written as QFODJM. How is PAPER written in the same code?",
                  "options": [
                    "QAQFS",
                    "QBQFR",
                    "QCQFS",
                    "QBQFS"
                  ],
                  "answer": 3,
                  "explanation": "PENCIL to QFODJM moves each letter +1 (P to Q, E to F, N to O, C to D, I to J, L to M). Applying +1 to PAPER gives QBQFS. QAQFS leaves A unshifted, QBQFR ends with R instead of S, and QCQFS shifts P by 2.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "If A is written as Z, B as Y, C as X and so on, how is CAT written?",
                  "options": [
                    "XZG",
                    "XZF",
                    "XZH",
                    "YZG"
                  ],
                  "answer": 0,
                  "explanation": "Opposite letters sum to 27: C (3) pairs with X (24), A (1) with Z (26), and T (20) with G (7), giving XZG. XZF and XZH use the wrong letter for T, and YZG fails on the first letter because C pairs with X.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Pointing to a girl, Ravi says, 'She is the only sister of my father's only son.' How is the girl related to Ravi?",
                  "options": [
                    "Daughter",
                    "Cousin",
                    "Sister",
                    "Mother"
                  ],
                  "answer": 2,
                  "explanation": "Ravi is male, so his father's only son is Ravi himself; the girl is the only sister of that person, hence Ravi's sister. Daughter, mother and cousin each point to a different generation or family branch and ignore the self-reference.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A is B's sister. C is B's mother. D is C's father. E is D's mother. How is E related to B?",
                  "options": [
                    "Grandmother",
                    "Maternal grandmother",
                    "Mother",
                    "Great-grandmother"
                  ],
                  "answer": 3,
                  "explanation": "C is B's mother, so D (C's father) is B's maternal grandfather; E, D's mother, is one generation above him and thus B's great-grandmother. Mother is C, and grandmother or maternal grandmother is only one generation above B.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Find the next term and rule: B, D, G, K, ? Also find the next term of 2, 6, 12, 20, 30, ?",
                  "answer": "P: B, D, G, K are positions 2, 4, 7, 11 with gaps +2, +3, +4, +5, so 11 + 5 = 16 = P. The number series has gaps 4, 6, 8, 10, so the next gap is 12 and the term is 42 (n(n + 1) = 6 × 7)."
                },
                {
                  "prompt": "If MOTHER is coded as NPUIFS, how is FATHER coded? Under opposite-alphabet coding (A with Z, B with Y, ...), how is CAT coded?",
                  "answer": "FATHER becomes GBUIFS by shifting every letter +1; opposite-alphabet coding gives CAT as XZG."
                },
                {
                  "prompt": "Ravi's mother's only brother is Ravi's ____. If A is B's sister, C is B's mother, D is C's father and E is D's mother, how is E related to B?",
                  "answer": "Ravi's maternal uncle (mama). E is B's great-grandmother: C is B's mother, D is C's father (B's maternal grandfather), and E is D's mother."
                }
              ]
            },
            {
              "id": "mental-verbal-03",
              "title": "Direction sense, ranking ও seating",
              "band": "P1",
              "priorityRank": 128,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Direction, ranking and seating items look wordy but reduce to a map or a number line; fixing positions on paper turns the wording into one clear calculation and exposes the usual left-right or off-by-one errors.",
              "clusters": [
                {
                  "title": "Direction sense: draw axes and track components",
                  "minutes": 3,
                  "points": [
                    "Fix north up, east right, south down and west left; take east as +x and north as +y. North adds y, south subtracts y, east adds x and west subtracts x, so write coordinates after each leg.",
                    "A right turn is 90° clockwise (north to east to south to west) and a left turn is 90° anticlockwise (north to west to south to east); a half-turn of 180° reverses the heading. Record the new heading before moving the next distance.",
                    "Add legs as vectors to get net displacement (x, y); distance from the start is the square root of x² + y², and direction is stated from the start. Worked: 5 km north, turn right 3 km east, turn right 5 km south leaves (3, 0), so the person is 3 km east of the start.",
                    "Use Pythagorean triples 3-4-5, 6-8-10, 9-12-15, 5-12-13, 8-15-17 and 7-24-25. Worked: 6 km south, then left while facing south means 8 km east; the net is (8, −6), so the distance is the square root of 64 + 36 = 100, namely 10 km, in the south-east direction.",
                    "Distance walked is the sum of all legs; displacement is the straight-line gap from start to finish, so subtract the lengths of opposite legs. For shadows, the shadow points opposite the sun: morning sun in the east gives a west shadow, evening sun in the west gives an east shadow."
                  ],
                  "check": {
                    "prompt": "A man walks 4 km north, turns right and walks 3 km. How far is he from the start, and in what direction?",
                    "answer": "5 km, north-east: the net displacement is 3 km east and 4 km north, and the 3-4-5 triple gives a straight-line distance of 5 km."
                  }
                },
                {
                  "title": "Ranking and order: turn clues into position numbers",
                  "minutes": 3,
                  "points": [
                    "If a person is L-th from the left and R-th from the right, total people = L + R − 1, because that person is counted in both ranks. Worked: 7th from the top and 18th from the bottom gives 7 + 18 − 1 = 24 students.",
                    "Convert opposite ranks: rank from right = total − rank from left + 1, and rank from left = total − rank from right + 1. In a row of 30, the 15th from the right is 30 − 15 + 1 = 16th from the left.",
                    "For positions p less than q, the number strictly between them is q − p − 1; never count either endpoint. Worked: A is 12th from the left and B is 15th from the right in a row of 30, so B is 16th from the left and 16 − 12 − 1 = 3 people are between them.",
                    "Translate rank phrases before reading further: 'third to the left of C' is position(C) − 3, 'second to the right of C' is position(C) + 2, and 'how many are to the left of B' is B's position minus 1. If two people swap places, redraw the row because the number between their seats does not change.",
                    "Orientation changes left and right in a row. Facing north, left is west (smaller position numbers when the row is numbered from our left); facing south, left is east. Note who faces which way before applying 'left of' or 'right of', and never use page-left as the person's left for a south-facing row."
                  ],
                  "check": {
                    "prompt": "In a row of 40 students, Rahim is 13th from the left and Karim is 15th from the right. How many students sit between them?",
                    "answer": "12. Karim is 40 − 15 + 1 = 26th from the left, so the number strictly between positions 13 and 26 is 26 − 13 − 1 = 12."
                  }
                },
                {
                  "title": "Seating arrangement: linear and circular orientation",
                  "minutes": 3,
                  "points": [
                    "For linear seating, draw one slot per person and fill definite positions first. Facing north, left is west and right is east; facing south, left is east and right is west. Start from a clue such as 'A sits at the left end', then fill names with only one free slot.",
                    "'Immediate left or right' means the adjacent slot; 'second to the left' skips one person, so subtract 2 for a north-facing row. 'Immediately between' puts the named person in the middle with one neighbour on each side; a looser 'between' is a weaker clue unless the stem narrows it.",
                    "Facing the centre of a circular table, each person's left is the clockwise neighbour and right is anticlockwise. Worked: with A at the top and C opposite at the bottom, if B is immediate right of A, B sits on the west side; C faces north, so C's left is west and B is immediate left of C, leaving D on the east seat.",
                    "Facing outside reverses the circular rule: left is anticlockwise and right is clockwise. Read 'facing the centre' or 'facing outside' from the stem and mark the direction with a small arrow before placing anyone.",
                    "Worked linear arrangement: five friends A, B, C, D, E face north. A is at the left end (slot 1), B is second to the right of A (slot 3), C is immediately right of B (slot 4) and E is at the right end (slot 5), so D takes slot 2. If two layouts satisfy every clue, check whether the asked feature is the same in both; if it differs, answer 'cannot be determined'."
                  ],
                  "check": {
                    "prompt": "Five friends A, B, C, D, E sit in a row facing north. A is at the left end, B is second to the right of A, C is immediately right of B and E is at the right end. Who sits in the middle?",
                    "answer": "D. Slots 1 to 5 are A, D, B, C, E, so D occupies the third (middle) slot."
                  }
                },
                {
                  "title": "Mixed problems and common traps",
                  "minutes": 3,
                  "points": [
                    "Turns may be given in degrees or clock-face wording. From north, a 90° right turn gives east, 135° right gives south-east, 180° gives south and 45° right gives north-east. Convert every turn to a compass heading before moving.",
                    "For multi-leg walks update coordinates after every leg before computing distance or direction. If asked which way to turn to return to the start, compare the net (x, y) with the required reverse direction; do not assume the return path retraces the final leg.",
                    "In races, 'ahead of' means a smaller rank from the front: if A is two places ahead of B, rank(A) = rank(B) − 2. When one person overtakes another, only their relative order changes, not the total number of runners.",
                    "With two rows facing each other, one row faces north and the other south; a person's left in the north-facing row is on the opposite page side from the left of the person facing them. Draw both rows and mark left and right separately for each row. In a circle, confirm opposite means two seats away only in a four-person circle; count seats in larger circles.",
                    "Selection rule: definite-position items first. If seating or ranking clues still leave two valid layouts after about a minute, mark the item and return later; a fresh diagram is quicker than guessing between options that each fit only one layout."
                  ],
                  "check": {
                    "prompt": "In a circular arrangement of four people A, B, C and D facing the centre, A is opposite C and B is immediate right of A. Who is immediate left of C?",
                    "answer": "B. With A at the top and C opposite at the bottom, B is on the west side as A's right neighbour; C faces north, so C's left is west, which is B, and D sits east."
                  }
                }
              ],
              "drill": [
                {
                  "q": "A man walks 4 km north, turns right and walks 3 km. How far and in which direction is he from the starting point?",
                  "options": [
                    "5 km, north-east",
                    "5 km, north-west",
                    "7 km, north-east",
                    "1 km, east"
                  ],
                  "answer": 0,
                  "explanation": "A right turn from north heads east, so the net displacement is 3 km east and 4 km north; the 3-4-5 triple gives 5 km in the north-east direction. 7 km adds the legs, 5 km north-west reverses the east leg, and 1 km subtracts perpendicular legs.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A man walks 6 km south, turns left and walks 8 km. How far is he from the starting point?",
                  "options": [
                    "14 km",
                    "10 km",
                    "2 km",
                    "12 km"
                  ],
                  "answer": 1,
                  "explanation": "South 6 km gives (0, −6); facing south, a left turn points east, adding (8, 0) for a net displacement (8, −6). The distance is the square root of 8² + 6² = 100, namely 10 km. 14 km adds the legs, 2 km subtracts them as if opposite, and 12 km fits no right-angle combination.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a row of 40 students, Rahim is 13th from the left and Karim is 15th from the right. How many students are between them?",
                  "options": [
                    "11",
                    "14",
                    "12",
                    "13"
                  ],
                  "answer": 2,
                  "explanation": "Karim's rank from the left is 40 − 15 + 1 = 26. Between positions 13 and 26 lie positions 14 to 25, which is 26 − 13 − 1 = 12 students. 13 counts Rahim's own position, while 11 and 14 come from off-by-one errors in converting or subtracting the ranks.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a class, A is 7th from the top and 18th from the bottom. How many students are in the class?",
                  "options": [
                    "23",
                    "25",
                    "26",
                    "24"
                  ],
                  "answer": 3,
                  "explanation": "Total = 7 + 18 − 1 = 24, because A is counted in both ranks and must be counted once. 25 adds the ranks without removing the double count, and 23 or 26 differs by two with no basis in the given ranks.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Five friends A, B, C, D, E sit in a row facing north. A sits at the left end; B is second to the right of A; C is immediately right of B; D sits at the right end. Who sits second from the left?",
                  "options": [
                    "E",
                    "B",
                    "C",
                    "A"
                  ],
                  "answer": 0,
                  "explanation": "From the left, A is 1st, B is 1 + 2 = 3rd, C is immediately right of B so 4th, and D is 5th at the right end. The remaining name E takes slot 2, so E sits second from the left; B is third, C fourth and A first.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Four friends A, B, C and D sit around a circular table facing the centre. A is opposite C and B is immediate right of A. Who is immediate left of C?",
                  "options": [
                    "D",
                    "Cannot be determined",
                    "B",
                    "A"
                  ],
                  "answer": 2,
                  "explanation": "Facing the centre, left is clockwise and right anticlockwise. Place A at the top, C opposite at the bottom, and B (A's right neighbour) on the west seat, leaving D east. At the bottom C faces north, so C's clockwise neighbour is the west seat, occupied by B; the layout is forced.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "A is three places to the left of B in a row of 20 facing north. If B is 10th from the left, what is A's position from the left and how many people are between A and B?",
                  "answer": "A is 10 − 3 = 7th from the left. Between positions 7 and 10 there are 10 − 7 − 1 = 2 people (positions 8 and 9)."
                },
                {
                  "prompt": "State the left-right rules for a row facing north and south, and for a circle facing the centre and facing outside.",
                  "answer": "Row facing north: left west, right east. Row facing south: left east, right west. Circle facing the centre: left clockwise, right anticlockwise. Circle facing outside: left anticlockwise, right clockwise."
                },
                {
                  "prompt": "Give the formulas for total people from left and right ranks, and for the number of people between positions p and q. If a student is 9th from both ends, what is the total?",
                  "answer": "Total = L + R − 1; people strictly between p and q (p less than q) = q − p − 1. With L = R = 9, total = 9 + 9 − 1 = 17 students."
                }
              ]
            }
          ]
        },
        {
          "id": "mental-problem",
          "title": "সমস্যা সমাধান",
          "overview": "Puzzle, arrangement, syllogism ও data sufficiency।",
          "cards": [
            {
              "id": "mental-problem-01",
              "title": "Puzzles, arrangements ও syllogism",
              "band": "P1",
              "priorityRank": 129,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Arrangement puzzles and syllogisms become manageable when every clue is written as a slot, symbol or set relation instead of being held in memory; a diagram also shows clearly when more than one arrangement survives all the clues.",
              "clusters": [
                {
                  "title": "Arrangement puzzles: draw slots before reading the clues",
                  "minutes": 3,
                  "points": [
                    "Choose the sketch: linear seating uses one slot per person, circular seating fixes one person to remove rotation, floors use a vertical stack upward from floor 1, scheduling uses ordered days or times, and matching puzzles use a grid with categories across and down.",
                    "Write orientation first: facing north, left is west and right east; facing south, left east and right west; around a table facing the centre, left is clockwise and right anticlockwise; facing outside it reverses. Never apply a left-right clue before marking direction.",
                    "Start from the most definite clue ('A is at the left end', 'D is on the top floor', 'B sits opposite C'), then convert other clues into single-slot constraints and cross out impossible slots. Do not hold possibilities only in your head.",
                    "'Immediately between' puts the named person in the middle with one neighbour on each side (three consecutive slots); 'immediately left or right' means adjacent; 'between' without 'immediately' only places the person somewhere on the interval and is a weaker clue. If 'two places away' appears, follow the paper's own wording for the gap.",
                    "Worked: five people A, B, C, D, E face north. A is at the left end (slot 1), E at the right end (slot 5), B is second to the right of A (slot 3) and C is immediately left of E (slot 4), so D takes slot 2. 'Somewhere to the left' does not mean adjacent; if two layouts satisfy every clue, check whether the asked item differs before answering 'cannot be determined'."
                  ],
                  "check": {
                    "prompt": "In the five-person row above, who sits second from the left and who sits in the middle?",
                    "answer": "D sits second from the left (slot 2) and B sits in the middle (slot 3)."
                  }
                },
                {
                  "title": "Other constraint puzzles: floors, scheduling and grids",
                  "minutes": 3,
                  "points": [
                    "Number floors upward from the ground: floor 1 is lowest, 'immediately above' adds 1, and 'two floors between' skips two numbers. If P is on floor 6 with exactly two floors between P and Q, those floors are 5 and 4, so Q is on floor 3.",
                    "For days and times, write slots in natural order (Monday to Sunday, morning to evening) and count along it. 'Two days after Monday' is Wednesday; 'the day before Friday' is Thursday. Do not reorder slots for convenience because 'earlier' and 'later' depend on the stated order.",
                    "In a matching grid, put one category across and the other down; a tick fixes a pair, and that tick forces crosses in the rest of its row and column. If Asha teaches Mathematics and the Mathematics teacher is not in Room 2, then Asha is not in Room 2 either.",
                    "Worked floor puzzle: six people A, B, C, D, E, F live on floors 1 to 6. A is on 6, B on 3, D immediately below B (floor 2), C immediately above B (floor 4) and E on 1; the only unused floor is 5, so F lives on floor 5.",
                    "Count surviving layouts before answering. If every clue allows two layouts but both give the same value for the asked item, that value is determined; choose 'cannot be determined' only when the asked item differs. Use definite clues first; if two branches remain after about a minute, write both and move on."
                  ],
                  "check": {
                    "prompt": "Six people live on floors 1 to 6. A is on floor 6, B on floor 3, D is immediately below B, C is immediately above B, and E is on floor 1. Which floor is F on?",
                    "answer": "Floor 5: D is on floor 2, C on floor 4, E on 1 and A on 6, leaving floor 5 for F."
                  }
                },
                {
                  "title": "Syllogism: statement types and set diagrams",
                  "minutes": 3,
                  "points": [
                    "Learn the four statement types as set pictures: All A are B puts circle A inside B; No A is B makes them disjoint; Some A are B makes the circles overlap; Some A are not B puts part of A outside B. Draw the circles before reading conclusions.",
                    "Under the usual exam convention that terms are non-empty, these immediate inferences are valid: All A are B gives Some A are B and Some B are A; No A is B gives No B is A; Some A are B gives Some B are A.",
                    "Invalid conversions are the main trap: 'Some A are B' does not imply 'Some A are not B' (the overlap may be all of A), and 'All A are B' does not imply 'All B are A' (A may cover only part of B). Also 'Only A are B' means All B are A, with the set direction reversed.",
                    "Worked classic: All poets are writers; Some writers are teachers. Conclusion I, Some poets are teachers, is not forced because the teachers who are writers may all lie outside the poets. Conclusion II, Some writers are poets, is valid by conversion by limitation from All poets are writers; hence only II follows.",
                    "Test a conclusion by drawing a diagram where every statement is true and the conclusion fails. One allowed diagram defeats a universal conclusion; for a particular conclusion, check whether the stated overlap is forced in every diagram, not merely possible in one."
                  ],
                  "check": {
                    "prompt": "Statements: All poets are writers. Some writers are teachers. Which of 'Some poets are teachers' and 'Some writers are poets' follows, and why?",
                    "answer": "Only 'Some writers are poets' follows, by conversion by limitation from All poets are writers. 'Some poets are teachers' is not forced, since the writers who are teachers may all lie outside the poets."
                  }
                },
                {
                  "title": "Syllogism: multiple premises, complementary pairs and elimination",
                  "minutes": 3,
                  "points": [
                    "With two premises the shared middle term must connect the other two terms. Two particular premises ('Some X are Y' and 'Some Z are Y') give no sure link between X and Z: with dogs = {1, 2}, cats = {1} and foxes = {2}, both premises hold while no cat is a fox.",
                    "A universal and a particular premise can yield a particular conclusion through the shared term: All A are B and Some C are A force Some C are B. For example, All poets are writers and Some teachers are poets force Some teachers are writers, namely the teacher-poets.",
                    "Two universal affirmative premises with the same predicate do not connect their subjects: All cats are mammals and All dogs are mammals give none of All cats are dogs, Some cats are dogs or No cats are dogs. Both subject circles may sit separately inside the large predicate circle.",
                    "Two negative premises give no positive link, and two universal premises do not yield a particular conclusion on the conservative exam convention. Complementary pairs give 'either I or II follows': All A are B with Some A are not B, or No A is B with Some A are B. One of the pair must hold, so if neither follows alone choose either-or.",
                    "Some pairs that look complementary are not: 'Some A are B' and 'Some A are not B' can both be true, so they do not force an either-or answer. Decide each conclusion alone first, eliminate 'only' options as soon as one fails, and test either-or only when neither follows alone."
                  ],
                  "check": {
                    "prompt": "Why do 'Some A are B' and 'Some A are not B' not form an either-or pair, while 'No A is B' and 'Some A are B' do?",
                    "answer": "'Some A are B' and 'Some A are not B' can both hold together, so they do not exhaust the possibilities. 'No A is B' and 'Some A are B' are exact negations, so exactly one must be true and they form a complementary pair."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Five people A, B, C, D, E sit in a row facing north. A is at the left end, E is at the right end, B is second to the right of A and C is immediately left of E. Who sits in the middle?",
                  "options": [
                    "B",
                    "C",
                    "D",
                    "E"
                  ],
                  "answer": 0,
                  "explanation": "Number slots 1 to 5 from the left: A is 1st, E 5th, B is 1 + 2 = 3rd, C is immediately left of E so 4th, and D takes slot 2. The middle seat is 3rd, occupied by B; C is 4th, D 2nd and E 5th.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Six boxes P, Q, R, S, T, U are stacked one above another. P is at the top and exactly two boxes are between P and Q. What is Q's position from the top?",
                  "options": [
                    "3rd",
                    "4th",
                    "5th",
                    "6th"
                  ],
                  "answer": 1,
                  "explanation": "From the top, P is 1st; two boxes between P and Q occupy positions 2 and 3, so Q is 4th. A 3rd position would leave one box between, while 5th or 6th would leave three or four boxes between.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Statements: All roses are flowers. Some flowers fade quickly. Conclusions: I. Some roses fade quickly. II. Some flowers are roses. Which conclusion(s) follow?",
                  "options": [
                    "Only I follows",
                    "Only II follows",
                    "Both I and II follow",
                    "Neither I nor II follows"
                  ],
                  "answer": 1,
                  "explanation": "All roses are flowers converts by limitation to Some flowers are roses, so II follows. The flowers that fade quickly may lie entirely among non-rose flowers, so I is not forced; that counterexample rules out 'only I' and 'both', while 'neither' ignores valid II.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Statements: All pens are books. No book is a table. Conclusions: I. No pen is a table. II. All tables are pens. Which conclusion(s) follow?",
                  "options": [
                    "Only I follows",
                    "Only II follows",
                    "Both I and II follow",
                    "Neither I nor II follows"
                  ],
                  "answer": 0,
                  "explanation": "All pens lie inside books, and books are disjoint from tables, so no pen is a table: I follows. II places every table inside pens, contradicting the data because tables lie outside books entirely. Hence only I follows.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Statements: Some cats are dogs. Some dogs are foxes. Conclusions: I. Some cats are foxes. II. Some foxes are cats. Which conclusion(s) follow?",
                  "options": [
                    "Only I follows",
                    "Only II follows",
                    "Both I and II follow",
                    "Neither I nor II follows"
                  ],
                  "answer": 3,
                  "explanation": "Both premises are particular and share only 'dogs'. The cats that are dogs and the foxes that are dogs may be different animals: with dogs = {1, 2}, cats = {1} and foxes = {2}, both premises hold but no cat is a fox. The valid conversions are 'Some dogs are cats' and 'Some dogs are foxes', so neither I nor II follows.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Statements: Some winners are leaders. No leader is a loser. Conclusions: I. Some winners are not losers. II. Some losers are winners. Which conclusion(s) follow?",
                  "options": [
                    "Only II follows",
                    "Both I and II follow",
                    "Only I follows",
                    "Neither I nor II follows"
                  ],
                  "answer": 2,
                  "explanation": "At least one winner is a leader, and no leader is a loser, so those winners are not losers: I follows. II is not forced: the winner-leaders are non-losers while other winners may or may not include losers; putting all losers outside winners satisfies the premises and makes II false. Hence only I follows.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the valid converse of 'All poets are writers' and explain why 'All A are B' and 'Some A are not B' form an either-or pair.",
                  "answer": "'Some writers are poets' is valid by conversion by limitation. 'Some A are not B' is the exact negation of 'All A are B', so one of them must be true; if neither follows alone, choose 'either I or II follows'."
                },
                {
                  "prompt": "In a row of six facing north, P is 4th from the left. What is P's position from the right? If Q is 5th from the right, how many sit between P and Q?",
                  "answer": "P is 6 − 4 + 1 = 3rd from the right. Q is 6 − 5 + 1 = 2nd from the left, so between positions 2 and 4 there is one person (position 3): 4 − 2 − 1 = 1."
                },
                {
                  "prompt": "Statements: All doctors are graduates; No graduate is illiterate. What definite conclusion follows about doctors and illiterates? Does 'Some graduates are doctors' follow?",
                  "answer": "No doctor is illiterate, since doctors lie inside graduates and graduates are disjoint from illiterates. Yes, 'Some graduates are doctors' follows by conversion by limitation from All doctors are graduates (assuming doctors exist)."
                }
              ]
            },
            {
              "id": "mental-problem-02",
              "title": "Data sufficiency ও logical deduction",
              "band": "P2",
              "priorityRank": 207,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Data-sufficiency and deduction items test whether the given information forces a single answer, not whether a plausible guess can be made; testing each statement or condition separately shows quickly when an extra assumption is doing the work.",
              "clusters": [
                {
                  "title": "Data sufficiency: format and answer decisions",
                  "minutes": 3,
                  "points": [
                    "A data-sufficiency item gives a question and two statements and asks whether they supply enough information to answer the question uniquely. You do not need the final value; proving exactly one answer is forced is enough, and two possible answers mean insufficient.",
                    "The five decisions: (1) alone sufficient; (2) alone sufficient; both together sufficient but neither alone; each alone sufficient; neither alone nor together sufficient. Match the wording and lettering in each question, because papers may order the choices differently.",
                    "For a value question ('What is x?'), a statement must leave exactly one value. For a yes/no question ('Is x greater than 3?'), it must force a definite yes or a definite no; two cases with different yes/no answers make it insufficient.",
                    "Test separately: use only the stem with statement (1), then restart from the stem with statement (2); never carry a restriction from (1) into the test of (2). Combine only if each fails alone, and then check whether together they leave exactly one answer.",
                    "Worked: Is x greater than 3? (1) x² = 25 gives x = 5 or −5, one yes and one no, so insufficient. (2) x + 2 = 7 gives x = 5, a definite yes, so (2) alone is sufficient. Never answer 'both together' when one statement already suffices."
                  ],
                  "check": {
                    "prompt": "Distinguish a sufficient statement in a value question from one in a yes/no question.",
                    "answer": "In a value question it must leave exactly one value; in a yes/no question it must force a definite yes or no, even if the numerical value is not unique."
                  }
                },
                {
                  "title": "Testing statements: cases and boundary traps",
                  "minutes": 3,
                  "points": [
                    "Check zero, negatives and fractions unless the stem restricts the domain. x² = 9 gives 3 or −3, and x² = 16 gives 4 or −4; for counts, candidates must be positive whole numbers, so reject negative or fractional roots there.",
                    "For inequalities watch boundaries: for 'Is x greater than 3?', x = 3 answers no, and x ≥ 3 does not force x greater than 3. Test the endpoint and one value on each side of the boundary.",
                    "Factor quadratics to expose values: x² − 5x + 6 = 0 gives (x − 2)(x − 3) = 0, so x = 2 or 3. That is insufficient for 'What is x?' and for 'Is x even?' (one yes, one no), but sufficient for 'Is x prime?' (both prime, so yes).",
                    "Worked value item: What is x? (1) x² = 16 allows 4 or −4, insufficient; (2) x is a positive even integer allows 2, 4, 6, insufficient; together x² = 16 and positive even force x = 4, so both together suffice. Stop as soon as two valid outcomes appear.",
                    "Watch hidden domains: ages, counts and floor numbers are positive integers, while algebra variables are real unless the stem says integer. Test the smallest allowed value (0 when allowed, 1 for a count) and a negative value before concluding that the answer is fixed."
                  ],
                  "check": {
                    "prompt": "Is x greater than 2? (1) x² = 4 (2) x is a positive integer. Which statement(s) are sufficient?",
                    "answer": "(1) alone: x² = 4 gives x = 2 or −2, and both answer no, a definite no. (2) alone allows x = 1 (no) or x = 3 (yes), so it is insufficient."
                  }
                },
                {
                  "title": "Conditional logic: if, only if and contrapositive",
                  "minutes": 3,
                  "points": [
                    "P → Q means 'if P then Q'; it is false only when P is true and Q is false. When P is false, Q may be true or false. P is the sufficient condition and Q the necessary condition.",
                    "The contrapositive 'if not Q then not P' is logically equivalent to P → Q. 'If it rains, the ground gets wet' is equivalent to 'If the ground is not wet, it did not rain'.",
                    "The converse Q → P and the inverse 'if not P then not Q' are not equivalent to P → Q. From the true statement 'If a number is divisible by 6, it is divisible by 3', the converse fails for 3 and the inverse fails for 9.",
                    "'P if Q' means Q → P (Q sufficient for P), while 'P only if Q' means P → Q (Q necessary for P). 'You can board only if you have a ticket' means board → ticket; a ticket does not prove you boarded. 'If and only if' asserts both directions.",
                    {
                      "type": "strip",
                      "title": "Valid argument forms",
                      "steps": [
                        {
                          "label": "Modus ponens",
                          "example": "P, and P → Q, so Q"
                        },
                        {
                          "label": "Modus tollens",
                          "example": "not Q, and P → Q, so not P"
                        },
                        {
                          "label": "Hypothetical syllogism",
                          "example": "P → Q and Q → R, so P → R"
                        }
                      ],
                      "contrast": {
                        "good": "These three forms are valid",
                        "bad": "Affirming the consequent (Q, so P) and denying the antecedent (not P, so not Q) are invalid"
                      }
                    }
                  ],
                  "check": {
                    "prompt": "Write the contrapositive of 'If a shape is a square, it has four equal sides', and say whether the converse follows.",
                    "answer": "'If a shape does not have four equal sides, it is not a square' (equivalent). The converse, 'If a shape has four equal sides, it is a square', does not follow: a rhombus has four equal sides but need not be a square."
                  }
                },
                {
                  "title": "Deduction, quantifiers and counterexamples",
                  "minutes": 3,
                  "points": [
                    "Negate quantifiers exactly: 'All A are B' negates to 'Some A are not B' (at least one counterexample), not 'No A is B'; 'Some A are B' negates to 'No A is B'; 'No A is B' negates to 'Some A are B'.",
                    "'Must be true' asks what holds in every arrangement consistent with the clues; 'could be true' asks only whether one consistent case makes it true. A possible but unforced option is wrong for 'must be true'.",
                    "Use the counterexample method: to reject a conclusion, build one allowed arrangement where all premises hold and the conclusion fails. One counterexample defeats 'must be true'; to accept a conclusion, show that no counterexample exists.",
                    "Worked: All singers are performers; No performer is shy; Some singers are teachers. No singer is shy is forced (singers lie inside performers, disjoint from shy), and Some teachers are performers is forced (teacher-singers are performers). No teacher is shy is not forced, since other teachers may be shy.",
                    "In constraint puzzles, list only the cases satisfying every clue. If two cases remain and the asked item differs, answer 'cannot be determined'; if both agree, it is determined. Remember that 'Only A are B' means All B are A, so swap the terms before drawing circles."
                  ],
                  "check": {
                    "prompt": "Clues: All singers are performers; No performer is shy; Some singers are teachers. Which are forced: (a) No singer is shy, (b) Some teachers are performers, (c) No teacher is shy?",
                    "answer": "(a) and (b) are forced: singers lie inside performers, who are disjoint from shy people, and the teacher-singers are performers. (c) is not forced because other teachers may be shy."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Is n a positive integer? (1) n² = 16 (2) n > 0",
                  "options": [
                    "Statement (1) alone is sufficient, but statement (2) alone is not.",
                    "Statement (2) alone is sufficient, but statement (1) alone is not.",
                    "Both statements together are sufficient, but neither statement alone is.",
                    "Each statement alone is sufficient."
                  ],
                  "answer": 2,
                  "explanation": "(1) gives n = 4 or −4, so insufficient; (2) allows positive non-integers such as 0.5 as well as positive integers, so insufficient. Together n² = 16 and n > 0 force n = 4, a positive integer; only 'both together' fits, and 'each alone' fails.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What is the value of x? (1) x² = 9 (2) x is an odd integer",
                  "options": [
                    "Statement (1) alone is sufficient, but statement (2) alone is not.",
                    "Statement (2) alone is sufficient, but statement (1) alone is not.",
                    "Both statements together are sufficient, but neither statement alone is.",
                    "Neither statement alone nor both statements together are sufficient."
                  ],
                  "answer": 3,
                  "explanation": "(1) gives x = 3 or −3, two values, so insufficient; (2) allows many odd integers such as 1, 3 and 5, so insufficient. Together, both 3 and −3 are odd integers with square 9, so two values remain; do not assume an odd integer must be positive.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "If the door is locked, the alarm is on. The alarm is not on. Which conclusion definitely follows?",
                  "options": [
                    "The door is locked.",
                    "The door is not locked.",
                    "The door may or may not be locked.",
                    "If the door is unlocked, the alarm is on."
                  ],
                  "answer": 1,
                  "explanation": "The premises are locked → alarm on and not (alarm on). Modus tollens gives not (door locked), so the door is not locked. 'Locked' affirms the consequent, 'may or may not' ignores the forced conclusion, and the last conditional is not equivalent to the premise.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A candidate is selected only if she passes the written test. Rina was selected. Which conclusion definitely follows?",
                  "options": [
                    "Rina passed the written test.",
                    "Rina did not pass the written test.",
                    "Everyone who passed the written test was selected.",
                    "Rina may not have passed the written test."
                  ],
                  "answer": 0,
                  "explanation": "'Selected only if passed' means selected → passed, so Rina's selection forces that she passed. Passing is necessary, not sufficient, so 'everyone who passed was selected' does not follow; the other options contradict or weaken the conclusion.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "If a number is divisible by 6, it is divisible by 3. Which statement is logically equivalent to this?",
                  "options": [
                    "If a number is divisible by 3, it is divisible by 6.",
                    "If a number is not divisible by 6, it is not divisible by 3.",
                    "If a number is not divisible by 3, it is not divisible by 6.",
                    "A number is divisible by 6 if and only if it is divisible by 3."
                  ],
                  "answer": 2,
                  "explanation": "The equivalent statement is the contrapositive: not divisible by 3 → not divisible by 6, since every multiple of 6 is a multiple of 3. A is the converse, B the inverse (both fail for 9), and D is a biconditional that fails for 9.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What is the value of x? (1) 3x + 6 = 18 (2) x² = 16",
                  "options": [
                    "Statement (1) alone is sufficient, but statement (2) alone is not.",
                    "Statement (2) alone is sufficient, but statement (1) alone is not.",
                    "Both statements together are sufficient, but neither statement alone is.",
                    "Each statement alone is sufficient."
                  ],
                  "answer": 0,
                  "explanation": "(1) gives 3x = 12, so x = 4, exactly one value: sufficient. (2) gives x = 4 or −4, two values: insufficient. Since (1) alone settles the question, 'both together' is wrong and 'each alone' fails because (2) is ambiguous.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "List the five data-sufficiency decisions in words and explain how a yes/no question differs from a value question.",
                  "answer": "(1) alone; (2) alone; both together but neither alone; each alone; neither alone nor together. A value question needs exactly one value; a yes/no question needs a definite yes or no, and different answers across cases make a statement insufficient."
                },
                {
                  "prompt": "Write the contrapositive, converse and inverse of 'If P then Q', say which is equivalent to the original, and translate 'P only if Q'.",
                  "answer": "Contrapositive: if not Q then not P (equivalent). Converse: if Q then P (not equivalent). Inverse: if not P then not Q (not equivalent). 'P only if Q' means P → Q, so Q is necessary for P."
                },
                {
                  "prompt": "Is x = 3? (1) x is a prime number less than 5 (2) x is an even number greater than 1. Decide each statement separately, then together.",
                  "answer": "(1) alone allows x = 2 or 3, giving different answers, so insufficient. (2) alone allows 2, 4, 6, ... including values not 3, so insufficient. Together only x = 2 is prime, below 5, even and above 1, so 'Is x = 3?' is a definite no and both together are sufficient."
                }
              ]
            }
          ]
        },
        {
          "id": "mental-language-mechanical",
          "title": "বানান, ভাষা ও যান্ত্রিক দক্ষতা",
          "overview": "Spelling-language reasoning এবং যান্ত্রিক চিত্র-নীতি।",
          "cards": [
            {
              "id": "mental-spelling-01",
              "title": "Spelling ও language reasoning",
              "band": "P2",
              "priorityRank": 208,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Spelling and language-usage items are decided by checking word form, word class and standard traps instead of trusting how a word sounds.",
              "clusters": [
                {
                  "title": "English spelling: double letters, silent letters and word families",
                  "minutes": 3,
                  "points": [
                    "Learn high-value words letter by letter: accommodate (double c, double m), necessary (one c, double s), occurrence (double c, double r), committee (double m, double t, double e), recommend/recommendation (one c, double m), embarrass (double r, double s) but harass (one r, double s).",
                    "Other standard forms: separate (sep-a-rate, no doubled letter), privilege (no d: p-r-i-v-i-l-e-g-e), maintenance (main-ten-ance), millennium (double l, double n), questionnaire (double n), parallel (double l), definitely (de-fi-nite-ly) and liaison (l-i-a-i-s-o-n).",
                    "Split an unknown word into syllables and check each part: ac-com-mo-date, nec-es-sary, oc-cur-rence, rec-om-men-da-tion. A syllable you can pronounce clearly is easier to compare with a related word such as 'recommend' or 'occur'.",
                    "Silent letters must be memorised visually, not heard: knife, psychology, pneumonia, debt, receipt, island, colonel and queue. In each case a letter is written but not sounded, so sounding out the word can suggest a wrong spelling.",
                    "British and American spellings differ (colour/color, centre/center, programme/program, organise/organize); in a BCS-style item all four options normally follow one convention, so keep the convention of the stem and do not mix them."
                  ],
                  "check": {
                    "prompt": "Which spelling is correct: recommendation or recomendation, and why?",
                    "answer": "recommendation: recommend has one c and a double m, so rec-om-men-da-tion keeps one c and two m's."
                  }
                },
                {
                  "title": "Suffixes, prefixes and letter rules",
                  "minutes": 3,
                  "points": [
                    "'I before e except after c' works only when the sound is a long e: believe, chief, piece, receive, deceive, ceiling. Exceptions include weird, seize, leisure, either, neither, height, weight, eight, foreign and their.",
                    "-able usually attaches to a complete word (comfort-able, suit-able, accept-able, manage-able, notice-able), while -ible is used in many older roots (visible, possible, terrible, sensible, flexible, responsible, divisible, permissible). The -able words manage and notice keep the e to keep c and g soft.",
                    "Drop a silent final e before a vowel suffix: make -> making, write -> writing, arrive -> arrival; keep it before a consonant suffix: hope -> hopeful, care -> careful. A single -l suffix appears in careful, beautiful and helpful, but the adverb fully has double l.",
                    "Double the final consonant of a multisyllable verb only when the last syllable is stressed and ends in one vowel plus one consonant: begin -> beginning, occur -> occurred, prefer -> preferred, permit -> permitted; but visit -> visited, open -> opened and offer -> offered keep one consonant.",
                    "For y-endings, change y to i after a consonant (carry -> carried, happy -> happily, study -> studied) but keep y after a vowel (play -> played, enjoy -> enjoyed, employ -> employer). Prefixes follow the root: il- before l (illegal, illegible), ir- before r (irregular, irresponsible), im- before m, p and b (immature, impossible, imbalance).",
                    "Word-ending families: exceed, proceed and succeed take -ceed; supersede alone takes -sede; concede, precede and recede take -cede. Noun or sound patterns help with -tion/-sion: explain -> explanation, decide -> decision, permit -> permission, transmit -> transmission."
                  ],
                  "check": {
                    "prompt": "Why is 'beginning' spelt with double n while 'visiting' has one n?",
                    "answer": "In begin the stress is on the last syllable (be-GIN), so the n doubles before -ing; in visit the stress is on the first syllable (VIS-it), so the n stays single."
                  }
                },
                {
                  "title": "Confusable words and sentence-level usage",
                  "minutes": 3,
                  "points": [
                    "affect is usually a verb meaning to influence; effect is usually a noun meaning result ('have an effect on') and only rarely a verb meaning to bring about ('effect a change'). principal means main or head of an institution; principle means a rule or belief.",
                    "Choose the right possessive or contraction: its = belonging to it, it's = it is/has; their = belonging to them, there = place, they're = they are; your = belonging to you, you're = you are; whose = belonging to whom, who's = who is/has.",
                    "Noun/verb pairs: advice (noun) / advise (verb); practice (noun in British usage) / practise (verb); licence (noun) / license (verb); device (noun) / devise (verb); breath (noun) / breathe (verb); loose (not tight) / lose (misplace); quiet (silence) / quite (rather); than (comparison) / then (time).",
                    "Meaning pairs: complement = that which completes; compliment = praise. stationary = not moving; stationery = writing materials. accept = receive; except = excluding. adapt = adjust; adopt = take as one's own. eligible = qualified; illegible = unreadable. farther = physical distance; further = additional. fewer for countable nouns; less for uncountable or mass quantities.",
                    "Preposition and verb pairs: beside = next to, besides = in addition; between = two items, among = more than two; lie (intransitive) = recline, lay (transitive) = put something down; rise = go up by itself, raise = lift something; sit = be seated, set = place something. desert = dry land or abandon; dessert = sweet dish."
                  ],
                  "check": {
                    "prompt": "Fill in: 'The medicine had no ___ on her, though it did not ___ her appetite.'",
                    "answer": "effect (noun = result); affect (verb = influence)."
                  }
                },
                {
                  "title": "Bangla spelling traps and elimination strategy",
                  "minutes": 4,
                  "points": [
                    "Bangla standard forms: মুহূর্ত (not মুহুর্ত), পিপীলিকা (not পিপিলিকা), উজ্জ্বল (not উজ্জল), সমীচীন (not সমিচীন), শুভেচ্ছা (not শুভেছা), উচ্ছ্বাস (not উচ্ছাস), কুৎসিত (not কুচ্ছিত), তীক্ষ্ণ (not তিক্ষ্ণ), ভ্রূণ (not ভ্রুন) and মূমূর্ষু (not মুমুর্ষু).",
                    "More standard forms: কৌতূহল (not কৌতুহল), মনীষী (not মনিষী), ভবিষ্যৎ (not ভবিষ্যত), দুরবস্থা (not দূরবস্থা), স্বায়ত্তশাসন (not স্বায়ত্বশাসন) and পাণ্ডুলিপি (not পান্ডুলিপি). The long ি/ী and ু/ূ signs and the conjunct consonants are the main points to check.",
                    "Root-and-prefix test: দুরবস্থা = দুর্ + অবস্থা (bad condition), not দূর (far); স্বায়ত্তশাসন = স্বায়ত্ত + শাসন (self-rule); শুভেচ্ছা = শুভ + ইচ্ছা, which explains the চ্ছ conjunct; উজ্জ্বল keeps জ্জ্ব (জ + জ + ব).",
                    "Elimination procedure for English choices: first discard options that break a fixed part (for example a missing doubled letter in accommodate), then compare the remaining options syllable by syllable, and finally test the word class in the sentence. Two wrong options usually repeat the same fault, so one check can remove them together.",
                    "Do not trust sound alone: 'definitely' is not 'definately', 'separate' is not 'seperate', 'pronunciation' keeps 'nunci' (not 'pronounciation'), and 'mischievous' has three syllables and no extra 'i' after the v. When two forms both look possible, name the root or suffix rule that decides the choice."
                  ],
                  "check": {
                    "prompt": "Which is correct in standard Bangla: 'স্বায়ত্তশাসন' or 'স্বায়ত্বশাসন', and how do you link it to its parts?",
                    "answer": "স্বায়ত্তশাসন = স্বায়ত্ত + শাসন; the ত্ত conjunct belongs to স্বায়ত্ত, so the spelling keeps ত্ত and then শাসন."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Which spelling is correct?",
                  "options": [
                    "recomendation",
                    "recommendation",
                    "recommandation",
                    "reccommendation"
                  ],
                  "answer": 1,
                  "explanation": "'recommendation' is built from 'recommend' (one c, double m) plus '-ation': r-e-c-o-m-m-e-n-d-a-t-i-o-n. 'recomendation' drops one m, 'recommandation' changes the vowel before -dation, and 'reccommendation' wrongly doubles the c as well as the m.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Choose the correctly spelt word.",
                  "options": [
                    "occurence",
                    "ocurrence",
                    "occurrence",
                    "occurrance"
                  ],
                  "answer": 2,
                  "explanation": "'occurrence' has double c and double r: o-c-c-u-r-r-e-n-c-e, from 'occur' + '-ence' (occurred, occurring). 'occurence' drops one r, 'ocurrence' drops one c, and 'occurrance' uses the wrong vowel before -nce.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence uses the word correctly?",
                  "options": [
                    "Lack of sleep can affect your concentration.",
                    "The new rule will effect everyone in the office from Monday.",
                    "The medicine had no affect on the patient's fever.",
                    "Her speech made a strong affect on the audience."
                  ],
                  "answer": 0,
                  "explanation": "In A, 'affect' is the verb meaning 'to influence', which fits the sentence. B needs the verb 'affect'; 'effect' as a verb means 'to bring about' and does not fit 'everyone'. C and D need the noun 'effect' ('have an effect on', 'made a strong effect on'), because 'affect' is being used where a noun is required.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Fill the blanks: 'The ___ reason for the delay was a breach of the company's basic ___.'",
                  "options": [
                    "principle, principal",
                    "principal, principal",
                    "principle, principle",
                    "principal, principle"
                  ],
                  "answer": 3,
                  "explanation": "'principal' means main or head, so it describes the reason; 'principle' means a rule or belief, so the breach is of a principle. Options A and C use 'principle' as an adjective, and B repeats 'principal' where a rule is meant.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which sentence is correct in both spelling and usage?",
                  "options": [
                    "The company revised it's safety policy last year.",
                    "Their going to announce the results tomorrow morning.",
                    "The team celebrated its first victory at the stadium.",
                    "The files are over they're on the top shelf."
                  ],
                  "answer": 2,
                  "explanation": "C uses 'its', the possessive form meaning 'belonging to it', correctly. A needs 'its' (it's = it is or it has); B needs 'They're' (= they are); D needs 'there' (= in that place) and would then read 'over there on the top shelf'.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which Bangla spelling is correct?",
                  "options": [
                    "স্বায়ত্তশাসন",
                    "স্বায়ত্বশাসন",
                    "স্বায়ত্তসাশন",
                    "স্বায়ত্বসাশন"
                  ],
                  "answer": 0,
                  "explanation": "'স্বায়ত্তশাসন' is formed from 'স্বায়ত্ত' + 'শাসন' (self-rule). It keeps the full ত্ত conjunct and the শ of শাসন; 'স্বায়ত্বশাসন' is the familiar wrong form that drops a ত and places the ত্ব conjunct wrongly, while C and D also replace শ with স.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the 'i before e' rule with its condition and four exceptions, and give the -able/-ible examples.",
                  "answer": "i before e when the sound is long e, except after c (receive, ceiling); exceptions include weird, seize, leisure, either; -able in comfortable, manageable, noticeable and -ible in visible, possible, responsible."
                },
                {
                  "prompt": "Distinguish affect/effect, principal/principle, stationary/stationery, complement/compliment and advice/advise with a short phrase for each.",
                  "answer": "affect = verb influence, effect = noun result; principal = main/head, principle = rule; stationary = not moving, stationery = writing materials; complement = completes, compliment = praise; advice = noun, advise = verb."
                },
                {
                  "prompt": "Give the standard Bangla spellings of মুহূর্ত, পিপীলিকা, উজ্জ্বল, সমীচীন, শুভেচ্ছা and স্বায়ত্তশাসন.",
                  "answer": "মুহূর্ত, পিপীলিকা, উজ্জ্বল, সমীচীন, শুভেচ্ছা, স্বায়ত্তশাসন."
                }
              ]
            },
            {
              "id": "mental-mechanical-01",
              "title": "Simple machines ও motion",
              "band": "P2",
              "priorityRank": 209,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Simple machines and motion questions reward knowing the lever classes, mechanical advantage and graph rules; one formula covers many diagram-free items.",
              "clusters": [
                {
                  "title": "Work, mechanical advantage, velocity ratio and efficiency",
                  "minutes": 3,
                  "points": [
                    "MA = load ÷ effort and VR = effort distance ÷ load distance = speed of effort ÷ speed of load; both are unit-free ratios. Efficiency = (useful work output ÷ work input) × 100% = (MA ÷ VR) × 100%. An ideal frictionless machine has MA = VR and 100% efficiency; real machines fall below 100% because friction and moving parts waste energy as heat.",
                    "Work = force × distance moved along the force (joule); power = work ÷ time (watt). Lubrication and streamlining raise efficiency, but no machine creates energy: it trades a smaller force for a longer distance.",
                    "The six classical simple machines are the lever, pulley, inclined plane, wedge, screw and wheel-and-axle. A wedge is a double inclined plane (knife, axe, chisel); a screw is an inclined plane wrapped round a cylinder (screw jack); a door knob is wheel-and-axle.",
                    "Since efficiency = (MA ÷ VR) × 100% and VR equals the MA of an ideal machine, efficiency also equals ideal effort ÷ actual effort × 100%. An efficiency above 100% signals inverted quantities or a calculation error."
                  ],
                  "check": {
                    "prompt": "A machine has MA = 4 and VR = 5. Find its efficiency and say whether it is ideal.",
                    "answer": "Efficiency = (4 ÷ 5) × 100% = 80%; it is not ideal, since an ideal machine has MA = VR and 100% efficiency."
                  }
                },
                {
                  "title": "Levers and pulleys: classes, moments and rope sections",
                  "minutes": 3,
                  "points": [
                    "Lever principle (moments): load × load arm = effort × effort arm, each arm being the perpendicular distance from the fulcrum. Class 1 has the fulcrum between load and effort (seesaw, crowbar, beam balance, pliers); its MA can be above, equal to or below 1 depending on the fulcrum position.",
                    "Class 2 has the load between fulcrum and effort (wheelbarrow, nutcracker, bottle opener, stapler): the effort arm is longer, so MA > 1. Class 3 has the effort between fulcrum and load (tweezers, sugar tongs, human forearm): the load arm is longer, so MA < 1, giving greater speed or control over a shorter effort distance.",
                    "Fixed pulley: axle fixed, it changes only the direction of effort, so VR = MA = 1. Movable pulley: the axle rises with the load and two rope sections support it, so ideal MA = VR = 2. In a block-and-tackle, count only the rope sections pulling upward on the movable block: ideal MA = VR = n, effort = load ÷ n, and rope pulled = n × load rise.",
                    "Inclined plane: ideal MA = VR = slope length ÷ height = 1 ÷ sin θ, where θ is the angle to the horizontal. A gentler, longer ramp lowers the effort but pulls through a longer distance; friction lowers efficiency. A wedge uses the same sloping-face idea, and a screw converts rotation into slow linear motion."
                  ],
                  "check": {
                    "prompt": "A 900 N load is raised by a block-and-tackle with 3 supporting rope sections. Find the ideal effort and the rope length pulled to raise the load 2 m.",
                    "answer": "Ideal effort = 900 ÷ 3 = 300 N; rope pulled = 3 × 2 = 6 m."
                  }
                },
                {
                  "title": "Motion: speed, velocity, acceleration and Newton's laws",
                  "minutes": 3,
                  "points": [
                    "Distance is a scalar (total path length); displacement is a vector (straight-line change in position). Speed = distance ÷ time; velocity = displacement ÷ time with direction. Average speed = total distance ÷ total time; average velocity = total displacement ÷ total time. Convert km/h to m/s by × 5/18 (72 km/h = 20 m/s), and m/s to km/h by × 18/5.",
                    "Acceleration = (v - u) ÷ t, unit m/s²; negative acceleration along the motion is retardation. For uniform acceleration: v = u + at, s = ut + ½at², v² = u² + 2as, and s = ((u + v) ÷ 2)t.",
                    "Newton's first law (inertia): a body keeps its rest or constant velocity unless a net external force acts, so balanced forces mean zero acceleration rather than zero speed. Second law: F = ma (net force = rate of change of momentum p = mv). Third law: every action has an equal and opposite reaction on a different body, so the pair never cancels on one body.",
                    "Impulse = force × time = change in momentum (F·t = mv - mu); lengthening impact time with airbags or bent knees reduces force. Mass (kg) is constant; weight = mass × g (newton), with g ≈ 9.8 m/s² at the Earth's surface (about 1/6 of that on the Moon). In uniform circular motion, speed is constant but velocity changes direction continuously, so acceleration v²/r points to the centre; the perpendicular centripetal force does no work."
                  ],
                  "check": {
                    "prompt": "A car speeds up from 10 m/s to 25 m/s in 5 s. Find its acceleration and the distance covered.",
                    "answer": "a = (25 - 10) ÷ 5 = 3 m/s²; s = ut + ½at² = 10×5 + ½×3×25 = 87.5 m."
                  }
                },
                {
                  "title": "Motion graphs, free fall and exam traps",
                  "minutes": 4,
                  "points": [
                    "Distance-time graph: the gradient gives speed; a straight line is uniform speed; a horizontal line means the body is at rest; a curve means changing speed. On a displacement-time graph, a downward slope means motion back toward the origin.",
                    "Velocity-time graph: the gradient gives acceleration (negative gradient = retardation); a straight line through the origin is uniform acceleration from rest; a horizontal line is constant velocity; the area between the graph and the time axis gives displacement. Two crossing lines mean equal velocities, not necessarily equal positions unless the enclosed areas match.",
                    "Free fall from rest (ignoring air resistance): v = gt, h = ½gt², v² = 2gh, t = √(2h/g). For h = 45 m and g = 10 m/s², t = √9 = 3 s and v = 30 m/s. A body thrown upward slows at g; at its highest point v = 0 but acceleration is still g downward, and total flight time back to the launch point is 2u/g.",
                    "Standard traps: mixing MA with VR or writing efficiency above 100%; treating action-reaction as forces on one body; assuming zero velocity means zero acceleration; using distance instead of displacement for average velocity; forgetting the km/h to m/s conversion; and reading area for speed or slope for displacement on the wrong graph."
                  ],
                  "check": {
                    "prompt": "A ball thrown vertically upward reaches its highest point after 2 s (g = 10 m/s²). Find the initial speed and maximum height.",
                    "answer": "0 = u - 10×2 gives u = 20 m/s; h = u²/(2g) = 400/20 = 20 m (also ½gt² = ½×10×4 = 20 m)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "A machine lifts a load of 600 N when an effort of 150 N is applied, and its velocity ratio is 5. What is its efficiency?",
                  "options": [
                    "75%",
                    "80%",
                    "100%",
                    "125%"
                  ],
                  "answer": 1,
                  "explanation": "MA = load ÷ effort = 600 ÷ 150 = 4, so efficiency = (MA ÷ VR) × 100% = (4 ÷ 5) × 100% = 80%. 125% inverts the ratio (5 ÷ 4), 100% assumes an ideal machine with MA = VR, and 75% would require an effort of 160 N.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which list gives only class 3 levers?",
                  "options": [
                    "Seesaw, crowbar and beam balance",
                    "Wheelbarrow, nutcracker and bottle opener",
                    "Tweezers, sugar tongs and the human forearm",
                    "Fixed pulley, inclined plane and screw"
                  ],
                  "answer": 2,
                  "explanation": "A class 3 lever puts the effort between the fulcrum and the load, so the effort arm is shorter than the load arm; tweezers, sugar tongs and the forearm fit. A gives class 1 levers (fulcrum in the middle), B gives class 2 levers (load in the middle), and D is not a list of levers.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "An object starts from rest and moves with uniform acceleration 2 m/s² for 5 s. What distance does it cover?",
                  "options": [
                    "10 m",
                    "5 m",
                    "50 m",
                    "25 m"
                  ],
                  "answer": 3,
                  "explanation": "s = ut + ½at² = 0 + ½ × 2 × 25 = 25 m. 10 m is the final speed (v = at) wrongly treated as distance; 50 m uses final speed × time (10 × 5), assuming that speed throughout; 5 m omits the square on time.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A book rests on a horizontal table. Which statement about the normal force exerted by the table on the book is correct?",
                  "options": [
                    "Its reaction is the book pushing downward on the table with an equal force.",
                    "Its reaction is the gravitational pull of the Earth on the book.",
                    "The normal force and its reaction both act on the book and cancel each other.",
                    "The reaction is smaller than the normal force because the book also has weight."
                  ],
                  "answer": 0,
                  "explanation": "By Newton's third law, the reaction to the table pushing up on the book is the book pushing down on the table with equal magnitude; the forces act on different bodies. Weight is the Earth's pull, whose partner is the book pulling up on the Earth. Action-reaction pairs are always equal and never cancel on one body.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A stone moves in a horizontal circle at constant speed. Which statement is true?",
                  "options": [
                    "Its velocity is constant because its speed is constant.",
                    "Its acceleration is zero because its speed is constant.",
                    "Its acceleration points toward the centre of the circle and its velocity changes continuously.",
                    "The centripetal force does positive work on the stone and increases its kinetic energy."
                  ],
                  "answer": 2,
                  "explanation": "Velocity is a vector; in uniform circular motion the direction changes continuously although speed is constant, so velocity changes and an acceleration v²/r points to the centre, ruling out A and B. The centripetal force is perpendicular to velocity, does no work and leaves kinetic energy constant, ruling out D.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The distance-time graph of a body is a straight line parallel to the time axis at a fixed non-zero distance. Which description is correct?",
                  "options": [
                    "The body moves with uniform speed in a straight line.",
                    "The body moves with uniform acceleration.",
                    "The body's speed increases uniformly with time.",
                    "The body is at rest at a fixed distance from the starting point."
                  ],
                  "answer": 3,
                  "explanation": "On a distance-time graph the gradient is speed; a horizontal line has zero gradient, so speed is zero and the body stays at rest at that fixed distance. A needs a sloping straight line, while B and C need a curved distance-time graph whose gradient changes.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Define mechanical advantage, velocity ratio and efficiency with formulas, and explain why a real machine's efficiency is below 100%.",
                  "answer": "MA = load ÷ effort; VR = effort distance ÷ load distance; efficiency = (MA ÷ VR) × 100%; friction and moving parts waste input work as heat, so output work is less than input work (an ideal machine has MA = VR)."
                },
                {
                  "prompt": "Give the three lever classes with two examples each, state which classes always have MA > 1 and MA < 1, and give the ideal MA of a fixed pulley, movable pulley and inclined plane.",
                  "answer": "Class 1: seesaw, crowbar (fulcrum between); class 2: wheelbarrow, nutcracker (load between; MA > 1); class 3: tweezers, forearm (effort between; MA < 1); fixed pulley MA = 1, movable pulley MA = 2, inclined plane MA = length ÷ height."
                },
                {
                  "prompt": "State Newton's three laws, the three uniform-acceleration equations, and what the gradient and area of a velocity-time graph represent.",
                  "answer": "Inertia; F = ma; equal and opposite action-reaction on different bodies; v = u + at, s = ut + ½at², v² = u² + 2as; velocity-time gradient = acceleration, area = displacement."
                }
              ]
            },
            {
              "id": "mental-mechanical-02",
              "title": "Mechanical diagrams ও visual reasoning",
              "band": "P2",
              "priorityRank": 210,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-2",
              "ready": true,
              "why": "Mechanical diagrams test direction, speed and balance rules for gears, belts and pulleys; trace each link once instead of guessing from the picture.",
              "clusters": [
                {
                  "title": "Gears and gear trains: direction, ratio and torque",
                  "minutes": 3,
                  "points": [
                    "Two meshing gears turn in opposite directions. An idler gear between them reverses direction again, so driver and driven turn the same way; its teeth cancel in (N_driver ÷ N_idler) × (N_idler ÷ N_driven), so an idler changes direction only, not the ratio.",
                    "For a driver with N₁ teeth and a driven gear with N₂ teeth, speed of driven ÷ speed of driver = N₁ ÷ N₂, and ideally torque of driven ÷ torque of driver = N₂ ÷ N₁: more teeth mean slower rotation and greater torque.",
                    "Direction rule: count external meshes from driver to final driven gear; odd reverses direction, even keeps it (one mesh = opposite, two = same, three = opposite). Compound gears fixed on one shaft turn together at the same speed and direction; for A driving B, with C on B's shaft driving D, speed D ÷ speed A = (N_A ÷ N_B) × (N_C ÷ N_D).",
                    "Worked example: A (20 teeth) drives B (40 teeth); C (10 teeth) on B's shaft drives D (30 teeth). Speed ratio D/A = (20 ÷ 40) × (10 ÷ 30) = 1/6, so D turns six times more slowly than A, in the same direction (two meshes), with six times the torque ideally."
                  ],
                  "check": {
                    "prompt": "Gear P (15 teeth) turns clockwise and meshes directly with gear Q (45 teeth). Find Q's speed relative to P and its direction.",
                    "answer": "Q turns 15 ÷ 45 = 1/3 as fast as P, anticlockwise, with ideally three times P's torque."
                  }
                },
                {
                  "title": "Belts, pulleys and rope systems",
                  "minutes": 3,
                  "points": [
                    "An open belt makes two pulleys turn in the same direction; a crossed belt makes them turn in opposite directions. Belt speed is the same at both rims (ignoring slip), so rpm × diameter is constant: rpm_driven = rpm_driver × (D_driver ÷ D_driven). The smaller pulley turns faster; the larger driven pulley receives proportionally greater torque.",
                    "Example: a 10 cm pulley at 900 rpm drives a 30 cm pulley by an open belt at 300 rpm, same direction; a crossed belt keeps 300 rpm but reverses direction. A fixed pulley changes only effort direction (MA = VR = 1); a movable pulley supported by two rope sections has ideal MA = VR = 2.",
                    "Block-and-tackle: with n rope sections pulling upward on the movable block, ideal effort = load ÷ n, ideal MA = VR = n, rope pulled = n × load rise. Example: a 480 N load with n = 4 needs ideally 120 N; if actual effort is 160 N, MA = 480 ÷ 160 = 3 and efficiency = (3 ÷ 4) × 100% = 75%.",
                    "Rope-counting trap: a section tied to a fixed support or leading only to the pulling hand does not count unless it pulls upward on the movable block. A fixed pulley redirecting the rope changes direction only, not MA; adding a movable pulley raises n by 2 (or by 1 if one rope end is fixed), so recount supporting sections."
                  ],
                  "check": {
                    "prompt": "A block-and-tackle has 5 supporting rope sections and lifts a 1000 N load with an actual effort of 250 N. Find the efficiency.",
                    "answer": "MA = 1000 ÷ 250 = 4; VR = 5; efficiency = (4 ÷ 5) × 100% = 80%."
                  }
                },
                {
                  "title": "Moments, beams and balance",
                  "minutes": 3,
                  "points": [
                    "Moment (torque) = force × perpendicular distance from the pivot to the line of action, unit newton metre (N·m). A balanced beam has total clockwise moment = total anticlockwise moment about the pivot (principle of moments).",
                    "Worked example: a uniform metre ruler pivoted at the 30 cm mark carries a 40 N weight at the 10 cm mark. Its moment is 40 × (30 - 10) = 800 N·cm; a 20 N weight opposite needs arm 800 ÷ 20 = 40 cm, i.e. at the 30 + 40 = 70 cm mark. Distances are measured from the pivot, never from the ends.",
                    "A uniform rod's weight acts at its centre of gravity. A 4 m uniform plank weighing 200 N, pivoted at the left end and supported at the right, gives support × 4 = 200 × 2, so each end carries 100 N. For beams use upward forces = downward forces together with sum of moments = 0, pivoting at one unknown to eliminate it.",
                    "On a seesaw m₁d₁ = m₂d₂, so the lighter person sits farther from the fulcrum. A couple is two equal, opposite, parallel forces with separated lines of action; it tends to rotate a body without net linear motion."
                  ],
                  "check": {
                    "prompt": "A 2 m uniform plank of weight 100 N is pivoted at its centre. A 150 N load sits 0.4 m left of the centre. How far right of the centre must a 60 N effort act, and why is the plank's weight ignored?",
                    "answer": "150 × 0.4 = 60 × d gives d = 1.0 m right; the plank's weight acts at the pivot, so its moment arm is zero."
                  }
                },
                {
                  "title": "Ramps, screws, wheels and diagram strategy",
                  "minutes": 4,
                  "points": [
                    "Inclined plane: ideal MA = slope length ÷ vertical height = 1 ÷ sin θ. A 5 m ramp rising 1 m has ideal MA = 5, so a 300 N crate needs 60 N along the ramp; work check: 60 × 5 = 300 J = 300 × 1. The force is reduced only by pulling through a longer distance, and friction lowers efficiency.",
                    "Wedge: two inclined planes back to back; ideal MA = length ÷ width (thickness), so a thinner, longer wedge multiplies force more. Screw: an inclined plane wrapped round a cylinder; pitch = distance between adjacent threads. A screw jack turned by a handle of radius R has VR = 2πR ÷ pitch; smaller pitch gives larger VR and slower lifting. Wheel-and-axle with wheel radius R and axle radius r has ideal VR = R ÷ r.",
                    "Diagram strategy: mark every moving part with an arrow; locate the pivot or axis; count meshes, belt type or supporting rope sections; decide direction and speed separately; then multiply stage ratios and check the parity of reversals. Tracing each link once avoids guessing from the overall drawing.",
                    "Standard traps: assuming an idler gear changes speed; mixing diameter and radius in one problem; counting a rope section that does not support the movable block; measuring a moment arm along the beam instead of perpendicular from the pivot; forgetting the beam's own weight at its centre of gravity; inverting the speed ratio when a larger driven gear should turn more slowly; and writing efficiency above 100%."
                  ],
                  "check": {
                    "prompt": "A screw jack has a handle of turning radius 50 cm and a pitch of 2 mm. Find its velocity ratio (π ≈ 3.14).",
                    "answer": "VR = 2πR ÷ pitch = (2 × 3.14 × 50) ÷ 0.2 = 1570."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Gear A has 24 teeth and turns clockwise at 300 rpm. It meshes with an idler gear of 12 teeth, which meshes with Gear B of 36 teeth. How does Gear B turn?",
                  "options": [
                    "Anticlockwise at 200 rpm",
                    "Clockwise at 450 rpm",
                    "Clockwise at 200 rpm",
                    "Anticlockwise at 450 rpm"
                  ],
                  "answer": 2,
                  "explanation": "Two meshes reverse direction twice, so B turns clockwise like A; the 12-tooth idler cancels from the ratio. B's speed = 300 × (24 ÷ 36) = 200 rpm. 450 rpm inverts the ratio, and anticlockwise needs an odd number of meshes.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Gear A (20 teeth) drives Gear B (40 teeth). Gear C (10 teeth) is fixed on the same shaft as B, and C drives Gear D (30 teeth). If A turns clockwise, how does D turn?",
                  "options": [
                    "Clockwise at 1/6 of A's speed",
                    "Clockwise at 1/3 of A's speed",
                    "Clockwise at 6 times A's speed",
                    "Anticlockwise at 1/6 of A's speed"
                  ],
                  "answer": 0,
                  "explanation": "Two meshes (A-B and C-D) reverse direction twice, so D turns clockwise like A. Speed ratio = (20 ÷ 40) × (10 ÷ 30) = 1/6, so D turns once per six turns of A. 1/3 uses only the second stage, 6 times inverts the ratio, and anticlockwise miscounts meshes.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "An open belt connects pulley P (diameter 10 cm) turning at 900 rpm to pulley Q (diameter 30 cm). How does Q turn?",
                  "options": [
                    "Opposite direction at 300 rpm",
                    "Same direction at 2700 rpm",
                    "Same direction at 300 rpm",
                    "Opposite direction at 2700 rpm"
                  ],
                  "answer": 2,
                  "explanation": "An open belt makes both pulleys turn the same way. Constant belt speed gives rpm_Q × 30 = 900 × 10, so 300 rpm. 2700 rpm inverts the diameter ratio, and opposite direction needs a crossed belt.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A block-and-tackle with 4 supporting rope sections lifts a load of 480 N when the actual effort is 160 N. What is its efficiency?",
                  "options": [
                    "80%",
                    "100%",
                    "133%",
                    "75%"
                  ],
                  "answer": 3,
                  "explanation": "MA = 480 ÷ 160 = 3 and VR = 4 sections, so efficiency = (3 ÷ 4) × 100% = 75%. 100% assumes no friction (ideal effort 120 N), 133% inverts the ratio, and 80% would need 150 N effort.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A uniform metre ruler is pivoted at the 30 cm mark. A 40 N weight hangs at the 10 cm mark. Ignoring the ruler's weight, at which mark must a 20 N weight hang to balance it?",
                  "options": [
                    "60 cm mark",
                    "70 cm mark",
                    "80 cm mark",
                    "50 cm mark"
                  ],
                  "answer": 1,
                  "explanation": "The 40 N weight is 30 - 10 = 20 cm from the pivot: moment 40 × 20 = 800 N·cm. The 20 N weight needs arm 800 ÷ 20 = 40 cm on the other side, at 30 + 40 = 70 cm. 50 cm gives only 400 N·cm, 60 cm gives 600 N·cm, and 80 cm gives 1000 N·cm.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A crate weighing 300 N is pushed up a frictionless ramp 5 m long to a platform 1 m high. What effort along the ramp is needed?",
                  "options": [
                    "60 N",
                    "300 N",
                    "1500 N",
                    "75 N"
                  ],
                  "answer": 0,
                  "explanation": "MA = 5 ÷ 1 = 5, so effort = 300 ÷ 5 = 60 N; check: 60 × 5 = 300 J = 300 × 1. 300 N is direct lifting, 1500 N multiplies instead of divides, and 75 N matches a 4 m ramp (300 ÷ 4).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the direction rules and speed-ratio formula for two meshing gears, a gear train with an idler, and a compound gear train.",
                  "answer": "Two meshing gears turn opposite ways with speed ratio N_driver ÷ N_driven; an idler adds one reversal so driver and driven turn alike and its teeth cancel; for compound trains multiply stage ratios (N_A/N_B) × (N_C/N_D); odd meshes reverse, even meshes keep direction."
                },
                {
                  "prompt": "Compare open and crossed belts, give the pulley-speed formula, and state the ideal MA of a fixed pulley, a movable pulley and a block-and-tackle with n supporting sections.",
                  "answer": "Open belt: same direction; crossed belt: opposite; rpm_driven = rpm_driver × (D_driver ÷ D_driven); fixed pulley MA = 1, movable pulley MA = 2, block-and-tackle MA = VR = n."
                },
                {
                  "prompt": "State the principle of moments and give ideal MA formulas for an inclined plane, wedge, screw jack and wheel-and-axle.",
                  "answer": "Clockwise moments = anticlockwise moments about the pivot (force × perpendicular distance); inclined plane MA = length ÷ height; wedge MA = length ÷ width; screw jack VR = 2πR ÷ pitch; wheel-and-axle MA = R ÷ r."
                }
              ]
            }
          ]
        },
        {
          "id": "mental-space-numerical",
          "title": "স্থানিক ও সংখ্যাগত দক্ষতা",
          "overview": "Folding-rotation, Venn, number series ও data interpretation।",
          "cards": [
            {
              "id": "mental-space-01",
              "title": "Folding, mirror ও rotation",
              "band": "P1",
              "priorityRank": 130,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Mirror and water images, paper folding, rotation and cube problems follow a small set of visual rules; applying the flip or fold in words avoids guessing.",
              "clusters": [
                {
                  "title": "Vertical mirror images, words and clock mirrors",
                  "minutes": 4,
                  "points": [
                    "A plane mirror placed vertically at the side of an object reverses left and right but keeps up and down. The image is virtual, erect, the same size as the object, and as far behind the mirror as the object is in front; this left-right reversal is lateral inversion.",
                    "A vertical mirror turns right-facing shapes left-facing: a right-pointing arrow points left; the corner '└' (arms up and right) becomes '┘' (arms up and left); b swaps with d and p with q. Shapes with a vertical axis of symmetry (A, H, I, M, O, T, U, V, W, X, Y, circle, square) look unchanged.",
                    "For words, reverse letter order and mirror each letter: 'MOM' is unchanged, while 'TOY' shows the mirrored sequence Y-O-T because T, O, Y are vertically symmetric. For a 12-hour clock, mirror time = 11:60 minus the shown time (take 12 as 0): 3:00 -> 9:00, 4:30 -> 7:30, 5:25 -> 6:35, 11:10 -> 12:50, 12:30 (0:30) -> 11:30.",
                    "Verify with hand positions: at 5:25 the hour hand between 5 and 6 mirrors to between 6 and 7, and the minute hand at 25 min mirrors to 35 min, giving 6:35. A time on the vertical axis, such as 6:00, mirrors to itself."
                  ],
                  "check": {
                    "prompt": "A clock shows 8:20. What time does its vertical mirror image show?",
                    "answer": "11:60 - 8:20 = 3:40; the hour hand just past 8 mirrors to between 3 and 4, and the minute hand at 4 (20 min) mirrors to 8 (40 min)."
                  }
                },
                {
                  "title": "Water images and horizontal flips",
                  "minutes": 3,
                  "points": [
                    "A water image (reflection in still water below the object, like a horizontal mirror underneath) reverses top and bottom but keeps left and right. A vertical mirror reverses left and right but keeps top and bottom; note first which mirror the question names.",
                    "Under a water image an up arrow points down; a triangle with apex on top has its apex at the bottom and base on top. A vertical post with a flag at its top pointing right becomes a downward-hanging post with the flag at its bottom end, still pointing right.",
                    "Shapes with a horizontal axis of symmetry look unchanged in a water image: circle, square, rectangle, ellipse, horizontal line, and block letters H, I, O, X and E. Letters without that symmetry change: uppercase M becomes W, and lowercase b (stem on the left, bowl at lower right) flips its bowl to the upper right, taking a p-like shape.",
                    "A vertical mirror flips only left-right, a water image only top-bottom, and a 180° rotation flips both. For a clock, do not use the 11:60 rule for a water image: it is a top-bottom flip of the dial (12 and 6 exchange places, 3 and 9 stay on the same sides)."
                  ],
                  "check": {
                    "prompt": "A horizontal pencil has its sharp tip pointing left. Describe its image in (a) a vertical mirror and (b) water.",
                    "answer": "(a) Still horizontal, but the tip points right; (b) the top-bottom flip leaves the horizontal pencil's left-pointing tip pointing left."
                  }
                },
                {
                  "title": "Rotation, turns and position on a grid",
                  "minutes": 3,
                  "points": [
                    "A rotation turns a figure about a fixed centre: quarter turn = 90°, half turn = 180°, three-quarter turn = 270°. Clockwise 90° sends up -> right, right -> down, down -> left, left -> up; anticlockwise reverses it. Rotation preserves shape, size and handedness, unlike a mirror.",
                    "On a square grid about the centre, 90° clockwise sends top-left -> top-right -> bottom-right -> bottom-left -> top-left. With origin at the centre, x right and y up: 90° clockwise maps (x, y) -> (y, -x); 180° maps (x, y) -> (-x, -y); 90° anticlockwise maps (x, y) -> (-y, x).",
                    "Corner shapes: '└' (bottom-left, arms up and right) rotated 90° clockwise becomes '┌' (top-left, arms right and down); 180° gives '┐' (top-right, arms left and down); 90° anticlockwise gives '┘' (bottom-right, arms left and up). A flag at 12 o'clock goes to 3 o'clock after 90° clockwise and to 9 o'clock after 90° anticlockwise.",
                    "Rotational symmetry: a square maps onto itself after 90° (order 4), a rectangle after 180° (order 2), a circle after any angle; H, I, O, X and point-symmetric shapes N, S, Z return after 180°. An S has rotational symmetry of order 2 but no line of mirror symmetry, so the two symmetries differ."
                  ],
                  "check": {
                    "prompt": "Point P is at the top-left corner of a square. Where does it go after (a) 90° clockwise, (b) 180°, (c) 270° clockwise rotation about the centre?",
                    "answer": "(a) top-right; (b) bottom-right; (c) bottom-left."
                  }
                },
                {
                  "title": "Paper folding, punching and cube faces",
                  "minutes": 3,
                  "points": [
                    "Each fold doubles the layers (1 fold = 2, 2 folds = 4, n folds = 2^n if every fold doubles the whole packet). A punch through all layers away from every crease makes 2^n holes; unfolding reverses the folds one at a time, reflecting the latest holes across the latest crease.",
                    "One fold: a punch off the crease gives 2 holes mirrored across it; on the crease gives 1 hole because the two positions coincide. Two perpendicular folds: off both creases gives 4 holes at the corners of a rectangle centred on the crease crossing; on one crease gives 2 holes; at the crossing gives 1 hole. Two parallel folds give holes in a line.",
                    "Fold direction sets the mirror: a left-over-right vertical fold mirrors holes left-right (same height, equal distance from the crease); a top-over-bottom horizontal fold mirrors them top-bottom (same left-right position, equal distance above and below). A folded sheet cut with scissors unfolds into a shape mirror-symmetric about every crease.",
                    "Cubes and dice: a cube has 6 faces, 12 edges and 8 vertices; opposite faces never share an edge. In a cube net with a straight row of four squares, the 1st and 3rd are opposite and the 2nd and 4th are opposite; the two remaining squares fold to the third opposite pair. On a standard die, opposite faces sum to 7 (1-6, 2-5, 3-4)."
                  ],
                  "check": {
                    "prompt": "A square sheet is folded in half vertically, then horizontally. A punch is made exactly where the two creases meet. How many holes appear on unfolding, and why?",
                    "answer": "One hole: the punch lies on both creases, so all four layer positions unfold onto the same point, the centre of the sheet."
                  }
                }
              ],
              "drill": [
                {
                  "q": "A clock shows 5:25. What time does its vertical mirror image show?",
                  "options": [
                    "6:25",
                    "6:35",
                    "7:35",
                    "5:35"
                  ],
                  "answer": 1,
                  "explanation": "Mirror time = 11:60 - 5:25 = 6:35: the hour hand between 5 and 6 mirrors to between 6 and 7, and 25 min mirrors to 35 min. 6:25 leaves minutes unchanged, 5:35 mirrors minutes only, and 7:35 adds an hour.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A vertical pole stands on level ground. A triangular flag is attached at the top of the pole and points right. In a water image (reflection in water below), how does the figure appear?",
                  "options": [
                    "Flag at the top of the pole, pointing right",
                    "Flag at the bottom of the pole, pointing left",
                    "Flag at the bottom of the pole, pointing right",
                    "Flag at the top of the pole, pointing left"
                  ],
                  "answer": 2,
                  "explanation": "A water image reverses top-bottom but keeps left-right: the flag moves to the bottom end of the pole and still points right. B also reverses left-right, and A and D fail to reverse top-bottom.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A square tile carries a figure shaped like the bottom-left corner of a square: a vertical stroke rising on the left and a horizontal stroke running right along the bottom (└). The tile is rotated 90° clockwise about its centre. Which description matches the result?",
                  "options": [
                    "A top-left corner with arms running right and down (┌)",
                    "A bottom-right corner with arms running left and up (┘)",
                    "A top-right corner with arms running left and down (┐)",
                    "A bottom-left corner with arms running up and right (└)"
                  ],
                  "answer": 0,
                  "explanation": "A 90° clockwise turn sends up to right and right to down, moving the bottom-left corner to top-left with arms right and down (┌). D is unchanged, B is a 90° anticlockwise turn, and C is 180°.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A square sheet is folded once with the right half placed over the left half. A hole is punched through both layers 2 cm from the vertical folded edge and 3 cm below the top edge. After unfolding, what is seen?",
                  "options": [
                    "One hole on the vertical crease",
                    "Four holes at the corners of a rectangle",
                    "Two holes on the vertical crease, one above the other",
                    "Two holes at the same height, one on each side of the vertical crease and equally distant from it"
                  ],
                  "answer": 3,
                  "explanation": "One fold gives two layers and the punch is off the crease, so two holes appear mirrored left-right: same height and equal distances from the crease. One hole needs a punch on the crease, four holes need two folds, and holes on the crease are impossible 2 cm away from it.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A square sheet is folded in half vertically and then in half horizontally, and one hole is punched through all four layers away from both creases. When unfolded, what pattern appears?",
                  "options": [
                    "Two holes on the vertical crease",
                    "Four holes in a straight line",
                    "Four holes at the corners of a rectangle centred on the crease intersection",
                    "Eight holes at the corners of a square"
                  ],
                  "answer": 2,
                  "explanation": "Two folds give 2² = 4 layers, and off both creases the holes stay distinct; unfolding reflects the punch across both perpendicular creases, giving four points symmetric left-right and top-bottom, the corners of a rectangle centred on the crease crossing. A crease reduces the count, and eight holes need three folds.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A cube net has a straight row of four squares labelled P, Q, R, S in order. One extra square is attached above Q and one below R. When folded into a cube, which pairing of opposite faces is correct?",
                  "options": [
                    "P-Q, R-S, and the two extra squares",
                    "P-S, Q-R, and the two extra squares",
                    "P-R, Q-extra above, S-extra below",
                    "P-R, Q-S, and the two extra squares"
                  ],
                  "answer": 3,
                  "explanation": "In a row of four squares, alternating squares are opposite: P faces R and Q faces S. The extra squares on opposite sides of the row fold to the remaining opposite pair (top and bottom). P-Q, Q-R and R-S are adjacent, P and S meet at an edge, and no extra square faces a row square in this net.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the difference between a vertical mirror image and a water image, give the clock-mirror formula with one example, and say how M and b change in a water image.",
                  "answer": "Vertical mirror reverses left-right, keeps top-bottom; water image reverses top-bottom, keeps left-right; mirror time = 11:60 - shown time (4:30 -> 7:30); in water, M becomes W and b takes a p-like shape."
                },
                {
                  "prompt": "Describe how a right-pointing horizontal arrow and the shape └ (bottom-left corner, arms up and right) look after (a) a vertical mirror, (b) a water image, (c) a 180° rotation.",
                  "answer": "(a) Arrow points left; └ becomes ┘. (b) The horizontal arrow still points right; └ becomes ┌. (c) Arrow points left; └ becomes ┐."
                },
                {
                  "prompt": "How many holes come from one punch through n folds, what happens on a crease, and what is the opposite-face rule for a row of four squares in a cube net?",
                  "answer": "2^n distinct holes if off every crease; a crease reduces the count (pairs coincide on one crease; at the crossing of two perpendicular creases one hole remains); in a row of four squares the 1st and 3rd are opposite, the 2nd and 4th are opposite, and the two remaining squares form the third opposite pair."
                }
              ]
            },
            {
              "id": "mental-space-02",
              "title": "Venn ও figure counting",
              "band": "P2",
              "priorityRank": 211,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-3",
              "ready": true,
              "why": "Venn questions reduce to naming each region once and applying inclusion–exclusion, while figure-counting questions are controlled by counting by size or by choosing endpoints systematically. Both turn overlap and composite-shape problems into short, checkable arithmetic.",
              "clusters": [
                {
                  "title": "Two-set Venn diagrams and inclusion–exclusion",
                  "minutes": 3,
                  "points": [
                    "For two sets A and B, the union is |A ∪ B| = |A| + |B| − |A ∩ B|: adding the two circles counts the overlap twice, so subtract it once. The complement outside both circles is neither = total − |A ∪ B|, and 'at least one' means the union.",
                    "The two exclusive regions are only A = |A| − |A ∩ B| and only B = |B| − |A ∩ B|; 'exactly one' is only A + only B = |A| + |B| − 2|A ∩ B|. Check that only A, only B, both and neither add to the total.",
                    "Translate wording before calculating: 'both' is |A ∩ B|; 'either A or B' can mean at least one in ordinary usage; 'only A' excludes the overlap; 'neither' is the outside region. In an exam, 'A or B but not both' asks for exactly one, not the union.",
                    "Worked example: among 80 people, 48 like tea, 36 like coffee and 14 like both. Then union = 48 + 36 − 14 = 70; only tea = 48 − 14 = 34; only coffee = 36 − 14 = 22; neither = 80 − 70 = 10; check 34 + 22 + 14 + 10 = 80.",
                    "Trap: adding |A| + |B| double-counts the overlap; a negative 'neither' or an overlap larger than a set size signals inconsistent data. With counts, keep all four regions non-negative before answering."
                  ],
                  "check": {
                    "prompt": "In a group of 80, 48 like tea, 36 like coffee and 14 like both. Find the number who like at least one, the number who like only tea, and the number who like neither.",
                    "answer": "At least one = 48 + 36 − 14 = 70; only tea = 48 − 14 = 34; neither = 80 − 70 = 10."
                  }
                },
                {
                  "title": "Three-set Venn diagrams: centre-out filling",
                  "minutes": 3,
                  "points": [
                    "For three sets, the inclusion–exclusion formula is |A ∪ B ∪ C| = |A| + |B| + |C| − |A ∩ B| − |A ∩ C| − |B ∩ C| + |A ∩ B ∩ C|: the three pair overlaps were subtracted three times, so the triple overlap is added back once.",
                    "Fill the diagram from the centre outward. Put t = |A ∩ B ∩ C| first; then A ∩ B only = |A ∩ B| − t, A ∩ C only = |A ∩ C| − t, and B ∩ C only = |B ∩ C| − t; then A only = |A| − (pair-only regions touching A) − t, and similarly for B and C.",
                    "Counts for special regions: exactly two = (|A ∩ B| + |A ∩ C| + |B ∩ C|) − 3t; exactly one = |A| + |B| + |C| − 2(|A ∩ B| + |A ∩ C| + |B ∩ C|) + 3t. 'At least two' = exactly two + t; 'at most one' = exactly one + neither.",
                    "Worked example: |A| = 20, |B| = 18, |C| = 16, |A ∩ B| = 8, |A ∩ C| = 7, |B ∩ C| = 6, t = 3 and total = 50. Pair-only regions are 5, 4 and 3; only A = 20 − 5 − 3 − 4 = 8, only B = 7 and only C = 6. Thus exactly one = 21, exactly two = 12, union = 36, neither = 14, and the regions sum to 8 + 7 + 6 + 5 + 4 + 3 + 3 + 14 = 50.",
                    "Trap: pair intersections such as |A ∩ B| normally include the triple overlap; do not subtract the triple twice. If the data produce a negative single-only region, the stated counts are impossible; recheck whether a pairwise 'both' was meant as 'only these two'."
                  ],
                  "check": {
                    "prompt": "Using |A| = 20, |B| = 18, |C| = 16, |A ∩ B| = 8, |A ∩ C| = 7, |B ∩ C| = 6, |A ∩ B ∩ C| = 3 and total 50, find exactly one, exactly two and neither.",
                    "answer": "Exactly one = 21 (only A 8 + only B 7 + only C 6); exactly two = 5 + 4 + 3 = 12; union = 36, so neither = 50 − 36 = 14."
                  }
                },
                {
                  "title": "Percentages, overlap range and consistency",
                  "minutes": 3,
                  "points": [
                    "When data are percentages, let the total be 100 units and use the same formulas; the 'neither' region is 100% minus the union percentage. For two sets with shares a and b, union = a + b − x where x is the overlap percentage, and exactly one = a + b − 2x.",
                    "The overlap x must satisfy max(0, a + b − 100) ≤ x ≤ min(a, b). The lower bound keeps the union from exceeding 100%; the upper bound keeps the overlap from exceeding either set. The 'neither' share is 100 − (a + b − x), so it is largest when x is largest.",
                    "Worked example: if 70% like football, 60% like cricket and 40% like both, union = 70 + 60 − 40 = 90%, neither = 10%, and exactly one = (70 − 40) + (60 − 40) = 30% + 20% = 50%. The possible overlap range is max(0, 130 − 100) = 30% to min(70, 60) = 60%, and 40% lies inside it.",
                    "Do not average percentages by taking a simple mean unless the group sizes are equal: 60% of 50 people is 30, while 40% of 100 people is 40, so the combined rate is (30 + 40) / 150 = 46⅔%, not 50%. Convert percentages to counts using their own bases before combining.",
                    "Trap: an overlap cannot exceed the smaller set; a negative 'neither' percentage means the union exceeds 100%. Also distinguish 'both' from 'only both': with three sets, subtract the triple region when the question asks for exactly two categories."
                  ],
                  "check": {
                    "prompt": "If 65% like A and 55% like B, find the minimum possible overlap and the maximum possible percentage who like neither.",
                    "answer": "Minimum overlap = 65 + 55 − 100 = 20%; maximum overlap = 55%, giving the smallest union 65% and the largest 'neither' = 100 − 65 = 35%."
                  }
                },
                {
                  "title": "Figure counting: lines, triangles, squares and rectangles",
                  "minutes": 3,
                  "points": [
                    "For n distinct points on a line, every pair determines one segment, so the number of segments is C(n, 2) = n(n − 1) / 2; for 6 points this is 15. If a line segment is divided into k small gaps, it has k + 1 points and contains C(k + 1, 2) = k(k + 1) / 2 segments in total.",
                    "For triangles sharing a fixed apex whose base lies on one line with m points, each triangle uses the apex and any 2 base points, so the count is C(m, 2). If the base has 4 interior points plus its 2 endpoints, then m = 6 and there are C(6, 2) = 15 such triangles.",
                    "In an m × n grid of unit squares, rectangles are chosen by two vertical and two horizontal grid lines: C(m + 1, 2) × C(n + 1, 2). For a 4 × 3 grid this is C(5, 2) × C(4, 2) = 10 × 6 = 60 rectangles.",
                    "Squares must have equal side lengths: sum over k = 1 to min(m, n) of (m − k + 1)(n − k + 1). For 4 × 3: 1 × 1 squares = 12, 2 × 2 = 6, 3 × 3 = 2, total 20. For 3 × 3: 9 + 4 + 1 = 14.",
                    "If the figure is irregular, count systematically: label the smallest regions or vertices, count by size or by fixed apex and base, and record each combined shape once. For example, split a large triangle by lines from one vertex; count triangles using each possible base segment separately so composite triangles are included without double counting."
                  ],
                  "check": {
                    "prompt": "How many squares of all sizes and how many rectangles are in a 4 × 3 grid of unit squares?",
                    "answer": "Squares = 12 + 6 + 2 = 20; rectangles = C(5, 2) × C(4, 2) = 10 × 6 = 60."
                  }
                }
              ],
              "drill": [
                {
                  "q": "In a survey of 90 readers, 52 read English papers, 47 read Bangla papers and 18 read both. How many read neither?",
                  "options": [
                    "9",
                    "18",
                    "34",
                    "29"
                  ],
                  "answer": 0,
                  "explanation": "Union = 52 + 47 − 18 = 81, so neither = 90 − 81 = 9. The 18 is the overlap (read both), 34 is only English (52 − 18), and 29 is only Bangla (47 − 18); these are different regions of the Venn diagram.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a group of 100, 60 like A, 50 like B, 40 like C; 30 like A and B, 25 like A and C, 20 like B and C, and 10 like all three. How many like exactly one?",
                  "options": [
                    "45",
                    "30",
                    "15",
                    "10"
                  ],
                  "answer": 1,
                  "explanation": "Exactly one = sum of singles − 2(sum of pair overlaps) + 3(triple) = 150 − 2(75) + 30 = 30. Region check: only A = 60 − 20 − 15 − 10 = 15, only B = 10 and only C = 5, totaling 30. The 45 is the exactly-two count (75 − 3 × 10), 15 is neither (union = 85), and 10 is all three.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a class, 70% play football, 60% play cricket and 40% play both. What percentage plays exactly one of the two games?",
                  "options": [
                    "30%",
                    "60%",
                    "50%",
                    "90%"
                  ],
                  "answer": 2,
                  "explanation": "Exactly one = only football + only cricket = (70 − 40) + (60 − 40) = 30% + 20% = 50%. The union is 70 + 60 − 40 = 90% (so 10% play neither); 30% is only football, and 60% is the whole cricket group, not the exclusive part.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Among 100 students, 72 like mathematics and 64 like science. What is the maximum possible number who like both?",
                  "options": [
                    "36",
                    "64",
                    "72",
                    "28"
                  ],
                  "answer": 1,
                  "explanation": "The overlap cannot exceed the smaller set, so the maximum is min(72, 64) = 64; then all science-likers also like mathematics, the union is 72 and neither is 28. The minimum overlap is 72 + 64 − 100 = 36; 72 is the larger set size, and 28 is the 'neither' count at this maximum, not the overlap.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A triangle has 4 interior points marked on its base, and its apex is joined to each of those points. How many triangles have the apex as one vertex and the other two vertices on the base line?",
                  "options": [
                    "10",
                    "20",
                    "21",
                    "15"
                  ],
                  "answer": 3,
                  "explanation": "There are 4 interior points plus the 2 base endpoints, giving 6 points on the base line; choosing any 2 of them with the apex gives C(6, 2) = 15 triangles. The value 10 is C(5, 2), from using only 5 base points; 20 is 5 × 4; 21 is C(7, 2), which wrongly puts the apex among the base-line points.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a 4 × 3 grid of unit squares, how many squares of all sizes are present?",
                  "options": [
                    "18",
                    "24",
                    "20",
                    "60"
                  ],
                  "answer": 2,
                  "explanation": "Count by side length: 1 × 1 = 4 × 3 = 12, 2 × 2 = 3 × 2 = 6, and 3 × 3 = 2 × 1 = 2; total = 12 + 6 + 2 = 20. The 18 omits the two 3 × 3 squares, 24 matches no size count, and 60 is the number of rectangles of all shapes, not squares.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "State the two-set inclusion–exclusion formula and solve: among 100 people, 55 like tea, 40 like coffee and 15 like both. Find at least one, only tea, exactly one and neither.",
                  "answer": "|A ∪ B| = |A| + |B| − |A ∩ B|; union = 55 + 40 − 15 = 80; only tea = 55 − 15 = 40; only coffee = 25, so exactly one = 65; neither = 100 − 80 = 20."
                },
                {
                  "prompt": "Give the three-set formulas for union, exactly one and exactly two, and explain the order for filling a three-circle Venn diagram.",
                  "answer": "Union = Σsingles − Σpairs + triple; exactly one = Σsingles − 2Σpairs + 3(triple); exactly two = Σpairs − 3(triple). Put the triple region first, then each pair-only region (pair overlap minus triple), then each single-only region, and finally the outside 'neither' region."
                },
                {
                  "prompt": "How many segments do 6 points on a line determine, how many triangles share an apex with 5 points on the opposite base line, and how many squares and rectangles are in a 3 × 3 grid?",
                  "answer": "Segments = C(6, 2) = 15; triangles = C(5, 2) = 10; 3 × 3 grid squares = 9 + 4 + 1 = 14; rectangles = C(4, 2) × C(4, 2) = 6 × 6 = 36."
                }
              ]
            },
            {
              "id": "mental-numerical-01",
              "title": "Number series ও operations",
              "band": "P0",
              "priorityRank": 33,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Number-series items yield to a fixed sequence of tests: differences, ratios, mixed operations, interleaved subsequences and familiar square or cube patterns. Operation questions add symbol substitution, BODMAS and place-value checks that turn messy-looking expressions into short arithmetic.",
              "clusters": [
                {
                  "title": "Difference tables and gap patterns",
                  "minutes": 3,
                  "points": [
                    "For an arithmetic series, consecutive terms share a constant difference d, the nth term is a + (n − 1)d, and the sum of the first n terms is n/2 × [2a + (n − 1)d]. Test by subtracting successive terms before trying anything more elaborate.",
                    "If first differences increase by a constant amount, the second difference is constant and the rule is quadratic. For 2, 6, 12, 20, 30, the first differences are 4, 6, 8, 10 and the next difference is 12, giving 42; the terms fit n(n + 1).",
                    "A gap pattern can change systematically without being quadratic: 2, 5, 10, 17, 26 has gaps 3, 5, 7, 9, so the next gap is 11 and the next term is 37; this fits n^2 + 1. Write the differences in a row, then the differences of those differences, to expose the rule.",
                    "Additive or Fibonacci-type series satisfy term = previous term + term before it: 2, 3, 5, 8, 13, 21, 34, where each term is the sum of the two preceding terms and each gap repeats the term two places earlier. This differs from an arithmetic series, whose gaps stay constant.",
                    "Trap: two terms can fit many rules, so verify a proposed rule on at least three consecutive steps. If a one-step difference gives a neat answer but the earlier gaps disagree, do not force the pattern; test a second difference or a ratio as well.",
                    "Exam discipline: if differences, second differences, ratios and interleaving have not revealed a rule within about 45 seconds, mark the item and move on; return later rather than spending extra minutes forcing a pattern."
                  ],
                  "check": {
                    "prompt": "Find the next term of 5, 11, 19, 29, 41, ? and state the constant second difference.",
                    "answer": "55; the first differences are 6, 8, 10, 12, rising by 2 each time (second difference 2), so the next gap is 14 and 41 + 14 = 55."
                  }
                },
                {
                  "title": "Ratios, mixed operations and interleaved series",
                  "minutes": 3,
                  "points": [
                    "A geometric series multiplies by a constant ratio r: 3, 6, 12, 24, 48 has r = 2. If terms grow quickly but not by a clean power, test a mixed rule such as ×2 + 1: 2, 5, 11, 23, 47, 95.",
                    "Alternating operations are tested by writing each step separately: 5, 10, 7, 14, 11, 22, 19 uses ×2, −3, ×2, −3, ×2, −3. The operations alternate by position, so the next term after 19 is 38, not 16.",
                    "An interleaved series splits into two independent subsequences at odd and even positions. In 2, 3, 5, 9, 8, 27, 11, 81, the odd positions 2, 5, 8, 11 add 3, while the even positions 3, 9, 27, 81 multiply by 3; the next term (position 9) is 14, then 243.",
                    "A repeated pair of differences such as +3, −2, +3, −2 can look irregular if only adjacent terms are read; track two-step changes or separate positions. For 4, 7, 5, 8, 6, 9, the rule +3, −2 repeats and the next term is 7.",
                    "Trap: alternating signs or multiplications can hide a simple ratio. Write arrows over adjacent pairs with the operation on each arrow; this makes mixed rules, sign changes and alternating operations visible before choosing an answer."
                  ],
                  "check": {
                    "prompt": "Find the next two terms: 4, 3, 8, 9, 16, 27, 32, ?, ?",
                    "answer": "81 and 64: the even-position subsequence is 3, 9, 27, 81 (×3), and the odd-position subsequence is 4, 8, 16, 32, 64 (×2)."
                  }
                },
                {
                  "title": "Squares, cubes, primes and recurrence patterns",
                  "minutes": 3,
                  "points": [
                    "Perfect squares 1, 4, 9, 16, 25, 36 have odd-number gaps 3, 5, 7, 9, 11; shifted squares such as n^2 + 1 give 2, 5, 10, 17, 26, 37, and n^2 − 1 gives 0, 3, 8, 15, 24, 35.",
                    "Perfect cubes 1, 8, 27, 64, 125, 216 have gaps 7, 19, 37, 61, 91, with second differences 12, 18, 24, 30; shifted cubes such as n^3 + 1 give 2, 9, 28, 65, 126, 217.",
                    "Triangular numbers are 1, 3, 6, 10, 15, 21, 28, with gaps 2, 3, 4, 5, 6, 7; the nth triangular number is n(n + 1)/2. Products n(n + 1) give 2, 6, 12, 20, 30, 42, matching the gap pattern 4, 6, 8, 10, 12.",
                    "Factorial-style series multiply by consecutive integers: 1, 2, 6, 24, 120, 720 (×2, ×3, ×4, ×5, ×6). Prime sequences such as 2, 3, 5, 7, 11, 13 have irregular gaps; do not impose a constant difference on them merely because the first gaps are 1, 2, 2.",
                    "A recurrence can combine earlier terms, as in 1, 1, 2, 3, 5, 8, 13, 21 (each term is the sum of the previous two) or 2, 5, 7, 12, 19, 31 (start 2, 5; then each term is the sum of the previous two). Check whether a term equals a sum, difference or multiple of earlier terms."
                  ],
                  "check": {
                    "prompt": "Find the next term: 2, 9, 28, 65, 126, ?",
                    "answer": "217, because the terms are n^3 + 1 for n = 1, 2, 3, 4, 5, so the next is 6^3 + 1 = 216 + 1 = 217."
                  }
                },
                {
                  "title": "Symbol operations, BODMAS and place value",
                  "minutes": 3,
                  "points": [
                    "BODMAS/PEMDAS order is brackets first, then powers or roots, then multiplication and division from left to right, then addition and subtraction from left to right. In 20 − 2 × (3^2 − 4) + 12 ÷ 3, the bracket gives 5, so 20 − 10 + 4 = 14.",
                    "When symbols are redefined, rewrite the entire expression with the new meanings before evaluating; do not evaluate the original symbols first. If + means ×, × means −, − means ÷ and ÷ means +, then 8 ÷ 4 × 6 − 3 + 2 becomes 8 + 4 − 6 ÷ 3 × 2 = 8 + 4 − 4 = 8.",
                    "For a defined operation such as a ★ b = 3a − b, evaluate the bracket first: 2 ★ 4 = 6 − 4 = 2, then 5 ★ 2 = 15 − 2 = 13. Do not apply the operation term by term outside the bracket.",
                    "Missing-digit and balancing questions rely on place value and inverse operations: if 4?5 + 237 = 702, column subtraction gives 702 − 237 = 465, so ? = 6. For 3x + 8 = 29, subtract 8 and divide by 3 to get x = 7; check by substituting back.",
                    "Fast percentage and fraction operations: 10% is divide by 10 and 5% is half of 10%, so 15% = 10% + 5%; 15% of 240 = 24 + 12 = 36. Similarly 20% = 1/5, 25% = 1/4 and 12.5% = 1/8; these shortcuts reduce written calculation."
                  ],
                  "check": {
                    "prompt": "Evaluate 20 − 2 × (3^2 − 4) + 12 ÷ 3, and find 15% of 240.",
                    "answer": "Bracket: 9 − 4 = 5; multiply and divide: 2 × 5 = 10 and 12 ÷ 3 = 4; then 20 − 10 + 4 = 14. Also 15% of 240 = 24 + 12 = 36."
                  }
                }
              ],
              "drill": [
                {
                  "q": "Find the next term: 3, 7, 13, 21, 31, ?",
                  "options": [
                    "41",
                    "42",
                    "43",
                    "45"
                  ],
                  "answer": 2,
                  "explanation": "The differences are 4, 6, 8 and 10, so the next difference is 12 and the next term is 31 + 12 = 43; the sequence also fits n^2 + n + 1. The 41 repeats the previous gap of 10, 42 uses a gap of 11, and 45 adds 14 without following the second-difference pattern.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Find the missing term: 5, 11, 23, 47, ?",
                  "options": [
                    "94",
                    "95",
                    "93",
                    "96"
                  ],
                  "answer": 1,
                  "explanation": "Each term is twice the previous term plus 1: 5 → 11 → 23 → 47, so the next term is 47 × 2 + 1 = 95. The 94 doubles without adding 1, 93 applies ×2 − 1, and 96 adds 2 beyond the ×2 + 1 rule.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "What is the next term: 2, 3, 5, 9, 8, 27, 11, ?",
                  "options": [
                    "14",
                    "81",
                    "30",
                    "54"
                  ],
                  "answer": 1,
                  "explanation": "The odd positions are 2, 5, 8, 11 (+3), while the even positions are 3, 9, 27 (×3); the missing term is at even position 8, so it is 27 × 3 = 81. The 14 is the next odd-position term, 30 adds 3 to 27 instead of multiplying, and 54 doubles 27 instead of tripling it.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Find the next term: 2, 9, 28, 65, 126, ?",
                  "options": [
                    "214",
                    "215",
                    "216",
                    "217"
                  ],
                  "answer": 3,
                  "explanation": "The terms fit n^3 + 1: 1^3 + 1 = 2, 2^3 + 1 = 9, 3^3 + 1 = 28, 4^3 + 1 = 65 and 5^3 + 1 = 126. The next term is 6^3 + 1 = 217. The 215 is 6^3 − 1, 216 is 6^3 without the +1, and 214 is 6^3 − 2.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "If + means ×, × means −, − means ÷ and ÷ means +, what is the value of 8 ÷ 4 × 6 − 3 + 2?",
                  "options": [
                    "8",
                    "11",
                    "4",
                    "10"
                  ],
                  "answer": 0,
                  "explanation": "Substituting the symbols gives 8 + 4 − 6 ÷ 3 × 2. Division and multiplication run left to right: 6 ÷ 3 = 2, then 2 × 2 = 4; adding and subtracting left to right gives 8 + 4 − 4 = 8. The 11 comes from evaluating 6 ÷ (3 × 2) = 1, 4 comes from ignoring precedence and working strictly left to right, and 10 omits the final ×2.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Evaluate 20 − 2 × (3^2 − 4) + 12 ÷ 3.",
                  "options": [
                    "6",
                    "10",
                    "20",
                    "14"
                  ],
                  "answer": 3,
                  "explanation": "First evaluate the bracket: 3^2 = 9, so 9 − 4 = 5. Then 2 × 5 = 10 and 12 ÷ 3 = 4, giving 20 − 10 + 4 = 14. The 20 results from reading 3^2 as 6, 10 omits the +4, and 6 comes from wrongly treating 20 − 10 + 4 as 20 − (10 + 4).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "What tests should you apply first to a number series, and what are the next terms of 2, 6, 12, 20, 30, ? and 3, 6, 12, 24, ?",
                  "answer": "Subtract successive terms, then test a constant ratio or mixed rule; the first series has gaps 4, 6, 8, 10, 12, so the next term is 42; the second is geometric with ratio 2, so the next term is 48."
                },
                {
                  "prompt": "How do you recognise an interleaved series, and what are the next two terms of 4, 3, 8, 9, 16, 27, 32, ?, ?",
                  "answer": "Split odd and even positions: odd positions 4, 8, 16, 32 (×2) and even positions 3, 9, 27 (×3), so the next two positions are 81 and 64."
                },
                {
                  "prompt": "State the BODMAS order, explain how to handle redefined symbols, and find 15% of 240.",
                  "answer": "Brackets, powers or roots, multiplication and division left to right, then addition and subtraction left to right; rewrite every symbol with its new meaning before evaluating; 15% of 240 = 10% (24) + 5% (12) = 36."
                }
              ]
            },
            {
              "id": "mental-numerical-02",
              "title": "Word problems ও approximation",
              "band": "P1",
              "priorityRank": 131,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Word problems become manageable when each sentence is translated into an equation with a named unit, and approximation works best with compatible rounding plus a check on the direction of error. Percentage chains, rates, averages and estimation give a compact toolkit for numerical reasoning.",
              "clusters": [
                {
                  "title": "Translating words and percentage chains",
                  "minutes": 3,
                  "points": [
                    "'Of' usually means multiply, 'per' or 'each' signals a rate, 'more than' adds and 'less than' subtracts, while 'is' often marks the equals sign. Name the unknown with its unit such as price in Tk, time in hours or marks before writing the equation so the final answer matches the question.",
                    "'Percent of' uses the stated base: 15% of 240 = 0.15 × 240 = 36. '15% more than 240' is 240 × 1.15 = 276, and '15% less than 240' is 240 × 0.85 = 204; the percentage multiplies the base that follows it.",
                    "Successive percentage changes multiply factors: a 15% cut is ×0.85 and a subsequent 10% rise is ×1.10, giving 0.85 × 1.10 = 0.935. On 800, the final amount is 800 × 0.935 = 748, a net decrease of 6.5%, not the 5% suggested by −15 + 10.",
                    "Reverse a percentage change by dividing, not by applying the opposite percentage to the new figure: if a price after a 20% rise is 600, the original is 600 ÷ 1.20 = 500; subtracting 20% from 600 gives 480, which is wrong. For a 20% fall, divide by 0.80.",
                    "Common factor pairs: +20% then −20% gives 1.20 × 0.80 = 0.96, a 4% decrease; +25% then −20% gives 1.25 × 0.80 = 1, no net change; a 10% discount followed by another 10% is 0.9 × 0.9 = 0.81, a 19% total discount rather than 20%."
                  ],
                  "check": {
                    "prompt": "A price of 1,200 is cut by 25%, then the reduced price is raised by 20%. Find the final price and the net percentage change.",
                    "answer": "1,200 × 0.75 = 900; 900 × 1.20 = 1,080; net multiplier = 0.75 × 1.20 = 0.90, so the net change is a 10% decrease."
                  }
                },
                {
                  "title": "Work, rates and time",
                  "minutes": 3,
                  "points": [
                    "Work done = rate × time, so rate = work ÷ time; if a job takes t hours, the rate is 1/t of the job per hour. When workers combine, add their fractions of the job completed per hour, then invert the total rate to get the combined time.",
                    "Example: A finishes a job in 12 days and B in 18 days. Their combined rate is 1/12 + 1/18 = 3/36 + 2/36 = 5/36 job per day, so together they take 36/5 = 7.2 days. The answer is less than the faster worker's 12 days, which is a useful sanity check.",
                    "The LCM shortcut writes the same calculation in whole-job units: take LCM(12, 18) = 36 units of work; A does 3 units per day and B 2 units per day, giving 5 units per day, so time = 36/5 = 7.2 days. If A works alone for 3 days, work done is 3/12 = 1/4, leaving 3/4, which B finishes in (3/4) × 18 = 13.5 days.",
                    "For pipes, an inlet adds to the rate while an outlet subtracts: an inlet filling a tank in 6 hours has rate +1/6, and an outlet emptying it in 9 hours has rate −1/9; together the net rate is 1/6 − 1/9 = 1/18 tank per hour, so the tank fills in 18 hours.",
                    "Trap: do not average completion times to combine workers: the average of 12 and 18 is 15 days, but their combined rate finishes in 7.2 days. If a worker leaves or joins midway, calculate the work done in each period separately and keep the remaining-work fraction consistent."
                  ],
                  "check": {
                    "prompt": "A can finish a job in 12 days and B in 18 days. Find their combined time and the time B alone needs for the work remaining after A works alone for 3 days.",
                    "answer": "Combined rate = 1/12 + 1/18 = 5/36, so together they need 36/5 = 7.2 days. After A works 3 days, 3/12 = 1/4 is done, leaving 3/4; B needs (3/4) × 18 = 13.5 days."
                  }
                },
                {
                  "title": "Averages, totals and replacements",
                  "minutes": 3,
                  "points": [
                    "Average = total ÷ count, so total = average × count. This total is the key to almost every average problem: recover it before comparing an old and a new situation.",
                    "Adding or removing an item: an old group of 30 with average 65 has total 1,950; if a new student makes the average of 31 students 66, the new total is 31 × 66 = 2,046, so the new student scored 2,046 − 1,950 = 96. A large difference from the old average is normal when the new average moves by one mark.",
                    "Removing or replacing: if 10 numbers average 42, total = 420; removing 54 leaves 366 over 9 numbers, averaging 40⅔. For a replacement in a group of n items, the total changes by n × (new average − old average), so if 20 numbers rise from average 50 to 52, the replacement adds 20 × 2 = 40 to the old item.",
                    "A combined average is weighted by group sizes: 20 boys averaging 70 and 30 girls averaging 80 give (20 × 70 + 30 × 80) ÷ 50 = 3,800 ÷ 50 = 76, not the simple mean 75. The simple mean of two averages is valid only when the groups have equal counts.",
                    "Average speed uses total distance ÷ total time, not the mean of the speeds: travelling 120 km at 60 km/h and returning 120 km at 40 km/h takes 2 + 3 = 5 hours for 240 km, so average speed = 48 km/h; the simple mean 50 km/h overweights the faster leg."
                  ],
                  "check": {
                    "prompt": "A class of 25 students has an average of 68. A new student joins and the average becomes 69; alternatively, if a student scoring 92 leaves the original class, find the new average.",
                    "answer": "Old total = 25 × 68 = 1,700. New total = 26 × 69 = 1,794, so the new student scored 94. If 92 leaves, remaining total = 1,700 − 92 = 1,608 over 24 students, average = 67."
                  }
                },
                {
                  "title": "Approximation and error control",
                  "minutes": 3,
                  "points": [
                    "Approximation rounds awkward numbers to friendly values with easy products or quotients, then selects the nearest option: 19.8% of 504 ≈ 20% of 500 = 100, and the exact value 0.198 × 504 = 99.792 confirms 100.",
                    "Round percentages using 10% and 1% anchors: 18.1% of 300 = 18% of 300 plus 0.1% of 300 = 54 + 0.3 = 54.3, so 54 is the nearest whole-number estimate; 20% gives a coarse 60 that is high by about 10%.",
                    "For products, compatible numbers make estimation quick: 49 × 302 ≈ 50 × 300 = 15,000; exact = 14,798, so the estimate is high by 202 (about 1.4%). For division, 6,280 ÷ 49 ≈ 6,300 ÷ 50 = 126, while the exact quotient is about 128.2.",
                    "Watch rounding direction: rounding one factor up and the other down can partly cancel error, while rounding both up makes the estimate too high and both down makes it too low. In 19.8% of 504, 19.8% was rounded up but 504 was rounded down, so the errors nearly cancel.",
                    "Estimate before calculating to eliminate impossible choices, then compute exactly or refine if two options are close. Keep units and bases fixed: a 20% estimate of a quantity is not a 20-percentage-point change, and an approximation must match the option in magnitude as well as digits."
                  ],
                  "check": {
                    "prompt": "Estimate 18.1% of 300 and 6,280 ÷ 49 using friendly numbers, and state the exact values to check the estimates.",
                    "answer": "18.1% of 300 ≈ 18% of 300 = 54 (exact 54.3); 6,280 ÷ 49 ≈ 6,300 ÷ 50 = 126 (exact about 128.2)."
                  }
                }
              ],
              "drill": [
                {
                  "q": "A price of 500 is decreased by 20%, and then the new price is increased by 25%. What is the final price?",
                  "options": [
                    "475",
                    "480",
                    "500",
                    "525"
                  ],
                  "answer": 2,
                  "explanation": "After the 20% cut the price is 500 × 0.80 = 400; increasing 400 by 25% gives 400 × 1.25 = 500. The combined multiplier is 0.80 × 1.25 = 1.00. The 525 comes from adding −20% + 25% = +5%, 480 from confusing the result with a net 4% fall, and 475 from a net 5% fall.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A can do a piece of work in 15 days and B in 30 days. Working together, in how many days will they finish it?",
                  "options": [
                    "10",
                    "22.5",
                    "30",
                    "45"
                  ],
                  "answer": 0,
                  "explanation": "Combined rate = 1/15 + 1/30 = 2/30 + 1/30 = 3/30 = 1/10 job per day, so the reciprocal gives 10 days. The 22.5 is the arithmetic mean of 15 and 30, 30 comes from subtracting rates (1/15 − 1/30 = 1/30), and 45 simply adds the two times.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "After a 20% discount, a shirt costs 640. What was the marked price before the discount?",
                  "options": [
                    "768",
                    "800",
                    "820",
                    "850"
                  ],
                  "answer": 1,
                  "explanation": "The selling price is 80% of the marked price, so marked price = 640 ÷ 0.80 = 800. The 768 adds 20% to 640 (640 × 1.20), using the wrong base; reversing a discount requires division by 0.80. The 820 and 850 do not satisfy 80% of the marked price equals 640.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A class has 20 boys with average marks 70 and 30 girls with average marks 80. What is the overall average mark?",
                  "options": [
                    "74",
                    "75",
                    "76",
                    "78"
                  ],
                  "answer": 2,
                  "explanation": "Recover the totals: boys contribute 20 × 70 = 1,400 and girls contribute 30 × 80 = 2,400, so the combined total is 3,800 over 50 students, giving 3,800 ÷ 50 = 76. The 75 is the unweighted mean of 70 and 80, while 74 and 78 do not weight the two group totals by their sizes.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "Which number is nearest to 18.1% of 300?",
                  "options": [
                    "45",
                    "54",
                    "60",
                    "66"
                  ],
                  "answer": 1,
                  "explanation": "18.1% of 300 = 0.181 × 300 = 54.3, so 54 is nearest. A quick estimate uses 18% = 20% − 2%: 60 − 6 = 54. The 60 comes from rounding up to 20%, 45 corresponds to 15%, and 66 corresponds to about 22%.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A car travels 120 km at 60 km/h and returns 120 km at 40 km/h. What is its average speed for the whole trip?",
                  "options": [
                    "45",
                    "50",
                    "60",
                    "48"
                  ],
                  "answer": 3,
                  "explanation": "Total distance = 120 + 120 = 240 km; total time = 120/60 + 120/40 = 2 + 3 = 5 hours; average speed = 240 ÷ 5 = 48 km/h. The 50 is the arithmetic mean of the two speeds, and 60 is one of the speeds; neither accounts for the longer time spent on the slower return leg.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "A price of 800 is cut by 15% and then the reduced price is raised by 10%. Find the final price, the single multiplier and the net percentage change; explain why −15 + 10 is not the net change.",
                  "answer": "800 × 0.85 = 680; 680 × 1.10 = 748; single multiplier = 0.85 × 1.10 = 0.935, a net decrease of 6.5%. The 10% rise applies to the reduced base 680, not to the original 800, so the percentages cannot be added directly."
                },
                {
                  "prompt": "State the work-rate equation and solve: A takes 12 days and B takes 18 days; how long together, and what fraction remains after A works alone for 3 days?",
                  "answer": "Work = rate × time, with rate expressed as a fraction of the job per day; combined rate = 1/12 + 1/18 = 5/36, so time = 36/5 = 7.2 days. A completes 3/12 = 1/4 in 3 days, leaving 3/4 of the job."
                },
                {
                  "prompt": "State the average-total relation, solve: 25 students average 68 and a new student raises the average to 69; also estimate 19.8% of 504.",
                  "answer": "Total = average × count; old total = 1,700 and new total = 26 × 69 = 1,794, so the new student scored 94. 19.8% of 504 ≈ 20% of 500 = 100 (exact 99.792)."
                }
              ]
            },
            {
              "id": "mental-numerical-03",
              "title": "Data interpretation ও tables",
              "band": "P2",
              "priorityRank": 212,
              "minutes": 15,
              "strengthTags": [
                "mental"
              ],
              "patternId": "mental-pat-1",
              "ready": true,
              "why": "Data interpretation rewards a disciplined reading of titles, units and bases before any arithmetic is attempted. Percentage change, pie sectors, averages and ratio comparisons then reduce chart and table questions to a few reliable formulas.",
              "clusters": [
                {
                  "title": "Reading tables, units and bases",
                  "minutes": 3,
                  "points": [
                    "Read the title, units and row and column headings first: the same number can mean total sales, a percentage share, a per-thousand rate or a per-capita figure. Check whether a percentage is calculated down a column or across a row before using it; a per-thousand rate is (part/total) × 1,000, while a per-capita figure divides the total by population.",
                    "Distinguish absolute change from relative change: production rising from 400 to 500 units is an increase of 100 units, or 100/400 × 100 = 25%; the same 100-unit drop from 500 back to 400 is 100/500 × 100 = 20%. The base is the earlier or original figure, not the later one.",
                    "Percentage points compare two percentages directly: 20% to 25% is a rise of 5 percentage points, while the relative rise is 5/20 × 100 = 25%. Going from 25% to 20% is a fall of 5 percentage points but a relative fall of 5/25 × 100 = 20%.",
                    "Recover totals from rates carefully: if a town of 40,000 has a 60% literacy rate, literates = 0.60 × 40,000 = 24,000. If population rises to 50,000 and literates to 33,000, the new rate is 66%, a rise of 6 percentage points (relative rise 6/60 = 10%), while the number of literates rose by 37.5%.",
                    "Index numbers use a base year equal to 100: an index of 125 means the value is 125% of the base, which is 25% higher. Moving from index 125 to 150 is +25 index points but a relative rise of 25/125 = 20%; it is not a 25% increase."
                  ],
                  "check": {
                    "prompt": "A town's population rose from 40,000 to 50,000 while the number of literate persons rose from 24,000 to 33,000. Find the literacy rate in each year and the percentage-point change.",
                    "answer": "Initial rate = 24,000/40,000 = 60%; new rate = 33,000/50,000 = 66%; change = +6 percentage points (a relative rise of 6/60 = 10%)."
                  }
                },
                {
                  "title": "Percentage change, growth and successive changes",
                  "minutes": 3,
                  "points": [
                    "Percentage change = (new − old) ÷ old × 100, where old is the base; if the base is missing, recover it from new ÷ (1 + rate) for an increase or new ÷ (1 − rate) for a decrease. A value that ends at 600 after a 20% rise started at 600 ÷ 1.20 = 500.",
                    "Successive changes combine by multiplying factors, not by adding percentages: +20% then +10% gives 1.20 × 1.10 = 1.32, a 32% total rise; +20% then −20% gives 0.96, a 4% fall. This applies to prices, population and output when each change is applied to the latest value.",
                    "For a constant compound growth rate r over n periods, final = initial × (1 + r)^n; for example, 500 growing at 10% for 2 years becomes 500 × 1.1^2 = 605. Simple growth would add 50 each year and reach 600, so read whether the table says simple or compound.",
                    "An average or total percentage change across periods is not found by taking the arithmetic mean of annual percentage changes: +20% followed by −20% has mean 0% but leaves a 4% loss. Use the total multiplier when the question asks for overall change, and compare totals on the same base.",
                    "In comparisons, percentage change can reverse direction when the base switches: a 100 increase on 400 is 25%, while 100 on 500 is 20%. Attach every percentage to its base and check whether the question asks for percentage change, percentage points or a ratio."
                  ],
                  "check": {
                    "prompt": "A value rises from 80 to 100, then falls from 100 to 80. Find each percentage change and the overall net change.",
                    "answer": "80 → 100 is (20/80) × 100 = 25% rise; 100 → 80 is (−20/100) × 100 = 20% fall; the combined multiplier is 1.25 × 0.80 = 1, so the net change is 0%."
                  }
                },
                {
                  "title": "Pie charts, ratios and shares",
                  "minutes": 3,
                  "points": [
                    "In a pie chart, each sector's angle = value/total × 360° and its percentage = value/total × 100%; conversely, value = angle/360 × total. One percent of a pie is 3.6°, and one degree is 1/360 of the total.",
                    "Worked example: total budget 7,200 and a sector angle of 90° give share 90/360 = 25% and value 0.25 × 7,200 = 1,800; a 72° sector is 20% and 1,440. Check that all sector angles sum to 360° and all values sum to the total.",
                    "For ratios, decide whether the ratio is part-to-part or part-to-whole: if A : B = 2 : 3, then A is 2/5 = 40% of the total and B is 60%; the ratio A/B is 2/3, but A is not 2/3 of the total. Converting a ratio to percentages requires adding all parts first.",
                    "A three-way ratio A : B : C = 2 : 3 : 4 has 9 parts; the largest sector C is 4/9 = 44.44% with angle 4/9 × 360° = 160°, while B is 1/3 = 33.33% and 120°. If one sector value and its angle are known, total = value × 360/angle.",
                    "Trap: rounded percentages such as 33%, 33% and 34% may not match exact thirds, and a small gap from rounding is acceptable when the question says 'approximately'. Use angles or exact fractions to resolve a discrepancy rather than assuming the data are inconsistent."
                  ],
                  "check": {
                    "prompt": "A pie chart represents 5,400 with sectors A : B : C = 2 : 3 : 4. Find each sector's amount, percentage and central angle.",
                    "answer": "Total parts = 9, so one part = 600: A = 1,200 (2/9 ≈ 22.22%, 80°), B = 1,800 (1/3 ≈ 33.33%, 120°), C = 2,400 (4/9 ≈ 44.44%, 160°). Angles sum to 360° and amounts to 5,400."
                  }
                },
                {
                  "title": "Averages, totals and quick comparison",
                  "minutes": 3,
                  "points": [
                    "Average = total ÷ count, so total = average × count. To find a removed value: removed = old total − new total; to find an added value: added = new total − old total. For replacement in a fixed-size group, total change = count × change in average.",
                    "Worked example: 15 numbers have average 24, so total = 360; after one number is removed, the remaining 14 average 23 and total 322, so the removed number is 360 − 322 = 38. Check: 322/14 = 23.",
                    "Combined averages are weighted by group size: (n₁a₁ + n₂a₂)/(n₁ + n₂), not (a₁ + a₂)/2 unless n₁ = n₂. If a table changes over years, compare totals on a common base and recover missing totals from average × count before taking ratios.",
                    "For comparison questions, reduce both quantities to the same base or write them as fractions of the same total; compare fractions by cross-multiplying, and estimate first to eliminate options with the wrong magnitude. Keep part-to-part and part-to-whole ratios separate: 3 : 8 means 3/11 ≈ 27.27% of the total, not 3/8 = 37.5%.",
                    "Approximation in data interpretation: round awkward table entries only to the precision needed, check whether the answer is a percentage, a count or a ratio, and verify that the final figure has the right order of magnitude. A tiny rounding gap is acceptable in a pie chart, but a percentage share above 100% or an average outside the data range signals a base or arithmetic error."
                  ],
                  "check": {
                    "prompt": "The average of 15 numbers is 24. One number is removed and the average of the remaining 14 numbers becomes 23. Find the removed number.",
                    "answer": "Old total = 15 × 24 = 360; new total = 14 × 23 = 322; removed number = 360 − 322 = 38."
                  }
                }
              ],
              "drill": [
                {
                  "q": "A factory produced 40,000 units in 2022 and 46,000 units in 2023. What was the percentage increase from 2022 to 2023?",
                  "options": [
                    "13%",
                    "15%",
                    "16.7%",
                    "115%"
                  ],
                  "answer": 1,
                  "explanation": "Increase = 46,000 − 40,000 = 6,000; percentage increase = 6,000/40,000 × 100 = 15%. The 13% arises from dividing by 46,000, which is the later-to-earlier decrease; 16.7% uses 6,000/36,000; 115% is 46,000/40,000 × 100, the value as a percentage of the original rather than the increase.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A candidate's vote share rose from 20% to 25%. Which statement is correct?",
                  "options": [
                    "It rose by 5% and 25 percentage points.",
                    "It rose by 25 percentage points and 20% relative.",
                    "It rose by 5 percentage points and 25% relative.",
                    "It rose by 5 percentage points and 20% relative."
                  ],
                  "answer": 2,
                  "explanation": "Percentage-point change = 25 − 20 = 5 percentage points; relative change = 5/20 × 100 = 25%. The first option reverses the two ideas, while the second and fourth use the wrong relative change (20% would be 5/25, the reverse comparison).",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a pie chart, a sector's value is 1,500 and the total value is 6,000. What central angle does the sector subtend?",
                  "options": [
                    "54°",
                    "72°",
                    "90°",
                    "120°"
                  ],
                  "answer": 2,
                  "explanation": "The sector's share is 1,500/6,000 = 1/4 = 25%, so its angle is 1/4 × 360° = 90°. The 72° angle is 20%, 54° is 15%, and 120° is one-third of the pie; none matches the 25% share.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "A pie chart shows three sectors in the ratio A : B : C = 2 : 3 : 4. What percentage of the total and what central angle belong to sector C?",
                  "options": [
                    "33⅓% and 120°",
                    "44.44% and 160°",
                    "40% and 144°",
                    "45% and 162°"
                  ],
                  "answer": 1,
                  "explanation": "Total parts = 2 + 3 + 4 = 9, so C is 4/9 of the whole: percentage = 4/9 × 100 ≈ 44.44%, angle = 4/9 × 360° = 160°. The 33⅓% and 120° pair belongs to B, 40% and 144° do not match any ratio share, and 45% and 162° is a rough over-rounding.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "The average of 12 numbers is 25. When one number is removed, the average of the remaining 11 numbers becomes 24. What number was removed?",
                  "options": [
                    "24",
                    "30",
                    "48",
                    "36"
                  ],
                  "answer": 3,
                  "explanation": "Old total = 12 × 25 = 300; remaining total = 11 × 24 = 264; removed number = 300 − 264 = 36. The 24 is the new average, while 48 is twice that average; neither is the difference between the two totals.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                },
                {
                  "q": "In a survey of 500 people, 60% prefer tea. Of those who prefer tea, 40% take it without sugar. How many people prefer tea without sugar?",
                  "options": [
                    "120",
                    "150",
                    "200",
                    "300"
                  ],
                  "answer": 0,
                  "explanation": "Tea drinkers = 60% of 500 = 300; of these, 40% take it without sugar = 0.40 × 300 = 120. The 200 is 40% of all 500, using the wrong base; 300 is the number who prefer tea, and 150 does not match either percentage calculation.",
                  "sourceType": "bcs-style",
                  "sourceYear": ""
                }
              ],
              "recalls": [
                {
                  "prompt": "Give the percentage-change formula and explain percentage points versus relative percentage change using 20% to 25%.",
                  "answer": "(new − old)/old × 100; 20% to 25% is +5 percentage points, while the relative change is 5/20 × 100 = 25%."
                },
                {
                  "prompt": "Give pie-chart formulas relating value, angle, total and percentage, and find the value and percentage for a 72° sector when the total is 3,600.",
                  "answer": "Angle = value/total × 360°, percentage = value/total × 100%, and value = angle/360 × total; 72°/360° = 20%, so value = 0.20 × 3,600 = 720."
                },
                {
                  "prompt": "State the average-total relation, then solve: 15 numbers average 24; after one is removed, the remaining 14 average 23. Find the removed number and the new total.",
                  "answer": "Total = average × count; old total = 15 × 24 = 360, new total = 14 × 23 = 322, removed number = 360 − 322 = 38."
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
  "id": "mental-pat-1",
  "subjectId": "mental",
  "title": "ভাষাগত ও সংখ্যাগত যুক্তি",
  "ready": true,
  "howAsked": "Short three-to-five-step items on analogy, odd-one-out, series, coding–decoding, blood relations, directions, ranking, seating or quick arithmetic.",
  "trap": "Reversing the direction of an analogy, losing left/right when facing changes, or continuing a pattern that fits only one term."
},
    {
  "id": "mental-pat-2",
  "subjectId": "mental",
  "title": "সমস্যা সমাধান ও যান্ত্রিক দক্ষতা",
  "ready": true,
  "howAsked": "Ask a short arrangement, puzzle or syllogism, or a simple-machine, gear, motion or visual-mechanics relationship.",
  "trap": "Missing a constraint, reversing a gear's direction after an idler, or choosing a familiar mechanical term without drawing the system."
},
    {
  "id": "mental-pat-3",
  "subjectId": "mental",
  "title": "বানান, ভাষা ও স্থানিক সম্পর্ক",
  "ready": true,
  "howAsked": "Ask correct spelling or language usage, a mirror/folded/rotated figure, or a count in a Venn or figure arrangement.",
  "trap": "A mirror flips left–right (not top–bottom), a water image flips top–bottom; in Venn counting, count overlaps once."
},
  );
  D.sourceLines.push(
    {
  "id": "mental-src-01",
  "subjectId": "mental",
  "text": "ভাষাগত যৌক্তিক বিচার (Verbal Reasoning)",
  "cardIds": [
    "mental-verbal-01",
    "mental-verbal-02",
    "mental-verbal-03"
  ]
},
    {
  "id": "mental-src-02",
  "subjectId": "mental",
  "text": "সমস্যা সমাধান (Problem Solving)",
  "cardIds": [
    "mental-problem-01",
    "mental-problem-02"
  ]
},
    {
  "id": "mental-src-03",
  "subjectId": "mental",
  "text": "বানান ও ভাষা (Spelling and Language)",
  "cardIds": [
    "mental-spelling-01"
  ]
},
    {
  "id": "mental-src-04",
  "subjectId": "mental",
  "text": "যান্ত্রিক দক্ষতা (Mechanical Reasoning)",
  "cardIds": [
    "mental-mechanical-01",
    "mental-mechanical-02"
  ]
},
    {
  "id": "mental-src-05",
  "subjectId": "mental",
  "text": "স্থানিক সম্পর্ক (Space Relation)",
  "cardIds": [
    "mental-space-01",
    "mental-space-02"
  ]
},
    {
  "id": "mental-src-06",
  "subjectId": "mental",
  "text": "সংখ্যাগত দক্ষতা (Numerical Ability)",
  "cardIds": [
    "mental-numerical-01",
    "mental-numerical-02",
    "mental-numerical-03"
  ]
},
  );
})(typeof window !== 'undefined' ? window : globalThis);
