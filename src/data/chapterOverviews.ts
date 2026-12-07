export interface ChapterOverviewGuide {
  bigPicture: string;
  howTypesConnect: string;
  goldenRule: string;
  beginnerPitfall: string;
}

export const CHAPTER_OVERVIEWS: Record<string, ChapterOverviewGuide> = {
  // =========================================================================
  // REASONING (14 CHAPTERS)
  // =========================================================================
  syllogisms: {
    bigPicture:
      'Syllogisms test pure deductive logic using Venn circles—NOT real-world facts. Even if a statement says "All Lions are Clouds", treat it as an unbreakable rule inside your diagram.',
    howTypesConnect:
      'Type 1 builds basic nested circles (All/Some); Type 2 introduces "No / Some Not" walls; Type 3 tests Possible diagrams; Type 4 decodes "Only a few / Only"; Type 5 spots Either-Or coin-flip pairs.',
    goldenRule:
      'Only accept conclusions that hold true in EVERY valid Venn diagram (and test Either-Or pairs strictly with Some+No or All+Some Not).',
    beginnerPitfall:
      'Assuming "All A are B" automatically means "All B are A", or calling "All + No" an Either-Or pair.',
  },
  'seating-arrangement': {
    bigPicture:
      'Seating Arrangement turns a paragraph of spatial clues into a clean seating map (Linear Row, Circle, or Square Table). Once the map is locked, all 3–5 linked questions fall in seconds.',
    howTypesConnect:
      'Type 1 places rows facing North/South; Type 2 handles inward/outward circles; Type 3 handles 4-corner + 4-edge square tables.',
    goldenRule:
      'Always lock definite end/seat clues first, write "nth to left = (n−1) seats between", and match facing direction carefully.',
    beginnerPitfall:
      'Mixing up Left/Right when someone faces South (row) or faces Outward (circle).',
  },
  'blood-relations': {
    bigPicture:
      'Blood Relations trace family trees across generations (+ for male, − for female, = for marriage, vertical arrows for parent → child).',
    howTypesConnect:
      'Type 1 unwraps single-sentence pointer riddles; Type 2 builds multi-generation family trees; Type 3 translates coded symbols (+, $, @) into family links.',
    goldenRule:
      'Start from "MY / speaker" in pointing questions and never guess a person’s gender from their name alone.',
    beginnerPitfall:
      'Confusing "How is A related to B?" with "How is B related to A?".',
  },
  'coding-decoding': {
    bigPicture:
      'Coding-Decoding hides words behind consistent shifts, alphabet sums, or shared token substitutions—like cracking a mini cipher.',
    howTypesConnect:
      'Type 1 shifts letters via EJOTY (+/−/opposite pairs); Type 2 maps letters to numbers; Type 3 extracts common tokens across fictitious sentences.',
    goldenRule:
      'Keep EJOTY (5-10-15-20-25) and Opposite Pair Sum = 27 on your fingertips.',
    beginnerPitfall:
      'Forgetting wrap-around past Z back to A (or before A back to Z) when shifting.',
  },
  'direction-sense': {
    bigPicture:
      'Direction Sense tracks movement on a compass grid (North ↑, South ↓, East →, West ←), clockwise/anticlockwise rotations, and morning/evening shadows.',
    howTypesConnect:
      'Type 1 uses ΔN/ΔS & ΔE/ΔW displacement + Pythagoras; Type 2 cancels clockwise vs anticlockwise turns; Type 3 uses Sunrise (West shadow) / Sunset (East shadow).',
    goldenRule:
      'Simplify opposite movements first instead of tracing giant loops on paper, then use √(Δx² + Δy²).',
    beginnerPitfall:
      'Mixing up Right vs Left relative to your own paper when walking South or West.',
  },
  'series-analogy': {
    bigPicture:
      'Series & Analogy spot numerical, alphabetical, or semantic relationships linking one term (or pair) to the next.',
    howTypesConnect:
      'Type 1 cracks numeric difference/product/square chains; Type 2 solves letter-block rhythms; Type 3 bridges word/number analogies and Odd One Out.',
    goldenRule:
      'Write the 1st difference row immediately for number series—90% of arithmetic/square patterns pop right out.',
    beginnerPitfall:
      'Guessing the rule from just the first 2 numbers without verifying on the 3rd and 4th terms.',
  },
  'order-ranking': {
    bigPicture:
      'Order & Ranking locates people in a queue from top/left/bottom/right and builds tallest-to-shortest comparison ladders.',
    howTypesConnect:
      'Type 1 avoids double-counting a single rank; Type 2 handles Minimum (overlap) vs Maximum (non-overlap) gaps; Type 3 arranges >/< ladders.',
    goldenRule:
      'Total = Left + Right − 1 (never forget subtracting the person counted twice!).',
    beginnerPitfall:
      'Using Non-overlap gap formulas when Left + Right already exceeds Total.',
  },
  inequalities: {
    bigPicture:
      'Inequalities test whether a chain of >, ≥, =, <, ≤ signs creates a strict guaranteed path between two letters.',
    howTypesConnect:
      'Type 1 evaluates direct chains; Type 2 detects Either-Or splits (A ≥ B or 3-sign broken chains); Type 3 decodes symbol notations.',
    goldenRule:
      'Same-direction chains always go to the strongest sign (> beats ≥ beats =); opposite signs (< followed by >) break the chain.',
    beginnerPitfall:
      'Marking a broken-chain 2-conclusion pair as Either-Or when "=" is missing.',
  },
  'analytical-puzzles': {
    bigPicture:
      'Analytical Puzzles combine multi-variable clues—floors, boxes, days, colors, and selection teams—into a clean lookup table.',
    howTypesConnect:
      'Type 1 stacks floors/boxes vertically; Type 2 maps days/months/attributes in grids; Type 3 checks team selection conditions.',
    goldenRule:
      'Always anchor concrete fixed slots first, then test 2-case splits neatly side by side.',
    beginnerPitfall:
      'Reading "A is above B" as "A is immediately above B".',
  },
  'clocks-calendars-cubes': {
    bigPicture:
      'Clocks, Calendars & Cubes use compact modulo math: 360° dials for clocks, mod-7 odd days for calendars, and edge/face counts for painted cubes.',
    howTypesConnect:
      'Type 1 solves clock angles & mirrors; Type 2 shifts dates via leap/century odd days; Type 3 slices painted n×n×n cubes and opposite die faces.',
    goldenRule:
      'Memorize |30H − 5.5M|, century odd days (5, 3, 1, 0), and 3-face corners = Always 8.',
    beginnerPitfall:
      'Treating century years like 1900 as leap years (only multiples of 400 are century leap years!).',
  },
  'critical-reasoning': {
    bigPicture:
      'Critical Reasoning analyzes how real arguments work: isolating Evidence, spotting hidden Assumptions, testing Strengtheners/Weakeners, and filtering strict Inferences.',
    howTypesConnect:
      'Type 1 uses the Negation Test for Assumptions; Type 2 tests cause-effect Strengthen/Weaken; Type 3 checks strict text-forced Inferences.',
    goldenRule:
      'Never import outside real-world assumptions—judge strictly by the logic inside the 4 lines given.',
    beginnerPitfall:
      'Picking plausible real-world opinions that go way beyond what the paragraph supports.',
  },
  'course-of-action': {
    bigPicture:
      'Statement Reasoning evaluates practical administrative Courses of Action, Strong vs Weak debate arguments, and Cause-vs-Effect timelines.',
    howTypesConnect:
      'Type 1 judges problem-solving Course of Action; Type 2 separates logical vs superficial arguments; Type 3 tests chronological Cause & Effect.',
    goldenRule:
      'Cause must ALWAYS precede Effect in time; practical action solves the problem without extreme overreaction.',
    beginnerPitfall:
      'Marking harsh extreme bans as valid courses of action.',
  },
  'data-sufficiency': {
    bigPicture:
      'Data Sufficiency asks ONLY whether the given statements give enough information to reach ONE unique answer—you don’t need to finish every long calculation.',
    howTypesConnect:
      'Type 1 covers Quant/algebra sufficiency; Type 2 covers Ranking/Blood/Seating sufficiency; Type 3 tests 3-statement minimal combinations.',
    goldenRule:
      'Evaluate Statement I ALONE first, then Statement II ALONE (completely forgetting Statement I!), before ever combining.',
    beginnerPitfall:
      'Letting knowledge from Statement I leak into your check of Statement II alone, or forgetting ± roots in x² = k.',
  },
  'non-verbal': {
    bigPicture:
      'Non-Verbal Reasoning tests visual spatial transformations—reflections, unfolded paper cutouts, and step-by-step pattern matrices.',
    howTypesConnect:
      'Type 1 flips Left↔Right (mirror) vs Top↔Bottom (water); Type 2 unfolds punched creases symmetrically; Type 3 tracks rotation/addition rules.',
    goldenRule:
      'Track ONE anchor feature (a corner dot or arrow head) across options instead of visualizing the entire figure at once.',
    beginnerPitfall:
      'Confusing horizontal Water Reflection rules with vertical Mirror Reflection rules.',
  },

  // =========================================================================
  // QUANTITATIVE APTITUDE (14 CHAPTERS)
  // =========================================================================
  percentages: {
    bigPicture:
      'Percentages express ratios out of 100 and anchor Profit & Loss, SI/CI, Mixtures, and DI. Mastering fraction equivalents (1/2 to 1/16) replaces tedious multiplication with instant division.',
    howTypesConnect:
      'Type 1 masters base comparisons; Type 2 chains successive changes & price-consumption tradeoffs; Type 3 handles population growth and 2-set Venn percentages.',
    goldenRule:
      'Always check what comes right after "of" or "than"—that number is 100% your denominator.',
    beginnerPitfall:
      'Adding +10% and +10% as +20% instead of +21%, or putting the wrong base in denominators.',
  },
  'profit-loss': {
    bigPicture:
      'Profit & Loss tracks shopkeeper math across three numbers: Cost Price (CP), Marked Price (MP tag), and Selling Price (SP paid by customer).',
    howTypesConnect:
      'Type 1 links CP ↔ SP via profit/loss%; Type 2 links CP ↔ MP via discounts; Type 3 exposes false weights by measuring true goods leaving the store.',
    goldenRule:
      'Profit/Loss is always on CP; Discount is always on MP; Dishonest profit is always on True Weight given.',
    beginnerPitfall:
      'Applying discount on Cost Price or subtracting equal profit% and loss% to assume 0% change.',
  },
  'ratio-mixtures': {
    bigPicture:
      'Ratios, Partnerships & Mixtures compare relative shares—whether splitting ₹ in a business or blending liquids of different strengths.',
    howTypesConnect:
      'Type 1 combines & splits ratios; Type 2 weights business profit by Money × Months; Type 3 uses Alligation cross-subtraction & replacement formulas.',
    goldenRule:
      'Convert ratios to simple integer parts ("1 unit = ₹x") and use Alligation for any two-group blend.',
    beginnerPitfall:
      'Adding/subtracting raw numbers directly to ratio parts without using a multiplier x.',
  },
  'time-work': {
    bigPicture:
      'Time & Work measures how fast people or pipes complete a shared task. Using the LCM of days turns ugly fractions into clean whole-number daily rates!',
    howTypesConnect:
      'Type 1 solves combined & alternating work via LCM; Type 2 applies Man-Days-Hours & efficiency wages; Type 3 adds negative leak rates for pipes.',
    goldenRule:
      'Let Total Work = LCM of days; Daily Rate = Work ÷ Days; Wages follow work completed.',
    beginnerPitfall:
      'Adding days directly (e.g., 10 days + 20 days ≠ 30 days together—rates add, not days!).',
  },
  'tsd-boats-trains': {
    bigPicture:
      'Time, Speed & Distance relates how fast you move, how long you travel, and how far you get—scaling cleanly to moving trains and river currents.',
    howTypesConnect:
      'Type 1 handles unit conversion & harmonic average speed; Type 2 adds train lengths & relative speeds; Type 3 adds/subtracts stream speed for boats.',
    goldenRule:
      'Distance = Speed × Time; Opposite direction speeds ADD, Same direction speeds SUBTRACT; 18 km/h = 5 m/s.',
    beginnerPitfall:
      'Using simple average (u+v)/2 instead of 2uv/(u+v) for equal-distance round trips.',
  },
  'si-ci': {
    bigPicture:
      'Interest is the rent paid for borrowing money: Simple Interest pays flat rent on the original Principal every year, while Compound Interest compounds on top of past interest.',
    howTypesConnect:
      'Type 1 covers flat SI formulas; Type 2 captures CI compounding & 2-Yr/3-Yr CI−SI differences; Type 3 handles CI doubling clocks & installments.',
    goldenRule:
      '2-Year CI − SI difference = P(R/100)²—literally just 1 year of interest earned on Year-1 SI!',
    beginnerPitfall:
      'Forgetting to halve the rate and double the time periods for half-yearly compounding.',
  },
  'averages-ages': {
    bigPicture:
      'Averages balance unequal numbers to a fair-share midpoint; Age problems track constant age gaps across past, present, and future timelines.',
    howTypesConnect:
      'Type 1 handles group additions & swaps; Type 2 keeps age gaps constant across ratios; Type 3 blends weighted subgroup averages.',
    goldenRule:
      'For evenly spaced lists, Average = Exact Middle Term; Age differences between two people NEVER change.',
    beginnerPitfall:
      'Shifting only one person’s age forward by N years instead of shifting everyone in the ratio.',
  },
  'number-system': {
    bigPicture:
      'Number System reveals the DNA of integers—factors, prime powers, quick divisibility checks, cyclic last digits, and HCF/LCM properties.',
    howTypesConnect:
      'Type 1 tests divisibility & remainders; Type 2 tracks mod-4 unit digit cycles & trailing zeros; Type 3 applies First × Second = HCF × LCM.',
    goldenRule:
      'Digit sums test ÷3 and ÷9; last 1/2/3 digits test ÷2/4/8; powers mod 4 crack any unit digit.',
    beginnerPitfall:
      'Getting remainder 0 when dividing a power by 4 and using power 0 instead of power 4!',
  },
  algebra: {
    bigPicture:
      'Algebra compresses repeated arithmetic patterns into clean identities, quadratic root shortcuts, and polynomial remainders.',
    howTypesConnect:
      'Type 1 exploits (a±b)² and x + 1/x identities; Type 2 reads sum/product of quadratic roots without factoring; Type 3 applies Remainder Theorem & |x| intervals.',
    goldenRule:
      'Read α + β = −b/a and αβ = c/a directly from any quadratic instead of computing the full formula.',
    beginnerPitfall:
      'Forgetting the middle ±2 term when squaring (x + 1/x) or dropping negative modulus intervals.',
  },
  geometry: {
    bigPicture:
      'Geometry studies angles, triangles, circles, and polygons using invariant truths (like 180° inside every triangle and 360° exterior turn around every polygon).',
    howTypesConnect:
      'Type 1 solves triangle similarity & triples; Type 2 applies inscribed angles, cyclic quads & tangents; Type 3 covers regular polygons & coordinate geometry.',
    goldenRule:
      'Always hunt for right triangles (3-4-5, 5-12-13) and inscribed circle angles before writing equations.',
    beginnerPitfall:
      'Applying area ratio = side ratio instead of squaring sides (a² : b²) for similar shapes.',
  },
  mensuration: {
    bigPicture:
      'Mensuration measures 2D boundary/fill (Perimeter & Area) and 3D space/wrapping (Volume & Surface Area) across circles, prisms, cones, and spheres.',
    howTypesConnect:
      'Type 1 computes 2D triangles, circles & rhombuses; Type 2 computes 3D cubes, cylinders, cones & spheres; Type 3 handles recasting volumes & % scaling.',
    goldenRule:
      'Cone/Pyramid Volume = 1/3 of matching Cylinder/Prism; scaling edges by k scales Area by k² and Volume by k³.',
    beginnerPitfall:
      'Mixing up Radius vs Diameter, or forgetting the flat circular base when computing a solid hemisphere’s Total Surface Area (3πr²).',
  },
  'pc-probability': {
    bigPicture:
      'Permutations arrange items when Order Matters; Combinations pick teams when Order Doesn’t Matter; Probability simply compares Favorable Outcomes ÷ Total Outcomes.',
    howTypesConnect:
      'Type 1 counts arrangements & repeated letters; Type 2 counts team selections, handshakes & circular tables; Type 3 solves coins, dice, cards & balls.',
    goldenRule:
      'Whenever you see "At least one", calculate 1 − P(None)—it is almost always 5× faster.',
    beginnerPitfall:
      'Double-counting symmetric teams (using nPr when nCr is required) or forgetting (n−1)! on round tables.',
  },
  'progressions-logs-sets': {
    bigPicture:
      'APs step by constant addition, GPs step by constant multiplication, Logarithms extract unknown exponents, and Sets count group overlaps.',
    howTypesConnect:
      'Type 1 solves AP terms & sums; Type 2 solves GP terms & infinite halving sums; Type 3 converts log rules & 2/3-set Venn unions.',
    goldenRule:
      'Arithmetic Progression has (n − 1) steps to reach the nth term; Infinite GP requires |r| < 1.',
    beginnerPitfall:
      'Using n steps instead of (n − 1) steps in AP/GP nth-term formulas.',
  },
  'data-interpretation': {
    bigPicture:
      'Data Interpretation tests fast reading and smart approximation across real business tables, bar graphs, pie degrees, and story caselets.',
    howTypesConnect:
      'Type 1 extracts bar/table % growth & averages; Type 2 converts pie chart angles (360° = 100%); Type 3 organizes caselet text into neat 2D grids.',
    goldenRule:
      'Round messy decimals slightly when answer choices are well spaced, and compare fractions before multiplying huge totals.',
    beginnerPitfall:
      'Computing exact rupee values for two pie slices when you only needed the ratio of their angles!',
  },

  // =========================================================================
  // ENGLISH & VERBAL ABILITY (10 CHAPTERS)
  // =========================================================================
  'reading-comprehension': {
    bigPicture:
      'Reading Comprehension tests active reading: mapping the author’s core thesis, spotting shifts after "However / Yet", and distinguishing strict inferences from wild leaps.',
    howTypesConnect:
      'Type 1 captures Big-Picture Main Idea; Type 2 tests Inferences & Author Tone; Type 3 solves Contextual Vocab & Legal Principle-Fact passages.',
    goldenRule:
      'Read for Structure ("What job is each paragraph doing?"), not just memorizing trivia.',
    beginnerPitfall:
      'Picking an option simply because it sounds true in real life even though the passage never supported it.',
  },
  'para-jumbles': {
    bigPicture:
      'Para-Jumbles rebuild scrambled paragraphs by spotting opening statements and gluing Mandatory Pairs via Pronouns, Acronyms, and Cause-Effect links.',
    howTypesConnect:
      'Type 1 identifies openers & noun→pronoun links; Type 2 locks chronological/acronym mandatory pairs; Type 3 places inserted sentences accurately.',
    goldenRule:
      'An opening sentence introduces a full noun first; pronouns ("he", "this", "they") and pivots ("however") follow behind.',
    beginnerPitfall:
      'Starting a sequence with "Therefore" or "Such steps" just because the sentence sounds important.',
  },
  'odd-one-summary': {
    bigPicture:
      'Odd One Out, Paragraph Summary, and Paragraph Completion test whether you see the single unified argument tying a short paragraph together.',
    howTypesConnect:
      'Type 1 spots off-topic keyword bait; Type 2 captures full balanced summaries; Type 3 supplies a coherent closing sentence.',
    goldenRule:
      'In Summary questions, both the opening claim and the ending twist/resolution must be represented.',
    beginnerPitfall:
      'Falling for Odd-One-Out lines that repeat the same buzzword while switching to a completely unrelated angle.',
  },
  'cloze-test': {
    bigPicture:
      'Cloze Tests & Fillers blend grammar structure, surrounding tone, and natural word partnerships (collocations) to complete missing blanks.',
    howTypesConnect:
      'Type 1 fills single-blank context clues; Type 2 tests fixed prepositions & collocations; Type 3 pairs 2-blank conjunction logic.',
    goldenRule:
      'Skim the entire paragraph before filling Blank #1 so later clues don’t catch you by surprise.',
    beginnerPitfall:
      'Checking only the 2 words before the blank while missing the preposition or contrast sitting right after it.',
  },
  'error-spotting': {
    bigPicture:
      'Error Spotting scans sentences systematically for classic grammar slips: Nouns without plurals, Pronoun case, and Redundant double-words.',
    howTypesConnect:
      'Type 1 catches uncountable nouns (advice, news); Type 2 fixes I/me & who/whom cases; Type 3 trims redundancies (return back, cousin brother).',
    goldenRule:
      'Scan Noun → Pronoun → Verb → Redundancy left-to-right instead of relying on "what sounds fine".',
    beginnerPitfall:
      'Missing silent errors like "between you and I" or "pieces of advices" because they look familiar in casual speech.',
  },
  'sva-tenses-modifiers': {
    bigPicture:
      'Subject-Verb Agreement, Conditionals & Modifiers keep sentence grammar logically synchronized—making sure the true subject controls the verb and opening phrases touch their real doer.',
    howTypesConnect:
      'Type 1 enforces tricky SVA rules; Type 2 locks Since/For & Type 1–3 conditionals; Type 3 eliminates Dangling Modifiers & broken comparisons.',
    goldenRule:
      'Cross out comma-separated middle phrases ("as well as...") mentally to expose the true Subject + Verb pair.',
    beginnerPitfall:
      'Agreeing the verb with a plural noun right next to it in "One of the boys IS..." sentences.',
  },
  'prepositions-voice': {
    bigPicture:
      'Prepositions, Active-Passive Voice & Narration test mechanical precision in English transformations—never shifting tense during Voice swaps, and shifting 1 step back in Past Narration.',
    howTypesConnect:
      'Type 1 locks fixed prepositions (senior to, cope with); Type 2 transforms Active ↔ Passive; Type 3 converts Direct ↔ Indirect Speech.',
    goldenRule:
      'Active ↔ Passive NEVER changes tense; Direct → Indirect shifts tense back ONLY when the outside reporting verb is Past.',
    beginnerPitfall:
      'Adding "of" after "comprise" or converting Past Indefinite to Past Perfect inside Passive Voice.',
  },
  vocabulary: {
    bigPicture:
      'Vocabulary tests Synonyms/Antonyms, razor-thin Confusable Pairs (Affect/Effect), and idiomatic Phrasal Verbs (put off vs call off).',
    howTypesConnect:
      'Type 1 matches charge & intensity; Type 2 contrasts look-alike pairs; Type 3 decodes multi-word phrasal verbs.',
    goldenRule:
      'Tag every test word Positive (+), Negative (−), or Neutral first—it eliminates half the options immediately.',
    beginnerPitfall:
      'Picking a Synonym when the question asked for an Antonym, or mixing Stationary vs Stationery.',
  },
  'roots-one-word': {
    bigPicture:
      'Roots, One-Word Substitutions & Legal Maxims unlock thousands of formal words cleanly by breaking them into reusable Greek & Latin building blocks.',
    howTypesConnect:
      'Type 1 decodes prefixes/roots (Bene/Mal/Chron); Type 2 compresses definitions into 1 word (-cracy, -phobia); Type 3 nails Latin legal phrases.',
    goldenRule:
      '15 high-frequency roots decode dozens of unfamiliar words even if you’ve never seen them before.',
    beginnerPitfall:
      'Confusing "-cide" (killing) with "-cracy" (government) or "De facto" vs "De jure".',
  },
  'idioms-phrases': {
    bigPicture:
      'Idioms, Proverbs & Parts of Speech look beyond dictionary literalism to figurative imagery and how a word behaves inside a live sentence.',
    howTypesConnect:
      'Type 1 interprets figurative idioms; Type 2 unpacks classic proverbs; Type 3 classifies the same word acting as Noun, Verb, Adj, or Adv.',
    goldenRule:
      'Never pick the literal word-for-word meaning of an idiom, and judge Parts of Speech strictly by their job in that sentence.',
    beginnerPitfall:
      'Treating "Fast" or "Before" as having a single fixed part of speech regardless of context.',
  },
};

export function getChapterOverview(chapterId: string): ChapterOverviewGuide | null {
  return CHAPTER_OVERVIEWS[chapterId] || null;
}
