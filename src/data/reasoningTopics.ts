import type { ReasoningChapterMeta, ReasoningQuestionType } from '../types/reasoning';

export const REASONING_CHAPTERS: ReasoningChapterMeta[] = [
  {
    id: 'syllogisms',
    number: 1,
    title: 'Syllogisms & Deductive Logic',
    category: 'Verbal & Analytical',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: [
      'Basic 2 & 3-Statement Definite Conclusions',
      'Either-Or Complementary Pairs',
      'Possibility & Can-Never-Be Cases',
      'Only a Few & Only Statements',
      'Reverse & Coded Syllogisms',
    ],
    isPopulated: true,
    packUrl: '/data/reasoning/syllogisms.json',
  },
  {
    id: 'seating-arrangement',
    number: 2,
    title: 'Seating Arrangement (Linear, Circular & Square)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Single-Row Linear (Facing North/South)',
      'Parallel Two-Row Facing Each Other',
      'Circular (Inward, Outward & Mixed)',
      'Square / Rectangular Table (Corner vs Middle)',
      'Blood-Relation + Seating Hybrid',
    ],
    isPopulated: false,
  },
  {
    id: 'blood-relations',
    number: 3,
    title: 'Blood Relations & Family Tree',
    category: 'Verbal & Analytical',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: [
      'Pointing / Photograph-Based Relations',
      'Paragraph / Family Tree Puzzle',
      'Coded Blood Relations (A + B means...)',
      'Generation-Gap & In-Law Traps',
    ],
    isPopulated: false,
  },
  {
    id: 'coding-decoding',
    number: 4,
    title: 'Coding-Decoding & Letter Shifting',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Letter Shifting (+n / -n & Reverse Pairs)',
      'Number & Symbol Substitution Coding',
      'Chinese / Sentence Coding (IBPS Pattern)',
      'New-Pattern Conditional Letter-Number Coding',
    ],
    isPopulated: false,
  },
  {
    id: 'direction-sense',
    number: 5,
    title: 'Direction Sense & Distance',
    category: 'Verbal & Analytical',
    exams: ['all', 'clat', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Basic Cardinal & Ordinal Turns',
      'Pythagorean Shortest Distance',
      'Shadow-Based (Sunrise / Sunset)',
      'Coded Direction & Clockwise/Anticlockwise Turns',
    ],
    isPopulated: false,
  },
  {
    id: 'series-analogy',
    number: 6,
    title: 'Number, Letter Series & Analogies',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Difference, Double-Difference & Prime Series',
      'Squares, Cubes & Alternating Mixed Series',
      'Wrong Number Out / Missing Term',
      'Word, Letter & Number Analogies / Odd-One-Out',
    ],
    isPopulated: false,
  },
  {
    id: 'order-ranking',
    number: 7,
    title: 'Order, Ranking & Comparison',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Position from Left/Right & Total Count',
      'Interchanging Positions',
      'Minimum / Maximum Overlap Cases',
      'Height, Weight & Marks Comparison Puzzles',
    ],
    isPopulated: false,
  },
  {
    id: 'inequalities',
    number: 8,
    title: 'Inequalities & Coded Relations',
    category: 'Verbal & Analytical',
    exams: ['all', 'ibps', 'cuet', 'ssc'],
    weightage: 'High',
    questionTypesList: [
      'Direct Inequality Chains (<, >, ≤, ≥, =)',
      'Either-Or Cases in Inequalities',
      'Coded Inequalities (Magic Box Method)',
      'Missing Symbol Fillers',
    ],
    isPopulated: false,
  },
  {
    id: 'analytical-puzzles',
    number: 9,
    title: 'Analytical Puzzles (Floor, Box, Scheduling & DILR)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'clat', 'ibps', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Floor & Flat-Based Puzzles',
      'Box Stack & Month/Day Scheduling',
      'Multi-Variable Matrix Distribution',
      'CAT-Style Games, Tournaments & Routes/Networks',
    ],
    isPopulated: false,
  },
  {
    id: 'clocks-calendars-cubes',
    number: 10,
    title: 'Clocks, Calendars, Cubes & Dice',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ssc', 'csat', 'clat'],
    weightage: 'Medium',
    questionTypesList: [
      'Angle Between Hands & Coinciding/Right-Angle Times',
      'Faulty Clocks (Gain / Loss)',
      'Calendar Odd Days & Day-of-Week Finding',
      'Standard/Open Dice & Painted Cube Cuts',
    ],
    isPopulated: false,
  },
  {
    id: 'critical-reasoning',
    number: 11,
    title: 'Critical Reasoning (Assumptions, Conclusions & Arguments)',
    category: 'Critical Reasoning',
    exams: ['all', 'cat', 'clat', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: [
      'Implicit Assumptions (Negation Test)',
      'Strengthening & Weakening Arguments',
      'Strong vs Weak Arguments',
      'Paradox Resolution & Flaw Detection',
    ],
    isPopulated: false,
  },
  {
    id: 'course-of-action',
    number: 12,
    title: 'Course of Action, Cause-Effect & Inference',
    category: 'Critical Reasoning',
    exams: ['all', 'clat', 'ibps', 'csat', 'judiciary'],
    weightage: 'Medium',
    questionTypesList: [
      'Statement & Course of Action',
      'Cause & Effect Pairs',
      'Passage-Based Inference (CLAT / CSAT)',
      'Assertion & Reason',
    ],
    isPopulated: false,
  },
  {
    id: 'data-sufficiency',
    number: 13,
    title: 'Data Sufficiency (Reasoning)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'ibps', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      '2-Statement Sufficiency (IBPS / CSAT)',
      '3-Statement Sufficiency (IBPS PO Mains)',
      'Redundant vs Essential Clues',
    ],
    isPopulated: false,
  },
  {
    id: 'non-verbal',
    number: 14,
    title: 'Non-Verbal & Visual Reasoning',
    category: 'Non-Verbal',
    exams: ['all', 'ssc', 'cuet', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Mirror & Water Images',
      'Paper Folding & Cutting',
      'Embedded Figures & Figure Completion',
      'Visual Series, Matrix & Counting Figures',
    ],
    isPopulated: false,
  },
];

export const SYLLOGISMS_TYPES: ReasoningQuestionType[] = [
  {
    id: 'syl-type-1',
    number: 1,
    title: 'Basic 2 & 3-Statement Definite Conclusions',
    examFrequency: 'SSC · IBPS · CUET · CSAT · CLAT (Every Exam)',
    summary:
      'Given 2 or 3 categorical statements (All, Some, No, Some Not), determine which conclusions 100% definitely follow in ALL possible Venn diagrams.',
    theory: {
      coreConcept:
        'A definite conclusion is TRUE only if it holds in EVERY valid Venn diagram (especially the minimum-overlap / basic diagram AND all possible extended diagrams). If you can draw even one valid diagram where the conclusion fails, it does NOT definitely follow.',
      rules: [
        'All A are B (A ⊆ B): "Some B are A" and "Some A are B" are always definitely true. "All B are A" is NOT definite.',
        'Some A are B (A ∩ B ≠ ∅): "Some B are A" is definitely true. It does NOT imply "Some A are not B".',
        'No A is B (A ∩ B = ∅): "No B is A", "Some A are not B", and "Some B are not A" are all definitely true.',
        'Some A are not B: Only tells us at least one A is outside B. "Some B are not A" is NOT definite.',
        'Two Positive Statements ("All" / "Some") can NEVER yield a definite Negative conclusion ("No" / "Some not").',
        'Two Negative Statements ("No" / "Some not") can NEVER yield any definite conclusion between the extreme terms.',
      ],
      commonTraps: [
        'Converting "All A are B" into "All B are A" (Illicit Conversion).',
        'Assuming "Some A are B" means "Some A are NOT B" (in logic, "Some" means "at least one, possibly all").',
        'Using real-world knowledge (e.g., "Cats are dogs") instead of strictly treating statements as 100% true.',
      ],
    },
    workedExamples: [
      {
        id: 'syl-ex-1a',
        examTag: 'SSC CGL / CUET',
        statements: ['All pens are books.', 'Some books are tables.'],
        conclusions: ['I. Some pens are tables.', 'II. Some books are pens.'],
        correctAnswer: 'Only Conclusion II follows',
        stepByStep: [
          'Draw "All pens are books": Pen circle completely inside Book circle.',
          'Draw "Some books are tables" with minimum overlap: Table circle overlaps Book circle outside Pen.',
          'Check Conclusion I ("Some pens are tables"): In our minimum-overlap diagram, Pen and Table do not touch. So I is FALSE.',
          'Check Conclusion II ("Some books are pens"): Since all pens are inside books, the region occupied by pens is definitely part of books. So II is TRUE.',
        ],
      },
      {
        id: 'syl-ex-1b',
        examTag: 'IBPS Clerk / CSAT',
        statements: ['All roses are flowers.', 'No flower is a tree.', 'Some trees are plants.'],
        conclusions: ['I. No rose is a tree.', 'II. Some plants are not flowers.'],
        correctAnswer: 'Both Conclusions I and II follow',
        stepByStep: [
          'Roses ⊆ Flowers, and Flowers ∩ Trees = ∅. Since Roses are completely inside Flowers, Roses cannot touch Trees. Thus I ("No rose is a tree") is TRUE.',
          'Some Trees are Plants (Trees ∩ Plants ≠ ∅). Those Plants that are Trees cannot be Flowers (since no tree is a flower).',
          'Therefore, at least those Plants are definitely not Flowers. Thus II ("Some plants are not flowers") is TRUE.',
        ],
      },
    ],
    tipsAndTricks: [
      'Minimum Overlap Rule: Always draw circles with the LEAST possible overlap first. A definite conclusion must survive this minimal diagram.',
      '100-50 Income-Expense Trick: Assign All=(100,50), Some=(50,50), No=(100,100), Some Not=(50,100). A conclusion is valid only if middle term gets ≥100 total and no term spends 100 when it only earned 50.',
      'Positive + Positive = Positive; Positive + Negative = Negative; Negative + Negative = No Definite Conclusion.',
    ],
    memoryHooks: [
      '"ALL inside, NO outside" — If A is inside B and B has NO link with C, A is automatically blocked from C.',
      '"SOME is at least one, NEVER excludes ALL" — Never infer "Some not" from "Some".',
      '"Middle-man must be 100" — Two statements cannot connect unless the common term is 100 (All/No) in at least one of them.',
    ],
    mcqCount: 25,
  },
  {
    id: 'syl-type-2',
    number: 2,
    title: 'Either-Or Complementary Pairs',
    examFrequency: 'IBPS PO/Clerk · SSC · CLAT · CUET (Very High Frequency)',
    summary:
      'Two individually uncertain conclusions that together cover all logical possibilities, forcing one of them to be true ("Either I or II follows").',
    theory: {
      coreConcept:
        'When two conclusions are BOTH individually false (uncertain) in the basic Venn diagram, they form an "Either-Or" complementary pair if and only if one must be true whenever the other is false.',
      rules: [
        'Condition 1: Both conclusions must be individually FALSE / uncertain.',
        'Condition 2: Both conclusions must have the SAME Subject and Predicate (order can be reversed for "Some + No").',
        'Condition 3: One conclusion must be Positive and the other Negative.',
        'Valid Complementary Pairs: (1) Some A are B + No A is B; (2) All A are B + Some A are not B; (3) Some A are B + Some A are not B (only when order is identical and no definite relation exists).',
        'INVALID Pair: "All A are B" + "No A is B" is NEVER an Either-Or pair! (Both can be false simultaneously when Some A are B and Some A are not B).',
      ],
      commonTraps: [
        'Marking Either-Or for "All A are B" and "No A is B" — this is a classic trap; the true answer is "Neither follows".',
        'Reversing subject-predicate in "All A are B + Some B are not A" — "All A are B" pairs with "Some A are not B" (same order!).',
      ],
    },
    workedExamples: [
      {
        id: 'syl-ex-2a',
        examTag: 'IBPS PO Prelims',
        statements: ['Some cats are dogs.', 'Some dogs are birds.'],
        conclusions: ['I. Some cats are birds.', 'II. No cat is a bird.'],
        correctAnswer: 'Either I or II follows',
        stepByStep: [
          'In the basic diagram, Cats and Birds do not overlap, so I ("Some cats are birds") is uncertain (false in basic diagram).',
          'However, Cats and Birds CAN overlap in another valid diagram, so II ("No cat is a bird") is also uncertain.',
          'Check 3 rules: Both individually uncertain? Yes. Same elements (Cats, Birds)? Yes. Complementary pair (Some + No)? Yes.',
          'Therefore, Either I or II follows.',
        ],
      },
      {
        id: 'syl-ex-2b',
        examTag: 'SSC CGL',
        statements: ['Some pens are pencils.', 'Some pencils are erasers.'],
        conclusions: ['I. All pens are erasers.', 'II. No pen is an eraser.'],
        correctAnswer: 'Neither I nor II follows',
        stepByStep: [
          'Both I ("All pens are erasers") and II ("No pen is an eraser") are individually uncertain.',
          'Wait: Can BOTH be false at the same time? Yes! If only SOME pens are erasers, then "All" is false AND "No" is false.',
          'Because "All + No" is NOT a complementary pair, the answer is Neither I nor II follows.',
        ],
      },
    ],
    tipsAndTricks: [
      'Memorize the 2 Golden Complementary Pairs: (Some + No) and (All + Some Not).',
      'For "All A are B + Some A are not B", the Subject (A) and Predicate (B) MUST stay in the exact same order.',
      'For "Some A are B + No A is B", order can be reversed (e.g., "Some A are B" + "No B is A" is still valid Either-Or).',
    ],
    memoryHooks: [
      '"ALL + NO = NO-GO!" — All and No can both be wrong when the truth is "Some".',
      '"SOME + NO" and "ALL + SOME NOT" are the only true twins of Either-Or.',
    ],
    mcqCount: 25,
  },
  {
    id: 'syl-type-3',
    number: 3,
    title: 'Possibility & "Can Never Be" Cases',
    examFrequency: 'IBPS PO · CAT · CLAT · UPSC CSAT',
    summary:
      'Testing whether a conclusion is POSSIBLE ("is a possibility", "may be") or IMPOSSIBLE ("can never be", "definitely does not follow").',
    theory: {
      coreConcept:
        'A Possibility conclusion is TRUE if there exists AT LEAST ONE valid Venn diagram (consistent with all statements) where it holds. If a statement already makes something 100% definitely true OR 100% definitely false, its "possibility" is FALSE (because certainty kills possibility).',
      rules: [
        'Golden Rule of Possibility: Anything that is NOT restricted by a "No" or "Some not" barrier is POSSIBLE.',
        'Certainty Kills Possibility: If "All A are B" is already definitely true, then "All A being B is a possibility" is FALSE.',
        '"Can Never Be" = Definite Negative: "All A can never be B" is TRUE if and only if "All A being B is a possibility" is FALSE.',
        'If there is NO direct or indirect negative relation between X and Y, then All, Some, No, and Some Not possibilities between X and Y are all TRUE.',
      ],
      commonTraps: [
        'Treating a definite truth as a valid possibility (e.g., if Some A are B is given, "Some A being B is a possibility" is FALSE).',
        'Confusing "Some A are not B" with "No A is B": When "Some A are not B" is given, "All A can be B" is FALSE, but "All B can be A" is TRUE!',
      ],
    },
    workedExamples: [
      {
        id: 'syl-ex-3a',
        examTag: 'IBPS PO',
        statements: ['Some apples are mangoes.', 'No mango is a banana.'],
        conclusions: [
          'I. All apples being bananas is a possibility.',
          'II. All bananas being apples is a possibility.',
        ],
        correctAnswer: 'Only Conclusion II follows',
        stepByStep: [
          'Some apples are mangoes, and NO mango is a banana. Therefore, the apples that are mangoes can NEVER be bananas.',
          'So "All apples being bananas" is impossible → I is FALSE.',
          'Is there any restriction on Bananas going completely inside Apples (in the non-mango part of Apples)? No!',
          'So "All bananas being apples is a possibility" → II is TRUE.',
        ],
      },
      {
        id: 'syl-ex-3b',
        examTag: 'CAT / CSAT',
        statements: ['All A are B.', 'Some B are not C.'],
        conclusions: ['I. All A being C is a possibility.', 'II. All C being A is a possibility.'],
        correctAnswer: 'Both I and II follow',
        stepByStep: [
          '"Some B are not C" only means at least one part of B is outside C. It does NOT specify that A is that outside part!',
          'We can place A completely inside C (while keeping another part of B outside C). So I is TRUE.',
          'Similarly, C can be placed completely inside A (as long as some part of B outside A stays outside C). So II is TRUE.',
        ],
      },
    ],
    tipsAndTricks: [
      'Unrestricted = Possible: If two circles have no "No" wall between them, you can stretch or nest them freely.',
      'Reverse Check for "Can Never Be": Replace "X can never be Y" with "Is X being Y possible?". If Possibility is FALSE, then "Can Never Be" is TRUE.',
    ],
    memoryHooks: [
      '"Certainty Kills Possibility" — What is already 100% true is NOT a possibility.',
      '"One-Way Gate of Some Not" — If Some A are not B, A cannot go fully into B, but B CAN still go fully into A!',
    ],
    mcqCount: 25,
  },
  {
    id: 'syl-type-4',
    number: 4,
    title: '"Only a Few" & "Only" Statements',
    examFrequency: 'IBPS PO/SBI (90% of Banking Prelims) · CAT · CUET',
    summary:
      'Modern high-frequency pattern where "Only a few A are B" encodes BOTH positive and negative facts, and "Only A are B" reverses into "All B are A" with exclusivity.',
    theory: {
      coreConcept:
        '"Only a few" and "Only" are compressed compound statements. Unpacking them correctly before drawing the Venn diagram solves 99% of modern banking and aptitude syllogisms.',
      rules: [
        '"Only a few A are B" (or "Few A are B" in banking) = "Some A are B" AND "Some A are NOT B".',
        'From "Only a few A are B": "All A being B is a possibility" is ALWAYS FALSE (because Some A are definitely not B).',
        'However, from "Only a few A are B": "All B being A is a possibility" is TRUE!',
        '"Only A are B" = "All B are A" WITH a lock: B can have NO relation (even in possibility) with any third element C unless C is inside A.',
        '"A few A are B" (without "Only") simply means "Some A are B".',
      ],
      commonTraps: [
        'Treating "Only a few A are B" as just "Some A are B" and forgetting the mandatory "Some A are NOT B" half.',
        'Forgetting that "Only A are B" blocks B from touching any other element C ("No B is C" is implicitly true!).',
      ],
    },
    workedExamples: [
      {
        id: 'syl-ex-4a',
        examTag: 'SBI PO Prelims',
        statements: ['Only a few rivers are lakes.', 'All lakes are oceans.'],
        conclusions: [
          'I. All rivers being oceans is a possibility.',
          'II. All oceans being rivers is a possibility.',
        ],
        correctAnswer: 'Both I and II follow',
        stepByStep: [
          '"Only a few rivers are lakes" = Some rivers are lakes + Some rivers are NOT lakes.',
          'Note: "Some rivers are not lakes" does NOT stop those rivers from being inside Oceans (since Oceans is bigger than Lakes). So All rivers can be inside Oceans (outside the Lake circle). Thus I is TRUE.',
          'All Oceans can also be placed inside Rivers (as long as some part of Rivers stays outside Lakes). Thus II is TRUE.',
        ],
      },
      {
        id: 'syl-ex-4b',
        examTag: 'IBPS PO',
        statements: ['Only kings are queens.', 'Some kings are soldiers.'],
        conclusions: ['I. No queen is a soldier.', 'II. Some soldiers being queens is a possibility.'],
        correctAnswer: 'Only Conclusion I follows',
        stepByStep: [
          '"Only kings are queens" = All queens are kings, AND queens belong EXCLUSIVELY to kings (no other element can be a queen).',
          'Therefore, no soldier can be a queen → I ("No queen is a soldier") is definitely TRUE.',
          'Since I is definitely true, its opposite possibility II is FALSE.',
        ],
      },
    ],
    tipsAndTricks: [
      'Split "Only a few X are Y" immediately into two lines on scratch paper: (1) Some X are Y, (2) Some X are not Y.',
      'Rewrite "Only X are Y" as "All Y are X*" (put a star on Y to remember Y cannot touch anything else).',
    ],
    memoryHooks: [
      '"Only a Few = Some YES + Some NO" — Never forget the twin negative.',
      '"Only X are Y = Y is Locked inside X" — Y cannot date anyone outside X.',
    ],
    mcqCount: 25,
  },
  {
    id: 'syl-type-5',
    number: 5,
    title: 'Reverse & Coded Syllogisms',
    examFrequency: 'IBPS PO Mains · CAT · CLAT · SBI PO',
    summary:
      'Reverse Syllogisms give conclusions first and ask which set of statements makes them true; Coded Syllogisms replace quantifiers with symbols.',
    theory: {
      coreConcept:
        'In Reverse Syllogisms, instead of drawing 5 different sets of Venn diagrams from scratch, use fast elimination rules (positive/negative balance, "No" barriers, middle-term connectivity) to reject 3–4 options in seconds.',
      rules: [
        'Elimination Rule 1 (Pos/Neg): If a definite conclusion is Negative ("No" / "Some not"), the winning statement set MUST contain at least one Negative statement.',
        'Elimination Rule 2 (Definite Positive): If all statements in an option are Negative, it can NEVER produce any definite conclusion.',
        'Elimination Rule 3 (Connectivity): If a conclusion links A and C, there must be an unbroken chain of statements connecting A to C.',
        'Coded Syllogisms: First decode the symbol legend (e.g., @ = All, # = Some, $ = No, % = Some Not) into plain English before solving.',
      ],
      commonTraps: [
        'Drawing full Venn diagrams for all 5 options in Reverse Syllogisms — wastes 2+ minutes per question.',
        'Misreading reversed coded pairs like "A @ B means All B are A" (watch the subject-predicate order in the legend!).',
      ],
    },
    workedExamples: [
      {
        id: 'syl-ex-5a',
        examTag: 'IBPS PO Mains',
        statements: [
          'Conclusion I: Some stars are planets.',
          'Conclusion II: No star is a moon.',
        ],
        conclusions: [
          'Which statement set makes BOTH conclusions definitely true?',
        ],
        options: [
          'A) All stars are suns. Some suns are planets. No sun is a moon.',
          'B) All stars are planets. No planet is a moon.',
          'C) Some stars are suns. No sun is a moon. All planets are moons.',
        ],
        correctAnswer: 'Option B',
        stepByStep: [
          'Check Option A: "All stars are suns" + "Some suns are planets" → Stars and Planets have NO definite link. Eliminated!',
          'Check Option C: "All planets are moons" + "No sun is a moon" → No link between Stars and Planets. Eliminated!',
          'Check Option B: "All stars are planets" → "Some stars are planets" (I is TRUE). "No planet is a moon" → since all stars are inside planets, "No star is a moon" (II is TRUE).',
        ],
      },
    ],
    tipsAndTricks: [
      'Always scan Conclusions first in Reverse Syllogism: check if any conclusion is Negative. Immediately cross out all options that have zero negative statements.',
      'In Coded Syllogisms, write a tiny 4-symbol cheat key at the top of your rough sheet: @=All, #=Some, $=No, %=SomeNot (note any reverse direction with an arrow ←).',
    ],
    memoryHooks: [
      '"No Negatives = No Negative Conclusion" — 1-second option killer in Reverse Syllogisms.',
      '"Decode Key First, Draw Second" — Never solve coded symbols directly in your head.',
    ],
    mcqCount: 25,
  },
];
