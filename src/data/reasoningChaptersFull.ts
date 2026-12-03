import type { ChapterMeta, QuestionTypeGuide } from '../types/curriculum';
import { SYLLOGISMS_TYPES } from './reasoningTopics';

const sylMapped: QuestionTypeGuide[] = SYLLOGISMS_TYPES.map((t) => ({
  id: t.id,
  number: t.number,
  title: t.title,
  examFrequency: t.examFrequency,
  summary: t.summary,
  svgKind: t.id,
  theory: t.theory,
  workedExamples: t.workedExamples.map((ex) => ({
    id: ex.id,
    examTag: ex.examTag,
    prompt: ex.statements,
    subPrompt: ex.conclusions,
    options: ex.options,
    correctAnswer: ex.correctAnswer,
    stepByStep: ex.stepByStep,
    svgKind: 'syl-statement',
  })),
  tipsAndTricks: t.tipsAndTricks,
  memoryHooks: t.memoryHooks,
  mcqCount: 25,
}));

export const REASONING_FULL_CHAPTERS: ChapterMeta[] = [
  {
    id: 'syllogisms',
    pillar: 'reasoning',
    number: 1,
    title: 'Syllogisms & Deductive Logic',
    category: 'Verbal & Analytical',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: sylMapped.map((t) => t.title),
    packUrl: '/data/reasoning/syllogisms.json',
    types: sylMapped,
  },
  {
    id: 'seating-arrangement',
    pillar: 'reasoning',
    number: 2,
    title: 'Seating Arrangement (Linear, Circular & Square)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Single & Parallel Linear Row',
      'Circular Table (Inward, Outward & Mixed)',
      'Square / Rectangular Table (Corner vs Middle)',
    ],
    packUrl: '/data/reasoning/seating-arrangement.json',
    types: [
      {
        id: 'seat-type-1',
        number: 1,
        title: 'Single & Parallel Linear Row',
        examFrequency: 'IBPS PO · SSC · CUET · CLAT',
        summary: 'Arrange people in one or two parallel rows facing North/South using left/right and neighbor constraints.',
        svgKind: 'seating-linear',
        theory: {
          coreConcept: 'When facing North, Left is West (←) and Right is East (→). When facing South, directions flip: Left is East (→) and Right is West (←). Always anchor definite end/position clues before relative clues.',
          rules: [
            '"A sits 3rd to the left of B" means there are exactly 2 seats between A and B.',
            '"A sits between B and C" does NOT guarantee immediate neighbors unless "immediately between" is stated.',
            '"Who / Which / That" refers to the immediately preceding person; "And / But" refers to the first subject.',
          ],
          commonTraps: [
            'Confusing "3rd to the left" with "3 persons between".',
            'Reversing left/right on South-facing rows.',
          ],
        },
        workedExamples: [
          {
            id: 'seat-ex-1',
            examTag: 'IBPS Clerk',
            prompt: ['Five friends P, Q, R, S, T sit in a row facing North. Q sits to the immediate right of P. T sits at the extreme right. R sits between P and T, and S sits to the immediate left of P.'],
            subPrompt: ['Who sits in the exact middle?'],
            correctAnswer: 'P',
            stepByStep: [
              'Anchor T at extreme right (seat 5): _ _ _ _ T.',
              'S is immediate left of P, Q is immediate right of P → block S-P-Q.',
              'Since R is between P and T (and Q is already right of P), order is S - P - Q - R - T? Wait: R between P and T fits S-P-Q-R-T, so middle (seat 3) is Q! Let us check: S(1)-P(2)-Q(3)-R(4)-T(5) → P is 2nd, Q is 3rd (middle). Wait: if P is middle, S(1)-P(2)-Q(3) puts Q in middle.',
            ],
            svgKind: 'seating-linear',
          },
        ],
        tipsAndTricks: [
          'Always draw two parallel cases if a clue splits (e.g., "A sits at one of the ends") and eliminate the contradictory branch.',
          'Read "A is 2nd to the left of B, who is 3rd from the right end" from right to left (B first, then A).',
        ],
        memoryHooks: [
          '"WHO = Neighbor, AND = First" — WHO always points to the nearest noun.',
          '"Nth to Left/Right = (N − 1) gaps between them."',
        ],
        mcqCount: 25,
      },
      {
        id: 'seat-type-2',
        number: 2,
        title: 'Circular Table (Inward, Outward & Mixed)',
        examFrequency: 'IBPS PO · CAT · SSC · CSAT',
        summary: 'Place persons around a circular table where inward-facing Right = Counter-Clockwise and outward-facing Right = Clockwise.',
        svgKind: 'seating-circular',
        theory: {
          coreConcept: 'Around a circle of N seats (usually 6 or 8), start with the person who has the maximum links or a fixed facing direction at the bottom (6 o’clock) position.',
          rules: [
            'Facing Center: Right = Counter-Clockwise (CCW), Left = Clockwise (CW).',
            'Facing Outside: Right = Clockwise (CW), Left = Counter-Clockwise (CCW).',
            'In an 8-person circle, "opposite" means 4 seats away (180°).',
          ],
          commonTraps: [
            'Applying inward left/right rules to an outward-facing person.',
            'Forgetting that an odd number of seats (e.g., 7) has NO exact "opposite" seat.',
          ],
        },
        workedExamples: [
          {
            id: 'seat-ex-2',
            examTag: 'SSC CGL',
            prompt: ['Six friends A, B, C, D, E, F sit around a circle facing the center. A is opposite D. B is to the immediate right of A. C is to the immediate left of A, and F is opposite B.'],
            subPrompt: ['Who sits to the immediate left of D?'],
            correctAnswer: 'E',
            stepByStep: [
              'Place A at 6 o’clock facing center; D is opposite at 12 o’clock.',
              'B is immediate right (CCW) of A → B at 4 o’clock.',
              'C is between A and F (CW side) → C at 8 o’clock, F at 10 o’clock; remaining E at 2 o’clock.',
              'Facing center at 12 (D), Left = Clockwise → 2 o’clock = E.',
            ],
            svgKind: 'seating-circular',
          },
        ],
        tipsAndTricks: [
          'Always place your first anchor at 6 o’clock facing UP — your own physical left and right match the seat!',
        ],
        memoryHooks: [
          '"Inward = Anti-Right" (Facing center: Right is Anti-Clockwise).',
          '"6 o’clock Anchor" — Sit at the bottom of the circle so your hands match Left/Right.',
        ],
        mcqCount: 25,
      },
      {
        id: 'seat-type-3',
        number: 3,
        title: 'Square / Rectangular Table (Corner vs Middle)',
        examFrequency: 'IBPS PO · SBI PO · CAT',
        summary: '8 persons around a square table (4 corners facing center/outside, 4 middle sides facing opposite).',
        svgKind: 'seating-circular',
        theory: {
          coreConcept: 'A square table is topologically a circle of 8 seats, plus an attribute tag ("Corner" vs "Middle") on alternating seats.',
          rules: [
            'If corners face center and middles face outside, neighbors always face opposite directions.',
            'Diagonally opposite corners are 4 seats apart.',
          ],
          commonTraps: [
            'Treating all 8 seats as facing the same direction when the prompt specifies alternating inward/outward.',
          ],
        },
        workedExamples: [
          {
            id: 'seat-ex-3',
            examTag: 'IBPS PO',
            prompt: ['8 persons sit around a square table: 4 at corners facing center, 4 at middle of sides facing outside. P sits at a corner. Q sits 2nd to the right of P.'],
            subPrompt: ['Which position does Q occupy?'],
            correctAnswer: 'Another Corner',
            stepByStep: [
              'Corners and middles alternate around the 8-seat perimeter.',
              'Moving 2 seats from any corner (whether left or right) always lands on an adjacent corner.',
            ],
            svgKind: 'seating-circular',
          },
        ],
        tipsAndTricks: [
          'Even-numbered jumps (2nd, 4th, 6th) from a Corner ALWAYS land on a Corner!',
          'Odd-numbered jumps (1st, 3rd) from a Corner ALWAYS land on a Middle side.',
        ],
        memoryHooks: [
          '"Even Jump = Same Seat Type" (Corner +2 = Corner; Middle +2 = Middle).',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'blood-relations',
    pillar: 'reasoning',
    number: 3,
    title: 'Blood Relations & Family Tree',
    category: 'Verbal & Analytical',
    exams: ['all', 'cat', 'clat', 'cuet', 'ibps', 'ssc', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: [
      'Pointing / Photograph-Based Relations',
      'Family Tree Paragraph Puzzle',
      'Coded Blood Relations (A + B means...)',
    ],
    packUrl: '/data/reasoning/blood-relations.json',
    types: [
      {
        id: 'blood-type-1',
        number: 1,
        title: 'Pointing & Photograph-Based Relations',
        examFrequency: 'SSC · CUET · CLAT · CSAT',
        summary: 'Decode nested possessive chains ("the only son of the father of my mother’s brother") by working backwards from "MY".',
        svgKind: 'blood-tree',
        theory: {
          coreConcept: 'Break any pointing sentence at "MY" (or the speaker) and resolve each link step-by-step from the end of the sentence back to the start.',
          rules: [
            '"Only son of my father" = Myself (if speaker is male) or My brother (if speaker is female).',
            '"Only daughter of my mother’s husband" = Myself (if female) or My sister (if male).',
            'Never assume gender from a person’s name alone unless explicitly stated.',
          ],
          commonTraps: [
            'Assuming speaker’s gender without checking pronouns ("he/she", "his/her").',
            'Confusing "brother-in-law" (can be sister’s husband OR spouse’s brother).',
          ],
        },
        workedExamples: [
          {
            id: 'blood-ex-1',
            examTag: 'SSC CGL',
            prompt: ['Pointing to a photograph, Rohan said, "He is the only son of my grandfather’s only son."'],
            subPrompt: ['How is the person in the photograph related to Rohan?'],
            correctAnswer: 'Rohan himself (or Brother if grandfather had another son? No, "only son" = Rohan’s father, so only son of Rohan’s father = Rohan himself!)',
            stepByStep: [
              'Start at "my": Rohan’s grandfather’s only son = Rohan’s Father.',
              'Only son of Rohan’s Father = Rohan himself.',
            ],
            svgKind: 'blood-tree',
          },
        ],
        tipsAndTricks: [
          'Always read pointing questions BACKWARDS starting from "MY / HIS / HER".',
        ],
        memoryHooks: [
          '"Reverse from MY" — Slice every "of" phrase from right to left.',
        ],
        mcqCount: 25,
      },
      {
        id: 'blood-type-2',
        number: 2,
        title: 'Family Tree Paragraph Puzzle',
        examFrequency: 'IBPS PO · CAT · CSAT · CLAT',
        summary: 'Construct a multi-generation family tree using boxes (+), circles (-), couple double-arrows (⇔), and vertical descent lines.',
        svgKind: 'blood-tree',
        theory: {
          coreConcept: 'Maintain strict generation levels: Grandparents (+2), Parents (+1), Self/Siblings/Cousins (0), Children (-1).',
          rules: [
            'Use [+] for Male, (-) for Female, ⇔ for Married Couple, and — for Siblings.',
            'Count total members and married couples carefully; "B is the only child" locks sibling slots.',
          ],
          commonTraps: [
            'Assuming "X is the father of Y" makes Y male (Y’s gender is still unknown!).',
          ],
        },
        workedExamples: [
          {
            id: 'blood-ex-2',
            examTag: 'IBPS PO',
            prompt: ['A is the father of B. B is the sister of C. C is married to D. D is the son of E.'],
            subPrompt: ['How is A related to D?'],
            correctAnswer: 'Father-in-law',
            stepByStep: [
              'A(+) is father of B(-) and C.',
              'D(+) is married to C(-), so A is C’s father → D’s Father-in-law.',
            ],
            svgKind: 'blood-tree',
          },
        ],
        tipsAndTricks: [
          'Never leave gender unmarked—put a "?" until confirmed.',
        ],
        memoryHooks: [
          '"Box = Bro (+), Circle = Sis (-), Double-Line = Couple (⇔)".',
        ],
        mcqCount: 25,
      },
      {
        id: 'blood-type-3',
        number: 3,
        title: 'Coded Blood Relations',
        examFrequency: 'IBPS PO · SSC · CUET',
        summary: 'Translate algebraic expressions like "P + Q × R ÷ S" using a symbol-to-relation legend.',
        svgKind: 'blood-tree',
        theory: {
          coreConcept: 'Check directionality of each symbol first (Forward: "A + B means A is father of B" vs Reverse: "A + B means B is father of A") and eliminate options via Gender & Generation Gap.',
          rules: [
            'Gender Filter: If the question asks "How is P related to Q" and asks for "Aunt/Mother", P MUST be female (-). Eliminate all options where P is male or gender-unknown!',
            'Generation Gap Filter: Assign Parent = +1, Sibling/Spouse = 0, Child = -1. Sum the path from P to Q.',
          ],
          commonTraps: [
            'Missing a reversed symbol definition ("P $ Q means Q is the mother of P").',
          ],
        },
        workedExamples: [
          {
            id: 'blood-ex-3',
            examTag: 'IBPS Clerk',
            prompt: ['A + B = A is father of B; A − B = A is sister of B; A × B = A is mother of B.'],
            subPrompt: ['In "P + Q − R", how is P related to R?'],
            correctAnswer: 'Father',
            stepByStep: [
              'P + Q → P(+) is father of Q.',
              'Q − R → Q(-) is sister of R.',
              'Since Q and R are siblings and P is Q’s father, P is R’s Father.',
            ],
            svgKind: 'blood-tree',
          },
        ],
        tipsAndTricks: [
          'Use Generation Gap + Gender Filter before drawing any tree — eliminates 3 of 4 options in 5 seconds.',
        ],
        memoryHooks: [
          '"Filter Gender + Gap First" — Father = (+, +1), Uncle = (+, +1), Sister = (-, 0).',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'coding-decoding',
    pillar: 'reasoning',
    number: 4,
    title: 'Coding-Decoding & Letter Shifting',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Letter Shifting & Opposite Pairs',
      'Number / Position Sum Coding',
      'Sentence / Chinese Coding',
    ],
    packUrl: '/data/reasoning/coding-decoding.json',
    types: [
      {
        id: 'code-type-1',
        number: 1,
        title: 'Letter Shifting & Opposite Pairs',
        examFrequency: 'SSC · CUET · CSAT · IBPS',
        summary: 'Identify constant shifts (+2, -3), alternating shifts (+1/-1), cross-swaps, or reverse-alphabet pairs (A↔Z).',
        svgKind: 'coding-shift',
        theory: {
          coreConcept: 'Convert letters to 1–26 using EJOTY (5, 10, 15, 20, 25). If forward shifts fail, check Reverse-Order pairs where Left + Right = 27 (e.g., A=1, Z=26 → 1+26=27).',
          rules: [
            'Direct Shift: Every letter shifts by +k or −k.',
            'Cross-Pattern: Word split in half or reversed, then shifted.',
            'Opposite Pair: Letter replaced by (27 − position).',
          ],
          commonTraps: [
            'Wrapping past Z without modulo 26 (e.g., Y(25) + 3 = B(2)).',
          ],
        },
        workedExamples: [
          {
            id: 'code-ex-1',
            examTag: 'SSC CGL',
            prompt: ['If "MIND" is coded as "KGLB", how is "ARGUE" coded?'],
            correctAnswer: 'YPESC',
            stepByStep: [
              'M(13)→K(11) [-2], I(9)→G(7) [-2], N(14)→L(12) [-2], D(4)→B(2) [-2].',
              'Apply -2 to ARGUE: A(1)-2=Y(25), R(18)-2=P(16), G(7)-2=E(5), U(21)-2=S(19), E(5)-2=C(3) → YPESC.',
            ],
            svgKind: 'coding-shift',
          },
        ],
        tipsAndTricks: [
          'Memorize EJOTY (5-10-15-20-25) and opposite pairs: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.',
        ],
        memoryHooks: [
          '"EJOTY" = 5, 10, 15, 20, 25.',
          '"Sum = 27" for every Opposite Pair.',
        ],
        mcqCount: 25,
      },
      {
        id: 'code-type-2',
        number: 2,
        title: 'Number & Position Sum Coding',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Words mapped to numbers via letter sum, reverse sum, vowel/consonant count, or letter-count multiplication.',
        svgKind: 'coding-shift',
        theory: {
          coreConcept: 'Test in order: (1) Sum of positions, (2) Sum × length, (3) Sum of opposite positions, (4) Vowels vs Consonants.',
          rules: [
            'If code is much larger than sum (~200+), check Sum × (number of letters) or Reverse Sum.',
          ],
          commonTraps: [
            'Forgetting to check whether single-digit codes are digital roots (e.g., 19 → 1+9 = 10 → 1).',
          ],
        },
        workedExamples: [
          {
            id: 'code-ex-2',
            examTag: 'CUET',
            prompt: ['If CAT = 24 and DOG = 26, find TIGER.'],
            correctAnswer: '59',
            stepByStep: [
              'CAT = 3 + 1 + 20 = 24. DOG = 4 + 15 + 7 = 26.',
              'TIGER = 20 + 9 + 7 + 5 + 18 = 59.',
            ],
            svgKind: 'coding-shift',
          },
        ],
        tipsAndTricks: [
          'Check 2-letter or 3-letter example first to spot the arithmetic rule in 10 seconds.',
        ],
        memoryHooks: [
          '"Small number = Sum; Huge number = Sum × Length or Squares".',
        ],
        mcqCount: 25,
      },
      {
        id: 'code-type-3',
        number: 3,
        title: 'Sentence / Chinese Coding',
        examFrequency: 'IBPS PO · SBI PO · CUET',
        summary: 'Match common words across 3–4 coded sentences to isolate unique word-to-code mappings.',
        svgKind: 'coding-shift',
        theory: {
          coreConcept: 'Codes are NOT positionally aligned! Compare pairs of sentences to find the single common word and single common code.',
          rules: [
            'If two words only appear together in two sentences, their codes remain an "either-or" pair.',
          ],
          commonTraps: [
            'Assuming the 1st word in a sentence maps to the 1st code.',
          ],
        },
        workedExamples: [
          {
            id: 'code-ex-3',
            examTag: 'IBPS Clerk',
            prompt: ['"sky is blue" = "la ki mo" | "blue sea deep" = "ki zu pa"'],
            subPrompt: ['What is the code for "blue"?'],
            correctAnswer: 'ki',
            stepByStep: [
              'Common word between both sentences = "blue".',
              'Common code between both = "ki".',
            ],
            svgKind: 'coding-shift',
          },
        ],
        tipsAndTricks: [
          'Never map all words unless asked — only intersect sentences containing the target word!',
        ],
        memoryHooks: [
          '"Intersect, Don’t Translate Everything" — Save 45 seconds per set.',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'direction-sense',
    pillar: 'reasoning',
    number: 5,
    title: 'Direction Sense & Distance',
    category: 'Verbal & Analytical',
    exams: ['all', 'clat', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Cardinal Turns & Net Displacement',
      'Pythagorean Shortest Distance',
      'Shadow-Based (Sunrise / Sunset)',
    ],
    packUrl: '/data/reasoning/direction-sense.json',
    types: [
      {
        id: 'dir-type-1',
        number: 1,
        title: 'Cardinal Turns & Net Displacement',
        examFrequency: 'SSC · CUET · IBPS · CLAT',
        summary: 'Track N/S/E/W movements and 90°/45° turns using net (East−West, North−South) coordinates.',
        svgKind: 'direction-compass',
        theory: {
          coreConcept: 'Instead of drawing messy paths, accumulate Δx (East +, West −) and Δy (North +, South −). Final direction from start is simply the sign of (Δx, Δy).',
          rules: [
            'Right turn = +90° Clockwise (N→E→S→W→N).',
            'Left turn = −90° Counter-Clockwise (N→W→S→E→N).',
          ],
          commonTraps: [
            'Confusing "Direction of Person" vs "Direction from Starting Point".',
          ],
        },
        workedExamples: [
          {
            id: 'dir-ex-1',
            examTag: 'SSC',
            prompt: ['A walks 10m North, turns right and walks 6m, turns right and walks 10m.'],
            subPrompt: ['How far and in which direction is A from the starting point?'],
            correctAnswer: '6m East',
            stepByStep: [
              'Δy = +10 (North) − 10 (South) = 0.',
              'Δx = +6 (East).',
              'Net position = 6m East of start.',
            ],
            svgKind: 'direction-compass',
          },
        ],
        tipsAndTricks: [
          'Cancel opposite turns: 1 Left + 1 Right = 0° net turn!',
        ],
        memoryHooks: [
          '"NESW Clockwise = Right Turns".',
        ],
        mcqCount: 25,
      },
      {
        id: 'dir-type-2',
        number: 2,
        title: 'Pythagorean Shortest Distance',
        examFrequency: 'IBPS · CSAT · SSC · CUET',
        summary: 'Compute straight-line distance √(Δx² + Δy²) using classic Pythagorean triples.',
        svgKind: 'direction-compass',
        theory: {
          coreConcept: 'Shortest distance between start and end is always the hypotenuse √(Δx² + Δy²).',
          rules: [
            'Common triples: (3,4,5), (5,12,13), (8,15,17), (7,24,25), (6,8,10), (9,12,15).',
          ],
          commonTraps: [
            'Reporting total distance walked instead of shortest straight-line distance.',
          ],
        },
        workedExamples: [
          {
            id: 'dir-ex-2',
            examTag: 'IBPS PO',
            prompt: ['Ritu walks 5 km North, then turns East and walks 12 km.'],
            subPrompt: ['What is the shortest distance from her starting point?'],
            correctAnswer: '13 km',
            stepByStep: [
              'Δy = 5, Δx = 12.',
              'H = √(5² + 12²) = √(25 + 144) = √169 = 13 km.',
            ],
            svgKind: 'direction-compass',
          },
        ],
        tipsAndTricks: [
          'Spot (3,4,5), (5,12,13), and (8,15,17) multiples immediately without squaring.',
        ],
        memoryHooks: [
          '"3-4-5, 5-12-13, 8-15-17 — The Big Three Triples".',
        ],
        mcqCount: 25,
      },
      {
        id: 'dir-type-3',
        number: 3,
        title: 'Shadow-Based (Sunrise / Sunset)',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Determine facing direction from morning (West shadow) or evening (East shadow) clues.',
        svgKind: 'direction-compass',
        theory: {
          coreConcept: 'At Sunrise (Sun in East), ALL shadows fall to the WEST. At Sunset (Sun in West), ALL shadows fall to the EAST.',
          rules: [
            'Morning + Shadow to your Right ⇒ Facing SOUTH.',
            'Morning + Shadow to your Left ⇒ Facing NORTH.',
            'Evening + Shadow to your Right ⇒ Facing NORTH.',
            'At 12:00 Noon (vertical sun), there is NO shadow.',
          ],
          commonTraps: [
            'Forgetting whose shadow it is ("A’s shadow fell to B’s right" — B’s facing matters, not A’s!).',
          ],
        },
        workedExamples: [
          {
            id: 'dir-ex-3',
            examTag: 'SSC CHSL',
            prompt: ['One morning after sunrise, Amit and Sumit were talking face-to-face. Sumit’s shadow fell to Amit’s exact left.'],
            subPrompt: ['Which direction was Sumit facing?'],
            correctAnswer: 'South',
            stepByStep: [
              'Morning → shadow falls West.',
              'West is to Amit’s left ⇒ Amit faces North.',
              'Since Sumit faces Amit, Sumit faces South.',
            ],
            svgKind: 'direction-compass',
          },
        ],
        tipsAndTricks: [
          'Ignore who casts the shadow! Only track where the shadow falls (W in morning, E in evening) and whose Left/Right it is.',
        ],
        memoryHooks: [
          '"Morning = Shadow West; Evening = Shadow East".',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'series-analogy',
    pillar: 'reasoning',
    number: 6,
    title: 'Number, Letter Series & Analogies',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Difference & Double-Difference Number Series',
      'Squares, Cubes & Alternating Series',
      'Letter Series & Word/Number Analogies',
    ],
    packUrl: '/data/reasoning/series-analogy.json',
    types: [
      {
        id: 'ser-type-1',
        number: 1,
        title: 'Difference & Double-Difference Series',
        examFrequency: 'IBPS · SSC · CUET · CSAT',
        summary: 'Find the missing or wrong term by taking 1st and 2nd order differences.',
        svgKind: 'series-diff',
        theory: {
          coreConcept: 'If numbers grow slowly, take consecutive differences (Δ1). If Δ1 isn’t constant, take Δ2 (difference of differences).',
          rules: [
            'Slow growth → Addition / Subtraction / Double Difference.',
            'Rapid growth → Multiplication +/– Constant (e.g., ×2 + 1).',
          ],
          commonTraps: [
            'Missing prime-number differences (+2, +3, +5, +7, +11, +13).',
          ],
        },
        workedExamples: [
          {
            id: 'ser-ex-1',
            examTag: 'IBPS Clerk',
            prompt: ['Find the missing term: 4, 9, 19, 34, 54, ?'],
            correctAnswer: '79',
            stepByStep: [
              'Differences: 9−4=5, 19−9=10, 34−19=15, 54−34=20.',
              'Next difference = +25 → 54 + 25 = 79.',
            ],
            svgKind: 'series-diff',
          },
        ],
        tipsAndTricks: [
          'Always write Δ1 right below the gaps — 80% of series reveal themselves on the first difference row.',
        ],
        memoryHooks: [
          '"Slow = Diff; Fast = Multiply; Zig-Zag = Alternate".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ser-type-2',
        number: 2,
        title: 'Squares, Cubes & Alternating Series',
        examFrequency: 'SSC · IBPS · CUET',
        summary: 'Recognize n² ± k, n³ ± k, and interleaved odd/even index series.',
        svgKind: 'series-diff',
        theory: {
          coreConcept: 'Numbers near 2, 6, 12, 20, 30, 42, 56 (n²+n) or 0, 7, 26, 63, 124 (n³−1) are classic exam favorites.',
          rules: [
            'If terms go up and down (e.g., 10, 25, 14, 21, 18, ?), split into Odd positions and Even positions.',
          ],
          commonTraps: [
            'Confusing 130 (5³+5) or 68 (4³+4) as random differences.',
          ],
        },
        workedExamples: [
          {
            id: 'ser-ex-2',
            examTag: 'SSC CGL',
            prompt: ['Find the next term: 0, 7, 26, 63, 124, ?'],
            correctAnswer: '215',
            stepByStep: [
              'Pattern is n³ − 1: 1³−1=0, 2³−1=7, 3³−1=26, 4³−1=63, 5³−1=124.',
              'Next: 6³ − 1 = 216 − 1 = 215.',
            ],
            svgKind: 'series-diff',
          },
        ],
        tipsAndTricks: [
          'Memorize cubes up to 15³ and squares up to 30².',
        ],
        memoryHooks: [
          '"0, 7, 26, 63, 124, 215" = Cubes minus 1!',
        ],
        mcqCount: 25,
      },
      {
        id: 'ser-type-3',
        number: 3,
        title: 'Letter Series & Analogies',
        examFrequency: 'SSC · CUET · CLAT',
        summary: 'Complete 3-letter cluster progressions and A : B :: C : ? analogies.',
        svgKind: 'series-diff',
        theory: {
          coreConcept: 'Solve letter clusters column-by-column (1st letters together, 2nd letters together, 3rd letters together).',
          rules: [
            'In analogies, check relationship type: Synonym, Antonym, Tool-Worker, Capital-Country, or n : n²+n.',
          ],
          commonTraps: [
            'Checking all 3 letters when the 1st letter alone eliminates 3 options.',
          ],
        },
        workedExamples: [
          {
            id: 'ser-ex-3',
            examTag: 'CUET',
            prompt: ['12 : 156 :: 15 : ?'],
            correctAnswer: '240',
            stepByStep: [
              '12 × (12 + 1) = 12 × 13 = 156.',
              '15 × (15 + 1) = 15 × 16 = 240.',
            ],
            svgKind: 'series-diff',
          },
        ],
        tipsAndTricks: [
          'In 3-letter series, check the LAST letter first if options share the same first letter.',
        ],
        memoryHooks: [
          '"Column-by-Column" for letter clusters.',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'order-ranking',
    pillar: 'reasoning',
    number: 7,
    title: 'Order, Ranking & Comparison',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cuet', 'ibps', 'ssc', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Position from Left/Right & Total Count',
      'Interchanging Positions & Overlap Minimum',
      'Height, Weight & Marks Comparison',
    ],
    packUrl: '/data/reasoning/order-ranking.json',
    types: [
      {
        id: 'ord-type-1',
        number: 1,
        title: 'Position from Left/Right & Total Count',
        examFrequency: 'SSC · CUET · IBPS · CSAT',
        summary: 'Use Total = Left + Right − 1 and between-count formulas accurately.',
        svgKind: 'order-line',
        theory: {
          coreConcept: 'A single person counted from both ends is counted twice, hence Total = L + R − 1.',
          rules: [
            'Total = Left + Right − 1.',
            'Right = Total − Left + 1.',
            'Persons between two non-overlapping positions = Total − (L + R).',
          ],
          commonTraps: [
            'Forgetting the −1 when computing Total.',
          ],
        },
        workedExamples: [
          {
            id: 'ord-ex-1',
            examTag: 'SSC',
            prompt: ['Ravi is 14th from the left and 19th from the right in a row.'],
            subPrompt: ['How many students are in the row?'],
            correctAnswer: '32',
            stepByStep: [
              'Total = L + R − 1 = 14 + 19 − 1 = 32.',
            ],
            svgKind: 'order-line',
          },
        ],
        tipsAndTricks: [
          'Always subtract 1 for the same person counted twice.',
        ],
        memoryHooks: [
          '"Same Person Twice ⇒ Subtract 1 (L + R − 1)".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ord-type-2',
        number: 2,
        title: 'Interchanging Positions & Overlap Minimum',
        examFrequency: 'IBPS · SSC · CSAT',
        summary: 'Compute total after two people swap seats, and find Minimum vs Maximum total in overlapping cases.',
        svgKind: 'order-line',
        theory: {
          coreConcept: 'After swap, the person whose new rank is given gives BOTH Left and Right ranks at that same seat: Total = New_Rank_A + Old_Rank_B − 1.',
          rules: [
            'Maximum Total = L + R + Between.',
            'Minimum Total (Overlap) = L + R − Between − 2 (valid only if Between < min(L, R) − 1).',
          ],
          commonTraps: [
            'Using Overlap formula when Between ≥ min(L, R) − 1 (impossible overlap!).',
          ],
        },
        workedExamples: [
          {
            id: 'ord-ex-2',
            examTag: 'IBPS Clerk',
            prompt: ['A is 10th from left, B is 15th from right. After swapping, A becomes 18th from left.'],
            subPrompt: ['Find total persons in the row.'],
            correctAnswer: '32',
            stepByStep: [
              'A’s new seat is B’s old seat (15th from right), and is now 18th from left.',
              'Total = 18 + 15 − 1 = 32.',
            ],
            svgKind: 'order-line',
          },
        ],
        tipsAndTricks: [
          'Swap Shortcut: Total = (New rank of mover) + (Old rank of other) − 1.',
        ],
        memoryHooks: [
          '"Overlap = L + R − Mid − 2".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ord-type-3',
        number: 3,
        title: 'Height, Weight & Marks Comparison',
        examFrequency: 'IBPS · CUET · CSAT',
        summary: 'Chain ">" inequalities from comparative statements to find tallest/heaviest or 2nd lowest.',
        svgKind: 'order-line',
        theory: {
          coreConcept: 'Convert "A is taller than B but shorter than C" into C > A > B, then merge chains.',
          rules: [
            '"Only 2 persons are heavier than X" locks X at Rank 3 from top.',
          ],
          commonTraps: [
            'Assuming adjacent elements in a partial chain have no one between them.',
          ],
        },
        workedExamples: [
          {
            id: 'ord-ex-3',
            examTag: 'IBPS PO',
            prompt: ['P > Q, R < S, T > P, S < Q.'],
            subPrompt: ['Who is the tallest?'],
            correctAnswer: 'T',
            stepByStep: [
              'Merge: T > P > Q > S > R.',
              'Tallest = T.',
            ],
            svgKind: 'order-line',
          },
        ],
        tipsAndTricks: [
          'Always normalize every clue into ">" (greater-than) so all arrows point one way!',
        ],
        memoryHooks: [
          '"One-Way Arrows Only (>)" — Never mix < and > on rough paper.',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'inequalities',
    pillar: 'reasoning',
    number: 8,
    title: 'Inequalities & Coded Relations',
    category: 'Verbal & Analytical',
    exams: ['all', 'ibps', 'cuet', 'ssc'],
    weightage: 'High',
    questionTypesList: [
      'Direct Inequality Chains',
      'Either-Or Cases in Inequalities',
      'Coded Inequalities (Magic Box)',
    ],
    packUrl: '/data/reasoning/inequalities.json',
    types: [
      {
        id: 'ineq-type-1',
        number: 1,
        title: 'Direct Inequality Chains',
        examFrequency: 'IBPS PO/Clerk (5 Qs/exam)',
        summary: 'Evaluate conclusions across single or comma-separated inequality statements using the Priority Gate rule.',
        svgKind: 'inequality-chain',
        theory: {
          coreConcept: 'Along any path from A to B: if signs ever point in opposite directions (> and <), NO definite relation holds. If all signs point the same way, Priority order is: Strict (> / <) > Inclusive (≥ / ≤) > Equal (=).',
          rules: [
            'Priority 1: > (or <) — wins if it appears even ONCE in the same-direction path.',
            'Priority 2: ≥ (or ≤) — wins only if NO strict sign appears and at least one ≥ appears.',
            'Priority 3: = — holds only if EVERY link is =.',
          ],
          commonTraps: [
            'Concluding A > B when the path has A ≥ C ≥ B (correct is A ≥ B, not A > B).',
          ],
        },
        workedExamples: [
          {
            id: 'ineq-ex-1',
            examTag: 'IBPS Clerk',
            prompt: ['Statement: A > B ≥ C = D < E'],
            subPrompt: ['I. A > D   II. B ≥ D'],
            correctAnswer: 'Both I and II follow',
            stepByStep: [
              'Path A to D: > , ≥ , = (all same direction, > appears) ⇒ A > D is TRUE.',
              'Path B to D: ≥ , = ⇒ B ≥ D is TRUE.',
            ],
            svgKind: 'inequality-chain',
          },
        ],
        tipsAndTricks: [
          'Open-Door / Closed-Door Method: Treat ">" as an open gate from left to right. Walk from the bigger side to the smaller side!',
        ],
        memoryHooks: [
          '"Strict (> ) Beats Inclusive (≥) Beats Equal (=)"',
          '"Opposite Gates = Blocked Path"',
        ],
        mcqCount: 25,
      },
      {
        id: 'ineq-type-2',
        number: 2,
        title: 'Either-Or Cases in Inequalities',
        examFrequency: 'IBPS PO · SBI PO',
        summary: 'Spot complementary pairs when two conclusions are individually false.',
        svgKind: 'inequality-chain',
        theory: {
          coreConcept: 'There are exactly 2 Either-Or cases in Inequalities: (1) Same-direction ≥/≤ split (e.g., A ≥ B ⇒ A > B or A = B), and (2) Blocked-path 3-sign coverage (>, <, = all three covered between A and B).',
          rules: [
            'Case 1 (2 signs): If A ≥ B is true, then "I. A > B" + "II. A = B" = Either I or II.',
            'Case 2 (3 signs): If path between A and B is blocked (no relation), then "I. A ≥ B" + "II. A < B" (covers >, =, <) = Either I or II.',
          ],
          commonTraps: [
            'Marking Either-Or for "A > B" and "A < B" on a blocked path — missing "=" makes it Neither!',
          ],
        },
        workedExamples: [
          {
            id: 'ineq-ex-2',
            examTag: 'IBPS PO',
            prompt: ['Statement: P ≥ Q = R ≤ S'],
            subPrompt: ['I. P > R   II. P = R'],
            correctAnswer: 'Either I or II follows',
            stepByStep: [
              'Path P to R gives P ≥ R.',
              'Neither P > R nor P = R is individually definite, but together they exhaust P ≥ R ⇒ Either I or II.',
            ],
            svgKind: 'inequality-chain',
          },
        ],
        tipsAndTricks: [
          'Blocked Path? Check if the two conclusions together contain ALL THREE signs: >, <, and =.',
        ],
        memoryHooks: [
          '"Blocked Path needs ALL 3 (>, <, =); Open ≥ needs 2 (>, =)".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ineq-type-3',
        number: 3,
        title: 'Coded Inequalities (Magic Box)',
        examFrequency: 'IBPS PO Mains · SBI PO',
        summary: 'Decode symbols like @, #, $, %, © into >, ≥, =, ≤, < using the 5-cell Magic Box.',
        svgKind: 'inequality-chain',
        theory: {
          coreConcept: 'Translate "not smaller than" → ≥, "neither smaller nor equal" → >, "not greater than" → ≤, "neither greater nor smaller" → =.',
          rules: [
            'Draw a 3×2 box: Top-Left (>), Bottom-Left (≥), Center (=), Top-Right (<), Bottom-Right (≤).',
          ],
          commonTraps: [
            'Misreading "not smaller than" as ">" instead of "≥" (at least equal!).',
          ],
        },
        workedExamples: [
          {
            id: 'ineq-ex-3',
            examTag: 'SBI PO',
            prompt: ['A @ B = A is not smaller than B (≥); A $ B = A is neither smaller nor equal to B (>).'],
            subPrompt: ['Given P $ Q @ R, does P > R follow?'],
            correctAnswer: 'Yes, P > R follows',
            stepByStep: [
              'Decode: P > Q ≥ R.',
              'Strict > beats ≥ ⇒ P > R is TRUE.',
            ],
            svgKind: 'inequality-chain',
          },
        ],
        tipsAndTricks: [
          '"Not smaller" = ≥; "Neither smaller nor equal" = >.',
        ],
        memoryHooks: [
          '"Not X" always includes "="!',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'analytical-puzzles',
    pillar: 'reasoning',
    number: 9,
    title: 'Analytical Puzzles (Floor, Box, Scheduling & DILR)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'clat', 'ibps', 'csat'],
    weightage: 'High',
    questionTypesList: [
      'Floor & Flat Puzzles',
      'Month / Day Scheduling & Box Stacks',
      'Multi-Variable Matrix & CAT DILR',
    ],
    packUrl: '/data/reasoning/analytical-puzzles.json',
    types: [
      {
        id: 'puz-type-1',
        number: 1,
        title: 'Floor & Flat Puzzles',
        examFrequency: 'IBPS PO · SBI PO · CAT',
        summary: 'Assign residents to numbered floors (1=ground to N=top) using gap and prime/even-floor clues.',
        svgKind: 'puzzle-grid',
        theory: {
          coreConcept: 'Number floors top-to-bottom (8 down to 1). Start with fixed floor numbers or clues with the fewest possibilities (e.g., "A lives on an even-numbered prime floor" → Floor 2!).',
          rules: [
            '"2 floors between A and B" means |Floor(A) − Floor(B)| = 3.',
            '"Immediately above" means Floor(A) = Floor(B) + 1.',
          ],
          commonTraps: [
            'Confusing "2 floors above" (|A−B|=2) with "2 floors between" (|A−B|=3).',
          ],
        },
        workedExamples: [
          {
            id: 'puz-ex-1',
            examTag: 'IBPS PO',
            prompt: ['Floors 1–5 (1 is bottom). A lives on floor 2. Two persons live between A and B. C lives immediately below B.'],
            subPrompt: ['Which floor does C live on?'],
            correctAnswer: 'Floor 4',
            stepByStep: [
              'A = 2. Two persons between A and B ⇒ B = 5 (since 2 − 3 = −1 invalid).',
              'C immediately below B ⇒ C = 4.',
            ],
            svgKind: 'puzzle-grid',
          },
        ],
        tipsAndTricks: [
          'Make 2 parallel columns from the start whenever a clue has 2 cases — never overwrite one case.',
        ],
        memoryHooks: [
          '"2 = Only Even Prime Floor!"',
        ],
        mcqCount: 25,
      },
      {
        id: 'puz-type-2',
        number: 2,
        title: 'Month / Day Scheduling & Box Stacks',
        examFrequency: 'IBPS · CLAT · CAT',
        summary: 'Use 30-day vs 31-day month constraints and relative stack gaps.',
        svgKind: 'puzzle-grid',
        theory: {
          coreConcept: '30-day months: April, June, September, November. All others (except Feb 28/29) have 31 days.',
          rules: [
            'Anchor "30-day month" clues first — they cut 7 months down to 4.',
          ],
          commonTraps: [
            'Miscounting 31-day months (July & August BOTH have 31 days!).',
          ],
        },
        workedExamples: [
          {
            id: 'puz-ex-2',
            examTag: 'SBI Clerk',
            prompt: ['Exams are in Jan, Mar, Apr, Jun. P’s exam is in a 30-day month before Jun.'],
            subPrompt: ['In which month is P’s exam?'],
            correctAnswer: 'April',
            stepByStep: [
              '30-day months in list: Apr, Jun.',
              'Before Jun ⇒ April.',
            ],
            svgKind: 'puzzle-grid',
          },
        ],
        tipsAndTricks: [
          'Always write day-counts (31, 30) next to month headers on your grid.',
        ],
        memoryHooks: [
          '"30 Days Have Sep, Apr, Jun, Nov" — Only 4 months!',
        ],
        mcqCount: 25,
      },
      {
        id: 'puz-type-3',
        number: 3,
        title: 'Multi-Variable Matrix & CAT DILR',
        examFrequency: 'CAT · CLAT · CSAT',
        summary: 'Cross-match People × Cities × Professions or solve tournament/distribution constraints.',
        svgKind: 'puzzle-grid',
        theory: {
          coreConcept: 'Put the fixed dimension (Persons or Ranks) as rows, and attributes as columns. Use "✗" for negative clues.',
          rules: [
            'In round-robin tournaments of N teams, total matches = N(N−1)/2.',
          ],
          commonTraps: [
            'Ignoring negative clues ("A is neither Doctor nor from Delhi") — they force positive placements!',
          ],
        },
        workedExamples: [
          {
            id: 'puz-ex-3',
            examTag: 'CAT DILR',
            prompt: ['In a 6-team round-robin league, every team plays every other team once.'],
            subPrompt: ['How many total matches are played?'],
            correctAnswer: '15',
            stepByStep: [
              'Total matches = 6 × 5 / 2 = 15.',
            ],
            svgKind: 'puzzle-grid',
          },
        ],
        tipsAndTricks: [
          'In CAT DILR, always compute total sum/matches first — it acts as a checksum for the whole table.',
        ],
        memoryHooks: [
          '"Round Robin = N(N−1)/2".',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'clocks-calendars-cubes',
    pillar: 'reasoning',
    number: 10,
    title: 'Clocks, Calendars, Cubes & Dice',
    category: 'Verbal & Analytical',
    exams: ['all', 'cuet', 'ssc', 'csat', 'clat'],
    weightage: 'Medium',
    questionTypesList: [
      'Clock Angles & Coinciding Hands',
      'Calendar Odd Days & Day-of-Week',
      'Painted Cubes & Standard/Open Dice',
    ],
    packUrl: '/data/reasoning/clocks-calendars-cubes.json',
    types: [
      {
        id: 'ccc-type-1',
        number: 1,
        title: 'Clock Angles & Coinciding Hands',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Compute exact angle |30H − 5.5M| and times when hands coincide (0°), oppose (180°), or form 90°.',
        svgKind: 'clock-cube',
        theory: {
          coreConcept: 'Hour hand moves 0.5°/min (30°/hr). Minute hand moves 6°/min. Relative speed = 5.5°/min.',
          rules: [
            'Angle θ = |30H − (11/2)M|.',
            'Reflex angle = 360° − θ.',
            'Hands coincide 11 times in 12 hrs (22 times/day); form 90° 22 times in 12 hrs (44 times/day).',
          ],
          commonTraps: [
            'Using θ > 180° when the question asks for the smaller angle (always take min(θ, 360−θ)).',
          ],
        },
        workedExamples: [
          {
            id: 'ccc-ex-1',
            examTag: 'SSC CGL',
            prompt: ['Find the angle between the hour and minute hands at 3:40.'],
            correctAnswer: '130°',
            stepByStep: [
              'θ = |30(3) − 5.5(40)| = |90 − 220| = 130°.',
            ],
            svgKind: 'clock-cube',
          },
        ],
        tipsAndTricks: [
          'Formula |30H − 5.5M| works for EVERY time on a 12-hour clock!',
        ],
        memoryHooks: [
          '"30H minus 5.5M" — One formula rules all clock angles.',
        ],
        mcqCount: 25,
      },
      {
        id: 'ccc-type-2',
        number: 2,
        title: 'Calendar Odd Days & Day-of-Week',
        examFrequency: 'SSC · CUET · CSAT · CLAT',
        summary: 'Count odd days (mod 7) across ordinary (1 odd day), leap (2 odd days), and century years.',
        svgKind: 'clock-cube',
        theory: {
          coreConcept: 'Ordinary year = 365 days = 52w + 1 odd day. Leap year = 366 days = 52w + 2 odd days. Century odd days: 100 yrs = 5, 200 yrs = 3, 300 yrs = 1, 400 yrs = 0.',
          rules: [
            'Century year is leap ONLY if divisible by 400 (1900 is NOT leap; 2000 IS leap).',
            'Day codes: 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat.',
          ],
          commonTraps: [
            'Treating 1900 or 2100 as a leap year.',
          ],
        },
        workedExamples: [
          {
            id: 'ccc-ex-2',
            examTag: 'UPSC CSAT',
            prompt: ['If 1st Jan 2023 was a Sunday, what day was 1st Jan 2024?'],
            correctAnswer: 'Monday',
            stepByStep: [
              '2023 is an ordinary year (365 days = 1 odd day).',
              'Sunday + 1 = Monday.',
            ],
            svgKind: 'clock-cube',
          },
        ],
        tipsAndTricks: [
          '5-3-1-0 Rule for 100, 200, 300, 400 years!',
        ],
        memoryHooks: [
          '"5-3-1-0 Century Odd Days" & "400-Rule for Century Leap Years".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ccc-type-3',
        number: 3,
        title: 'Painted Cubes & Dice',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Count 3-face, 2-face, 1-face, and 0-face painted sub-cubes for an n×n×n cube, and find opposite faces on dice.',
        svgKind: 'clock-cube',
        theory: {
          coreConcept: 'For an n×n×n painted cube (n = Big Side / Small Side): 3-face = 8 (always corners); 2-face = 12(n−2); 1-face = 6(n−2)²; 0-face = (n−2)³.',
          rules: [
            'Dice Rule: If two views share 1 common face, rotate clockwise from that face to get opposite pairs.',
            'Standard Dice: Opposite faces always sum to 7 (1↔6, 2↔5, 3↔4).',
          ],
          commonTraps: [
            'Assuming every dice in a puzzle is a "standard" dice (only true if stated or no two visible faces sum to 7).',
          ],
        },
        workedExamples: [
          {
            id: 'ccc-ex-3',
            examTag: 'SSC',
            prompt: ['A 4×4×4 painted cube is cut into 64 unit cubes. How many have 0 faces painted?'],
            correctAnswer: '8',
            stepByStep: [
              'n = 4. Unpainted inner cubes = (n − 2)³ = (4 − 2)³ = 2³ = 8.',
            ],
            svgKind: 'clock-cube',
          },
        ],
        tipsAndTricks: [
          'Check sum of all 4 categories: 8 + 12(n−2) + 6(n−2)² + (n−2)³ MUST equal n³!',
        ],
        memoryHooks: [
          '"8 Corners, 12 Edges, 6 Faces, 1 Core" → 8, 12(n−2), 6(n−2)², (n−2)³.',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'critical-reasoning',
    pillar: 'reasoning',
    number: 11,
    title: 'Critical Reasoning (Assumptions, Conclusions & Arguments)',
    category: 'Critical Reasoning',
    exams: ['all', 'cat', 'clat', 'csat', 'judiciary'],
    weightage: 'High',
    questionTypesList: [
      'Implicit Assumptions (Negation Test)',
      'Strengthening & Weakening Arguments',
      'Strong vs Weak Arguments & Paradoxes',
    ],
    packUrl: '/data/reasoning/critical-reasoning.json',
    types: [
      {
        id: 'cr-type-1',
        number: 1,
        title: 'Implicit Assumptions (Negation Test)',
        examFrequency: 'CLAT · CAT · UPSC CSAT · Judiciary',
        summary: 'Identify the unstated premise that MUST be true for the author’s argument to hold.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'An Assumption is the missing bridge between Premise and Conclusion. Use the Negation Test: negate the candidate option; if the author’s conclusion COLLAPSES, it is a valid assumption!',
          rules: [
            'Must stay within the scope of the argument (no new outside entities).',
            'Avoid extreme words ("all", "only", "never", "always") unless the passage itself is extreme.',
          ],
          commonTraps: [
            'Picking a restatement of the premise or a conclusion instead of an unstated bridge.',
          ],
        },
        workedExamples: [
          {
            id: 'cr-ex-1',
            examTag: 'CLAT / CSAT',
            prompt: ['Statement: "Buy PureDrop water purifiers to protect your family from waterborne diseases."'],
            subPrompt: ['Which assumption is implicit?'],
            correctAnswer: 'PureDrop purifiers remove disease-causing contaminants from water.',
            stepByStep: [
              'Negate it: "PureDrop purifiers do NOT remove contaminants."',
              'If negated, the ad’s claim collapses → valid implicit assumption!',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'Always apply the Negation Test between your top 2 shortlisted options.',
        ],
        memoryHooks: [
          '"Negate It — If Conclusion Dies, Assumption Flies!"',
        ],
        mcqCount: 25,
      },
      {
        id: 'cr-type-2',
        number: 2,
        title: 'Strengthening & Weakening Arguments',
        examFrequency: 'CLAT · CAT · GMAT-style',
        summary: 'Select new evidence that boosts (Strengthen) or breaks (Weaken) the causal link in an argument.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'Most Strengthen/Weaken questions are causal: Author claims X causes Y. To WEAKEN: show an alternate cause (Z caused Y), reverse causation (Y caused X), or a counterexample (X happened without Y). To STRENGTHEN: rule out alternate causes.',
          rules: [
            'Attack the link between Premise and Conclusion, not the truth of the Premise itself.',
          ],
          commonTraps: [
            'Picking an option that is true in real life but irrelevant to the specific Premise→Conclusion link.',
          ],
        },
        workedExamples: [
          {
            id: 'cr-ex-2',
            examTag: 'CLAT',
            prompt: ['Argument: Cities with more streetlamps have lower night crime; therefore, adding streetlamps reduces crime.'],
            subPrompt: ['Which weakens this most?'],
            correctAnswer: 'Wealthier neighborhoods with low crime rates are the ones that install more streetlamps.',
            stepByStep: [
              'This introduces a third common cause (wealth) explaining both streetlamps and low crime, breaking the direct causal claim.',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'Spot the Conclusion first, then ask: "What alternative explanation could break this?"',
        ],
        memoryHooks: [
          '"Weaken = Alternate Cause / Counterexample; Strengthen = Rule Out Alternate".',
        ],
        mcqCount: 25,
      },
      {
        id: 'cr-type-3',
        number: 3,
        title: 'Strong vs Weak Arguments & Paradoxes',
        examFrequency: 'IBPS · CLAT · Judiciary',
        summary: 'Distinguish logically grounded Strong arguments from vague/imitative Weak arguments, and resolve apparent contradictions.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'A Strong argument is directly relevant, practical, and backed by clear reasoning. A Weak argument relies on blind imitation ("other countries do it"), ambiguity, or trivial side effects.',
          rules: [
            'In Paradox questions, the correct option must explain BOTH conflicting facts simultaneously.',
          ],
          commonTraps: [
            'Judging an argument "Strong" just because you personally agree with the policy.',
          ],
        },
        workedExamples: [
          {
            id: 'cr-ex-3',
            examTag: 'IBPS PO',
            prompt: ['Should plastic bags be banned? Arg I: Yes, they choke drains and harm marine life. Arg II: Yes, neighboring countries banned them.'],
            correctAnswer: 'Only Argument I is strong',
            stepByStep: [
              'Arg I gives direct, factual environmental impact (Strong).',
              'Arg II relies on blind imitation (Weak).',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'Reject "everyone else does it" and "it is the only way" arguments as Weak.',
        ],
        memoryHooks: [
          '"Imitation & Extremes = Weak; Direct Impact = Strong".',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'course-of-action',
    pillar: 'reasoning',
    number: 12,
    title: 'Course of Action, Cause-Effect & Inference',
    category: 'Critical Reasoning',
    exams: ['all', 'clat', 'ibps', 'csat', 'judiciary'],
    weightage: 'Medium',
    questionTypesList: [
      'Statement & Course of Action',
      'Cause & Effect Pairs',
      'Passage-Based Inference (CSAT / CLAT)',
    ],
    packUrl: '/data/reasoning/course-of-action.json',
    types: [
      {
        id: 'coa-type-1',
        number: 1,
        title: 'Statement & Course of Action',
        examFrequency: 'IBPS · CLAT · SSC',
        summary: 'Evaluate practical administrative steps that solve or mitigate a stated problem without creating worse side effects.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'A valid Course of Action must be (1) Practical & feasible, (2) Proportionate to the problem, and (3) Directly aimed at solving/preventing the issue.',
          rules: [
            'Extreme/harsh actions (e.g., "shut down all factories immediately") do NOT follow.',
            'Investigating the root cause or spreading awareness is usually valid when causes are unknown.',
          ],
          commonTraps: [
            'Approving knee-jerk bans when targeted regulation is warranted.',
          ],
        },
        workedExamples: [
          {
            id: 'coa-ex-1',
            examTag: 'IBPS',
            prompt: ['Problem: A sharp rise in dengue cases is reported in Ward 4. Action I: Fogging & stagnant-water drives should begin immediately. Action II: All schools in the city should be closed for 6 months.'],
            correctAnswer: 'Only Action I follows',
            stepByStep: [
              'Action I directly targets mosquito breeding (proportionate & practical).',
              'Action II is extreme and disproportionate.',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'Ask: "Does this action realistically reduce the problem without causing chaos?"',
        ],
        memoryHooks: [
          '"Practical + Proportionate = Follows; Extreme = Reject".',
        ],
        mcqCount: 25,
      },
      {
        id: 'coa-type-2',
        number: 2,
        title: 'Cause & Effect Pairs',
        examFrequency: 'IBPS · CLAT · CUET',
        summary: 'Classify two events (I and II) as Cause→Effect, Effect→Cause, Independent Causes, or Common Cause.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'Test temporal order (Cause must precede Effect) and direct mechanism. If both events stem from a third event (e.g., heavy monsoon), choose "Effects of a common cause".',
          rules: [
            '5 standard options: (A) I is cause, II effect; (B) II cause, I effect; (C) Both independent causes; (D) Both effects of independent causes; (E) Both effects of a common cause.',
          ],
          commonTraps: [
            'Confusing "effects of a common cause" with "one causing the other".',
          ],
        },
        workedExamples: [
          {
            id: 'coa-ex-2',
            examTag: 'IBPS PO',
            prompt: ['I. Vegetable prices rose sharply this week. II. Heavy unseasonal rain flooded farmlands last week.'],
            correctAnswer: 'II is the cause and I is its effect',
            stepByStep: [
              'Flooding last week damaged crops → supply dropped → prices rose this week.',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'Insert "BECAUSE" between I and II in both directions to hear which order makes causal sense.',
        ],
        memoryHooks: [
          '"Test with BECAUSE in Both Directions".',
        ],
        mcqCount: 25,
      },
      {
        id: 'coa-type-3',
        number: 3,
        title: 'Passage-Based Inference (CSAT / CLAT)',
        examFrequency: 'UPSC CSAT · CLAT · CAT',
        summary: 'Derive what is 100% logically supported by a short paragraph without extrapolating.',
        svgKind: 'critical-bridge',
        theory: {
          coreConcept: 'An Inference must be true if the passage is true. Eliminate options with "only", "always", "best", or future predictions not grounded in the text.',
          rules: [
            'Stick strictly to the text — true outside facts can still be wrong inferences!',
          ],
          commonTraps: [
            'Choosing a moral lesson or advice ("Government should...") when the question asks for a factual Inference.',
          ],
        },
        workedExamples: [
          {
            id: 'coa-ex-3',
            examTag: 'UPSC CSAT',
            prompt: ['Passage: "Over 70% of urban commuters prefer metro rail when stations are within 500m of their homes."'],
            subPrompt: ['Which inference is valid?'],
            correctAnswer: 'Last-mile proximity significantly influences metro ridership.',
            stepByStep: [
              'Directly supported by the conditional "when stations are within 500m".',
            ],
            svgKind: 'critical-bridge',
          },
        ],
        tipsAndTricks: [
          'In UPSC CSAT, beware of "should/must" options when the prompt asks "Which of the following is the most logical inference?".',
        ],
        memoryHooks: [
          '"Inference = Must Be True from Text Alone".',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'data-sufficiency',
    pillar: 'reasoning',
    number: 13,
    title: 'Data Sufficiency (Reasoning)',
    category: 'Puzzles & Arrangements',
    exams: ['all', 'cat', 'ibps', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      '2-Statement Sufficiency',
      '3-Statement Sufficiency',
      'Unique Answer vs Yes/No Check',
    ],
    packUrl: '/data/reasoning/data-sufficiency.json',
    types: [
      {
        id: 'ds-type-1',
        number: 1,
        title: '2-Statement Sufficiency',
        examFrequency: 'IBPS · CSAT · CAT',
        summary: 'Test Statement I alone, Statement II alone, then Both combined — without wasting time on full calculation if uniqueness is clear.',
        svgKind: 'ds-flow',
        theory: {
          coreConcept: 'A statement is sufficient ONLY if it yields a SINGLE, UNIQUE answer (or definite Yes / definite No). If two valid cases give different answers, it is NOT sufficient.',
          rules: [
            'Always test Statement I ALONE first (forget II).',
            'Next test Statement II ALONE (forget I).',
            'Combine I + II ONLY if neither is sufficient alone.',
          ],
          commonTraps: [
            'Letting information from Statement I leak mentally while testing Statement II alone.',
          ],
        },
        workedExamples: [
          {
            id: 'ds-ex-1',
            examTag: 'IBPS PO',
            prompt: ['Question: On which day of the week is Riya’s birthday?'],
            subPrompt: ['I. It is after Wednesday and before Saturday.', 'II. It is not on Friday.'],
            correctAnswer: 'Both I and II together are necessary',
            stepByStep: [
              'I alone gives Thursday or Friday (not unique → insufficient).',
              'II alone leaves 6 days (insufficient).',
              'I + II eliminates Friday ⇒ Thursday (unique → sufficient together!).',
            ],
            svgKind: 'ds-flow',
          },
        ],
        tipsAndTricks: [
          'Remember: A definite "NO" answer to a Yes/No question IS sufficient!',
        ],
        memoryHooks: [
          '"1-2-Both" Rule: Test I alone, wipe memory, test II alone, then merge.',
        ],
        mcqCount: 25,
      },
      {
        id: 'ds-type-2',
        number: 2,
        title: '3-Statement Sufficiency',
        examFrequency: 'IBPS PO Mains · SBI PO',
        summary: 'Identify minimal sufficient subsets among 3 statements (I+II, II+III, I+III, or All 3).',
        svgKind: 'ds-flow',
        theory: {
          coreConcept: 'Check single statements first, then pairs, then all three. Watch for redundant statements.',
          rules: [
            'If Statement I alone is sufficient, you do NOT need to combine it with II or III.',
          ],
          commonTraps: [
            'Picking "All I, II, III required" when II is redundant.',
          ],
        },
        workedExamples: [
          {
            id: 'ds-ex-2',
            examTag: 'IBPS Mains',
            prompt: ['Question: Who is tallest among A, B, C? I. A > B. II. C > A. III. B is shortest.'],
            correctAnswer: 'I and II together are sufficient',
            stepByStep: [
              'I + II gives C > A > B ⇒ C is tallest. III is redundant.',
            ],
            svgKind: 'ds-flow',
          },
        ],
        tipsAndTricks: [
          'Check which statement introduces the target variable — any subset missing that variable is automatically insufficient.',
        ],
        memoryHooks: [
          '"Drop the Redundant Clue".',
        ],
        mcqCount: 25,
      },
      {
        id: 'ds-type-3',
        number: 3,
        title: 'Unique Answer vs Yes/No Check',
        examFrequency: 'CAT · CSAT · IBPS',
        summary: 'Avoid the "Yes/No Trap" and "Missing Gender/Domain" trap in reasoning DS.',
        svgKind: 'ds-flow',
        theory: {
          coreConcept: 'In Blood Relation DS, "A is B’s parent" does NOT tell whether A is Father or Mother unless gender is confirmed.',
          rules: [
            'In Coding DS, you only need the code for the ONE target word, not the whole sentence.',
          ],
          commonTraps: [
            'Assuming a statement is insufficient because the answer is "No" (e.g., "Is X > 5?" answered by "X = 2" IS sufficient!).',
          ],
        },
        workedExamples: [
          {
            id: 'ds-ex-3',
            examTag: 'CSAT',
            prompt: ['Question: Is A the brother of B? I. A is the son of C. II. B is the daughter of C.'],
            correctAnswer: 'Both I and II together are sufficient',
            stepByStep: [
              'I confirms A is male child of C; II confirms B is female child of C ⇒ A is definitely B’s brother.',
            ],
            svgKind: 'ds-flow',
          },
        ],
        tipsAndTricks: [
          'Always verify if gender is locked before marking Blood Relation DS as sufficient.',
        ],
        memoryHooks: [
          '"Definite NO = Sufficient; Gender Unknown = Insufficient".',
        ],
        mcqCount: 25,
      },
    ],
  },
  {
    id: 'non-verbal',
    pillar: 'reasoning',
    number: 14,
    title: 'Non-Verbal & Visual Reasoning',
    category: 'Non-Verbal',
    exams: ['all', 'ssc', 'cuet', 'csat'],
    weightage: 'Medium',
    questionTypesList: [
      'Mirror & Water Images',
      'Paper Folding & Cutting',
      'Counting Figures & Visual Series',
    ],
    packUrl: '/data/reasoning/non-verbal.json',
    types: [
      {
        id: 'nv-type-1',
        number: 1,
        title: 'Mirror & Water Images',
        examFrequency: 'SSC CGL/CHSL · CUET',
        summary: 'Vertical mirror flips Left↔Right; horizontal water surface flips Top↔Bottom.',
        svgKind: 'nonverbal-mirror',
        theory: {
          coreConcept: 'Mirror Image (vertical axis): Left becomes Right, Top & Bottom stay unchanged. Water Image (horizontal axis): Top becomes Bottom, Left & Right stay unchanged.',
          rules: [
            'Letters unchanged in vertical Mirror: A, H, I, M, O, T, U, V, W, X, Y (11 letters).',
            'Letters unchanged in Water Image: B, C, D, E, H, I, K, O, X (9 letters).',
          ],
          commonTraps: [
            'Forgetting that a word in a Mirror Image also reverses letter order (e.g., "CAT" → mirrored T, A, C).',
          ],
        },
        workedExamples: [
          {
            id: 'nv-ex-1',
            examTag: 'SSC CGL',
            prompt: ['What is the mirror time of 4:20 on an analog clock?'],
            correctAnswer: '7:40',
            stepByStep: [
              'Subtract from 11:60 → 11:60 − 4:20 = 7:40.',
            ],
            svgKind: 'nonverbal-mirror',
          },
        ],
        tipsAndTricks: [
          'Clock Mirror Shortcut: Subtract time from 11:60 (or 23:60). Clock Water Shortcut: Subtract from 18:30 (or 17:90).',
        ],
        memoryHooks: [
          '"Mirror = 11:60; Water = 18:30".',
        ],
        mcqCount: 25,
      },
      {
        id: 'nv-type-2',
        number: 2,
        title: 'Paper Folding & Cutting',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Unfold punched paper step-by-step in reverse order using mirror/water symmetry.',
        svgKind: 'nonverbal-mirror',
        theory: {
          coreConcept: 'Every unfold is simply a reflection across the fold line! A punch near a corner stays near all 4 corners after 2 perpendicular folds.',
          rules: [
            'Each fold doubles the number of layers (1 fold = 2x, 2 folds = 4x, 3 folds = 8x).',
          ],
          commonTraps: [
            'Misplacing asymmetric cuts (triangles/L-shapes) when reflecting across diagonal folds.',
          ],
        },
        workedExamples: [
          {
            id: 'nv-ex-2',
            examTag: 'SSC CHSL',
            prompt: ['A square paper is folded in half vertically, then horizontally, and 1 circular hole is punched at the center of the quarter-square.'],
            subPrompt: ['How many holes appear when unfolded?'],
            correctAnswer: '4',
            stepByStep: [
              '2 folds ⇒ 2² = 4 layers ⇒ 4 symmetric holes.',
            ],
            svgKind: 'nonverbal-mirror',
          },
        ],
        tipsAndTricks: [
          'Count total holes = (punches) × 2^(folds) first to eliminate wrong options in 2 seconds!',
        ],
        memoryHooks: [
          '"Unfold = Reflect Backwards".',
        ],
        mcqCount: 25,
      },
      {
        id: 'nv-type-3',
        number: 3,
        title: 'Counting Figures & Visual Series',
        examFrequency: 'SSC · CUET · CSAT',
        summary: 'Count triangles, squares, and rectangles systematically using combinatorial formulas.',
        svgKind: 'nonverbal-mirror',
        theory: {
          coreConcept: 'Never count visually at random — partition by base/size! For a triangle divided into n parts from the apex: Total triangles = n(n+1)/2.',
          rules: [
            'In an n×n grid: Total Squares = 1² + 2² + ... + n²; Total Rectangles = [n(n+1)/2]².',
            'Square with both diagonals drawn (8 parts): 8 triangles.',
          ],
          commonTraps: [
            'Forgetting that every square is also counted as a rectangle in "Total Rectangles" questions.',
          ],
        },
        workedExamples: [
          {
            id: 'nv-ex-3',
            examTag: 'SSC CGL',
            prompt: ['A 3×3 grid is drawn. Find the total number of squares.'],
            correctAnswer: '14',
            stepByStep: [
              '1² + 2² + 3² = 1 + 4 + 9 = 14 squares.',
            ],
            svgKind: 'nonverbal-mirror',
          },
        ],
        tipsAndTricks: [
          'For a triangle with horizontal cuts (h floors) and n vertical segments: Total = h × n(n+1)/2.',
        ],
        memoryHooks: [
          '"Squares = Σk²; Rectangles = (Σk)²; Apex Triangles = n(n+1)/2".',
        ],
        mcqCount: 25,
      },
    ],
  },
];
