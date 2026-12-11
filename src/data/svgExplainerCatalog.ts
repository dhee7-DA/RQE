export type ExplainerPillar = 'reasoning' | 'quant' | 'english' | 'grammar' | 'spoken';

export type ExplainerArchetype =
  | 'flow'
  | 'compare'
  | 'ladder'
  | 'cycle'
  | 'timeline'
  | 'venn'
  | 'grid'
  | 'bars';

export interface SvgExplainerSpec {
  id: string;
  pillar: ExplainerPillar;
  topicId: string;
  title: string;
  archetype: ExplainerArchetype;
  nodes: string[];
  sublabels?: string[];
  footer: string;
}

const mk = (
  id: string,
  pillar: ExplainerPillar,
  topicId: string,
  title: string,
  archetype: ExplainerArchetype,
  nodes: string[],
  sublabels: string[],
  footer: string
): SvgExplainerSpec => ({
  id,
  pillar,
  topicId,
  title,
  archetype,
  nodes,
  sublabels,
  footer,
});

export const SVG_EXPLAINER_CATALOG: SvgExplainerSpec[] = [
  // =========================================================================
  // REASONING (14 chapters × 5 = 70 SVGs)
  // =========================================================================
  // 1. syllogisms
  mk('syl-1', 'reasoning', 'syllogisms', 'All A are B (100-50)', 'venn', ['All A', 'B', 'A ⊂ B'], ['100% inside B', 'Some B are A', 'Not All B are A'], 'All A are B ⇒ Some A are B & Some B are A (Never All B are A)'),
  mk('syl-2', 'reasoning', 'syllogisms', 'Some A are B (50-50)', 'venn', ['A', 'A ∩ B', 'B'], ['Left only', 'Shared overlap', 'Right only'], 'Minimum overlap: Never conclude "All" or "No" from "Some" alone'),
  mk('syl-3', 'reasoning', 'syllogisms', 'No A is B (100-100)', 'venn', ['A', '≠', 'B'], ['100% disjoint', 'Zero overlap', '100% disjoint'], 'No A is B ⇔ No B is A ⇒ Both "Some A not B" & "Some B not A" follow'),
  mk('syl-4', 'reasoning', 'syllogisms', 'Only a few A are B', 'compare', ['Some A are B', 'Some A are NOT B'], ['Must overlap', 'Must have non-B part'], '"Only a few" = BOTH Some + Some Not ⇒ "All A can be B" is FALSE'),
  mk('syl-5', 'reasoning', 'syllogisms', 'Complementary Either-Or', 'ladder', ['1. Same Subject-Predicate', '2. Both Individually False', '3. Some + No  OR  All + Some Not'], ['Order free for Some+No', 'Wait for possibility', 'NEVER All + No!'], 'All A are B + No A is B is NOT an Either-Or pair'),

  // 2. seating-arrangement
  mk('seat-1', 'reasoning', 'seating-arrangement', 'Linear Row: North vs South', 'compare', ['North: Left ← | → Right', 'South: Right ← | → Left'], ['Standard orientation', 'Mirror opposite'], 'Always lock extreme-end clues and immediate-neighbor pairs first'),
  mk('seat-2', 'reasoning', 'seating-arrangement', 'Circular Inward vs Outward', 'cycle', ['Center: Right = CCW', 'Center: Left = CW', 'Out: Right = CW', 'Out: Left = CCW'], ['Anti-clockwise', 'Clockwise', 'Clockwise', 'Anti-clockwise'], 'Opposite person in an N-seat circle is N/2 positions away'),
  mk('seat-3', 'reasoning', 'seating-arrangement', 'Parallel Two-Row Facing', 'grid', ['Row 1 (South): A B C D', '↕ Facing ↕', 'Row 2 (North): P Q R S', 'Diagonally Opposite'], ['Faces Row 2', '1-to-1 pair', 'Faces Row 1', 'Corners A↔S, D↔P'], '"Diagonally opposite" means extreme corners of opposite rows'),
  mk('seat-4', 'reasoning', 'seating-arrangement', 'Square / Rectangular Table', 'cycle', ['4 Corners (In/Out)', '4 Sides (In/Out)', 'Corner ↔ Corner', 'Mid ↔ Mid'], ['Check facing', 'Opposite side', 'Diagonal pair', 'Center pair'], 'Draw a 2-case projection immediately if facing direction splits'),
  mk('seat-5', 'reasoning', 'seating-arrangement', 'Uncertain Number of Persons', 'timeline', ['Left End', 'A (3rd L)', 'Gap (4)', 'B (5th R)', 'Right End'], ['Fixed end', 'Anchor 1', 'Between', 'Anchor 2', 'Total = L+Gap+R'], 'Never assume total seats — count gaps from anchored ends'),

  // 3. blood-relations
  mk('blood-1', 'reasoning', 'blood-relations', 'Gender & Couple Notation', 'compare', ['[ + ] Male Box', '( − ) Female Circle'], ['Father/Son/Brother', 'Mother/Daughter/Sister'], 'Double line (⇔) = Married Couple | Single horizontal (—) = Siblings'),
  mk('blood-2', 'reasoning', 'blood-relations', '3-Generation Vertical Tree', 'ladder', ['Gen +1: Grandparents / Aunt / Uncle', 'Gen 0: Self / Sibling / Spouse / Cousin', 'Gen −1: Son / Daughter / Niece / Nephew'], ['Top row', 'Middle row', 'Bottom row'], 'Never guess gender from a name (e.g., "A" or "Kiran") unless stated'),
  mk('blood-3', 'reasoning', 'blood-relations', 'Pointing-to-Photo Backtracking', 'flow', ['Start at "My"', 'Resolve Step 1', 'Resolve Step 2', 'Match Target'], ['Speaker anchor', 'My father...', '...only son', '= Speaker / Sibling'], 'Always break "Pointing to X, Y said..." backwards from "My"'),
  mk('blood-4', 'reasoning', 'blood-relations', 'Coded Blood Symbols (A@B)', 'grid', ['A + B : Father', 'A − B : Mother', 'A × B : Brother', 'A ÷ B : Sister'], ['+1 Gen (+)', '+1 Gen (−)', '0 Gen (+)', '0 Gen (−)'], 'Check direction! "A + B means B is father of A" reverses the arrow'),
  mk('blood-5', 'reasoning', 'blood-relations', 'In-Laws & Paternal vs Maternal', 'compare', ['Paternal (Father Side)', 'Maternal (Mother Side)'], ['Uncle / Aunt / Grandpa', 'Mama / Mausi / Nana'], '"Only son of my grandfather" can be Father OR Uncle if gender allows'),

  // 4. coding-decoding
  mk('code-1', 'reasoning', 'coding-decoding', 'EJOTY Anchor Positions', 'timeline', ['E = 5', 'J = 10', 'O = 15', 'T = 20', 'Y = 25'], ['+5', '+5', '+5', '+5', '+5'], 'Instant recall: H=8, K=11, M=13, R=18, W=23 without counting'),
  mk('code-2', 'reasoning', 'coding-decoding', 'Opposite Letter Pairs (Sum=27)', 'compare', ['A↔Z  B↔Y  C↔X  D↔W  E↔V', 'F↔U  G↔T  H↔S  I↔R  J↔Q  M↔N'], ['1+26 = 27', '6+21 = 27 ... 13+14 = 27'], 'Opposite letter index = 27 − original position'),
  mk('code-3', 'reasoning', 'coding-decoding', 'Cross-Swap & Half-Reverse', 'flow', ['WORD →', 'Split Half', 'Reverse / +1', 'CODED'], ['6 letters', '3 + 3', 'Cross pairs', 'Verify 2nd word'], 'If direct letter shift fails, test 2-2 or 3-3 cross-diagonal swaps'),
  mk('code-4', 'reasoning', 'coding-decoding', 'Chinese / Fictitious Coding', 'grid', ['Line 1: sky blue → pa la', 'Line 2: blue sea → la mo', 'Common: blue = la', 'Eliminate rest'], ['Compare 1 & 2', 'Find unique', 'Lock code', 'Check "Either-Or"'], 'Two words appearing together only once give an Either-Or code pair'),
  mk('code-5', 'reasoning', 'coding-decoding', 'Vowel vs Consonant Rule', 'compare', ['Vowels (A,E,I,O,U)', 'Consonants'], ['Often +1 / next vowel', 'Often −1 / opposite pair'], 'Always check if vowels and consonants follow separate shift rules'),

  // 5. direction-sense
  mk('dir-1', 'reasoning', 'direction-sense', '8-Point Compass & 45° Turns', 'cycle', ['North (0°)', 'East (90°)', 'South (180°)', 'West (270°)'], ['NE=45°', 'SE=135°', 'SW=225°', 'NW=315°'], '1 Right Turn = +90° CW  |  1 Left Turn = −90° CCW'),
  mk('dir-2', 'reasoning', 'direction-sense', 'Net Turn Cancellation', 'flow', ['3 Right + 1 Left', 'Cancel 1 Pair', 'Net = 2 Right', '= 180° Opposite'], ['270° − 90°', 'Fast shortcut', 'No drawing needed', 'Final Facing'], 'Cancel every Right+Left pair first; 4 Rights = 0° (same direction)'),
  mk('dir-3', 'reasoning', 'direction-sense', 'Pythagoras Triplets (Shortest Path)', 'bars', ['(3, 4, 5)', '(5, 12, 13)', '(8, 15, 17)', '(7, 24, 25)'], ['×2 ⇒ 6,8,10', '×2 ⇒ 10,24,26', 'Common in Mains', 'Common in Prelims'], 'Shortest distance = √(Δx² + Δy²) using net N-S and E-W offsets'),
  mk('dir-4', 'reasoning', 'direction-sense', 'Morning vs Evening Shadow', 'compare', ['Morning (Sun in East)', 'Evening (Sun in West)'], ['Shadow falls WEST', 'Shadow falls EAST'], 'Face North in Morning ⇒ Shadow on LEFT | Face South ⇒ Shadow on RIGHT'),
  mk('dir-5', 'reasoning', 'direction-sense', 'Net N-S & E-W Coordinate Sum', 'grid', ['North: +y', 'South: −y', 'East: +x', 'West: −x'], ['Sum N−S', 'Sum E−W', 'Find quadrant', 'Compute √(x²+y²)'], 'Skip drawing messy paths for long walks—just sum N/S and E/W'),

  // 6. series-analogy
  mk('ser-1', 'reasoning', 'series-analogy', '2-Layer Difference Pyramid', 'flow', ['4 → 10 → 22 → 46', 'Layer 1: +6, +12, +24', 'Layer 2: ×2, ×2', 'Next: +48 ⇒ 94'], ['Original', '1st diff', '2nd diff', 'Answer'], 'Always take differences when numbers grow slowly or steadily'),
  mk('ser-2', 'reasoning', 'series-analogy', 'Multiplication + Offset (×k ± c)', 'ladder', ['×1 + 1', '×2 + 2', '×3 + 3', '×4 + 4'], ['Step 1', 'Step 2', 'Step 3', 'Step 4'], 'When the last term jumps 3×–5×, check ×n ± n or ×(n+0.5)'),
  mk('ser-3', 'reasoning', 'series-analogy', 'Squares & Cubes Neighbours', 'compare', ['n² ± n : 2, 6, 12, 20, 30, 42', 'n³ ± n : 0, 6, 24, 60, 120, 210'], ['1×2, 2×3, 3×4...', '1³−1, 2³−2, 3³−3...'], 'Memorize 2, 6, 12, 20, 30, 42, 56 and 0, 6, 24, 60, 120, 210'),
  mk('ser-4', 'reasoning', 'series-analogy', 'Alternating Twin Series', 'timeline', ['Odd pos: 10', 'Even pos: 40', 'Odd pos: 15', 'Even pos: 35', 'Odd pos: 20'], ['+5', '−5', '+5', '−5', '+5'], 'Up-down-up-down series almost always hide two interleaved patterns'),
  mk('ser-5', 'reasoning', 'series-analogy', 'Wrong Number Series Check', 'flow', ['Compute All Diffs', 'Spot Outlier Pair', 'Test Neighbors', 'Pick Shared Term'], ['Full row', '2 diffs break', 'Fix middle', 'Confirm chain'], 'If two consecutive differences are wrong, their shared number is the culprit'),

  // 7. order-ranking
  mk('ord-1', 'reasoning', 'order-ranking', 'Single-Person Total Formula', 'timeline', ['Left Edge', 'L−1 before', 'Target (L, R)', 'R−1 after', 'Right Edge'], ['Start', 'Count L−1', 'Counted twice!', 'Count R−1', 'Total = L + R − 1'], 'Total = Left + Right − 1  |  Right = Total − Left + 1'),
  mk('ord-2', 'reasoning', 'order-ranking', 'Maximum vs Minimum (Overlap)', 'compare', ['Maximum (No Overlap)', 'Minimum (Overlap)'], ['Total = L + R + Mid', 'Total = L + R − Mid − 2'], 'Overlap is possible ONLY when Mid ≤ min(L, R) − 2'),
  mk('ord-3', 'reasoning', 'order-ranking', 'Position Interchange Shortcut', 'flow', ['A_old (10L)', 'Swap with B', 'A_new (18L)', 'Shift = +8'], ['Before', 'Swap', 'After', 'Total = A_new + B_old − 1'], 'Total = (New rank of A) + (Old rank of B) − 1'),
  mk('ord-4', 'reasoning', 'order-ranking', 'Exact Middle Person', 'timeline', ['A at 12L', 'Mid = (A+B)/2', 'B at 22L', 'Gap = 9'], ['Left', 'Position 17', 'Right', 'Even count ⇒ No exact mid'], 'If count between A and B is even, no single exact middle exists'),
  mk('ord-5', 'reasoning', 'order-ranking', 'Height / Weight Comparison Chain', 'ladder', ['Heaviest (1)', 'Rank 2', 'Rank 3', 'Lightest (N)'], ['Anchor >', 'Place ties', 'Check "not heaviest"', 'Verify count'], 'Convert "A is heavier than only B" ⇒ A is 2nd lightest immediately'),

  // 8. inequalities
  mk('ineq-1', 'reasoning', 'inequalities', 'Sign Priority Ladder (> > ≥ > =)', 'ladder', ['Priority 1: > or < (Strict)', 'Priority 2: ≥ or ≤ (Semi)', 'Priority 3: = (Equal)'], ['Wins if present', 'Needs all ≥ or =', 'Neutral bridge'], 'A > B ≥ C = D ⇒ A > D is TRUE, A ≥ D is FALSE'),
  mk('ineq-2', 'reasoning', 'inequalities', 'Broken Chain (Opposite Signs)', 'compare', ['Same Direction: A > B ≥ C', 'Opposite Signs: A > B < C'], ['Valid conclusion', 'NO definite relation!'], 'Whenever > and < face each other on the path, definite conclusions fail'),
  mk('ineq-3', 'reasoning', 'inequalities', 'Either-Or: Broken Chain (3 Signs)', 'grid', ['Check 1: Both False', 'Check 2: Same Elements', 'Check 3: All 3 signs (<, >, =)', 'Valid: A > B & A ≤ B'], ['Individually false', 'Order can flip', 'Covers 100%', 'Either I or II'], 'For unrelated elements, Either-Or requires ALL 3 possibilities (<, >, =)'),
  mk('ineq-4', 'reasoning', 'inequalities', 'Either-Or: Same-Direction Split', 'compare', ['Given: A ≥ B = C', 'Concl: I. A > C  II. A = C'], ['Strict part', 'Equal part'], 'Since A ≥ C means A > C OR A = C, Either I or II follows!'),
  mk('ineq-5', 'reasoning', 'inequalities', 'Coded Inequality Magic Box', 'grid', ['Top-L: >', 'Top-R: ≥', 'Center: =', 'Bot-L: <', 'Bot-R: ≤'], ['Opposite Bot-L', 'Opposite Bot-R', 'Neutral', 'Opposite Top-L', 'Opposite Top-R'], 'Map symbols onto a 5-point box once; never re-decode per question'),

  // 9. analytical-puzzles
  mk('puz-1', 'reasoning', 'analytical-puzzles', '2-Projection Table Method', 'grid', ['Slot', 'Case 1 (Fixed)', 'Case 2 (Split)', 'Eliminate'], ['Floor/Month', 'Definite clues', '2nd branch', 'Cross out X'], 'Never overwrite Case 1—run 2 parallel columns until one breaks'),
  mk('puz-2', 'reasoning', 'analytical-puzzles', '"Floors Above" vs "Gap Between"', 'compare', ['"2 floors above A"', '"2 floors between A & B"'], ['A on 1 ⇒ B on 3 (gap=1)', 'A on 1 ⇒ B on 4 (gap=2)'], '"N floors above" = +N  |  "N floors between" = +(N+1)'),
  mk('puz-3', 'reasoning', 'analytical-puzzles', 'Month + Date (30 vs 31 Days)', 'ladder', ['30 Days: Apr, Jun, Sep, Nov', '31 Days: Jan, Mar, May, Jul, Aug, Oct, Dec', '28/29 Days: Feb'], ['Even 30', 'Odd 31', 'Special'], 'Lock "lives in a month with 30 days" clues before placing dates'),
  mk('puz-4', 'reasoning', 'analytical-puzzles', 'Box Stack (Top-to-Bottom)', 'ladder', ['Top Box (1 or N)', '2 boxes above X', 'X', 'Bottom Box'], ['Check numbering!', 'Gap = 1', 'Anchor', 'Verify total'], 'If box numbers are not fixed, build relative chain blocks first'),
  mk('puz-5', 'reasoning', 'analytical-puzzles', '3-Variable Mapping (Person-City-Color)', 'flow', ['Lock Base Column', 'Attach Definite Pairs', 'Place Negative Clues', 'Fill Remainder'], ['Persons A-F', 'Cities', 'Cross out ≠', '1-to-1 check'], 'Put negative clues ("not Red") in a small side column so you never forget'),

  // 10. clocks-calendars-cubes
  mk('ccc-1', 'reasoning', 'clocks-calendars-cubes', 'Clock Angle Formula', 'cycle', ['Hour Hand: 0.5°/min', 'Min Hand: 6°/min', 'Relative: 5.5°/min', 'θ = |30H − 5.5M|'], ['30°/hr', '360°/hr', 'Net speed', 'Reflex = 360°−θ'], 'If θ > 180°, subtract from 360° for the smaller interior angle'),
  mk('ccc-2', 'reasoning', 'clocks-calendars-cubes', 'Clock Mirror & Water Image', 'compare', ['Mirror Image Time', 'Water Image Time'], ['11:60 − Time (or 23:60)', '18:30 − Time (or 17:90)'], '0° overlap happens 11 times in 12h (22 in 24h); 90° happens 22 in 12h'),
  mk('ccc-3', 'reasoning', 'clocks-calendars-cubes', 'Calendar Odd Days (100/200/300/400)', 'bars', ['100 yrs = 5', '200 yrs = 3', '300 yrs = 1', '400 yrs = 0'], ['Fri', 'Wed', 'Mon', 'Sun'], 'Century last day can ONLY be Sun, Mon, Wed, or Fri (Never Tue/Thu/Sat)'),
  mk('ccc-4', 'reasoning', 'clocks-calendars-cubes', 'Painted Cube Cuts (n×n×n)', 'ladder', ['3-Face Painted (Corners): Always 8', '2-Face Painted (Edges): 12(n − 2)', '1-Face Painted (Faces): 6(n − 2)²', '0-Face Painted (Core): (n − 2)³'], ['Constant 8', '12 edges', '6 faces', 'Inner core'], 'Sum check: 8 + 12(n−2) + 6(n−2)² + (n−2)³ = n³'),
  mk('ccc-5', 'reasoning', 'clocks-calendars-cubes', 'Standard vs Open Dice Unfolding', 'compare', ['Standard Dice (Sum=7)', 'Open Dice Opposite'], ['1↔6, 2↔5, 3↔4', 'Alternate squares in a line'], 'Opposite faces NEVER touch or share an edge in any folded view'),

  // 11. critical-reasoning
  mk('cr-1', 'reasoning', 'critical-reasoning', 'Assumption Negation Test', 'flow', ['Read Premise', 'Negate Option', 'Does Concl. Break?', 'YES = Valid Assumption'], ['Fact', 'Add "NOT"', 'Test impact', 'Implicit link'], 'An assumption is an unstated bridge—if negating it kills the argument, it is valid'),
  mk('cr-2', 'reasoning', 'critical-reasoning', 'Inference vs Assumption', 'compare', ['Assumption (Before)', 'Inference (After)'], ['Author took for granted', 'Logically deduced from text'], 'Never bring outside world knowledge into an Inference question'),
  mk('cr-3', 'reasoning', 'critical-reasoning', 'Strengthen vs Weaken', 'compare', ['Strengthen (+)', 'Weaken (−)'], ['Supports link / removes alt', 'Breaks link / gives alt cause'], 'To weaken a causal claim ("X caused Y"), show Y happened without X'),
  mk('cr-4', 'reasoning', 'critical-reasoning', 'Extreme Word Trap Filter', 'bars', ['Always / Never', 'Only / Solely', 'All / None', '100% Certain'], ['Trap!', 'Trap!', 'Trap!', 'Reject'], 'Options with "only, always, never, all" are almost always invalid inferences'),
  mk('cr-5', 'reasoning', 'critical-reasoning', 'Cause vs Effect & Common Cause', 'cycle', ['A → B (A is Cause)', 'B → A (B is Cause)', 'C → A & C → B', 'Coincidence'], ['Direct', 'Reverse', 'Common 3rd factor', 'Independent'], 'Two correlated trends often share a hidden 3rd common cause'),

  // 12. course-of-action
  mk('coa-1', 'reasoning', 'course-of-action', '3-Filter Course of Action', 'flow', ['Problem Stated', 'Practical & Legal?', 'Reduces Problem?', 'Valid Action'], ['Root issue', 'Feasible', 'Proportional', 'No new harm'], 'A valid course of action must be practical, proportional, and solve/mitigate the issue'),
  mk('coa-2', 'reasoning', 'course-of-action', 'Harsh / Extreme Action Trap', 'compare', ['Balanced Action (Valid)', 'Extreme Action (Invalid)'], ['Investigate / Regulate / Educate', 'Ban overnight / Punish all'], 'Shutting down an entire industry for one flaw is an extreme/invalid action'),
  mk('coa-3', 'reasoning', 'course-of-action', 'Strong vs Weak Argument', 'compare', ['Strong Argument', 'Weak Argument'], ['Direct, factual, practical', 'Vague, emotional, "everyone does it"'], 'Skip "nobody else does it" or superficial analogies—pick substantive impact'),
  mk('coa-4', 'reasoning', 'course-of-action', 'Short-Term Relief vs Long-Term Fix', 'bars', ['Immediate Relief', 'Root-Cause Fix', 'Prevention', 'Monitoring'], ['Valid', 'Valid', 'Valid', 'Valid'], 'Both immediate relief and long-term root-cause fixes can be valid together'),
  mk('coa-5', 'reasoning', 'course-of-action', 'Out-of-Scope Action', 'venn', ['Problem Scope', 'Proposed Action', 'Outside Scope'], ['Given facts', 'Must touch', 'Irrelevant!'], 'An action solving a different problem than the one stated does NOT follow'),

  // 13. data-sufficiency
  mk('ds-1', 'reasoning', 'data-sufficiency', 'Strict 3-Step DS Protocol', 'flow', ['1. Check (I) Alone', '2. Forget (I), Check (II)', '3. Combine (I)+(II)', '1 Unique Answer?'], ['Hide II', 'Hide I', 'Only if both fail', 'Yes = Sufficient'], 'NEVER let Statement I memory leak into your Statement II check'),
  mk('ds-2', 'reasoning', 'data-sufficiency', 'Unique Value vs Multiple Values', 'compare', ['Unique Answer (Sufficient)', '2+ Possibilities (Insufficient)'], ['x = 5 only', 'x² = 25 ⇒ +5 or −5'], 'If a yes/no DS gives "Yes" sometimes and "No" sometimes, it is INSUFFICIENT'),
  mk('ds-3', 'reasoning', 'data-sufficiency', 'Option Mapping (A/B/C/D/E)', 'ladder', ['A: I alone sufficient', 'B: II alone sufficient', 'C: Both I + II together', 'D: Either I alone OR II alone', 'E: Neither sufficient'], ['1 only', '2 only', 'Combined', 'Independent', 'Cannot find'], 'Always double-check whether your exam swaps D and E'),
  mk('ds-4', 'reasoning', 'data-sufficiency', 'Relative vs Absolute Trap', 'compare', ['Ratio / % Only', 'Needs Absolute Value'], ['Can find %, NOT ₹', 'Need 1 real number'], 'To find an exact amount (₹, age, km), percentages/ratios alone are insufficient'),
  mk('ds-5', 'reasoning', 'data-sufficiency', 'Don’t Solve Fully — Check Solvability', 'flow', ['Count Unknowns', 'Count Independent Eqs', 'Check Sign / Constraints', 'Stop Early!'], ['e.g., 2 vars', 'Need 2 eqs', 'x > 0?', 'Save 30s'], 'In DS you never need the final number—only whether a unique number exists'),

  // 14. non-verbal
  mk('nv-1', 'reasoning', 'non-verbal', 'Mirror (L↔R) vs Water (T↔B)', 'compare', ['Vertical Mirror: b ↔ d', 'Horizontal Water: b ↔ p'], ['Swaps Left & Right', 'Swaps Top & Bottom'], 'Mirror preserves Top/Bottom; Water preserves Left/Right'),
  mk('nv-2', 'reasoning', 'non-verbal', 'Paper Folding Symmetry', 'grid', ['Fold 1 (Vertical)', 'Fold 2 (Horizontal)', 'Punch 1 Hole', 'Unfold ⇒ 4 Holes'], ['2 layers', '4 layers', 'Mirror each fold', 'Symmetric'], 'Unfold one crease at a time in reverse order, mirroring every cut'),
  mk('nv-3', 'reasoning', 'non-verbal', 'Figure Rotation (45° / 90°)', 'cycle', ['Step 1: 0°', 'Step 2: +45° CW', 'Step 3: +90° CW', 'Step 4: +135° CW'], ['Track 1 corner', 'Watch shading', 'Count steps', 'Predict next'], 'Track just ONE asymmetric element (dot/arrow) to eliminate 3 options fast'),
  mk('nv-4', 'reasoning', 'non-verbal', 'Embedded Figure Detection', 'flow', ['Spot Key Angle', 'Check Orientation', 'Verify Proportions', 'Confirm Match'], ['90° / 45°', 'No rotation?', 'Line lengths', 'Exact fit'], 'Check whether rotation is allowed or forbidden in the question prompt'),
  mk('nv-5', 'reasoning', 'non-verbal', 'Triangle & Square Counting', 'bars', ['Base Split (n): n(n+1)/2', 'Horizontal Cuts (k): × k', 'n×n Grid Squares: Σi²', 'n×n Grid Rectangles: (n(n+1)/2)²'], ['1+2+3...', 'Multiply', '1²+2²+...', 'All incl squares'], 'A 3×3 grid has 14 squares (1+4+9) and 36 rectangles ((6)²)'),

  // =========================================================================
  // QUANTITATIVE APTITUDE (14 chapters × 5 = 70 SVGs)
  // =========================================================================
  // 1. percentages
  mk('pct-1', 'quant', 'percentages', 'Fraction ↔ % Speed Ladder', 'ladder', ['1/2=50% | 1/3=33.33% | 1/4=25%', '1/5=20% | 1/6=16.67% | 1/7=14.28%', '1/8=12.5% | 1/9=11.11% | 1/11=9.09%', '3/8=37.5% | 5/8=62.5% | 5/6=83.33%'], ['Halves/Quarters', 'Sixths/Sevenths', 'Eighths/Ninths', 'Multiples'], 'Convert messy % like 37.5% to 3/8 immediately to cancel denominators'),
  mk('pct-2', 'quant', 'percentages', 'Successive % Change Formula', 'flow', ['Start: 100', '+a%', '+b%', 'Net = a + b + ab/100'], ['Base', 'Step 1', 'Step 2', 'Combined'], '+x% then −x% ALWAYS gives a net loss of (x/10)² %'),
  mk('pct-3', 'quant', 'percentages', 'AB = Constant (Price × Qty)', 'compare', ['Price +1/n (+25% = +1/4)', 'Qty −1/(n+1) (−20% = −1/5)'], ['Numerator 1', 'Denominator +1'], 'If Price rises by 1/4 (25%), reduce consumption by 1/5 (20%) to keep spend flat'),
  mk('pct-4', 'quant', 'percentages', 'Venn % Overlap (Pass / Fail)', 'venn', ['Passed A (70%)', 'Both (55%)', 'Passed B (65%)'], ['Only A = 15%', 'A∪B = 80%', 'Only B = 10%'], 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)  ⇒  Failed both = 100% − 80% = 20%'),
  mk('pct-5', 'quant', 'percentages', 'Election Valid Votes Funnel', 'flow', ['Total Voters (100%)', 'Cast Votes (−Abs)', 'Valid Votes (−Inv)', 'Winner − Loser'], ['Roll', 'Turnout', 'Valid base', 'Margin %'], 'Always check whether Winner % is of Total Roll or of Valid Votes'),

  // 2. profit-loss
  mk('pl-1', 'quant', 'profit-loss', 'CP — SP — MP Golden Chain', 'timeline', ['Cost Price (CP)', 'Markup (+m%)', 'Marked Price (MP)', 'Discount (−d%)', 'Selling Price (SP)'], ['Base for P/L%', 'Tag up', 'Base for D%', 'Tag down', 'Net P/L'], 'Profit/Loss is ALWAYS on CP; Discount is ALWAYS on MP'),
  mk('pl-2', 'quant', 'profit-loss', 'Direct CP / MP Ratio Formula', 'compare', ['CP = 100 − Discount%', 'MP = 100 + Profit%'], ['e.g. 100−20 = 80', 'e.g. 100+25 = 125'], 'CP / MP = (100 − D%) / (100 + P%) solves markup-discount problems in 5s'),
  mk('pl-3', 'quant', 'profit-loss', 'Dishonest Dealer (False Weight)', 'bars', ['Paid for: True Weight (1000g)', 'Gave: False Weight (800g)', 'Gain = 200g on 800g', 'Profit = 200/800 = 25%'], ['Customer pays', 'Actual cost', 'Error', 'On false wt!'], 'Profit % = (Error / True − Error) × 100 — divide by what actually left the shop'),
  mk('pl-4', 'quant', 'profit-loss', 'Same SP, Equal +x% and −x%', 'compare', ['Item 1: +x% Profit', 'Item 2: −x% Loss'], ['Higher CP', 'Lower CP'], 'When SP is equal and % is x, ALWAYS Net Loss = (x/10)² %'),
  mk('pl-5', 'quant', 'profit-loss', 'Successive Discounts', 'flow', ['MP = 100', '−d₁%', '−d₂%', 'Single D = d₁ + d₂ − d₁d₂/100'], ['Tag', '1st cut', '2nd cut', 'Net %'], 'Two 20% discounts = 36% total discount (NOT 40%)'),

  // 3. ratio-mixtures
  mk('rat-1', 'quant', 'ratio-mixtures', 'Bridging Ratios (A:B and B:C)', 'grid', ['A : B = 2 : 3', 'B : C = 4 : 5', 'Multiply 3×4=12', 'A:B:C = 8:12:15'], ['Scale ×4', 'Scale ×3', 'Common B', 'Unified'], 'Make the common term B equal using LCM, or use the N-zig-zag multiply'),
  mk('rat-2', 'quant', 'ratio-mixtures', 'Alligation Cross Diagram', 'grid', ['Cheaper (C)', 'Mean (M)', 'Dearer (D)', 'Ratio = (D−M) : (M−C)'], ['Left top', 'Center', 'Right top', 'Cross diff'], 'The bottom ratio ALWAYS corresponds to the denominators of the top rates'),
  mk('rat-3', 'quant', 'ratio-mixtures', 'Repeated Replacement Formula', 'flow', ['Initial Milk = V', 'Remove x, Add Water', 'Repeat n times', 'Milk = V(1 − x/V)ⁿ'], ['Pure', 'Step 1', 'n cycles', 'Remaining'], 'Only the remaining original liquid shrinks by (1 − x/V)ⁿ each cycle'),
  mk('rat-4', 'quant', 'ratio-mixtures', 'Income − Expenditure = Savings', 'compare', ['Same Saving (Cross-Mult)', 'Ratio Gap Equalizer'], ['a₁:b₁ & a₂:b₂', 'Make diff equal'], 'If savings are equal, make (Income − Exp) gap identical in both ratios'),
  mk('rat-5', 'quant', 'ratio-mixtures', 'Partner Investment × Time = Profit', 'bars', ['Partner A: C₁ × T₁', 'Partner B: C₂ × T₂', 'Partner C: C₃ × T₃', 'Profit Share = Ratio of C×T'], ['Capital×Months', 'Capital×Months', 'Capital×Months', 'Split'], 'Active partner salary is deducted from total profit BEFORE splitting by C×T'),

  // 4. time-work
  mk('tw-1', 'quant', 'time-work', 'LCM Chocolate Unit Method', 'bars', ['Total Work = LCM(10, 15) = 30', 'A (10d) ⇒ 3 units/day', 'B (15d) ⇒ 2 units/day', 'A+B ⇒ 30 ÷ 5 = 6 days'], ['Assume units', 'Efficiency A', 'Efficiency B', 'Total ÷ Sum'], 'Never use 1/x fractions—assume Total Work = LCM of days'),
  mk('tw-2', 'quant', 'time-work', 'Pipes & Cisterns (Negative Work)', 'compare', ['Inlet Pipe (+ve)', 'Outlet Leak (−ve)'], ['Fills +4 u/hr', 'Empties −3 u/hr'], 'Net rate = (+4) + (−3) = +1 u/hr; alternate-hour problems need careful last-hour check'),
  mk('tw-3', 'quant', 'time-work', 'MDH Chain Rule', 'flow', ['M₁ × D₁ × H₁ / W₁', '=', 'M₂ × D₂ × H₂ / W₂', 'Solve Missing Var'], ['Group 1', 'Constant', 'Group 2', 'Work below'], 'Work (W) or Wages always goes in the DENOMINATOR'),
  mk('tw-4', 'quant', 'time-work', 'Leaving Before Completion', 'timeline', ['A+B together', 'B leaves k days early', 'Add B’s k-day work', 'Divide by (A+B)'], ['Start', 'Trick!', 'Pretend B stayed', 'Instant days'], 'If B leaves k days before end, add k×B’s work to Total and divide by (A+B)'),
  mk('tw-5', 'quant', 'time-work', 'Wages Split by Work Done', 'compare', ['Same Days Worked', 'Different Days Worked'], ['Split by Efficiency', 'Split by (Eff × Days)'], 'Wages are ALWAYS proportional to actual units of work completed'),

  // 5. tsd-boats-trains
  mk('tsd-1', 'quant', 'tsd-boats-trains', 'Relative Speed (Opposite vs Same)', 'compare', ['Opposite (→ ←): v₁ + v₂', 'Same Dir (→ →): |v₁ − v₂|'], ['Faster approach', 'Slower catch-up'], 'Convert km/h to m/s with × 5/18  |  m/s to km/h with × 18/5'),
  mk('tsd-2', 'quant', 'tsd-boats-trains', 'Train Crossing Pole vs Platform', 'bars', ['Pole / Man: Distance = L_train', 'Platform / Bridge: L_train + L_plat', '2 Trains: L₁ + L₂'], ['Point object', 'Extended', 'Both lengths'], 'A train crossing a sitting man in another train uses ONLY its own length'),
  mk('tsd-3', 'quant', 'tsd-boats-trains', 'Boats & Streams 4-Formula Grid', 'grid', ['Downstream (D) = b + s', 'Upstream (U) = b − s', 'Still Boat (b) = (D + U)/2', 'Stream (s) = (D − U)/2'], ['With current', 'Against current', 'Average', 'Half diff'], 'Upstream speed is ALWAYS slower; never average speeds directly for round trips'),
  mk('tsd-4', 'quant', 'tsd-boats-trains', 'Average Speed (Equal Distance)', 'flow', ['Go at u km/h', 'Return at v km/h', 'Harmonic Mean', 'Avg = 2uv / (u + v)'], ['Distance d', 'Same d', 'NOT (u+v)/2!', 'Exact avg'], 'For 3 equal legs (u, v, w): Avg = 3uvw / (uv + vw + wu)'),
  mk('tsd-5', 'quant', 'tsd-boats-trains', 'Circular Track First Meeting', 'cycle', ['Same Dir: Track / |v₁−v₂|', 'Opp Dir: Track / (v₁+v₂)', 'At Start: LCM(t₁, t₂)', 'Distinct Pts: |v₁±v₂| reduced'], ['1st meet', '1st meet', 'All at start', 'Ratio sum/diff'], 'Reduce speed ratio a:b to simplest form: |a−b| points (same) or a+b (opp)'),

  // 6. si-ci
  mk('sici-1', 'quant', 'si-ci', 'SI vs CI Growth Curve', 'compare', ['Simple Interest (Linear)', 'Compound Interest (Exponential)'], ['Same ₹ each year', 'Interest on interest'], 'For Year 1 (annual compounding), SI and CI are IDENTICAL'),
  mk('sici-2', 'quant', 'si-ci', '2-Year & 3-Year (CI − SI) Formula', 'ladder', ['2-Yr Diff = P(R/100)²', '3-Yr Diff = P(R/100)² × (3 + R/100)', '2-Yr CI % = 2R + R²/100'], ['Quick 2-yr', 'Quick 3-yr', 'Effective %'], 'At R=10%: 2-yr CI=21%, Diff=1% of P  |  3-yr CI=33.1%, Diff=3.1% of P'),
  mk('sici-3', 'quant', 'si-ci', 'Half-Yearly & Quarterly Compounding', 'grid', ['Annual: R%, T yrs', 'Half-Yearly: (R/2)%, 2T', 'Quarterly: (R/4)%, 4T', '8-Monthly: (2R/3)%, 1.5T'], ['1×/yr', '2×/yr', '4×/yr', '1.5×/yr'], 'Divide rate by k and multiply time periods by k'),
  mk('sici-4', 'quant', 'si-ci', 'Tree / Ratio Method for CI', 'flow', ['R = 10% = 1/10', 'Principal = 10ⁿ', 'Year 1: 10→11', '3 Yrs: 1000 → 1331'], ['Fraction', 'Base', 'Scale', 'CI = 331'], 'Ratio method (10:11)ⁿ avoids messy decimals on 3-year or 4-year CI'),
  mk('sici-5', 'quant', 'si-ci', 'Money Doubling Rule (SI vs CI)', 'compare', ['SI: (n−1) × 100 = R × T', 'CI: Doubles in T ⇒ 2ᵏ in kT'], ['Linear', 'Geometric'], 'If CI doubles in 5 yrs, it becomes 4× in 10 yrs and 8× in 15 yrs'),

  // 7. averages-ages
  mk('avg-1', 'quant', 'averages-ages', 'Deviation Method (Assumed Mean)', 'bars', ['Assume Mean = M', 'Sum Deviations (xᵢ − M)', 'Net Avg = M + (Σdev / N)', 'Zero-sum balance'], ['Pick center', '+ and −', 'Divide by N', 'Fast mental'], 'Never sum large 3-digit numbers—pick a clean middle number and sum small gaps'),
  mk('avg-2', 'quant', 'averages-ages', 'New Member Joins / Replaced', 'compare', ['Joins (Avg +d)', 'Replaced (Avg +d)'], ['New = OldAvg + N_new × d', 'New = Out + N × d'], 'Replacement keeps N constant; joining increases N by 1'),
  mk('avg-3', 'quant', 'averages-ages', 'Consecutive Numbers Shortcut', 'timeline', ['1st', '2nd', 'MIDDLE = AVG', '4th', '5th'], ['a−2', 'a−1', 'a', 'a+1', 'a+2'], 'For any AP (consecutive even/odd/multiples), Average = (First + Last) / 2'),
  mk('avg-4', 'quant', 'averages-ages', 'Age Gap Constant Invariant', 'compare', ['10 Yrs Ago: A−B = 12', '10 Yrs Later: A−B = 12'], ['Difference never changes!', 'Scale ratios to match gap'], 'Equalize the ratio difference (A−B) across past, present, and future'),
  mk('avg-5', 'quant', 'averages-ages', 'Batting / Bowling Average', 'flow', ['Runs / Innings', 'New Inning Score', 'Avg Rises by Δ', 'Score = OldAvg + N_new × Δ'], ['Bat avg', 'Match', 'Shift', 'Check bowler!'], 'For Bowling Average (Runs/Wicket), LOWER average is better!'),

  // 8. number-system
  mk('num-1', 'quant', 'number-system', 'Unit Digit Cyclicity Buckets', 'cycle', ['0, 1, 5, 6 → Always Same (1)', '4, 9 → Odd/Even (2)', '2, 3, 7, 8 → Power mod 4 (4)'], ['Cycle 1', 'Cycle 2', 'Cycle 4'], 'If power % 4 == 0, use power = 4 (e.g., 2⁴ = 6, 3⁴ = 1, 7⁴ = 1, 8⁴ = 6)'),
  mk('num-2', 'quant', 'number-system', 'Divisibility Rules (7, 8, 9, 11)', 'grid', ['8: Last 3 digits', '9: Digit sum ÷ 9', '11: |OddPos − EvenPos| = 0/11k', '72 = 8 × 9 (Coprime)'], ['2³', 'Digital root', 'Alt sum', 'Composite split'], 'Split composite divisors (72, 88, 99) into COPRIME factors (8×9, 8×11, 9×11)'),
  mk('num-3', 'quant', 'number-system', 'Trailing Zeroes (Powers of 5)', 'flow', ['n! Trailing Zeroes', '⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋', '100! = 20 + 4 = 24', 'Stop when < 5'], ['Count 2×5', '5 is limiting', 'Sum quotients', '24 zeroes'], 'There are always more 2s than 5s in n!, so only count powers of 5'),
  mk('num-4', 'quant', 'number-system', 'HCF × LCM = First × Second', 'compare', ['HCF = G (Divides both)', 'LCM = G × a × b (a,b coprime)'], ['Highest factor', 'Smallest multiple'], 'Number pair = (Ga, Gb) where gcd(a, b) = 1; Sum = G(a+b)'),
  mk('num-5', 'quant', 'number-system', 'Factors Count & Sum', 'ladder', ['N = pᵃ · qᵇ · rᶜ', 'Total Factors = (a+1)(b+1)(c+1)', 'Odd Factors: Ignore 2ᵃ', 'Perfect Square: Even powers'], ['Prime factorize', 'Add 1 & mult', 'Only odd primes', 'Odd # factors'], 'ONLY perfect squares have an ODD total number of factors'),

  // 9. algebra
  mk('alg-1', 'quant', 'algebra', 'Reciprocal Ladder (x + 1/x = k)', 'ladder', ['x + 1/x = k', 'x² + 1/x² = k² − 2', 'x³ + 1/x³ = k³ − 3k', 'x − 1/x = √(k² − 4)'], ['Given', 'Square − 2', 'Cube − 3k', 'Sign flip'], 'If x − 1/x = k, then x² + 1/x² = k² + 2 and x³ − 1/x³ = k³ + 3k'),
  mk('alg-2', 'quant', 'algebra', 'Quadratic Roots & Discriminant', 'compare', ['Sum α + β = −b/a', 'Product αβ = c/a'], ['Axis −b/2a', 'D = b² − 4ac'], 'D > 0 (2 real roots), D = 0 (equal roots), D < 0 (imaginary roots)'),
  mk('alg-3', 'quant', 'algebra', 'Cubic Zero-Sum Identity', 'flow', ['If a + b + c = 0', 'Then', 'a³ + b³ + c³', '= 3abc'], ['Check sum!', 'Instant shortcut', 'Zero-expansion', 'Saves 60s'], 'a³+b³+c³−3abc = (a+b+c)[(a−b)²+(b−c)²+(c−a)²]/2'),
  mk('alg-4', 'quant', 'algebra', 'Linear Equations Solution Count', 'grid', ['a₁/a₂ ≠ b₁/b₂ : Unique (1)', 'a₁/a₂ = b₁/b₂ ≠ c₁/c₂ : Parallel (0)', 'a₁/a₂ = b₁/b₂ = c₁/c₂ : Coincident (∞)'], ['Intersecting', 'No solution', 'Infinite'], 'Parallel lines have equal slopes and different intercepts ⇒ zero solutions'),
  mk('alg-5', 'quant', 'algebra', 'Symmetry Value-Putting Trick', 'flow', ['Check Condition', 'Pick Simple Values', 'Avoid 0/0 Division', 'Test Options'], ['e.g. a=b=c=1', 'Or x=1, y=0', 'Safe check', 'Eliminate'], 'If an algebraic identity holds for all x, y, test x=1, y=1 to eliminate 3 options'),

  // 10. geometry
  mk('geo-1', 'quant', 'geometry', '4 Triangle Centers', 'grid', ['Centroid (G): Medians (2:1)', 'Incenter (I): Angle Bisectors (90+A/2)', 'Circumcenter (O): Perp Bisectors (2A)', 'Orthocenter (H): Altitudes (180−A)'], ['Equal areas', 'Incircle center', 'Circumcircle', 'Right angle at vertex'], 'In an equilateral triangle, G, I, O, and H are the EXACT SAME point'),
  mk('geo-2', 'quant', 'geometry', 'Circle Angle & Tangent Theorems', 'cycle', ['Center Angle = 2 × Circumference', 'Angle in Semicircle = 90°', 'Tangent ⊥ Radius at Contact', 'Alternate Segment Theorem'], ['2θ vs θ', 'Thales', '90° right', 'Chord-tangent'], 'Two tangents from an external point P have equal length: PA = PB'),
  mk('geo-3', 'quant', 'geometry', 'Chord Intersection & Secants', 'compare', ['Internal Chords: PA·PB = PC·PD', 'External Secants: PA·PB = PT²'], ['Inside circle', 'Outside tangent'], 'For external secants, ALWAYS measure from external point P to both cuts'),
  mk('geo-4', 'quant', 'geometry', 'Similarity (AAA) vs Congruence', 'bars', ['Side Ratio = k', 'Perimeter Ratio = k', 'Area Ratio = k²', 'Volume Ratio = k³'], ['1D linear', '1D linear', '2D area', '3D solid'], 'Midpoint theorem: Line joining midpoints of 2 sides = ½ Base & ∥ Base'),
  mk('geo-5', 'quant', 'geometry', 'Regular Polygon Angles & Diagonals', 'ladder', ['Exterior Angle = 360° / n', 'Interior Angle = 180° − Ext', 'Sum of Interior = (n − 2) × 180°', 'Diagonals = n(n − 3) / 2'], ['Always sums 360°', 'Linear pair', 'Triangle split', 'nC2 − n'], 'Sum of ALL exterior angles of ANY convex polygon is always 360°'),

  // 11. mensuration
  mk('men-1', 'quant', 'mensuration', '2D Area Formulas Quick Grid', 'grid', ['Equilateral Δ: (√3/4)a²', 'Rhombus: ½ × d₁ × d₂', 'Trapezium: ½(a + b) × h', 'Sector: (θ/360) × πr²'], ['h = (√3/2)a', 'd₁ ⊥ d₂', 'Parallel sides', 'Arc = (θ/360)2πr'], 'For given perimeter, Circle has the MAXIMUM area among all 2D shapes'),
  mk('men-2', 'quant', 'mensuration', 'Cylinder — Cone — Sphere (3:1:2)', 'bars', ['Cylinder: πr²h', 'Cone: ⅓ πr²h', 'Hemisphere: ⅔ πr³', 'Sphere: ⁴⁄₃ πr³'], ['3 parts', '1 part (same r,h)', '2 parts (h=r)', '4 parts'], 'Same radius r and height h=r: Cone : Hemisphere : Cylinder = 1 : 2 : 3'),
  mk('men-3', 'quant', 'mensuration', 'Melting & Recasting Invariant', 'flow', ['Solid A (Sphere)', 'Melt & Pour', 'Solid B (n Cones)', 'Total Volume Constant'], ['V₁', 'No loss', 'n × V₂', 'n = V₁ / V₂'], 'Surface area changes on melting, but TOTAL VOLUME stays 100% constant'),
  mk('men-4', 'quant', 'mensuration', 'Cuboid & Cube Diagonal', 'compare', ['Cuboid Diagonal = √(l²+b²+h²)', 'Cube Diagonal = a√3'], ['3D Pythagoras', 'TSA = 6a²'], 'Longest rod inside a room = √(l² + b² + h²)'),
  mk('men-5', 'quant', 'mensuration', 'Hollow Cylinder & Path Around', 'venn', ['Outer R', 'Ring Area = π(R² − r²)', 'Inner r'], ['Outer', 'π(R+r)(R−r)', 'Hollow'], 'Outer path of width w around l×b rectangle: Area = 2w(l + b + 2w)'),

  // 12. pc-probability
  mk('pcp-1', 'quant', 'pc-probability', 'nPr (Arrange) vs nCr (Select)', 'compare', ['nPr = n! / (n−r)! (Order Matters)', 'nCr = n! / [r!(n−r)!] (Team)'], ['AB ≠ BA', 'AB = BA'], 'Always SELECT first (nCr), then ARRANGE (r!) if order matters'),
  mk('pcp-2', 'quant', 'pc-probability', 'Circular & Identical Letters', 'grid', ['Circular (n): (n−1)!', 'Necklace / Garland: (n−1)! / 2', 'MISSISSIPPI: n! / (p! q! r!)', 'Together: Tie as 1 Block!'], ['Fix 1 seat', 'Flip same', 'Divide repeats', 'Multiply block!'], 'For "never together", use Gap Method: place others first, then put items in gaps'),
  mk('pcp-3', 'quant', 'pc-probability', 'Probability Complement Rule', 'flow', ['Target: "At least 1"', 'Flip to Opposite', 'Compute P(None)', '1 − P(None)'], ['Hard directly', 'Easy!', 'Multiply', 'Instant answer'], '"At least one head in 4 tosses" = 1 − P(all 4 tails) = 1 − 1/16 = 15/16'),
  mk('pcp-4', 'quant', 'pc-probability', '2 Dice Sum Triangle (36 Outcomes)', 'ladder', ['Sum 2 or 12: 1 way each', 'Sum 3 or 11: 2 ways each', 'Sum 4 or 10: 3 ways each', 'Sum 7 (Peak): 6 ways (1/6)'], ['1/36', '2/36', '3/36', '6/36'], 'Ways to get Sum S on 2 dice: (S−1) for S ≤ 7, and (13−S) for S > 7'),
  mk('pcp-5', 'quant', 'pc-probability', '52-Card Deck Structure', 'grid', ['4 Suits × 13 Cards', '26 Red (♥ ♦) | 26 Black (♠ ♣)', '12 Face Cards (J, Q, K × 4)', '4 Aces (NOT Face Cards!)'], ['52 total', '50/50 split', '3 per suit', 'Honor = 16'], 'Face cards = 12 (J, Q, K); Aces are NOT face cards'),

  // 13. progressions-logs-sets
  mk('pls-1', 'quant', 'progressions-logs-sets', 'AP vs GP Master Comparison', 'compare', ['AP: a + (n−1)d | Sₙ = (n/2)(a+l)', 'GP: a·rⁿ⁻¹ | S∞ = a/(1−r)'], ['Common diff d', 'Common ratio r'], 'AM ≥ GM: (a + b)/2 ≥ √(ab) for any positive numbers a, b'),
  mk('pls-2', 'quant', 'progressions-logs-sets', 'Logarithm 4 Core Laws', 'ladder', ['log(ab) = log a + log b', 'log(a/b) = log a − log b', 'log(aᵏ) = k · log a', 'log_b(a) = log a / log b (Base Change)'], ['Product→Sum', 'Quotient→Diff', 'Power drops', 'Universal'], 'log(1) = 0 in every valid base; log_a(a) = 1'),
  mk('pls-3', 'quant', 'progressions-logs-sets', '3-Set Venn Diagram Formula', 'venn', ['Set A', 'A ∩ B ∩ C', 'Set B + C'], ['n(A)', 'Triple overlap', 'n(A∪B∪C)'], 'n(A∪B∪C) = Σn(A) − Σn(A∩B) + n(A∩B∩C)'),
  mk('pls-4', 'quant', 'progressions-logs-sets', 'Sum of n, n², n³', 'bars', ['Σn = n(n+1)/2', 'Σn² = n(n+1)(2n+1)/6', 'Σn³ = [n(n+1)/2]²', 'Odd Sum (1st n) = n²'], ['Linear', 'Squares', 'Cubes = (Σn)²', '1+3+5 = 3²'], 'Sum of first n even numbers = n(n + 1)'),
  mk('pls-5', 'quant', 'progressions-logs-sets', 'Set Subsets & Power Set', 'flow', ['n Elements in Set', 'Each In or Out (2 choices)', 'Total Subsets = 2ⁿ', 'Proper Subsets = 2ⁿ − 1'], ['{a,b,c}', '2×2×2', 'Includes ∅', 'Excludes self'], 'Every set has 2ⁿ subsets; non-empty proper subsets = 2ⁿ − 2'),

  // 14. data-interpretation
  mk('di-1', 'quant', 'data-interpretation', 'Pie Chart Degree ↔ Percent', 'cycle', ['100% = 360°', '1% = 3.6°', '10% = 36°', '25% = 90°'], ['Full circle', 'Convert ×3.6', 'Quick anchor', 'Right angle'], 'To compare two Pie sectors, compare their % or degrees directly without converting to ₹'),
  mk('di-2', 'quant', 'data-interpretation', '% More vs % Change', 'compare', ['% Change = (New − Old)/Old × 100', 'A is what % MORE than B: (A−B)/B'], ['Denominator = Old', 'Denominator = "than B"'], 'The word right after "of" or "than" ALWAYS goes in the denominator'),
  mk('di-3', 'quant', 'data-interpretation', 'Approximation & Fraction Bounds', 'flow', ['Round to 2 Sig Digits', '318 / 794 ≈ 320 / 800', 'Simplify = 2/5 = 40%', 'Check Option Gap'], ['Keep 2 digits', 'Clean ratio', 'Mental %', 'Pick closest'], 'Only approximate aggressively when answer options are >2% apart'),
  mk('di-4', 'quant', 'data-interpretation', 'Missing Table & Caselet Grid', 'grid', ['Rows: Years / Depts', 'Cols: Male / Female / Total', 'Fill Given Totals', 'Subtract Remaining'], ['Structure', 'Split', 'Anchor', 'Cross-check'], 'Always draw a clean row-column table before solving a text Caselet'),
  mk('di-5', 'quant', 'data-interpretation', 'CAGR & Cumulative Growth', 'bars', ['Year 1: 100', 'Year 2: 120 (+20%)', 'Year 3: 150 (+25%)', 'Net Growth = +50% (NOT 45%)'], ['Base', 'Step 1', 'Step 2', '(150−100)/100'], 'Watch out for "Income vs Expenditure" Profit% = (Inc − Exp)/Exp × 100'),

  // =========================================================================
  // ENGLISH (10 chapters × 3 = 30 SVGs)
  // =========================================================================
  mk('eng-rc-1', 'english', 'reading-comprehension', 'RC 3-Pass Funnel', 'flow', ['1. Read Qs Stems', '2. Skim 1st/Last Lines', '3. Map Para Roles', '4. Eliminate Extremes'], ['Keywords', 'Main idea', 'Tone shift', 'Exact scope'], 'Never assume outside facts—the right answer must be anchored in the passage'),
  mk('eng-rc-2', 'english', 'reading-comprehension', 'Author Tone Spectrum', 'timeline', ['Critical / Satirical', 'Cautious / Skeptical', 'Neutral / Analytical', 'Laudatory / Optimistic'], ['Negative', 'Balanced doubt', 'Factual', 'Positive'], 'Check adjectives and transition words ("however, albeit, regrettably") for tone'),
  mk('eng-rc-3', 'english', 'reading-comprehension', '4 Classic Wrong-Option Traps', 'grid', ['Too Extreme (Always/Only)', 'Out of Scope (New Fact)', 'Reversed Cause-Effect', 'True but Irrelevant'], ['Reject', 'Reject', 'Reject', 'Reject'], 'An option that is factually true in real life can still be WRONG for the passage'),

  mk('eng-pj-1', 'english', 'para-jumbles', 'Opener → Mandatory Pair → Closer', 'flow', ['Independent Opener', 'Noun → Pronoun Pair', 'Cause → Effect Link', 'Concluding Closer'], ['Full noun', 'He/It/They', 'Therefore', 'Summary'], 'An opening sentence almost NEVER starts with "However, But, It, They, Thus"'),
  mk('eng-pj-2', 'english', 'para-jumbles', 'Acronym & Time Anchor Rules', 'compare', ['Full Name → Acronym', 'Past → Present → Future'], ['"World Bank" → "WB"', '1995 → 2010 → Today'], 'Definite article "the" ("the policy") usually follows indefinite "a" ("a policy")'),
  mk('eng-pj-3', 'english', 'para-jumbles', 'Contrast Pivot Words', 'ladder', ['Support: Moreover, Furthermore, In addition', 'Contrast: However, Nevertheless, Conversely', 'Result: Consequently, Therefore, Thus'], ['Same side', 'Flips direction', 'Final link'], 'Use contrast pivots to split sentences into Pro vs Con halves'),

  mk('eng-oos-1', 'english', 'odd-one-summary', 'Odd-One-Out Theme Test', 'venn', ['4 Linked Sentences', 'Shared Core Subject', '1 Outlier Sentence'], ['Form 1 mini-para', 'Same scope', 'Shifts topic/tone!'], 'Try arranging 4 sentences into a coherent mini-paragraph; the leftover is Odd-One-Out'),
  mk('eng-oos-2', 'english', 'odd-one-summary', 'Precis / Summary 3-Check', 'flow', ['Captures Main Idea', 'Preserves Author Tone', 'Drops Minor Examples'], ['Core claim', 'No distortion', 'No narrow detail'], 'Reject summaries that focus only on one example or add an extreme claim'),
  mk('eng-oos-3', 'english', 'odd-one-summary', 'Para-Completion Last Line', 'timeline', ['Opening Claim', 'Supporting Evidence', 'Contrast / Nuance', '[ BLANK CLOSER ]'], ['Topic', 'Body', 'Shift', 'Must match last tone'], 'The closing line must echo the penultimate sentence’s direction and scope'),

  mk('eng-clz-1', 'english', 'cloze-test', 'Cloze 3-Filter Check', 'flow', ['1. Grammar Fit (POS)', '2. Tone Polarity (+/−)', '3. Collocation Fit'], ['Verb/Noun/Adj', 'Contrast word?', 'Natural pair'], 'Check the word AFTER the blank too—prepositions ("accused OF", "comply WITH") lock the answer'),
  mk('eng-clz-2', 'english', 'cloze-test', 'Collocation Pairs', 'compare', ['Valid Natural Pairs', 'Wrong Literal Pairs'], ['Make a decision / Take risk', 'Do a decision / Make risk'], 'Read the whole sentence smoothly in your head before committing'),
  mk('eng-clz-3', 'english', 'cloze-test', 'Connector Polarity Clues', 'grid', ['Although / Despite → Flip', 'Because / Since → Same', 'Unless / Lest → Condition', 'Not only → But also'], ['+ to −', '+ to +', 'Negative guard', 'Parallel'], 'One "although" or "yet" reverses the polarity of the entire blank'),

  mk('eng-err-1', 'english', 'error-spotting', 'Top 5 Error-Spotting Hotspots', 'ladder', ['1. Subject-Verb Agreement (Ignore prepositional phrases)', '2. Tense Sequence (Past main ⇒ Past sub)', '3. Pronoun Case & Number (Each/Every = Singular)', '4. Parallelism (Both X and Y same form)', '5. Redundancy (return back, repeat again)'], ['Check head noun', 'Check timeline', 'Check antecedent', 'Gerund=Gerund', 'Drop extra word'], '90% of prelims error-spotting questions hit one of these 5 spots'),
  mk('eng-err-2', 'english', 'error-spotting', 'Parallelism Balance Scale', 'compare', ['Faulty: likes swimming & to run', 'Parallel: likes swimming & running'], ['Mismatched', 'Matched V-ing'], 'Items joined by and/or/but/than/as must share the exact same grammatical form'),
  mk('eng-err-3', 'english', 'error-spotting', 'Dangling Modifier Fix', 'flow', ['Opening "-ing" Phrase', 'Comma', 'MUST be the Doer!', 'Fix Subject'], ['Walking in park,', ',', 'he saw a bird', 'NOT "a bird bit"'], 'Whoever is doing the opening "-ing" action must appear right after the comma'),

  mk('eng-sva-1', 'english', 'sva-tenses-modifiers', '1st Subject vs Nearest Subject', 'compare', ['Along with / As well as / Together with', 'Neither...nor / Either...or / Not only...but also'], ['Matches 1st Subject', 'Matches Nearest Subject'], '"The captain along with players IS"  |  "Neither he nor his friends ARE"'),
  mk('eng-sva-2', 'english', 'sva-tenses-modifiers', '3 Conditional Formulas', 'ladder', ['Type 1 (Real): If + V1 ⇒ will + V1', 'Type 2 (Unreal Now): If + V2 / were ⇒ would + V1', 'Type 3 (Unreal Past): If + had + V3 ⇒ would have + V3'], ['Likely', 'Imaginary', 'Regret / Past'], 'NEVER put "would" inside the "If" clause ("If I had known", NOT "If I would have")'),
  mk('eng-sva-3', 'english', 'sva-tenses-modifiers', 'A number of vs The number of', 'compare', ['A number of + Plural N', 'The number of + Plural N'], ['+ Plural Verb (are)', '+ Singular Verb (is)'], 'Same rule for "One of the + Plural Noun + Singular Verb"'),

  mk('eng-pv-1', 'english', 'prepositions-voice', 'Fixed Preposition Pairs', 'grid', ['Senior / Junior / Prefer → TO', 'Comprise = Consist OF (No "of" after comprise)', 'Discuss / Describe / Order → NO prep', 'Prevent / Abstain → FROM + V-ing'], ['Never "than"', 'Active voice', 'Direct object', 'Gerund'], 'Say "discuss the plan" (NOT "discuss about the plan")'),
  mk('eng-pv-2', 'english', 'prepositions-voice', 'Active ↔ Passive Voice Conversion', 'flow', ['Subject + Verb + Object', 'Swap Obj → Subj', 'Add "be" + V3', 'Keep Tense Same!'], ['Active', 'Flip', 'is/was/been+V3', 'No tense drift'], 'Only transitive verbs (with an object) can be converted to Passive voice'),
  mk('eng-pv-3', 'english', 'prepositions-voice', 'Direct → Indirect Speech Backshift', 'compare', ['Direct: said, "I am..."', 'Indirect: said that he was...'], ['Present → Past', 'now→then, today→that day'], 'Universal truths & habitual facts do NOT backshift tense in Indirect speech'),

  mk('eng-voc-1', 'english', 'vocabulary', 'Confusable Pairs Matrix', 'grid', ['Affect (V) vs Effect (N)', 'Elicit (Draw out) vs Illicit (Illegal)', 'Disinterested (Fair) vs Uninterested (Bored)', 'Stationary (Still) vs Stationery (Paper)'], ['Action vs Result', 'Legal vs Draw', 'Neutral vs Bored', 'a=still, e=pen'], 'Memory hook: StationEry has E for Envelopes; Affect is Action'),
  mk('eng-voc-2', 'english', 'vocabulary', 'Contextual Polarity Elimination', 'flow', ['Read Sentence Mood', 'Tag Blank (+ or −)', 'Eliminate Wrong Sign', 'Check Register'], ['Positive/Neg', 'Polarity', 'Drop 2-3 opts', 'Exact fit'], 'Even if you don’t know the exact word, polarity eliminates 2–3 wrong choices'),
  mk('eng-voc-3', 'english', 'vocabulary', 'High-Yield Legal & Academic Terms', 'compare', ['Bona fide / Mala fide', 'De facto / De jure'], ['Good faith / Bad faith', 'In fact / By law'], 'Prima facie = at first sight  |  Ultra vires = beyond legal powers'),

  mk('eng-root-1', 'english', 'roots-one-word', 'Greek & Latin Root Tree', 'grid', ['Bene (Good) / Mal (Bad)', 'Chron (Time) / Loq (Speak)', 'Omni (All) / Phil (Love)', 'Path (Feel) / Graph (Write)'], ['Benefactor/Malice', 'Chronology/Eloquent', 'Omniscient/Philanthropy', 'Empathy/Biography'], 'One root unlocks 10+ GRE/Exam words instantly'),
  mk('eng-root-2', 'english', 'roots-one-word', 'One-Word Suffix Decoder', 'ladder', ['-cide : Killing (Homicide, Regicide)', '-phobia : Fear (Claustrophobia)', '-cracy : Rule (Democracy, Bureaucracy)', '-logist : Specialist (Cardiologist)'], ['Death', 'Fear', 'Govt', 'Expert'], 'Combine prefix + suffix: "Autocracy" = self (auto) + rule (cracy)'),
  mk('eng-root-3', 'english', 'roots-one-word', 'Negative Prefixes (un/in/im/dis/a)', 'compare', ['in/im/il/ir (Not)', 'mis- (Wrongly) vs mal- (Badly)'], ['Illegal, Irregular, Impartial', 'Mislead vs Malpractice'], 'Use im- before b/m/p, il- before l, ir- before r'),

  mk('eng-idm-1', 'english', 'idioms-phrases', 'Literal vs Figurative Meaning', 'compare', ['Literal Words (Trap!)', 'Idiomatic Meaning (True)'], ['"Bite the bullet"', 'Face pain bravely'], 'NEVER pick an option that just repeats the literal physical object in the idiom'),
  mk('eng-idm-2', 'english', 'idioms-phrases', 'Color & Body Idiom Map', 'grid', ['Blue: Once in a blue moon (Rare)', 'Red: Caught red-handed (In act)', 'White: White elephant (Costly/Useless)', 'Cold: Cold feet (Nervousness)'], ['Rare', 'Guilty', 'Burden', 'Fear'], 'Color idioms carry fixed cultural meanings—group them by color to remember'),
  mk('eng-idm-3', 'english', 'idioms-phrases', 'Phrasal Verb Particle Clues', 'flow', ['Base Verb (Look/Give)', '+ Particle (up/out/in)', 'Up = Complete/Stop', 'Off = Cancel/Delay'], ['Core verb', 'Changes meaning', 'Give up = Quit', 'Put off = Postpone'], 'Call off = Cancel  |  Put off = Postpone  |  Look into = Investigate'),

  // =========================================================================
  // GRAMMAR LAB (15 SVGs)
  // =========================================================================
  mk('gram-1', 'grammar', 'grammar-tenses', 'Simple Present (Habit & Fact)', 'timeline', ['Past', 'NOW (Daily Habit)', 'Future'], ['Yesterday', 'I work / He works', 'Tomorrow'], 'Use V1 (+s/es for he/she/it) for routines, schedules, and universal truths'),
  mk('gram-2', 'grammar', 'grammar-tenses', 'Present Continuous (Happening Now)', 'cycle', ['am / is / are', '+ Verb-ing', 'Right Now', 'Temporary'], ['I am', 'speaking', 'At this moment', 'This week'], 'Stative verbs (know, like, want, believe, own) do NOT take -ing'),
  mk('gram-3', 'grammar', 'grammar-tenses', 'Simple Past vs Present Perfect', 'compare', ['Simple Past (Finished Time)', 'Present Perfect (Past → Now)'], ['"I saw him yesterday" (V2)', '"I have seen him" (No time tag)'], 'NEVER use Present Perfect ("have seen") with a finished past time ("yesterday, in 2020")'),
  mk('gram-4', 'grammar', 'grammar-tenses', 'Past Perfect (Earlier of Two Pasts)', 'timeline', ['Action 1 (had + V3)', 'Action 2 (Simple Past V2)', 'NOW'], ['Earlier past', 'Later past', 'Present'], '"The train had left BEFORE we reached the station"'),
  mk('gram-5', 'grammar', 'grammar-tenses', 'Used To vs Be Used To', 'compare', ['used to + V1', 'am/is/are used to + V-ing'], ['Past habit (stopped now)', 'Already comfortable with it'], '"I used to wake up late" vs "I am used to waking up early"'),
  mk('gram-6', 'grammar', 'grammar-tenses', 'Future: Will vs Going To', 'compare', ['will + V1 (Instant / Promise)', 'going to + V1 (Planned / Sign)'], ['"I will help you!"', '"It is going to rain"'], 'Use Present Simple/Continuous after "when, until, before, if" for future'),
  mk('gram-7', 'grammar', 'grammar-rules', 'Articles: A vs An vs The', 'ladder', ['A : Consonant SOUND (a university)', 'An : Vowel SOUND (an hour, an MBA)', 'The : Specific / Unique / Superlative'], ['"yoo" sound', 'Silent "h"', 'Both know which'], 'Choose A vs AN by SOUND, not by spelling letter!'),
  mk('gram-8', 'grammar', 'grammar-rules', 'Prepositions of Time (AT / ON / IN)', 'ladder', ['AT : Exact clock time (at 7 PM, at noon)', 'ON : Days & Dates (on Monday, on May 5)', 'IN : Months, Years, Seasons (in July, in 2026)'], ['Smallest point', '1-day surface', 'Long container'], 'Say "in the morning", "at night", "on Monday morning"'),
  mk('gram-9', 'grammar', 'grammar-rules', 'Since vs For (Duration)', 'compare', ['SINCE + Starting Point', 'FOR + Total Duration'], ['since 2021, since Monday', 'for 5 years, for 2 hours'], 'Both pair with Present Perfect / Perfect Continuous ("have been living")'),
  mk('gram-10', 'grammar', 'grammar-rules', 'Gerund (V-ing) vs Infinitive (to + V1)', 'compare', ['Enjoy / Avoid / Suggest / Mind', 'Decide / Hope / Want / Plan'], ['+ V-ing (Gerund)', '+ to V1 (Infinitive)'], 'Look forward to / Be used to / With a view to ALL take V-ing!'),
  mk('gram-11', 'grammar', 'grammar-rules', 'Much / Little vs Many / Few', 'compare', ['Uncountable (Water, Time, Info)', 'Countable (Books, People, Ideas)'], ['much / little / a little', 'many / few / a few'], '"A little / A few" = positive (some)  |  "Little / Few" = almost none'),
  mk('gram-12', 'grammar', 'grammar-rules', 'Conjunction Pairs Lock', 'grid', ['No sooner ... THAN', 'Hardly / Scarcely ... WHEN', 'Both ... AND', 'Lest ... SHOULD'], ['Not "when"', 'Not "than"', 'Not "as well as"', 'No "not"'], 'No sooner + did/had + Subject + V1/V3 ... THAN'),
  mk('gram-13', 'grammar', 'grammar-rules', 'Question Tags Polarity Flip', 'flow', ['Positive Statement', '→ Negative Tag', 'Negative Statement', '→ Positive Tag'], ['"You work,"', '"don’t you?"', '"She isn’t,"', '"is she?"'], 'Watch out: "I am right, AREN’T I?"  |  "Let’s go, SHALL WE?"'),
  mk('gram-14', 'grammar', 'grammar-rules', 'Degrees of Comparison', 'ladder', ['Positive: as ... as (No -er)', 'Comparative: -er / more + THAN', 'Superlative: THE + -est / most'], ['Equal', '2 items', '3+ items'], 'Never double-mark: say "better" (NOT "more better"), "senior TO" (NOT "than")'),
  mk('gram-15', 'grammar', 'grammar-rules', 'Pronoun Order (2-3-1 vs 1-2-3)', 'compare', ['Good / Normal Action: 2-3-1', 'Mistake / Apology: 1-2-3'], ['You, he, and I', 'I, you, and he'], 'Always use objective case after prepositions: "between you and ME" (not "I")'),

  // =========================================================================
  // SPOKEN & DAILY ENGLISH (15 SVGs)
  // =========================================================================
  mk('spk-1', 'spoken', 'spoken-modals', 'Can vs Could (Ability & Politeness)', 'compare', ['CAN: Present ability / Casual ask', 'COULD: Past ability / Polite request'], ['"Can you send this?"', '"Could you please share...?"'], 'In offices & interviews, swap "Can you" → "Could you" for instant polish'),
  mk('spk-2', 'spoken', 'spoken-modals', 'Would vs Should (Offer vs Advice)', 'compare', ['WOULD: Polite offer / Hypothetical', 'SHOULD: Advice / Expectation'], ['"Would you like coffee?"', '"You should rest today"'], '"I would like..." is the cleanest, most natural way to order or request'),
  mk('spk-3', 'spoken', 'spoken-modals', 'May vs Might vs Must', 'ladder', ['MAY: Formal permission / ~50% chance', 'MIGHT: Smaller possibility (~25%)', 'MUST: Strong necessity / 95% deduction'], ['"May I come in?"', '"It might rain"', '"You must be tired"'], 'Negative of "must" (deduction) is "can’t", NOT "mustn’t"'),
  mk('spk-4', 'spoken', 'spoken-fluency', 'Zero-Umm 4-Step Fluency Loop', 'flow', ['1. Hear Keyword', '2. 1s Bridge Phrase', '3. Core Point + Why', '4. Natural Closer'], ['Focus', '"That’s interesting..."', '1 clear claim', 'Pass back'], 'Silence for 1 second sounds confident; "umm... uh..." breaks your flow'),
  mk('spk-5', 'spoken', 'spoken-fluency', '5 High-Impact Thinking Bridges', 'bars', ['"Let me think for a second..."', '"To put it simply..."', '"From my experience..."', '"What matters most here is..."'], ['Buys 2s', 'Clarifies', 'Personalizes', 'Focuses'], 'Keep 3 go-to bridges automatic so you never freeze when asked an unexpected question'),
  mk('spk-6', 'spoken', 'spoken-fluency', 'PREPP Answer Structure', 'flow', ['P: Point (Direct Answer)', 'R: Reason (Why)', 'E: Example (Real Story)', 'P: Point (Wrap-up)'], ['1 sentence', '1-2 sentences', 'Concrete', 'Crisp end'], 'PREPP stops rambling and keeps every spoken answer under 45 seconds'),
  mk('spk-7', 'spoken', 'spoken-conversations', 'Small Talk FORD Formula', 'grid', ['F: Family / Weekend', 'O: Occupation / Project', 'R: Recreation / Hobbies', 'D: Dreams / Travel'], ['Warm', 'Safe work', 'Shared interest', 'Upbeat'], 'Reply with "Answer + Detail + Return Question" to keep conversations flowing'),
  mk('spk-8', 'spoken', 'spoken-conversations', 'Polite Disagreement Ladder', 'ladder', ['1. Validate: "I see your point..."', '2. Pivot: "...and at the same time,"', '3. Offer Alt: "what if we tried..."'], ['Zero friction', 'Not "but"!', 'Constructive'], 'Replacing "You’re wrong" with "I see your point; another angle is..." builds trust'),
  mk('spk-9', 'spoken', 'spoken-conversations', 'Workplace Standup (30-Sec Update)', 'flow', ['Yesterday: Completed X', 'Today: Focusing on Y', 'Blocker: Need Z from...', 'ETA: By 4 PM'], ['Done', 'Next', 'Ask clearly', 'Timebound'], 'Lead with the outcome, not every minor step'),
  mk('spk-10', 'spoken', 'spoken-conversations', 'Plain → Executive Upgrade', 'compare', ['Plain: "I’m busy / Let’s talk later"', 'Pro: "I’m tied up now; can we sync at 3?"'], ['Flat', 'Clear + Actionable'], 'Specific times ("at 3 PM") sound far more reliable than vague ("later")'),
  mk('spk-11', 'spoken', 'spoken-interview', 'STAR Behavioral Framework', 'flow', ['S: Situation (10%)', 'T: Task (10%)', 'A: Action YOU Took (60%)', 'R: Measurable Result (20%)'], ['Brief context', 'Your goal', 'Use "I", not "we"', 'Numbers / impact'], 'Spend 60% of your answer on YOUR specific actions and measurable results'),
  mk('spk-12', 'spoken', 'spoken-interview', 'Tell Me About Yourself (Present-Past-Future)', 'timeline', ['PRESENT (Role + Strength)', 'PAST (Key Win)', 'FUTURE (Why This Role)'], ['30 sec', '20 sec', '15 sec'], 'Keep your intro to 60–75 seconds—never recite your whole resume'),
  mk('spk-13', 'spoken', 'spoken-pronunciation', 'Connected Speech Linking', 'flow', ['Consonant + Vowel Link', '"Turn it off" → "Tur-ni-toff"', '"An apple" → "A-napple"', 'Smooth Rhythm'], ['No choppy stops', 'Natural flow', 'Sounds fluent', 'Listen & shadow'], 'Native fluency comes from linking final consonants into the next vowel'),
  mk('spk-14', 'spoken', 'spoken-pronunciation', 'Silent Letters Watchlist', 'grid', ['K before N: Knee, Know', 'W before R: Write, Wrong', 'B after M: Climb, Thumb', 'L before K/D: Walk, Could'], ['Silent K', 'Silent W', 'Silent B', 'Silent L'], 'Also watch: Honest (silent H), Subtle (silent B), Receipt (silent P)'),
  mk('spk-15', 'spoken', 'spoken-pronunciation', 'Sentence Stress (Content vs Function)', 'compare', ['STRESSED (Content Words)', 'unstressed (Function Words)'], ['Nouns, Main Verbs, Adj', 'a, the, in, of, to, and'], 'Stress the meaning-carrying words; keep helper words light and quick'),
];

export const TOTAL_EXPLAINER_SVGS = SVG_EXPLAINER_CATALOG.length;

export function getExplainersForTopic(topicId: string): SvgExplainerSpec[] {
  return SVG_EXPLAINER_CATALOG.filter((s) => s.topicId === topicId);
}

export function getExplainersByPillar(pillar: ExplainerPillar): SvgExplainerSpec[] {
  return SVG_EXPLAINER_CATALOG.filter((s) => s.pillar === pillar);
}
