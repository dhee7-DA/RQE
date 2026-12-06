export type ArcadeMode = 'math' | 'vocab' | 'logic' | 'mixed';

export interface DrillItem {
  q: string;
  options: string[];
  ans: number;
  hint: string;
  tag: string;
}

export interface ArcadePersonalBest {
  bestScore: number;
  bestAccuracy: number;
  bestStreak: number;
  updatedAt: string;
}

const PB_STORAGE_KEY = 'rqe_speed_arcade_pb_v1';

function shuffleWithCorrect(correct: string, distractors: string[]): { options: string[]; ans: number } {
  const unique = [correct];
  for (const d of distractors) {
    if (!unique.includes(d)) unique.push(d);
    if (unique.length === 4) break;
  }
  const tagged = unique.map((val, idx) => ({ val, isCorrect: idx === 0 }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return {
    options: tagged.map((t) => t.val),
    ans: tagged.findIndex((t) => t.isCorrect),
  };
}

const FRACTION_TABLE: { frac: string; pct: string; dec: number; hint: string }[] = [
  { frac: '1/6', pct: '16.67%', dec: 16.67, hint: '100 / 6 = 16.67%' },
  { frac: '1/7', pct: '14.28%', dec: 14.28, hint: '100 / 7 ≈ 14.28%' },
  { frac: '1/8', pct: '12.5%', dec: 12.5, hint: '100 / 8 = 12.5%' },
  { frac: '1/9', pct: '11.11%', dec: 11.11, hint: '100 / 9 = 11.11%' },
  { frac: '1/11', pct: '9.09%', dec: 9.09, hint: '100 / 11 = 9.09%' },
  { frac: '1/12', pct: '8.33%', dec: 8.33, hint: '100 / 12 = 8.33%' },
  { frac: '1/14', pct: '7.14%', dec: 7.14, hint: '100 / 14 ≈ 7.14%' },
  { frac: '1/15', pct: '6.67%', dec: 6.67, hint: '100 / 15 = 6.67%' },
  { frac: '3/8', pct: '37.5%', dec: 37.5, hint: '3 × 12.5% = 37.5%' },
  { frac: '5/8', pct: '62.5%', dec: 62.5, hint: '5 × 12.5% = 62.5%' },
  { frac: '7/8', pct: '87.5%', dec: 87.5, hint: '7 × 12.5% = 87.5%' },
  { frac: '5/6', pct: '83.33%', dec: 83.33, hint: '100% − 16.67% = 83.33%' },
  { frac: '2/7', pct: '28.56%', dec: 28.56, hint: '2 × 14.28% = 28.56%' },
  { frac: '3/7', pct: '42.84%', dec: 42.84, hint: '3 × 14.28% = 42.84%' },
];

const PCT_SHORTCUTS: { pct: string; num: number; den: number }[] = [
  { pct: '12.5%', num: 1, den: 8 },
  { pct: '37.5%', num: 3, den: 8 },
  { pct: '62.5%', num: 5, den: 8 },
  { pct: '16.67%', num: 1, den: 6 },
  { pct: '14.28%', num: 1, den: 7 },
  { pct: '11.11%', num: 1, den: 9 },
  { pct: '9.09%', num: 1, den: 11 },
  { pct: '8.33%', num: 1, den: 12 },
];

function generateMathDrill(): DrillItem {
  const kind = Math.floor(Math.random() * 5);

  if (kind === 0) {
    // Fraction to percentage
    const item = FRACTION_TABLE[Math.floor(Math.random() * FRACTION_TABLE.length)];
    const pool = FRACTION_TABLE.filter((f) => f.pct !== item.pct).map((f) => f.pct);
    pool.sort(() => Math.random() - 0.5);
    const { options, ans } = shuffleWithCorrect(item.pct, pool.slice(0, 3));
    return { q: `${item.frac} as a percentage =`, options, ans, hint: item.hint, tag: 'Fraction → %' };
  }

  if (kind === 1) {
    // Squares 12..34
    const n = 12 + Math.floor(Math.random() * 23);
    const sq = n * n;
    const { options, ans } = shuffleWithCorrect(String(sq), [
      String(sq + 10),
      String(sq - 10),
      String(sq + 20),
      String(sq - 12),
    ]);
    return { q: `${n}² =`, options, ans, hint: `${n} × ${n} = ${sq}`, tag: 'Squares' };
  }

  if (kind === 2) {
    // Cubes 6..19
    const n = 6 + Math.floor(Math.random() * 14);
    const cb = n * n * n;
    const { options, ans } = shuffleWithCorrect(String(cb), [
      String(cb + 100),
      String(cb - 100),
      String(cb + 120),
      String(cb - 60),
    ]);
    return { q: `${n}³ =`, options, ans, hint: `${n} × ${n} × ${n} = ${cb}`, tag: 'Cubes' };
  }

  if (kind === 3) {
    // Percentage shortcut of clean multiple
    const sc = PCT_SHORTCUTS[Math.floor(Math.random() * PCT_SHORTCUTS.length)];
    const mult = (4 + Math.floor(Math.random() * 20)) * 5;
    const base = sc.den * mult;
    const val = sc.num * mult;
    const { options, ans } = shuffleWithCorrect(String(val), [
      String(val + sc.num * 5),
      String(Math.max(5, val - sc.num * 5)),
      String(val + 12),
      String(val + 8),
    ]);
    return {
      q: `${sc.pct} of ${base} =`,
      options,
      ans,
      hint: `${sc.pct} = ${sc.num}/${sc.den} ⇒ (${sc.num}/${sc.den}) × ${base} = ${val}`,
      tag: 'Percent Mental',
    };
  }

  // Fast multiplication (x * 15, x * 25, x * 12)
  const factor = [12, 15, 25][Math.floor(Math.random() * 3)];
  const a = 14 + Math.floor(Math.random() * 32);
  const prod = a * factor;
  const { options, ans } = shuffleWithCorrect(String(prod), [
    String(prod + factor),
    String(prod - factor),
    String(prod + 20),
    String(prod - 15),
  ]);
  return {
    q: `${a} × ${factor} =`,
    options,
    ans,
    hint:
      factor === 25
        ? `(${a} × 100) / 4 = ${prod}`
        : factor === 15
        ? `${a} × 10 + ${a} × 5 = ${prod}`
        : `${a} × 10 + ${a} × 2 = ${prod}`,
    tag: 'Speed Multiply',
  };
}

const VOCAB_BANK: { q: string; correct: string; distractors: string[]; hint: string }[] = [
  { q: 'Root "BENE" means:', correct: 'Good / Well', distractors: ['Bad / Evil', 'Time', 'Speak'], hint: 'Benevolent, Benefit, Benediction' },
  { q: 'Root "CHRON" means:', correct: 'Time', distractors: ['Place', 'Sound', 'Light'], hint: 'Chronology, Synchronous, Anachronism' },
  { q: 'Root "MAL" means:', correct: 'Bad / Evil', distractors: ['Good / Kind', 'Large', 'Water'], hint: 'Malevolent, Malice, Malign' },
  { q: 'Root "PHIL" means:', correct: 'Love', distractors: ['Fear', 'Hate', 'Wisdom'], hint: 'Philanthropy, Bibliophile, Philosophy' },
  { q: 'Root "PHOBIA" means:', correct: 'Irrational fear', distractors: ['Strong love', 'Worship', 'Forgetfulness'], hint: 'Claustrophobia, Xenophobia' },
  { q: 'Root "LOQU / LOC" means:', correct: 'Speak / Talk', distractors: ['Walk', 'Write', 'See'], hint: 'Eloquent, Loquacious, Soliloquy' },
  { q: 'Root "OMNI" means:', correct: 'All / Everywhere', distractors: ['One', 'Half', 'None'], hint: 'Omniscient, Omnipotent, Omnipresent' },
  { q: '"Bona fide" means:', correct: 'In good faith', distractors: ['In bad faith', 'By law', 'At first sight'], hint: 'Genuine / authentic' },
  { q: '"Prima facie" means:', correct: 'At first view / appearance', distractors: ['With bad intent', 'For the public good', 'Beyond authority'], hint: 'Legal maxim: on the first impression' },
  { q: '"Ultra vires" means:', correct: 'Beyond legal powers', distractors: ['Within powers', 'By the way', 'In secret'], hint: 'Contrast with Intra vires' },
  { q: '"Plutocracy" is rule by:', correct: 'The wealthy', distractors: ['Religious leaders', 'One monarch', 'The military'], hint: 'Pluto = Wealth' },
  { q: '"Theocracy" is rule by:', correct: 'Religious priests/laws', distractors: ['The elite', 'The mob', 'Technical experts'], hint: 'Theo = God' },
  { q: 'Antonym of "LUCID":', correct: 'Obscure', distractors: ['Clear', 'Pellucid', 'Transparent'], hint: 'Lucid = clear; Obscure = unclear' },
  { q: 'Synonym of "EPHEMERAL":', correct: 'Short-lived', distractors: ['Eternal', 'Monumental', 'Stubborn'], hint: 'Lasting for a very brief time' },
  { q: 'Synonym of "UBIQUITOUS":', correct: 'Omnipresent', distractors: ['Rare', 'Hidden', 'Fragile'], hint: 'Found everywhere' },
  { q: 'Antonym of "MITIGATE":', correct: 'Aggravate', distractors: ['Alleviate', 'Appease', 'Allay'], hint: 'Mitigate = lessen; Aggravate = worsen' },
  { q: 'One word: "A person who speaks many languages":', correct: 'Polyglot', distractors: ['Misogynist', 'Iconoclast', 'Ascetic'], hint: 'Poly = many, glot = tongue' },
  { q: 'One word: "A remedy for all diseases":', correct: 'Panacea', distractors: ['Placebo', 'Antidote', 'Epitaph'], hint: 'Pan = all, akos = cure' },
  { q: 'Idiom "Bite the bullet" means:', correct: 'Endure something painful bravely', distractors: ['Give up early', 'Speak recklessly', 'Celebrate prematurely'], hint: 'Face a tough situation with courage' },
  { q: 'Idiom "Burn the midnight oil" means:', correct: 'Work late into the night', distractors: ['Waste resources', 'Start a quarrel', 'Reveal a secret'], hint: 'Study or work late at night' },
];

const LOGIC_BANK: { q: string; correct: string; distractors: string[]; hint: string }[] = [
  { q: '"All A are B. No B is C." ⇒ No A is C?', correct: 'Definitely True', distractors: ['Definitely False', 'Uncertain'], hint: 'A ⊆ B and B ∩ C = ∅ ⇒ A ∩ C = ∅' },
  { q: '"All A are B" + "No A is B" is an Either-Or pair?', correct: 'False (Never Either-Or)', distractors: ['True (Always Either-Or)'], hint: 'Both can be false when Some A are B' },
  { q: '"Only a few A are B" implies:', correct: 'Some A are B AND Some A are not B', distractors: ['All A are B', 'No A is B'], hint: 'Twin positive + negative condition' },
  { q: 'Two "Some" statements yield a definite link between extreme terms?', correct: 'False', distractors: ['True'], hint: 'Minimum overlap can keep extremes disjoint' },
  { q: '"Some A are B. All B are C." ⇒ Some A are C?', correct: 'Definitely True', distractors: ['Definitely False', 'Uncertain'], hint: 'Overlap of A and B lies inside C' },
  { q: 'Complementary Either-Or pair requires:', correct: 'Same subject-predicate + 1 positive + 1 negative + both individually uncertain', distractors: ['Two positive conclusions', 'Both conclusions definitely true'], hint: 'Standard Either-Or rule (Some + No, or All + Some not)' },
  { q: 'If A > B ≥ C = D, then A > D is:', correct: 'Definitely True', distractors: ['Definitely False', 'Uncertain'], hint: 'Strict ">" dominates ≥ and =' },
  { q: 'If P ≥ Q and R > Q, relation between P and R is:', correct: 'Uncertain (Cannot be determined)', distractors: ['P > R', 'R > P'], hint: 'Opposite inequality directions (> vs <) break the chain' },
  { q: 'Angle between clock hands at 3:00 is:', correct: '90°', distractors: ['60°', '120°', '75°'], hint: '|30×3 − 5.5×0| = 90°' },
  { q: 'How many corners are painted on 3 faces in a painted n×n×n cube (n ≥ 2)?', correct: 'Always 8', distractors: ['6', '12', 'Depends on n'], hint: 'A cube always has exactly 8 corner vertices' },
  { q: 'Odd days in 100 ordinary+leap years combined:', correct: '5', distractors: ['0', '1', '3'], hint: '100 years = 24 leap + 76 normal ⇒ 124 ≡ 5 (mod 7)' },
  { q: 'Facing North, turning 90° clockwise then 180° anticlockwise leaves you facing:', correct: 'West', distractors: ['East', 'South', 'North'], hint: 'Net turn = 90° anticlockwise from North = West' },
];

export function nextArcadeDrill(mode: ArcadeMode): DrillItem {
  const chosenMode: Exclude<ArcadeMode, 'mixed'> =
    mode === 'mixed'
      ? (['math', 'vocab', 'logic'][Math.floor(Math.random() * 3)] as Exclude<ArcadeMode, 'mixed'>)
      : mode;

  if (chosenMode === 'math') return generateMathDrill();

  if (chosenMode === 'vocab') {
    const item = VOCAB_BANK[Math.floor(Math.random() * VOCAB_BANK.length)];
    const { options, ans } = shuffleWithCorrect(item.correct, item.distractors);
    return { q: item.q, options, ans, hint: item.hint, tag: 'Vocab & Roots' };
  }

  const item = LOGIC_BANK[Math.floor(Math.random() * LOGIC_BANK.length)];
  const { options, ans } = shuffleWithCorrect(item.correct, item.distractors);
  return { q: item.q, options, ans, hint: item.hint, tag: 'Logic Blitz' };
}

export function loadArcadePBs(): Record<string, ArcadePersonalBest> {
  try {
    const raw = localStorage.getItem(PB_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, ArcadePersonalBest>) : {};
  } catch {
    return {};
  }
}

export function saveArcadePB(
  key: string,
  score: number,
  accuracy: number,
  streak: number
): boolean {
  const all = loadArcadePBs();
  const prev = all[key];
  const isNewRecord = !prev || score > prev.bestScore;
  all[key] = {
    bestScore: Math.max(prev?.bestScore || 0, score),
    bestAccuracy: Math.max(prev?.bestAccuracy || 0, accuracy),
    bestStreak: Math.max(prev?.bestStreak || 0, streak),
    updatedAt: new Date().toISOString(),
  };
  try {
    localStorage.setItem(PB_STORAGE_KEY, JSON.stringify(all));
  } catch {
    // ignore storage quota
  }
  return isNewRecord;
}
