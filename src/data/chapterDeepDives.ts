export interface ChapterDeepDive {
  secondarySvgKind: string;
  secondarySvgTitle: string;
  targetPace: string;
  mentalTraceTitle: string;
  mentalTraceSteps: string[];
  proTip: string;
}

export const CHAPTER_DEEP_DIVES: Record<string, ChapterDeepDive> = {
  // REASONING (14)
  syllogisms: {
    secondarySvgKind: 'syl-type-5',
    secondarySvgTitle: 'Either-Or Complementarity Gate',
    targetPace: 'Easy 20s · Mod 35s · Hard 50s',
    mentalTraceTitle: 'Topper Trace: Only a Few + Possibility',
    mentalTraceSteps: [
      'Scan statements for negative walls ("No", "Only a few", "Only").',
      'Draw minimal-overlap Venn circles—never force two unlinked circles to touch.',
      'Check if failing definite pairs share the same subject-predicate for Either-Or.',
    ],
    proTip: 'Never mark Possibility True if the conclusion is already 100% Definitely True!',
  },
  'seating-arrangement': {
    secondarySvgKind: 'seating-circular',
    secondarySvgTitle: 'Inward vs Outward Directional Map',
    targetPace: 'Easy 60s · Mod 120s · Hard 180s',
    mentalTraceTitle: 'Topper Trace: Multi-Clue Puzzle Anchor',
    mentalTraceSteps: [
      'Count negative/definite anchors first ("at an extreme end" or "faces Center at 6 o’clock").',
      'Draw at most 2 parallel case diagrams when a directional split occurs.',
      'Cross out impossible slots immediately rather than erasing inside a single diagram.',
    ],
    proTip: 'Count "nth to left" = (n − 1) seats in between—always double-check facing direction.',
  },
  'blood-relations': {
    secondarySvgKind: 'blood-tree',
    secondarySvgTitle: 'Family Tree Symbols & Generations',
    targetPace: 'Easy 25s · Mod 40s · Hard 60s',
    mentalTraceTitle: 'Topper Trace: Coded Symbol Elimination',
    mentalTraceSteps: [
      'Check the gender required by the target relation first to strike wrong options immediately.',
      'Trace generation net-shift (+1 Parent, 0 Sibling/Spouse, −1 Child) across symbols.',
      'Draw the full mini-tree only on the 1–2 surviving candidate options.',
    ],
    proTip: 'Never assume gender from Indian first names unless an explicit relation ("brother", "mother") fixes it.',
  },
  'coding-decoding': {
    secondarySvgKind: 'coding-shift',
    secondarySvgTitle: 'EJOTY Anchor & Opposite Pairs',
    targetPace: 'Easy 20s · Mod 35s · Hard 55s',
    mentalTraceTitle: 'Topper Trace: Cracking Unknown Shifts',
    mentalTraceSteps: [
      'Compare 1st letter with 1st coded letter, then check Last letter (sometimes reversed!).',
      'Test Opposite Pair (27 − pos) if simple ±k shifts fail.',
      'For sentence codes, isolate shared 2-line tokens word by word.',
    ],
    proTip: 'Write down E-J-O-T-Y (5-10-15-20-25) once on your rough sheet to solve 5 questions in seconds.',
  },
  'direction-sense': {
    secondarySvgKind: 'direction-compass',
    secondarySvgTitle: 'Net Displacement & Shadow Compass',
    targetPace: 'Easy 25s · Mod 40s · Hard 60s',
    mentalTraceTitle: 'Topper Trace: Vector Displacement Cancel',
    mentalTraceSteps: [
      'Group all North/South legs separately from East/West legs.',
      'Subtract opposite legs to get a single horizontal Δx and vertical Δy.',
      'Apply √(Δx² + Δy²) (almost always a clean 3-4-5, 5-12-13, or 8-15-17 triple).',
    ],
    proTip: 'At Sunrise shadow is West; at Sunset shadow is East—match against the walker’s Left/Right hand.',
  },
  'series-analogy': {
    secondarySvgKind: 'series-diff',
    secondarySvgTitle: '1st & 2nd Difference Ladder',
    targetPace: 'Easy 20s · Mod 40s · Hard 65s',
    mentalTraceTitle: 'Topper Trace: 5-Second Series Identifier',
    mentalTraceSteps: [
      'If numbers grow slowly: compute 1st differences (then 2nd differences).',
      'If numbers jump rapidly (×3, ×4): check n×k ± c near neighboring terms.',
      'Check alternating sequences (1st→3rd→5th) if numbers bounce up and down.',
    ],
    proTip: 'In Wrong-Term series, check from BOTH ends so a single wrong middle number cannot disguise the rule.',
  },
  'order-ranking': {
    secondarySvgKind: 'order-line',
    secondarySvgTitle: 'Overlap Minimum vs Maximum Total',
    targetPace: 'Easy 20s · Mod 35s · Hard 55s',
    mentalTraceTitle: 'Topper Trace: Instant Overlap Trigger',
    mentalTraceSteps: [
      'Add Left Rank + Right Rank right away.',
      'If Sum < Total, there is NO overlap (Between = Total − Sum).',
      'If Sum > Total + 1, positions OVERLAP (Between = Sum − Total − 2).',
    ],
    proTip: 'Draw a quick vertical ">" ladder for height/marks comparisons before answering any rank.',
  },
  inequalities: {
    secondarySvgKind: 'inequality-chain',
    secondarySvgTitle: 'Strict (>), Inclusive (≥) & Broken Gates',
    targetPace: 'Easy 15s · Mod 25s · Hard 40s',
    mentalTraceTitle: 'Topper Trace: Gate-Traversal Scan',
    mentalTraceSteps: [
      'Treat > and ≥ like one-way open gates; < and ≤ block forward travel.',
      'Trace from Start to Target—the moment opposite gates clash, mark the direct link False.',
      'Check Either-Or when a direct path gives ≥ (needs > + =) or when a broken chain covers all 3 (<, =, >).',
    ],
    proTip: 'Comma-separated fragments merge fastest by spotting the shared pivot letter first.',
  },
  'analytical-puzzles': {
    secondarySvgKind: 'puzzle-grid',
    secondarySvgTitle: 'Clue-to-Table Deduction Pipeline',
    targetPace: 'Easy 90s · Mod 150s · Hard 210s',
    mentalTraceTitle: 'Topper Trace: 2-Case Floor/Month Grid',
    mentalTraceSteps: [
      'Build a fixed base column (Floors top-to-bottom or Months Jan-to-Dec with day counts).',
      'Read negative clues ("not adjacent to") as ✗ ticks outside cells so you don’t re-read them.',
      'Resolve the branch that violates a spacing or even/odd rule.',
    ],
    proTip: '"Immediately above" forces adjacent contact; "above" leaves any gap above.',
  },
  'clocks-calendars-cubes': {
    secondarySvgKind: 'clock-cube',
    secondarySvgTitle: '30° Clock Sectors & Painted Cube Layers',
    targetPace: 'Easy 25s · Mod 40s · Hard 65s',
    mentalTraceTitle: 'Topper Trace: Calendar Odd-Day Modulo',
    mentalTraceSteps: [
      'Break target date jump into Full Centuries (mod 400 = 0 odd days) + Completed Years + Months.',
      'Count Leap Years carefully (every 4th year, excluding non-400 centuries like 1900).',
      'Sum odd days and take mod 7 to shift from Sunday=0..Saturday=6.',
    ],
    proTip: 'For Mirror Clock Time: subtract from 11:60 (or 23:60 if hour ≥ 12).',
  },
  'critical-reasoning': {
    secondarySvgKind: 'critical-bridge',
    secondarySvgTitle: 'Premise → Gap → Assumption Negation',
    targetPace: 'Easy 40s · Mod 65s · Hard 90s',
    mentalTraceTitle: 'Topper Trace: Assumption Negation Test',
    mentalTraceSteps: [
      'Split the short paragraph cleanly into Evidence ("because...") and Conclusion ("therefore...").',
      'Take the top candidate option and insert "NOT" mentally.',
      'If the author’s conclusion now stops making sense, you found the Assumption!',
    ],
    proTip: 'Reject answers introducing new out-of-scope entities or sweeping absolutes ("always", "only").',
  },
  'course-of-action': {
    secondarySvgKind: 'ds-flow',
    secondarySvgTitle: 'Action Practicality & Timeline Check',
    targetPace: 'Easy 30s · Mod 45s · Hard 65s',
    mentalTraceTitle: 'Topper Trace: Balanced Action Filter',
    mentalTraceSteps: [
      'Identify the exact root cause in the statement.',
      'Eliminate illegal, disproportionately harsh, or vague symbolic gestures.',
      'Verify the action reduces or mitigates the stated harm.',
    ],
    proTip: 'Both options can validly follow when one handles immediate relief and the other handles prevention.',
  },
  'data-sufficiency': {
    secondarySvgKind: 'ds-flow',
    secondarySvgTitle: 'Isolated Statement Sufficiency Tree',
    targetPace: 'Easy 35s · Mod 55s · Hard 75s',
    mentalTraceTitle: 'Topper Trace: Zero-Contamination Check',
    mentalTraceSteps: [
      'Evaluate Statement I completely alone—literally cover Statement II with your thumb.',
      'Wipe your memory of I, then evaluate Statement II completely alone.',
      'Combine I + II ONLY if neither statement yielded a unique answer individually.',
    ],
    proTip: 'If a quadratic condition (x² = 16) allows both +4 and −4, it is NOT sufficient for "Find x".',
  },
  'non-verbal': {
    secondarySvgKind: 'nonverbal-mirror',
    secondarySvgTitle: 'L↔R Mirror vs 4-Fold Paper Symmetry',
    targetPace: 'Easy 20s · Mod 35s · Hard 50s',
    mentalTraceTitle: 'Topper Trace: One-Feature Elimination',
    mentalTraceSteps: [
      'Pick ONE sharp corner arrow or dot in the prompt figure.',
      'Predict its exact flipped or rotated position in the answer.',
      'Cross out all 2–3 wrong options instantly without redrawing the whole figure.',
    ],
    proTip: 'In Vertical Mirrors, letters A, H, I, M, O, T, U, V, W, X, Y stay identical.',
  },

  // QUANTITATIVE APTITUDE (14)
  percentages: {
    secondarySvgKind: 'quant-bar',
    secondarySvgTitle: '100% Base Bar & Reverse Fraction Ladder',
    targetPace: 'Easy 25s · Mod 45s · Hard 70s',
    mentalTraceTitle: 'Topper Trace: Fraction Ladder Conversion',
    mentalTraceSteps: [
      'Spot familiar % values (14.28% = 1/7, 12.5% = 1/8, 16.67% = 1/6, 37.5% = 3/8).',
      'Anchor base = 100 (or LCM of denominators) before chaining two successive steps.',
      'Check if Price × Consumption = Constant permits instant −1/(n+1) flip.',
    ],
    proTip: 'Always read the exact noun after "than" or "of" before picking your denominator.',
  },
  'profit-loss': {
    secondarySvgKind: 'quant-bar',
    secondarySvgTitle: 'CP → MP Markup & Discount Bridge',
    targetPace: 'Easy 30s · Mod 50s · Hard 75s',
    mentalTraceTitle: 'Topper Trace: Direct CP / MP Formula',
    mentalTraceSteps: [
      'Write down the 3 anchors: CP, MP, SP.',
      'If Discount% and Profit% are both given, use CP/MP = (100 − D) / (100 + P).',
      'For false weights, keep Actual Weight Leaving Shop in the denominator.',
    ],
    proTip: 'Two equal profit% and loss% on equal SPs ALWAYS yield a net loss of (x²/100)%.',
  },
  'ratio-mixtures': {
    secondarySvgKind: 'quant-bar',
    secondarySvgTitle: 'Proportion Parts & Alligation Balance',
    targetPace: 'Easy 25s · Mod 45s · Hard 70s',
    mentalTraceTitle: 'Topper Trace: See-Saw Alligation Cross',
    mentalTraceSteps: [
      'Write Cheap value (left) and Dear value (right) with Target Blend in center.',
      'Subtract diagonally to read ratio parts immediately.',
      'For milk-water replacements, track Pure Milk fraction remaining after each draw.',
    ],
    proTip: 'In Partnerships, verify whether partners joined mid-year so you weight Money × exact Months.',
  },
  'time-work': {
    secondarySvgKind: 'quant-work',
    secondarySvgTitle: 'Chocolate-Bar LCM Rate Grid',
    targetPace: 'Easy 25s · Mod 45s · Hard 75s',
    mentalTraceTitle: 'Topper Trace: Integer LCM Rate Method',
    mentalTraceSteps: [
      'Take LCM of all given days/hours as Total Work units.',
      'Compute integer daily rate for each worker (+ for inlets, − for leaks).',
      'Simulate leaving/joining or alternating days by subtracting exact units completed.',
    ],
    proTip: 'Never add days directly—only Work Rates (units per day) add cleanly!',
  },
  'tsd-boats-trains': {
    secondarySvgKind: 'quant-tsd',
    secondarySvgTitle: 'Relative Speed & Boat Current Vectors',
    targetPace: 'Easy 30s · Mod 50s · Hard 80s',
    mentalTraceTitle: 'Topper Trace: Unit-Safe Relative Crossing',
    mentalTraceSteps: [
      'Convert km/h to m/s via × 5/18 immediately whenever train lengths & seconds appear.',
      'Sum lengths for Train + Bridge or Train₁ + Train₂.',
      'Use v₁ + v₂ for opposite trains, |v₁ − v₂| for same-direction overtaking.',
    ],
    proTip: 'From Downstream D and Upstream U, still-water speed is ALWAYS the midpoint (D+U)/2.',
  },
  'si-ci': {
    secondarySvgKind: 'quant-bar',
    secondarySvgTitle: 'Flat SI vs Snowball CI Tree',
    targetPace: 'Easy 30s · Mod 50s · Hard 80s',
    mentalTraceTitle: 'Topper Trace: 2-Year CI Difference Shortcut',
    mentalTraceSteps: [
      'Compute Year-1 Simple Interest (= P × R%).',
      'For 2 years, CI − SI is literally just R% of Year-1 Interest (P(R/100)²).',
      'For 3 years, apply P(R/100)²(3 + R/100) cleanly without expanding cubes.',
    ],
    proTip: 'Remember CI multiplies by the SAME factor in equal year blocks (e.g. 2× in t yrs ⇒ 4× in 2t yrs).',
  },
  'averages-ages': {
    secondarySvgKind: 'quant-bar',
    secondarySvgTitle: 'Deviation & Timeline Shift Model',
    targetPace: 'Easy 25s · Mod 40s · Hard 65s',
    mentalTraceTitle: 'Topper Trace: Deviation Balance Trick',
    mentalTraceSteps: [
      'Multiply Count × Change in Average to see total surplus or deficit.',
      'For Ages, check if ratio steps (+1 part) already match exact years shifted.',
      'Remember the age difference between two people never changes across decades.',
    ],
    proTip: 'Any evenly spaced AP sequence has Average = Exact Middle Term = (First + Last)/2.',
  },
  'number-system': {
    secondarySvgKind: 'quant-number',
    secondarySvgTitle: 'Divisibility, Unit Cycles & HCF×LCM',
    targetPace: 'Easy 25s · Mod 45s · Hard 75s',
    mentalTraceTitle: 'Topper Trace: Mod-4 Unit Digit',
    mentalTraceSteps: [
      'Look ONLY at the last digit of the base (ignore leading digits!).',
      'Divide exponent by 4; if remainder is 0, replace remainder with 4.',
      'Evaluate small power mod 10 cleanly.',
    ],
    proTip: 'For HCF/LCM fractions: HCF = HCF(num)/LCM(den), and always verify First × Second = HCF × LCM.',
  },
  algebra: {
    secondarySvgKind: 'quant-algebra',
    secondarySvgTitle: 'Parabola Roots & Reciprocal Identities',
    targetPace: 'Easy 25s · Mod 45s · Hard 75s',
    mentalTraceTitle: 'Topper Trace: Reciprocal Power Ladder',
    mentalTraceSteps: [
      'Start from x + 1/x = k (or compute it from a quadratic ax² − kx + a = 0).',
      'Square step: k² − 2; Cube step: k³ − 3k.',
      'Substitute values directly for Remainder Theorem (x = a) instead of long division.',
    ],
    proTip: 'Check α + β = −b/a and αβ = c/a before ever writing the quadratic formula.',
  },
  geometry: {
    secondarySvgKind: 'quant-geo',
    secondarySvgTitle: 'Similarity Ratios & Circle Inscribed Angles',
    targetPace: 'Easy 30s · Mod 50s · Hard 85s',
    mentalTraceTitle: 'Topper Trace: Circle & Triple Recognition',
    mentalTraceSteps: [
      'Scan side numbers for scaled Pythagorean triples (6-8-10, 10-24-26).',
      'Identify inscribed angles looking at the same chord (= half the central angle).',
      'Apply Area Ratio = (Side Ratio)² immediately for similar triangles.',
    ],
    proTip: 'Angle inside any semicircle is ALWAYS 90°—look for diameters first!',
  },
  mensuration: {
    secondarySvgKind: 'quant-geo',
    secondarySvgTitle: 'Prisms vs ⅓ Cones & Scaling Powers',
    targetPace: 'Easy 30s · Mod 55s · Hard 80s',
    mentalTraceTitle: 'Topper Trace: Volume Conservation & Scaling',
    mentalTraceSteps: [
      'Leave π unexpanded when ratios compare Cylinder, Cone, and Sphere volumes.',
      'If linear dimension scales by factor k, Area changes by k² and Volume by k³.',
      'Divide recast Total Volume by target piece volume cleanly.',
    ],
    proTip: 'Check whether a question asks Curved Surface Area (CSA) or Total Surface Area (TSA includes lids/bases!).',
  },
  'pc-probability': {
    secondarySvgKind: 'quant-pc',
    secondarySvgTitle: 'nPr Ordered Slots vs nCr Unordered Teams',
    targetPace: 'Easy 30s · Mod 50s · Hard 80s',
    mentalTraceTitle: 'Topper Trace: Complement "1 − None"',
    mentalTraceSteps: [
      'Ask: does order (ram-shyam vs shyam-ram) create a new outcome? Yes = nPr; No = nCr.',
      'Tie "always together" letters into 1 block before counting n!.',
      'Convert "At least one" probability directly to 1 − P(None).',
    ],
    proTip: 'Two fair six-sided dice sum = 7 has 6 favorable pairs out of 36 (1/6)—symmetric peaks drop ±1 per step!',
  },
  'progressions-logs-sets': {
    secondarySvgKind: 'quant-algebra',
    secondarySvgTitle: 'AP Step Counts, Infinite GP & Venn Unions',
    targetPace: 'Easy 25s · Mod 45s · Hard 70s',
    mentalTraceTitle: 'Topper Trace: Log Exponent Compression',
    mentalTraceSteps: [
      'Rewrite arguments as prime powers (log_b(b^k) = k).',
      'Combine + logs via multiplication and − logs via division inside.',
      'For infinite GPs with |r| < 1, jump straight to a / (1 − r).',
    ],
    proTip: 'In n(A ∪ B), subtract overlap n(A ∩ B) once so shared members are never counted twice.',
  },
  'data-interpretation': {
    secondarySvgKind: 'quant-di',
    secondarySvgTitle: 'Pie Degrees (360°=100%) & Growth Bars',
    targetPace: 'Easy 45s · Mod 75s · Hard 110s',
    mentalTraceTitle: 'Topper Trace: Ratio Before Totals',
    mentalTraceSteps: [
      'If comparing two Pie Chart categories, take the ratio of their degrees/percentages directly!',
      'Approximate ratios against nearest benchmarks (1/4 = 25%, 1/3 = 33.3%, 1/8 = 12.5%).',
      'Draw a compact 2×2 grid for any text Caselet before touching arithmetic.',
    ],
    proTip: 'Check axis units (Thousands vs Crores vs %) before scanning options.',
  },

  // ENGLISH & VERBAL ABILITY (10)
  'reading-comprehension': {
    secondarySvgKind: 'english-rc',
    secondarySvgTitle: 'Thesis → Transition → Inference Map',
    targetPace: 'Easy 60s · Mod 120s · Hard 180s',
    mentalTraceTitle: 'Topper Trace: Structure Over Trivia',
    mentalTraceSteps: [
      'Label each paragraph in 3 words (Intro Claim, Evidence, Counterview, Synthesis).',
      'Reject options with extreme absolutes ("always", "never", "solely") absent from text.',
      'Pick the Tone matching actual adjectives used, not your opinion of the topic.',
    ],
    proTip: 'After words like "However", "Yet", or "Nevertheless" lies the author’s true stance!',
  },
  'para-jumbles': {
    secondarySvgKind: 'english-pj',
    secondarySvgTitle: 'Noun→Pronoun & Acronym Chain Builder',
    targetPace: 'Easy 35s · Mod 60s · Hard 90s',
    mentalTraceTitle: 'Topper Trace: Mandatory Pair Elimination',
    mentalTraceSteps: [
      'Spot the broadest introductory sentence (free of blind "he", "this", "however").',
      'Pair full noun / acronym introductions immediately before shorthand references.',
      'Check chronological dates and Cause → Effect order for final sequence.',
    ],
    proTip: 'In MCQ Para-Jumbles, 1 solid mandatory pair typically eliminates 2–3 options at once.',
  },
  'odd-one-summary': {
    secondarySvgKind: 'english-rc',
    secondarySvgTitle: 'Scope Boundary & Balanced Summary Test',
    targetPace: 'Easy 35s · Mod 60s · Hard 85s',
    mentalTraceTitle: 'Topper Trace: Keyword-Bait Detector',
    mentalTraceSteps: [
      'Identify the shared specific argument uniting 3 sentences.',
      'Spot the single sentence shifting subtopic despite repeating the same keyword.',
      'For Summaries, verify BOTH opening premise and concluding nuance are included.',
    ],
    proTip: 'Summaries generalize the lesson and drop minor illustrative anecdotes.',
  },
  'cloze-test': {
    secondarySvgKind: 'english-vocab',
    secondarySvgTitle: 'Tone + Grammar + Collocation Filter',
    targetPace: 'Easy 25s · Mod 40s · Hard 60s',
    mentalTraceTitle: 'Topper Trace: Grammar First, Meaning Second',
    mentalTraceSteps: [
      'Skim the whole passage once to lock overall tone (+ vs −).',
      'Check number, tense, and neighboring prepositions right around the blank.',
      'Choose the natural idiomatic collocation over stiff synonym translations.',
    ],
    proTip: 'Look RIGHT AFTER the blank—fixed prepositions ("with", "of", "to") eliminate wrong verbs immediately!',
  },
  'error-spotting': {
    secondarySvgKind: 'english-grammar',
    secondarySvgTitle: 'Noun-Pronoun-Verb Error Checklist',
    targetPace: 'Easy 20s · Mod 35s · Hard 50s',
    mentalTraceTitle: 'Topper Trace: 4-Point Grammar Sweep',
    mentalTraceSteps: [
      'Check Nouns: any illegal "-s" on advice/furniture/luggage or plural verb on news/physics?',
      'Check Pronouns: object case after prepositions ("between you and ME") & who vs whom.',
      'Check Redundancy: drop return back, repeat again, cousin brother.',
    ],
    proTip: 'Read hyphenated modifiers carefully ("a five-rupee note", never "five-rupees note").',
  },
  'sva-tenses-modifiers': {
    secondarySvgKind: 'english-grammar',
    secondarySvgTitle: '1st vs Nearest Subject & Conditionals',
    targetPace: 'Easy 20s · Mod 35s · Hard 55s',
    mentalTraceTitle: 'Topper Trace: Isolate True Subject',
    mentalTraceSteps: [
      'Mentally cross out middle phrases ("along with...", "of the students") to locate true Subject.',
      'Match Type 1/2/3 conditional tenses cleanly (If + had + V3 ⇒ would have + V3).',
      'Ensure opening "-ing" modifier touches its exact human doer right after the comma.',
    ],
    proTip: '"The number of + Plural Noun" takes a SINGULAR verb; "A number of" takes PLURAL.',
  },
  'prepositions-voice': {
    secondarySvgKind: 'english-grammar',
    secondarySvgTitle: 'Tense Preservation & Backshift Rules',
    targetPace: 'Easy 20s · Mod 35s · Hard 50s',
    mentalTraceTitle: 'Topper Trace: Verb Tense Lock',
    mentalTraceSteps: [
      'Active ↔ Passive: lock the exact original tense (Present Continuous keeps "being + V3").',
      'Direct → Indirect: shift 1 step past ONLY if outside verb is Past (skip Universal Truths).',
      'Watch Latin comparatives (senior, junior, prefer) → strictly "to", never "than".',
    ],
    proTip: 'Questions in Indirect Speech lose the "?" and flip back to normal Subject + Verb order.',
  },
  vocabulary: {
    secondarySvgKind: 'english-vocab',
    secondarySvgTitle: 'Charge (+/−), Confusables & Phrasal Verbs',
    targetPace: 'Easy 15s · Mod 30s · Hard 45s',
    mentalTraceTitle: 'Topper Trace: Polarity (+/−) Shortcut',
    mentalTraceSteps: [
      'Assign +, −, or 0 charge to the prompt word.',
      'Eliminate options with mismatched charge before comparing close shades.',
      'Test Confusable pairs by grammatical slot (Affect=Verb, Effect=Noun).',
    ],
    proTip: 'Confirm whether the question asks for Synonym or Antonym before clicking!',
  },
  'roots-one-word': {
    secondarySvgKind: 'english-vocab',
    secondarySvgTitle: 'Greek/Latin Roots & Legal Maxims',
    targetPace: 'Easy 15s · Mod 30s · Hard 45s',
    mentalTraceTitle: 'Topper Trace: Root-Brick Decomposition',
    mentalTraceSteps: [
      'Split unfamiliar word into Prefix + Root + Suffix (e.g. Omni + Scient = All-Knowing).',
      'Match Suffix role (-cracy = gov, -phobia = fear, -cide = killing, -ist = person).',
      'Translate Latin legal phrases cleanly (De facto vs De jure, Bona vs Mala fide).',
    ],
    proTip: 'Knowing just 15 core roots unlocks meanings across hundreds of formal words.',
  },
  'idioms-phrases': {
    secondarySvgKind: 'english-pj',
    secondarySvgTitle: 'Figurative Imagery & Sentence Role Check',
    targetPace: 'Easy 15s · Mod 30s · Hard 45s',
    mentalTraceTitle: 'Topper Trace: Anti-Literal Filter',
    mentalTraceSteps: [
      'Reject options that literally repeat objects from the idiom ("beans", "bullet", "ice").',
      'Visualize the brief story/metaphor behind the phrase.',
      'For Parts of Speech, check what word-class follows ("to + V1", adj before noun, adv on verb).',
    ],
    proTip: 'Words like "fast", "back", and "round" switch Part of Speech purely by sentence role.',
  },
};

export function getChapterDeepDive(chapterId: string): ChapterDeepDive | null {
  return CHAPTER_DEEP_DIVES[chapterId] || null;
}
