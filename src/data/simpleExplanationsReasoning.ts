import type { SimpleTopicGuide } from './simpleExplanationsQuant';

export const REASONING_SIMPLE_GUIDES: Record<string, SimpleTopicGuide> = {
  'syl-type-1': {
    plainEnglish:
      '"All A are B" means circle A sits completely inside circle B. Remember the #1 rule: just because All Cats are Animals does NOT mean All Animals are Cats!',
    quickSteps: [
      'Draw inner-to-outer circles ("All Cats are Pets" → tiny Cat inside big Pet).',
      '"All A are B" ALWAYS guarantees "Some A are B" and "Some B are A".',
      'Never reverse "All" (All A are B ⇏ All B are A).',
    ],
    easyExamples: [
      {
        title: 'Nested Circles',
        question: 'All Dogs are Pets. All Pets are Loyal. Does "All Dogs are Loyal" follow?',
        steps: ['Dogs sits inside Pets, which sits inside Loyal.', 'So Dogs is inside Loyal ⇒ Definitely Follows!'],
        answer: 'Follows',
      },
      {
        title: 'False Reverse Trap',
        question: 'All Pens are Blue. Does "All Blue things are Pens" follow?',
        steps: ['Blue is the big outer circle; the sky is also Blue!', 'Cannot reverse "All" ⇒ Does Not Follow.'],
        answer: 'Does Not Follow',
      },
      {
        title: 'Safe "Some" Reverse',
        question: 'All Apples are Fruits. Does "Some Fruits are Apples" follow?',
        steps: ['If the Apples circle is inside Fruits, that part of Fruits IS Apples.', 'Always True!'],
        answer: 'Follows',
      },
    ],
  },
  'syl-type-2': {
    plainEnglish:
      '"No A is B" puts a concrete wall between A and B so they can never touch. Anything trapped completely inside A also cannot touch B!',
    quickSteps: [
      'Draw a crossed line between A and B.',
      'Anything inside A automatically inherits "No ... is B".',
      'Two "No" statements never link extreme items together.',
    ],
    easyExamples: [
      {
        title: 'Concrete Wall Rule',
        question: 'All Roses are Flowers. No Flower is Plastic. Does "No Rose is Plastic" follow?',
        steps: ['Roses live inside Flowers, and Flowers have a wall against Plastic.', 'So no Rose can touch Plastic ⇒ Follows!'],
        answer: 'Follows',
      },
      {
        title: 'Partial Overlap + Wall',
        question: 'Some Cars are Red. No Red thing is Slow. Does "Some Cars are not Slow" follow?',
        steps: ['The overlapping Cars that are Red cannot touch Slow.', 'Those Cars are definitely not Slow ⇒ Follows!'],
        answer: 'Follows',
      },
      {
        title: 'Two Walls Trap',
        question: 'No Cat is Dog. No Dog is Bird. Does "No Cat is Bird" follow?',
        steps: ['Cats and Birds both avoid Dogs, so Cats and Birds might still overlap!', 'Uncertain ⇒ Does Not Follow.'],
        answer: 'Does Not Follow',
      },
    ],
  },
  'syl-type-3': {
    plainEnglish:
      '"Possibility" asks: Can I draw ANY legal Venn diagram where this happens without breaking the given facts? Whenever two items have no wall between them, "can be" / "is a possibility" is usually TRUE!',
    quickSteps: [
      'Definitely True statements make their "possibility" FALSE (it is already certain, not mere possibility).',
      'Unlinked middle/extreme terms can always overlap in a Possibility diagram.',
    ],
    easyExamples: [
      {
        title: 'Free Possibility',
        question: 'Some Books are Pens. Some Pens are Toys. Is "All Books being Toys is a possibility" true?',
        steps: ['There is no "No" wall stopping Books from sitting inside Toys.', 'Can draw it legally ⇒ Possibility Follows!'],
        answer: 'Follows',
      },
      {
        title: 'Blocked by Wall',
        question: 'All A are B. No B is C. Is "Some A can be C" a possibility?',
        steps: ['A is locked inside B, and B cannot touch C.', 'Impossible ⇒ Does Not Follow.'],
        answer: 'Does Not Follow',
      },
      {
        title: 'Safe Default',
        question: 'Some Cats are White. Is "Some Cats are not White" a possibility?',
        steps: ['Saying "Some" leaves the rest unknown—maybe half are Black.', 'Possibility Follows!'],
        answer: 'Follows',
      },
    ],
  },
  'syl-type-4': {
    plainEnglish:
      '"Only a few A are B" means TWO things at once: part of A IS B, AND another part of A is NEVER B! Meanwhile, "Only A are B" just flips to "All B are A" (and B belongs exclusively to A).',
    quickSteps: [
      '"Only a few A are B" = Some A are B + Some A are NOT B.',
      '"All A can NEVER be B" when "Only a few A are B" is given.',
      '"Only A are B" ⇒ All B are A (B cannot touch anything else).',
    ],
    easyExamples: [
      {
        title: 'Only a Few Unpack',
        question: 'Only a few Rainy days are Cold. Does "Some Rainy days are NOT Cold" follow?',
        steps: ['"Only a few" guarantees both Some IS and Some IS NOT.', 'Definitely Follows!'],
        answer: 'Follows',
      },
      {
        title: 'Can All Fit Inside?',
        question: 'Only a few Cups are Blue. Is "All Cups being Blue" a possibility?',
        steps: ['Because some Cups are guaranteed NOT Blue, All cannot fit.', 'Possibility Does Not Follow.'],
        answer: 'Does Not Follow',
      },
      {
        title: 'Only A are B Flip',
        question: 'Only Gold is Shiny. What does this mean?',
        steps: ['Flip the words: All Shiny things are Gold (and nothing else can be Shiny).'],
        answer: 'All Shiny are Gold',
      },
    ],
  },
  'syl-type-5': {
    plainEnglish:
      'Think of "Either-Or" like flipping a coin: individually you don’t know Heads or Tails, yet together ONE of them MUST happen! In Syllogisms, valid coin-flip pairs are (Some + No) and (All + Some not).',
    quickSteps: [
      'Both conclusions must have the SAME 2 subjects.',
      'Both must be individually uncertain (false alone).',
      'Valid pairs: (Some + No) OR (All + Some Not). NEVER (All + No)!',
    ],
    easyExamples: [
      {
        title: 'Classic Some + No',
        question: 'No definite link between A and C. Conclusions: (I) Some A are C (II) No A is C.',
        steps: ['Both are uncertain individually, share A & C, and form Some + No.', 'Either I or II follows!'],
        answer: 'Either I or II',
      },
      {
        title: 'The All + No Trap',
        question: 'No link between A and C. Conclusions: (I) All A are C (II) No A is C.',
        steps: ['Both can be false at the same time (if only HALF of A are C).', 'Answer is Neither, NEVER Either-Or!'],
        answer: 'Neither I nor II',
      },
      {
        title: 'Wrong Order Check',
        question: 'Conclusions: (I) Some A are B (II) No B is A — valid for Either-Or?',
        steps: ['"Some A are B" = "Some B are A", and "No B is A" = "No A is B".', 'Yes! Same pair ⇒ Either-Or valid.'],
        answer: 'Valid Either-Or',
      },
    ],
  },
  'seat-type-1': {
    plainEnglish:
      'Draw a straight row of dashes (_ _ _ _ _) before reading clues. Always place people sitting at an END first, then branch outward. Remember: "3rd to the left" leaves 2 empty spots between them.',
    quickSteps: [
      'Facing North: Left = ←, Right = →; Facing South flips Left/Right.',
      'Start with extreme-end clues ("sits at an extreme end"), never relative ones.',
      '"nth to the left/right" = (n − 1) seats in between.',
    ],
    easyExamples: [
      {
        title: 'Gap Counting',
        question: '5 friends face North. A is at left end. B is 2nd to the right of A. B’s seat?',
        steps: ['Row: [A] [2] [3] [4] [5].', '2nd to right of Seat 1 is Seat 3 (middle seat).'],
        answer: 'Seat 3 (middle)',
      },
      {
        title: 'Facing South Flip',
        question: 'C faces South in a row. Which side on your paper is C’s RIGHT?',
        steps: ['Imagine looking down the page (South).', 'Your paper’s LEFT (←) is C’s RIGHT!'],
        answer: 'Paper Left (←)',
      },
      {
        title: 'End-to-End Check',
        question: 'In a 5-seat row: E sits at an extreme end, D is left of E. Which end is E?',
        steps: ['If D is left of E, E cannot be at the far left end.', 'So E MUST be at the far right end!'],
        answer: 'Right End',
      },
    ],
  },
  'seat-type-2': {
    plainEnglish:
      'Draw a circle and put 1 known person at the bottom (6 o’clock) facing the center—that matches your own body sitting at a table! From there, Right is counter-clockwise and Left is clockwise.',
    quickSteps: [
      'Facing Center: Right = Counter-Clockwise, Left = Clockwise.',
      'For even N people (6 or 8), "opposite" means directly across N/2 seats away.',
    ],
    easyExamples: [
      {
        title: 'Bottom Anchor Trick',
        question: 'Put P at 6 o’clock facing center of 4 seats (N, E, S, W). Who is immediately Right of P?',
        steps: ['Facing inward from 6 o’clock, your Right hand points to 3 o’clock (East).', 'Counter-clockwise = Right!'],
        answer: '3 o’clock seat',
      },
      {
        title: 'Opposite in 6 Seats',
        question: 'A sits at position 1 in a 6-seat circle. Which position is opposite A?',
        steps: ['Add 6/2 = 3 seats.', '1 + 3 = Position 4.'],
        answer: 'Position 4',
      },
      {
        title: 'Facing Outward Flip',
        question: 'If X faces OUTWARD from the circle, which direction is X’s Left?',
        steps: ['Outward flips inward rules.', 'Counter-clockwise becomes Left!'],
        answer: 'Counter-Clockwise',
      },
    ],
  },
  'seat-type-3': {
    plainEnglish:
      'A square table is literally just an 8-seat circle shaped like a box (4 corners + 4 middle edges). Pay sharp attention to who faces center vs outward!',
    quickSteps: [
      'Label corners (C) and middles (M) on a square.',
      'Alternating seats around a 8-seat square go C → M → C → M.',
    ],
    easyExamples: [
      {
        title: 'Corner vs Middle Alternation',
        question: '8 people sit around a square (4 corners, 4 middles). Who sits 2nd to the right of a corner?',
        steps: ['Step 1 right = Middle edge.', 'Step 2 right = Next Corner!'],
        answer: 'Next Corner',
      },
      {
        title: 'Diagonal Opposite',
        question: 'A sits at top-left corner facing center. Where is the person opposite A?',
        steps: ['Straight through center.', 'Bottom-right corner!'],
        answer: 'Bottom-right corner',
      },
      {
        title: 'Middle Opposite',
        question: 'B sits at North edge facing center. Opposite seat?',
        steps: ['Across the table = South edge!'],
        answer: 'South edge middle',
      },
    ],
  },
  'blood-type-1': {
    plainEnglish:
      'Turn any confusing "my father’s only son’s daughter" sentence inside-out: start from "MY" (the speaker) and step through one word at a time!',
    quickSteps: [
      '"My father’s only son" = ME (if male) or MY BROTHER (if female).',
      'Work backwards from the speaker in tiny 1-word steps.',
    ],
    easyExamples: [
      {
        title: 'Step From Speaker',
        question: 'Pointing to a boy, Ram said "He is the son of my mother’s only son." Who is the boy?',
        steps: ['"My mother’s only son" = Ram himself.', 'Son of Ram = Ram’s Son!'],
        answer: 'Ram’s Son',
      },
      {
        title: 'Only Daughter Trap',
        question: 'Pointing to a girl, Sita said "She is my father’s only daughter’s daughter." Relationship?',
        steps: ['Sita’s father’s only daughter = Sita herself.', 'Boy/Girl = Sita’s Daughter!'],
        answer: 'Sita’s Daughter',
      },
      {
        title: 'Sibling Check',
        question: 'A’s mother is B’s mother’s only sister. How is A related to B?',
        steps: ['Children of two sisters.', 'First Cousins!'],
        answer: 'Cousin',
      },
    ],
  },
  'blood-type-2': {
    plainEnglish:
      'Draw a family tree with + for Male, − for Female, = for Marriage, and vertical lines for Parent → Child. Never guess gender from names like "Kiran" unless clues say so!',
    quickSteps: [
      'Vertical arrow = Parent to Child; Double bar (=) = Married Couple.',
      'Check final question: "How is A related to B?" means what is A’s title to B.',
    ],
    easyExamples: [
      {
        title: 'Basic Family Tree',
        question: 'A is father of B. B is sister of C. How is A related to C?',
        steps: ['B & C are siblings under parent A (+).', 'A is C’s Father.'],
        answer: 'Father',
      },
      {
        title: 'Gender Caution',
        question: 'X is Y’s brother. Y is Z’s sibling. Is Z male or female?',
        steps: ['"Sibling" does not reveal gender.', 'Cannot be determined!'],
        answer: 'Cannot be determined',
      },
      {
        title: 'In-Law Link',
        question: 'P is married to Q. R is brother of P. How is R related to Q?',
        steps: ['Spouse’s brother.', 'Brother-in-law!'],
        answer: 'Brother-in-law',
      },
    ],
  },
  'blood-type-3': {
    plainEnglish:
      'Coded blood relations (like "A + B means A is father of B") are super easy: just decode each symbol left-to-right into a quick tiny tree!',
    quickSteps: [
      'Watch out for reversed codes like "A * B means B is mother of A" (2nd term is parent!).',
      'Count generation jumps (+1 for Parent, −1 for Child, 0 for Sibling/Spouse) to eliminate wrong options fast.',
    ],
    easyExamples: [
      {
        title: 'Decode Pair by Pair',
        question: 'If + means Father and × means Brother, what is P + Q × R?',
        steps: ['P + Q ⇒ P is Father of Q; Q × R ⇒ Q is Brother of R.', 'So P is Father of R!'],
        answer: 'P is Father of R',
      },
      {
        title: 'Generation Shortcut',
        question: 'To make A the Grandfather of C, how many "+1 Parent" links do you need?',
        steps: ['Two upward generations (+1 and +1).'],
        answer: '2 parent links',
      },
      {
        title: 'Reversed Code Alert',
        question: 'If A $ B means "B is sister of A", who is female in M $ N?',
        steps: ['The SECOND letter (N) is the sister.', 'M’s gender is unknown!'],
        answer: 'N is female',
      },
    ],
  },
  'code-type-1': {
    plainEnglish:
      'Think of letter shifting like sliding along the alphabet ruler (A=1..Z=26). Memorize EJOTY (5, 10, 15, 20, 25) so you find any letter’s number in 1 second!',
    quickSteps: [
      'EJOTY = 5, 10, 15, 20, 25.',
      'Opposite letters (A↔Z, B↔Y, C↔X) ALWAYS add up to 27.',
      'Check if shifts go straight (+2, +2) or cross-reverse (word flipped).',
    ],
    easyExamples: [
      {
        title: 'Uniform +1 Shift',
        question: 'If CAT = DBU, what is DOG?',
        steps: ['C+1=D, A+1=B, T+1=U.', 'Apply +1 to DOG ⇒ EPH.'],
        answer: 'EPH',
      },
      {
        title: 'Opposite Pair Trick',
        question: 'What is the opposite letter to E (5) in A↔Z?',
        steps: ['Sum of opposite pair = 27.', '27 − 5 = 22 ⇒ V!'],
        answer: 'V',
      },
      {
        title: 'Alternating +1, −1',
        question: 'Shift BAT by +1, −1, +1.',
        steps: ['B+1=C, A−1=Z, T+1=U.', '= CZU.'],
        answer: 'CZU',
      },
    ],
  },
  'code-type-2': {
    plainEnglish:
      'Number coding converts letters into A=1..Z=26 (or reverse A=26..Z=1) and adds or multiplies them.',
    quickSteps: [
      'Try Forward Sum (A=1..Z=26) first.',
      'Next try Reverse Sum (27 − forward position), or Vowel/Consonant count.',
    ],
    easyExamples: [
      {
        title: 'Word Sum',
        question: 'If A=1..Z=26, find the code for CAB.',
        steps: ['C=3, A=1, B=2.', '3 + 1 + 2 = 6.'],
        answer: '6',
      },
      {
        title: 'Double Sum',
        question: 'If BAT = 46 (2+1+20 = 23 × 2), what is CAT?',
        steps: ['Sum(CAT) = 3 + 1 + 20 = 24.', 'Multiply by 2 ⇒ 48.'],
        answer: '48',
      },
      {
        title: 'Vowel Count Code',
        question: 'If APPLE = 2 and ORANGE = 3, what is BANANA?',
        steps: ['Count vowels (A, E, I, O, U) inside each word!', 'BANANA has 3 A’s ⇒ 3.'],
        answer: '3',
      },
    ],
  },
  'code-type-3': {
    plainEnglish:
      'Fictitious language sentences ("sky is blue = la pa zu") look weird, but you just play "Spot the Common Word" across any two lines!',
    quickSteps: [
      'Pick two lines sharing ONLY ONE English word.',
      'The single matching code token between those two lines MUST belong to that word!',
    ],
    easyExamples: [
      {
        title: 'Common Token Match',
        question: '"red rose" = "ki mo"; "red pen" = "mo zu". Code for "red"?',
        steps: ['Common word = "red".', 'Common code = "mo" ⇒ red = mo.'],
        answer: 'mo',
      },
      {
        title: 'Elimination Step',
        question: 'From above, what is the code for "pen"?',
        steps: ['Since red = mo, the leftover in "red pen = mo zu" is pen = zu!'],
        answer: 'zu',
      },
      {
        title: 'Triple-Line Isolate',
        question: 'Only Line 1 and Line 3 share "sky" and "ti". Code for "sky"?',
        steps: ['Direct match across those two lines: sky = ti.'],
        answer: 'ti',
      },
    ],
  },
  'dir-type-1': {
    plainEnglish:
      'Think of a compass: North is UP, South is DOWN, East is RIGHT, West is LEFT. Instead of drawing zig-zags for net distance, simply subtract East from West and North from South, then use Pythagoras on what remains!',
    quickSteps: [
      'Pair N↔S and E↔W to find net displacement Δx and Δy.',
      'Straight-line distance = √(Δx² + Δy²).',
    ],
    easyExamples: [
      {
        title: '3-4-5 Shortcut',
        question: 'Walk 3 km North, then 4 km East. Distance from start?',
        steps: ['ΔN = 3, ΔE = 4.', '√(3² + 4²) = √25 = 5 km North-East.'],
        answer: '5 km (North-East)',
      },
      {
        title: 'Opposite Steps Cancel',
        question: 'Walk 10m East, then 6m West. Net position?',
        steps: ['10m East − 6m West.', '= 4m East of start!'],
        answer: '4m East',
      },
      {
        title: 'Round Loop Check',
        question: 'Walk 5m N, 5m E, 5m S, 5m W. Distance from start?',
        steps: ['N cancels S, E cancels W.', 'Back at start = 0m!'],
        answer: '0 m',
      },
    ],
  },
  'dir-type-2': {
    plainEnglish:
      'Turns cancel too! Turning Right 90° and then Left 90° brings you back to facing the exact same direction. Add all clockwise (Right) angles and subtract anticlockwise (Left) angles.',
    quickSteps: [
      'Clockwise (CW) = Right; Anticlockwise (ACW) = Left.',
      'Net Turn = Total CW − Total ACW (every 360° cancels to 0).',
    ],
    easyExamples: [
      {
        title: 'Cancel Equal Turns',
        question: 'Facing East, turn Right, then Right, then Left. Facing now?',
        steps: ['1 Right cancels 1 Left ⇒ 1 net Right turn from East.', 'Right of East = South!'],
        answer: 'South',
      },
      {
        title: 'Degree Turn',
        question: 'Facing North, turn 135° clockwise, then 45° anticlockwise. Final direction?',
        steps: ['Net = 135° − 45° = 90° clockwise from North.', '= East!'],
        answer: 'East',
      },
      {
        title: 'Clock Dial Direction',
        question: 'At 12:00, minute hand points North. Where does the hour hand point at 3:00?',
        steps: ['3 o’clock is 90° clockwise from 12.', '= East!'],
        answer: 'East',
      },
    ],
  },
  'dir-type-3': {
    plainEnglish:
      'Shadow rule: Light comes from East at Sunrise, so shadows ALWAYS fall West! At Sunset, light comes from West, so shadows ALWAYS fall East. At Noon overhead, there is no directional shadow.',
    quickSteps: [
      'Morning (Sunrise): Shadows point WEST.',
      'Evening (Sunset): Shadows point EAST.',
      'Compare Left/Right hand to West/East to see who faces North or South!',
    ],
    easyExamples: [
      {
        title: 'Morning Shadow on Left',
        question: 'At Sunrise, Ravi’s shadow falls to his LEFT. Which way is Ravi facing?',
        steps: ['Sunrise shadow is WEST.', 'So Ravi’s Left is West ⇒ Ravi faces NORTH!'],
        answer: 'North',
      },
      {
        title: 'Evening Shadow on Left',
        question: 'At Sunset, Neha’s shadow falls to her LEFT. Which way is Neha facing?',
        steps: ['Sunset shadow is EAST.', 'So Neha’s Left is East ⇒ Neha faces SOUTH!'],
        answer: 'South',
      },
      {
        title: '12 Noon Trap',
        question: 'Where does a vertical pole’s shadow point at 12:00 Noon?',
        steps: ['Sun is directly overhead.', 'No East/West shadow!'],
        answer: 'No shadow',
      },
    ],
  },
  'ser-type-1': {
    plainEnglish:
      'Number series patterns almost always reveal themselves when you write the "difference row" between neighbors! If numbers jump fast (×2, ×3), check multiplication or squares/cubes.',
    quickSteps: [
      'Subtract adjacent terms to inspect the 1st difference.',
      'If 1st differences grow steadily, subtract again (2nd difference)!',
      'Memorize n² ± 1 and n³ ± 1.',
    ],
    easyExamples: [
      {
        title: 'Growing Gap Series',
        question: 'Find next: 2, 4, 7, 11, 16, ?',
        steps: ['Differences: +2, +3, +4, +5.', 'Next step +6 ⇒ 16 + 6 = 22.'],
        answer: '22',
      },
      {
        title: 'Squares ± 1',
        question: 'Find next: 3, 8, 15, 24, ?',
        steps: ['2²−1, 3²−1, 4²−1, 5²−1.', 'Next = 6² − 1 = 35.'],
        answer: '35',
      },
      {
        title: 'Wrong Term Spotter',
        question: 'Spot wrong term: 5, 10, 20, 35, 80.',
        steps: ['Rule is ×2 each step (5, 10, 20, 40, 80).', '35 should be 40!'],
        answer: '35',
      },
    ],
  },
  'ser-type-2': {
    plainEnglish:
      'Repeated small-letter series (like a_b_a_ba) are rhythm patterns! Count total blanks + letters (say 12), split into equal chunks of 3 or 4, and line them up vertically.',
    quickSteps: [
      'Count total characters (e.g., 12 → try 3×4 or 4×3 blocks).',
      'Look for identical chunks repeating.',
    ],
    easyExamples: [
      {
        title: '3-Letter Rhythm',
        question: 'Complete: a b _ a _ c a b c',
        steps: ['Total 9 letters → blocks of 3: [ab_], [a_c], [abc].', 'Each block is "abc" ⇒ fill c, b!'],
        answer: 'c, b',
      },
      {
        title: 'Letter Step Series',
        question: 'Next term: B, E, H, K, ?',
        steps: ['Positions: 2, 5, 8, 11 (+3 each).', '11 + 3 = 14 ⇒ N.'],
        answer: 'N',
      },
      {
        title: 'Double-Pair Jump',
        question: 'Next: AZ, BY, CX, ?',
        steps: ['1st letter goes +1 (A, B, C → D); 2nd goes −1 (Z, Y, X → W).', '= DW.'],
        answer: 'DW',
      },
    ],
  },
  'ser-type-3': {
    plainEnglish:
      'Analogy just asks for the SAME relationship bridge! Say it in a short active sentence ("Doctor works in Hospital ⇒ Teacher works in ___") before picking an option.',
    quickSteps: [
      'Build a crisp relationship sentence (Tool–User, Capital–Country, n : n²).',
      'Keep exact left-to-right order!',
    ],
    easyExamples: [
      {
        title: 'Tool to Worker',
        question: 'Chef : Knife :: Tailor : ?',
        steps: ['Primary cutting tool of each.', 'Tailor : Scissors!'],
        answer: 'Scissors',
      },
      {
        title: 'Square Bridge',
        question: '5 : 26 :: 7 : ?',
        steps: ['5² + 1 = 26.', 'Apply same: 7² + 1 = 50.'],
        answer: '50',
      },
      {
        title: 'Odd One Out',
        question: 'Odd one out: Apple, Banana, Carrot, Mango.',
        steps: ['Three are fruits.', 'Carrot is a root vegetable!'],
        answer: 'Carrot',
      },
    ],
  },
  'ord-type-1': {
    plainEnglish:
      'Careful! If you are 5th from the left AND 8th from the right, you got counted TWICE! So add both ranks and subtract 1: Total = Left + Right − 1.',
    quickSteps: [
      'Total = Left + Right − 1.',
      'Reverse rank = (Total + 1) − Given Rank.',
      'Swapping two seats gives the new Total immediately from the person whose old & new ranks you both know.',
    ],
    easyExamples: [
      {
        title: 'Don’t Count Twice',
        question: 'Rohan is 7th from top and 10th from bottom. Total students?',
        steps: ['Add both: 7 + 10 = 17.', 'Subtract 1 (Rohan counted twice) = 16.'],
        answer: '16',
      },
      {
        title: 'Find Rank From Other End',
        question: 'Out of 20 students, Amit is 6th from top. Rank from bottom?',
        steps: ['(Total + 1) − Top Rank = 21 − 6.', '= 15th from bottom.'],
        answer: '15th',
      },
      {
        title: 'Seat Swap Total',
        question: 'A (10th left) & B swap seats; A becomes 15th left. Wait—if B was 8th right before swap, Total?',
        steps: ['New spot is 15th from left AND was 8th from right.', '15 + 8 − 1 = 22.'],
        answer: '22',
      },
    ],
  },
  'ord-type-2': {
    plainEnglish:
      'How many sit between two ranks depends on whether they stay apart (Maximum Total) or cross past each other (Minimum / Overlap Total)!',
    quickSteps: [
      'Non-overlap Between = Total − (Left + Right).',
      'Overlap Min Total = Left + Right − Between − 2.',
    ],
    easyExamples: [
      {
        title: 'Standard Gap',
        question: 'In a row of 20, A is 5th from left and B is 6th from right. People between them?',
        steps: ['5 + 6 = 11 < 20 (no overlap).', '20 − 11 = 9 people between.'],
        answer: '9',
      },
      {
        title: 'Overlap Check',
        question: 'Row has 15 people. A is 10th from left, B is 10th from right. People between?',
        steps: ['10 + 10 = 20 > 15 (overlap!).', 'Between = (20 − 15) − 2 = 3.'],
        answer: '3',
      },
      {
        title: 'Minimum Row Size',
        question: 'A is 6th left, B is 7th right, with 2 people between. Minimum total?',
        steps: ['Overlap min = 6 + 7 − 2 − 2.', '= 9 people.'],
        answer: '9',
      },
    ],
  },
  'ord-type-3': {
    plainEnglish:
      'Draw a simple vertical ladder (Tallest at top, Shortest at bottom) and slot people in as you read "> " clues.',
    quickSteps: [
      'Place ">" clues onto a vertical staircase.',
      'Check if someone’s exact spot is forced or left ambiguous.',
    ],
    easyExamples: [
      {
        title: 'Height Ladder',
        question: 'Ram is taller than Shyam; Mohan is taller than Ram. Shortest?',
        steps: ['Ladder: Mohan > Ram > Shyam.', 'Shyam is at the bottom!'],
        answer: 'Shyam',
      },
      {
        title: 'Second Heaviest',
        question: 'P > Q > R > S in weight. Who is 2nd heaviest?',
        steps: ['1st = P, 2nd = Q.', 'Answer = Q.'],
        answer: 'Q',
      },
      {
        title: 'Open Rank Tie',
        question: 'A > B and C > B. Do we know who is tallest?',
        steps: ['A and C are never compared directly!', 'Cannot determine tallest.'],
        answer: 'Cannot be determined',
      },
    ],
  },
  'ineq-type-1': {
    plainEnglish:
      'Think of inequalities as a one-way traffic hierarchy: ">" is the boss, "≥" is middle manager, and "=" is neutral. Whenever signs point in OPPOSITE directions (> then <), the bridge breaks!',
    quickSteps: [
      'Same-direction winner: ">" beats "≥" and "=".',
      'Opposite signs (e.g. A > B < C) = Broken Chain = No definite conclusion.',
    ],
    easyExamples: [
      {
        title: 'Boss Beats Everyone',
        question: 'Given A ≥ B > C = D. Is A > D true?',
        steps: ['All signs point right, and ">" appears once in the chain.', 'Boss ">" wins ⇒ A > D is True!'],
        answer: 'True',
      },
      {
        title: 'Bridge Broken',
        question: 'Given P > Q < R. Is P > R true?',
        steps: ['Signs clash (> followed by <).', 'No definite link ⇒ False!'],
        answer: 'False',
      },
      {
        title: 'Equals Neutral',
        question: 'Given X = Y ≥ Z. Is X ≥ Z true?',
        steps: ['Same direction, highest sign is ≥.', 'True!'],
        answer: 'True',
      },
    ],
  },
  'ineq-type-2': {
    plainEnglish:
      'When you only know "A ≥ B", that means EITHER A > B OR A = B is true—you just don’t know which one! Together, those two make an Either-Or pair.',
    quickSteps: [
      'A ≥ B directly splits into Either A > B OR A = B.',
      'Opposite broken bridge between X and Y needs ALL 3 signs (<, >, =) across the 2 conclusions for Either-Or.',
    ],
    easyExamples: [
      {
        title: 'Split ≥ Pair',
        question: 'Given A ≥ B ≥ C. Conclusions: (I) A > C (II) A = C.',
        steps: ['Chain gives A ≥ C.', 'Either > or = must hold ⇒ Either I or II!'],
        answer: 'Either I or II',
      },
      {
        title: 'Broken Chain 3-Sign',
        question: 'Given P > Q < R. Conclusions: (I) P ≥ R (II) P < R.',
        steps: ['Broken chain + conclusions cover >, =, and <.', 'One of the 3 MUST hold ⇒ Either I or II!'],
        answer: 'Either I or II',
      },
      {
        title: 'Missing Sign Trap',
        question: 'Broken chain M > N < O. Conclusions: (I) M > O (II) M < O.',
        steps: ['What if M = O? Neither covers "="!', 'So Answer = Neither I nor II.'],
        answer: 'Neither',
      },
    ],
  },
  'ineq-type-3': {
    plainEnglish:
      'In coded inequalities, make a tiny 30-second "Magic Box" mapping symbols like $, @, # to >, ≥, =, <, ≤, then decode every line cleanly!',
    quickSteps: [
      'Translate symbols carefully ("not smaller than" = ≥; "neither greater nor equal" = <).',
      'Once decoded, apply the exact same Boss (> beats ≥) rule.',
    ],
    easyExamples: [
      {
        title: 'Translate "Not Less"',
        question: 'What does "A is neither smaller than nor equal to B" mean?',
        steps: ['Not < and not = leaves only >!', 'So A > B.'],
        answer: 'A > B',
      },
      {
        title: 'Decode Fast',
        question: 'If @ means >, and # means =, what is X @ Y # Z?',
        steps: ['X > Y = Z.', 'So X > Z is Definitely True!'],
        answer: 'X > Z',
      },
      {
        title: 'Check Opposite Decode',
        question: 'If $ means <, then A @ B $ C decodes to?',
        steps: ['A > B < C (Broken chain!).'],
        answer: 'No link between A and C',
      },
    ],
  },
  'puz-type-1': {
    plainEnglish:
      'For floor/box puzzles, draw a numbered stack (Floor 6 down to Floor 1) and fill fixed floor clues first. For "2 people live between A and B", count floors carefully without missing either top/bottom direction.',
    quickSteps: [
      'Number rows clearly Top-to-Bottom.',
      'List all fixed floor + even/odd constraints before branching.',
    ],
    easyExamples: [
      {
        title: '4-Floor Mini Stack',
        question: 'Floors 1–4. A is on 4; B is on odd floor below 4; C is right above D. Put B.',
        steps: ['Odd floors below 4 are 1 and 3.', 'If C is above D, wait—2 spots left for C above D fixes B cleanly once placed!'],
        answer: 'Check 2 adjacent spots for C-D',
      },
      {
        title: '"Above vs Immediately Above"',
        question: 'Does "A lives above B" mean A is on the very next floor above B?',
        steps: ['No! "Above" just means any higher floor; "Immediately above" means adjacent.'],
        answer: 'Any higher floor',
      },
      {
        title: 'Between Boxes Gap',
        question: 'Box X is on shelf 2, with 2 shelves between X and Y above it. Y’s shelf?',
        steps: ['Skip shelves 3 and 4.', 'Y is on Shelf 5!'],
        answer: 'Shelf 5',
      },
    ],
  },
  'puz-type-2': {
    plainEnglish:
      'Scheduling puzzles assign People + Months/Days/Colors. Lock the Days/Months as the fixed column on the left, then slot names next to them!',
    quickSteps: [
      'Fix 30-day vs 31-day months (Apr, Jun, Sep, Nov = 30 days) on the left.',
      'Mark ✗ crosses directly inside your table when a clue rules something out.',
    ],
    easyExamples: [
      {
        title: 'Day Order Mini',
        question: 'Mon, Tue, Wed exams: Math is before Science; English is on Mon. Order?',
        steps: ['Mon = English.', 'Remaining Tue & Wed: Math before Science ⇒ Tue = Math, Wed = Science!'],
        answer: 'Mon-Eng, Tue-Math, Wed-Sci',
      },
      {
        title: '30-Day Month Clue',
        question: 'A joins a month with 30 days: Jan, Apr, or May. Which month?',
        steps: ['Jan & May have 31 days.', 'April has 30 days!'],
        answer: 'April',
      },
      {
        title: '2-Property Grid',
        question: '3 kids like Red, Blue, Green. Ram hates Red & Blue. Ram’s color?',
        steps: ['Eliminate Red & Blue ⇒ Ram MUST like Green!'],
        answer: 'Green',
      },
    ],
  },
  'puz-type-3': {
    plainEnglish:
      'Selection teams with conditions ("If A goes, B must go; C and D never go together") are best solved by checking YES/NO options against one rule at a time!',
    quickSteps: [
      'Remember: "If A then B" does NOT force A when B goes! Only: A=Yes ⇒ B=Yes.',
      '"A and B cannot go together" just means max 1 of them is picked.',
    ],
    easyExamples: [
      {
        title: 'One-Way Rule Check',
        question: 'Rule: "If Ram goes, Shyam goes." Shyam went today. Did Ram definitely go?',
        steps: ['Rule only triggers when Ram goes.', 'Shyam can go alone ⇒ Not definite!'],
        answer: 'No (not necessarily)',
      },
      {
        title: 'Conflict Pair',
        question: 'Pick 2 from {A, B, C} where A and B never team up. Valid pairs?',
        steps: ['Exclude {A, B}.', 'Only {A, C} and {B, C} work!'],
        answer: '{A, C} and {B, C}',
      },
      {
        title: 'Exact Pair Link',
        question: '"If X is picked, both Y and Z are out." If X is in a 3-person team from 5, how many spots remain?',
        steps: ['X takes 1; Y & Z are removed (leaving only 2 others).', 'Those 2 MUST fill the team!'],
        answer: 'Team uniquely forced',
      },
    ],
  },
  'ccc-type-1': {
    plainEnglish:
      'Think of clock hands as two runners on a 360° track: the Minute hand moves 6°/min, while the Hour hand creeps 0.5°/min. Formula |30H − 5.5M| gives the exact angle instantly!',
    quickSteps: [
      'Angle θ = |30H − 5.5M| (use 360° − θ for smaller reflex angle if > 180°).',
      'Mirror time = 11:60 − Given Time.',
    ],
    easyExamples: [
      {
        title: 'Right Angle at 3:00',
        question: 'Angle between clock hands at 4:00?',
        steps: ['|30(4) − 5.5(0)| = 120°.', 'Each hour mark on a clock is 30°!'],
        answer: '120°',
      },
      {
        title: 'Angle at 2:30',
        question: 'Find angle between hands at 2:30.',
        steps: ['|30(2) − 5.5(30)| = |60 − 165|.', '= 105°.'],
        answer: '105°',
      },
      {
        title: 'Mirror Clock Shortcut',
        question: 'Clock shows 3:20. What does it show in a mirror?',
        steps: ['Subtract from 11:60: (11−3) : (60−20).', '= 8:40!'],
        answer: '8:40',
      },
    ],
  },
  'ccc-type-2': {
    plainEnglish:
      'Every normal week repeats every 7 days! So just divide extra days by 7 and keep the remainder ("odd days"): 1 ordinary year has +1 odd day, 1 leap year has +2.',
    quickSteps: [
      'Ordinary year = +1 odd day; Leap year = +2 odd days.',
      'Century odd days: 100→5, 200→3, 300→1, 400→0.',
      'Century years must divide by 400 to be leap (1900 is NOT leap, 2000 IS).',
    ],
    easyExamples: [
      {
        title: 'Shift by Remainder 7',
        question: 'Today is Monday. What day is it 10 days from now?',
        steps: ['10 ÷ 7 leaves remainder +3.', 'Mon + 3 = Thursday!'],
        answer: 'Thursday',
      },
      {
        title: 'Ordinary Year Jump',
        question: 'Jan 1, 2023 was Sunday. What day was Jan 1, 2024?',
        steps: ['2023 is non-leap (+1 odd day).', 'Sunday + 1 = Monday!'],
        answer: 'Monday',
      },
      {
        title: 'Century Leap Check',
        question: 'Which year is NOT a leap year: 1600, 1900, 2000, 2024?',
        steps: ['Century years need ÷ 400.', '1900 ÷ 400 does not divide evenly ⇒ 1900!'],
        answer: '1900',
      },
    ],
  },
  'ccc-type-3': {
    plainEnglish:
      'On a standard die, opposite faces ALWAYS add to 7 (1↔6, 2↔5, 3↔4). For a painted n×n×n cube, remember 8 corners have 3 painted sides and the inside core (n−2)³ has 0 paint!',
    quickSteps: [
      '3 faces painted = Always 8 corners (for n ≥ 2).',
      '2 faces = 12(n − 2) | 1 face = 6(n − 2)² | 0 face = (n − 2)³.',
    ],
    easyExamples: [
      {
        title: '3×3×3 Painted Cube',
        question: 'A 3×3×3 cube is painted red and cut into 27 small cubes. How many have 0 painted faces?',
        steps: ['Inner core formula: (n − 2)³.', '(3 − 2)³ = 1³ = 1 invisible center cube!'],
        answer: '1',
      },
      {
        title: 'Corner Count',
        question: 'How many small cubes have 3 painted faces in ANY 5×5×5 painted cube?',
        steps: ['Only the 8 corners of a cube touch 3 outer faces!', 'Always 8!'],
        answer: '8',
      },
      {
        title: 'Standard Die Face',
        question: 'On a standard die, what number is opposite 2?',
        steps: ['Opposite faces sum to 7.', '7 − 2 = 5!'],
        answer: '5',
      },
    ],
  },
  'cr-type-1': {
    plainEnglish:
      'An Assumption is an UNSTATED bridge the author quietly trusts for their argument to make sense! Test any option with the "Negation Test": flip it to "NOT"—if the conclusion falls apart, you found the Assumption!',
    quickSteps: [
      'Locate Conclusion vs Evidence first.',
      'Negate the candidate option: if Conclusion collapses, it is a valid Assumption.',
      'Avoid extreme words like "only", "all", "never" unless stated.',
    ],
    easyExamples: [
      {
        title: 'Everyday Assumption',
        question: '"Take an umbrella, it’s cloudy outside." Hidden assumption?',
        steps: ['Speaker silently assumes "Cloudy weather may bring rain" AND "You don’t want to get wet".'],
        answer: 'Clouds signal possible rain',
      },
      {
        title: 'Negation Check',
        question: 'Campaign: "Buy Solar today to cut your bill!" Negate assumption: "Solar cuts bills"?',
        steps: ['If Solar did NOT cut bills, the whole slogan collapses!', 'Definitely an Assumption!'],
        answer: 'Valid Assumption',
      },
      {
        title: 'Extreme Trap',
        question: 'Argument says "Many riders prefer Metro." Is "ONLY Metro can fix traffic" an assumption?',
        steps: ['Way too extreme ("ONLY") compared to "Many".', 'Rejected!'],
        answer: 'Not an Assumption',
      },
    ],
  },
  'cr-type-2': {
    plainEnglish:
      'To Strengthen an argument, add a new piece of evidence that supports its cause-effect link (or rules out another excuse). To Weaken it, show an alternate cause or a counterexample!',
    quickSteps: [
      'Strengthen = Rule out alternate cause OR show cause → effect holds.',
      'Weaken = Give an alternate cause OR show Cause happened without Effect.',
    ],
    easyExamples: [
      {
        title: 'Weaken With Alternate Cause',
        question: '"Ice cream sales rose AND drownings rose ⇒ Ice cream causes drownings!" How to weaken?',
        steps: ['Show BOTH are caused by HOT SUMMER WEATHER (alternate cause)!'],
        answer: 'Summer heat causes both',
      },
      {
        title: 'Strengthen by Controlling Variable',
        question: '"Town A banned plastic bags and litter fell." What strengthens this?',
        steps: ['Neighboring Town B (same habits, NO ban) saw NO drop in litter!'],
        answer: 'Comparison control town',
      },
      {
        title: 'Correlation ≠ Cause',
        question: 'Does seeing A and B happen together prove A caused B?',
        steps: ['No! Correlation could be coincidence or reverse cause.'],
        answer: 'No',
      },
    ],
  },
  'cr-type-3': {
    plainEnglish:
      'An Inference MUST be 100% true just from what is written in the paragraph—zero outside facts, zero wild leaps into the future!',
    quickSteps: [
      'Check every word: does the text explicitly force this statement to be true?',
      'Reject options with unstated numbers, moral judgments, or extreme "always/all".',
    ],
    easyExamples: [
      {
        title: 'Strict Fact Inference',
        question: '"60% of commuters in City X use trains." Valid inference: Most commuters in City X use trains?',
        steps: ['60% > 50% literally means "most"!', '100% forced by text ⇒ Valid!'],
        answer: 'Valid Inference',
      },
      {
        title: 'Invalid Outside Leap',
        question: 'From above, can we infer "City X trains are clean and fast"?',
        steps: ['Text says nothing about cleanliness or speed.', 'Invalid leap!'],
        answer: 'Invalid Inference',
      },
      {
        title: 'Paradox Resolver',
        question: '"Tickets became cheaper yet fewer people rode buses." Why?',
        steps: ['Look for a 3rd fact explaining both—e.g. a new free metro opened!'],
        answer: 'Competing free alternative opened',
      },
    ],
  },
  'coa-type-1': {
    plainEnglish:
      'A good Course of Action should be practical, helpful, and legal—never an extreme knee-jerk overreaction (like banning all cars because of 1 traffic jam)!',
    quickSteps: [
      'Action must directly reduce the root problem.',
      'Reject overly harsh, impractical, or illegal punishments.',
    ],
    easyExamples: [
      {
        title: 'Balanced Action',
        question: 'Problem: Streetlights are broken in Ward 4. Action I: Repair streetlights. Action II: Evacuate the ward.',
        steps: ['Action I directly fixes the issue; Action II is absurdly extreme.'],
        answer: 'Only I follows',
      },
      {
        title: 'Emergency + Long-Term',
        question: 'Problem: River flood alert. I: Move riverside residents to shelters. II: Clear blocked drains.',
        steps: ['Immediate safety + prevention—both practical and valid!'],
        answer: 'Both I and II follow',
      },
      {
        title: 'Extreme Ban Trap',
        question: 'Problem: Some students cheated on mobile phones. Action: Permanently close all schools.',
        steps: ['Overreaction harms everyone instead of banning phones in exam halls.'],
        answer: 'Does not follow',
      },
    ],
  },
  'coa-type-2': {
    plainEnglish:
      'A "Strong Argument" gives a real, logical, factual reason with broad impact—whereas a "Weak Argument" says "Yes, everyone else does it too" or relies on empty emotion!',
    quickSteps: [
      'Strong = Concrete pros/cons, public welfare, practical feasibility.',
      'Weak = Bandwagon ("every country does it"), vague, or irrelevant.',
    ],
    easyExamples: [
      {
        title: 'Strong Safety Argument',
        question: 'Should helmets be mandatory for cyclists? "Yes, head injuries drop significantly in crashes."',
        steps: ['Backed by concrete safety benefit ⇒ Strong Argument!'],
        answer: 'Strong',
      },
      {
        title: 'Bandwagon Weak Trap',
        question: 'Should we switch workweek to 3 days? "Yes, Neighboring Club X does it."',
        steps: ['Copying blindly without merits ⇒ Weak Argument!'],
        answer: 'Weak',
      },
      {
        title: 'Both Sides Can Be Strong',
        question: 'Can both "Yes" and "No" arguments be Strong in the same question?',
        steps: ['Yes! Both valid pros and valid cons can be Strong simultaneously.'],
        answer: 'Yes',
      },
    ],
  },
  'coa-type-3': {
    plainEnglish:
      'Cause ALWAYS happens BEFORE Effect in time! If A caused B, A came first. If two events (like flood + school closure OR snow + heater sales) are driven by heavy rain, both are effects of a common cause.',
    quickSteps: [
      'Check Timeline: what happened FIRST cannot be the Effect of what happened later.',
      'Check if both stem from a 3rd shared cause.',
    ],
    easyExamples: [
      {
        title: 'Clear Cause → Effect',
        question: '(I) Power plant shut down. (II) City faced a 4-hour blackout.',
        steps: ['Shutdown happened first and caused blackout ⇒ I is Cause, II is Effect.'],
        answer: 'I is Cause, II is Effect',
      },
      {
        title: 'Common Cause Pair',
        question: '(I) Umbrella sales surged. (II) Outdoor matches were cancelled.',
        steps: ['Neither caused the other—both were caused by HEAVY RAIN!'],
        answer: 'Common Cause',
      },
      {
        title: 'Unrelated Independent',
        question: '(I) Gold prices fell 1%. (II) Bus ticket prices in Town Z rose.',
        steps: ['Two completely independent events ⇒ Independent causes.'],
        answer: 'Independent',
      },
    ],
  },
  'ds-type-1': {
    plainEnglish:
      'Data Sufficiency NEVER asks you to solve for the number unless you want to double-check—it only asks: "Do we have ENOUGH info to get ONE unique answer?" Watch out for x² = 25 giving TWO answers (+5 and −5)!',
    quickSteps: [
      'Check Statement I ALONE first (hide Statement II completely!).',
      'Check Statement II ALONE second (forget Statement I!).',
      'Only combine I + II if neither worked alone.',
    ],
    easyExamples: [
      {
        title: 'Two Values = Not Sufficient',
        question: 'Find x. Statement I: x² = 9. Sufficient?',
        steps: ['x could be +3 OR −3 (not a single unique value!).', 'Not sufficient!'],
        answer: 'Not Sufficient',
      },
      {
        title: 'One Equation, 1 Variable',
        question: 'Find Ram’s age. (I) Ram is 5 yrs older than Shyam. (II) Shyam is 12.',
        steps: ['Alone: neither gives Ram’s age.', 'Together: 12 + 5 = 17 ⇒ Both together sufficient!'],
        answer: 'Both I & II together',
      },
      {
        title: 'Either Alone Works',
        question: 'Area of square ABCD? (I) Side = 4 cm. (II) Perimeter = 16 cm.',
        steps: ['I alone gives 16 cm²; II alone gives side=4 ⇒ 16 cm².', 'Either I OR II alone is sufficient!'],
        answer: 'Either I or II alone',
      },
    ],
  },
  'ds-type-2': {
    plainEnglish:
      'In Reasoning Data Sufficiency, "Who is taller?" or "Who sits left?" fails if two arrangements stay possible or if a gender isn’t fixed for Blood Relations!',
    quickSteps: [
      'For Yes/No questions: a definite NO is JUST AS SUFFICIENT as a definite YES!',
      'Only fails when BOTH Yes and No remain possible.',
    ],
    easyExamples: [
      {
        title: 'Definite NO is Sufficient',
        question: 'Is x > 10? Statement I: x = 4. Sufficient?',
        steps: ['4 is definitely NOT > 10 (definite "No" answer!).', 'Statement I is Sufficient!'],
        answer: 'Sufficient (Definite No)',
      },
      {
        title: 'Missing Gender Link',
        question: 'Is A the mother of B? (I) A is parent of B. (II) B is female.',
        steps: ['Together we still don’t know if A is Father or Mother!', 'Not sufficient even together.'],
        answer: 'Not Sufficient',
      },
      {
        title: 'Rank Pinpoint',
        question: 'Row of 10: B’s rank from right? (I) B is 4th from left.',
        steps: ['(10 + 1) − 4 = 7th from right.', 'Statement I alone is sufficient!'],
        answer: 'I alone sufficient',
      },
    ],
  },
  'ds-type-3': {
    plainEnglish:
      'Three-statement Data Sufficiency looks intimidating, but it’s just testing which pair of clues finishes the puzzle fastest—often any two of the three work!',
    quickSteps: [
      'Check if any single statement already solves it.',
      'Check minimal pairs (I+II, II+III, I+III) before needing all three.',
    ],
    easyExamples: [
      {
        title: 'Fastest Minimal Pair',
        question: 'Speed of train? (I) Length = 100m. (II) Color = Blue. (III) Crosses pole in 5s.',
        steps: ['I and III give 100 / 5 = 20 m/s.', 'Statement II (color) is useless!'],
        answer: 'I and III only',
      },
      {
        title: 'Redundant Info Spotter',
        question: 'Find A + B. (I) A = 5. (II) B = 7. (III) A < B.',
        steps: ['I and II already give 5 + 7 = 12.', 'III isn’t needed!'],
        answer: 'I and II only',
      },
      {
        title: 'All 3 Required',
        question: 'Total age of 3 kids: (I) A=4, (II) B=6, (III) C=8.',
        steps: ['Every kid is needed ⇒ All I, II, and III required.'],
        answer: 'All three required',
      },
    ],
  },
  'nv-type-1': {
    plainEnglish:
      'In Mirror Image, Left swaps with Right while Top and Bottom stay identical! In Water Image, Top flips to Bottom while Left and Right stay identical.',
    quickSteps: [
      'Vertical Mirror (|): Flip horizontally (b ↔ d, left arrow ↔ right arrow).',
      'Water Reflection (—): Flip vertically (M ↔ W, top triangle ↔ bottom).',
    ],
    easyExamples: [
      {
        title: 'Mirror of "b"',
        question: 'What does lowercase "b" look like in a vertical mirror?',
        steps: ['Left-Right flips while top/bottom stays same.', 'Stem moves to right ⇒ "d"!'],
        answer: 'd',
      },
      {
        title: 'Water of "M"',
        question: 'What does capital "M" resemble in a horizontal water reflection?',
        steps: ['Top flips upside-down to bottom.', 'Looks like "W"!'],
        answer: 'W',
      },
      {
        title: 'Unchanged Symmetric Letters',
        question: 'Which capital letters stay identical in a vertical mirror?',
        steps: ['Left-right symmetric letters: A, H, I, M, O, T, U, V, W, X, Y!'],
        answer: 'A, H, I, M, O, T...',
      },
    ],
  },
  'nv-type-2': {
    plainEnglish:
      'Think of Paper Folding & Cutting backwards: every crease line acts like a MIRROR! Unfold the paper step by step in reverse order, mirroring every punched hole across the crease.',
    quickSteps: [
      'A 1/4-folded square unfolded twice multiplies 1 punch into 4 symmetric holes!',
      'A hole right on a center crease splits into 1 merged shape, not 2 separate holes.',
    ],
    easyExamples: [
      {
        title: '2-Fold Hole Multiply',
        question: 'Fold a square paper in half twice (into 4 layers), punch 1 corner hole, unfold. How many holes?',
        steps: ['Each layer gets 1 hole ⇒ 4 holes!'],
        answer: '4 symmetric holes',
      },
      {
        title: 'Single Crease Mirror',
        question: 'Fold paper Left-to-Right and punch top-right corner. Where does the 2nd hole appear on unfolding?',
        steps: ['Mirror across center vertical line ⇒ top-left corner!'],
        answer: 'Top-left + Top-right',
      },
      {
        title: 'Center Punch Merge',
        question: 'Punch half-circle right ON the fold edge, then unfold once. Shape?',
        steps: ['Two half-circles mirror together into 1 full Circle!'],
        answer: '1 full circle',
      },
    ],
  },
  'nv-type-3': {
    plainEnglish:
      'Visual Figure Matrix & Rotation puzzles follow 1 or 2 crisp rules per row: watch whether arrows rotate 45°/90° clockwise, dots add/subtract, or shapes XOR-cancel!',
    quickSteps: [
      'Track ONE small feature (e.g., corner dot or arrow tip) across Step 1 → 2 → 3.',
      'Check if count increases by +1, or if overlapping lines cancel out.',
    ],
    easyExamples: [
      {
        title: '90° Clockwise Spinner',
        question: 'Arrow points North → East → South → ?',
        steps: ['Rotating 90° clockwise each frame.', 'Next = West!'],
        answer: 'West',
      },
      {
        title: 'Corner-Hopping Dot',
        question: 'Dot hops clockwise around a square: Top-Left → Top-Right → Bottom-Right → ?',
        steps: ['4th corner in clockwise order.', '= Bottom-Left!'],
        answer: 'Bottom-Left',
      },
      {
        title: 'Side-Count Progression',
        question: 'Shapes grow: Triangle (3 sides) → Square (4) → Pentagon (5) → ?',
        steps: ['+1 side each step.', '6 sides = Hexagon!'],
        answer: 'Hexagon',
      },
    ],
  },
};
