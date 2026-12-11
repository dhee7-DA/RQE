import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Gamepad2,
  RefreshCw,
  Sparkles,
  Users,
  Percent,
  AlignLeft,
  XCircle,
  GitBranch,
  Hash,
  SearchCheck,
} from 'lucide-react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { viewTransitionVariants } from '../../lib/motionTokens';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

type GameKind = 'seating' | 'syllogism' | 'fractions' | 'series' | 'parajumble' | 'grammar';

/* ── Game 1: Circular Seating Puzzle Builder ─────────────────────────── */
interface SeatingPuzzle {
  id: string;
  title: string;
  people: string[];
  clues: string[];
  // Clockwise starting from Top (12 o'clock)
  solution: string[];
  explanation: string;
}

const SEATING_PUZZLES: SeatingPuzzle[] = [
  {
    id: 'seat-4a',
    title: '4-Friend Round Table (Facing Center)',
    people: ['A', 'B', 'C', 'D'],
    clues: [
      'A sits at the Top (12 o’clock) seat.',
      'C sits directly opposite A.',
      'B sits to the immediate right of A (CCW when facing center).',
      'D occupies the remaining seat.',
    ],
    solution: ['A', 'D', 'C', 'B'],
    explanation:
      'Facing center, immediate right of Top (A) is 9 o’clock (CCW), so B sits at Left, C sits opposite A at Bottom, and D fills Right (3 o’clock).',
  },
  {
    id: 'seat-4b',
    title: '4-Analyst Strategy Pod (Facing Center)',
    people: ['P', 'Q', 'R', 'S'],
    clues: [
      'P sits at the Top (12 o’clock) seat.',
      'Q sits to the immediate left of P (CW when facing center).',
      'S is not opposite Q.',
      'R sits directly opposite P.',
    ],
    solution: ['P', 'Q', 'R', 'S'],
    explanation:
      'Facing center, immediate left of Top (P) is 3 o’clock (CW) = Q. R is opposite P at Bottom (6 o’clock), leaving S at 9 o’clock.',
  },
  {
    id: 'seat-4c',
    title: '4-Director Strategy Table (Facing Center)',
    people: ['M', 'N', 'O', 'K'],
    clues: [
      'M sits at the Bottom (6 o’clock) seat.',
      'K sits directly opposite M.',
      'N sits to the immediate right of K (CCW from Top = Left / 9 o’clock).',
      'O sits to the immediate left of K.',
    ],
    solution: ['K', 'O', 'M', 'N'],
    explanation:
      'K is opposite M (so K is at Top / 12 o’clock). Facing center, immediate right of K is 9 o’clock (Left) = N, and immediate left of K is 3 o’clock (Right) = O.',
  },
];

const SEAT_COORDS = [
  { x: 110, y: 28, label: 'Top' },
  { x: 192, y: 110, label: 'Right' },
  { x: 110, y: 192, label: 'Bottom' },
  { x: 28, y: 110, label: 'Left' },
];

/* ── Game 2: Fraction <-> Percentage Link Board ──────────────────────── */
interface RatioRound {
  id: string;
  title: string;
  pairs: { left: string; right: string }[];
  shuffledRight: string[];
}

const RATIO_ROUNDS: RatioRound[] = [
  {
    id: 'ratio-1',
    title: 'High-Frequency DI Fractions (Set A)',
    pairs: [
      { left: '1/7', right: '14.28%' },
      { left: '3/8', right: '37.5%' },
      { left: '1/9', right: '11.11%' },
      { left: '5/8', right: '62.5%' },
      { left: '1/12', right: '8.33%' },
      { left: '1/15', right: '6.67%' },
    ],
    shuffledRight: ['37.5%', '8.33%', '14.28%', '6.67%', '62.5%', '11.11%'],
  },
  {
    id: 'ratio-2',
    title: 'Advanced Profit & Mixture Fractions (Set B)',
    pairs: [
      { left: '2/7', right: '28.56%' },
      { left: '7/8', right: '87.5%' },
      { left: '1/11', right: '9.09%' },
      { left: '1/16', right: '6.25%' },
      { left: '5/6', right: '83.33%' },
      { left: '4/9', right: '44.44%' },
    ],
    shuffledRight: ['87.5%', '6.25%', '28.56%', '44.44%', '9.09%', '83.33%'],
  },
  {
    id: 'ratio-3',
    title: 'Squares, Cubes & Surds Speed Set (Set C)',
    pairs: [
      { left: '16²', right: '256' },
      { left: '17²', right: '289' },
      { left: '7³', right: '343' },
      { left: '12³', right: '1728' },
      { left: '√2', right: '1.414' },
      { left: '√3', right: '1.732' },
    ],
    shuffledRight: ['343', '1.732', '256', '1728', '289', '1.414'],
  },
];

/* ── Game 3: Para-Jumble Sequence Architect ──────────────────────────── */
interface ParaPuzzle {
  id: string;
  title: string;
  sentences: { key: string; text: string }[];
  correctOrder: string[];
  logicNote: string;
}

const PARA_PUZZLES: ParaPuzzle[] = [
  {
    id: 'pj-1',
    title: 'Urban Micro-Forests',
    sentences: [
      { key: 'A', text: 'As a result, ambient street temperatures drop by up to 2°C during peak summer.' },
      { key: 'B', text: 'Miyawaki micro-forests pack native saplings densely into small urban plots.' },
      { key: 'C', text: 'Unlike monoculture parks, these dense groves grow ten times faster.' },
      { key: 'D', text: 'Cities worldwide are adopting them to combat localized heat islands.' },
    ],
    correctOrder: ['B', 'C', 'A', 'D'],
    logicNote:
      'B introduces "Miyawaki micro-forests"; C links via "these dense groves"; A gives the cooling result; D concludes with global adoption ("them").',
  },
  {
    id: 'pj-2',
    title: 'Algorithmic Pricing',
    sentences: [
      { key: 'A', text: 'However, regulators warn that opaque pricing can erode consumer trust.' },
      { key: 'B', text: 'Dynamic algorithms adjust fares in real time based on demand spikes.' },
      { key: 'C', text: 'Ride-hailing platforms rely heavily on automated surge models.' },
      { key: 'D', text: 'Clear fare caps are therefore emerging as a middle-ground policy.' },
    ],
    correctOrder: ['C', 'B', 'A', 'D'],
    logicNote:
      'C introduces the subject (ride-hailing platforms); B explains how the models work; A pivots with "However"; D concludes with "therefore".',
  },
  {
    id: 'pj-3',
    title: 'Grid Battery Storage',
    sentences: [
      { key: 'A', text: 'Consequently, excess midday solar power is often curtailed or wasted.' },
      { key: 'B', text: 'Grid-scale lithium batteries solve this mismatch by storing daytime surpluses.' },
      { key: 'C', text: 'Solar output peaks at noon, whereas household demand spikes in the evening.' },
      { key: 'D', text: 'This stored energy is then dispatched cleanly during evening peak hours.' },
    ],
    correctOrder: ['C', 'A', 'B', 'D'],
    logicNote:
      'C sets up the timing mismatch; A states the consequence ("curtailed"); B introduces batteries to solve "this mismatch"; D closes with "This stored energy".',
  },
];

/* ── Game 4: Syllogism Trap Detector ─────────────────────────────────── */
interface SylPuzzle {
  id: string;
  tag: string;
  statements: string[];
  conclusions: [string, string];
  verdict: 'only1' | 'only2' | 'either' | 'neither' | 'both';
  explanation: string;
  vennLabels: [string, string, string];
}

const SYL_VERDICTS: { id: SylPuzzle['verdict']; label: string }[] = [
  { id: 'only1', label: 'Only I Follows' },
  { id: 'only2', label: 'Only II Follows' },
  { id: 'either', label: 'Either I or II' },
  { id: 'neither', label: 'Neither I nor II' },
  { id: 'both', label: 'Both I & II' },
];

const SYL_PUZZLES: SylPuzzle[] = [
  {
    id: 'syl-g1',
    tag: 'Only a Few Trap',
    statements: ['Only a few Pens are Books.', 'All Books are Papers.'],
    conclusions: ['I. Some Pens are Papers.', 'II. All Pens being Books is a possibility.'],
    verdict: 'only1',
    explanation:
      '"Only a few Pens are Books" means Some Pens are Books AND Some Pens are NOT Books. Thus All Pens can never be Books (II fails), while I definitely follows via Books → Papers.',
    vennLabels: ['Pens', 'Books', 'Papers'],
  },
  {
    id: 'syl-g2',
    tag: 'Classic Either-Or Pair',
    statements: ['Some Cats are Dogs.', 'No Dog is a Tiger.'],
    conclusions: ['I. Some Cats are Tigers.', 'II. No Cat is a Tiger.'],
    verdict: 'either',
    explanation:
      'Cats and Tigers have no direct link, so both I and II are individually uncertain. Because they form a complementary "Some + No" pair with identical terms, Either I or II follows.',
    vennLabels: ['Cats', 'Dogs', 'Tigers'],
  },
  {
    id: 'syl-g3',
    tag: 'Exclusive "Only" Lock',
    statements: ['Only Gold is Silver.', 'Some Gold is Bronze.'],
    conclusions: ['I. Some Silver is Bronze.', 'II. No Silver is Bronze.'],
    verdict: 'only2',
    explanation:
      '"Only Gold is Silver" = All Silver is Gold, and Silver is locked exclusively inside Gold (cannot overlap with Bronze). Hence No Silver is Bronze (II) definitely follows.',
    vennLabels: ['Gold', 'Silver', 'Bronze'],
  },
  {
    id: 'syl-g4',
    tag: 'All + No Trap',
    statements: ['Some Rivers are Lakes.', 'Some Lakes are Oceans.'],
    conclusions: ['I. All Rivers are Oceans.', 'II. No River is an Ocean.'],
    verdict: 'neither',
    explanation:
      '"All + No" is NEVER a valid Either-Or pair! Both can simultaneously be false (e.g., when Some Rivers are Oceans). Thus Neither I nor II follows.',
    vennLabels: ['Rivers', 'Lakes', 'Oceans'],
  },
];

/* ── Game 5: Number Series Pattern Decoder (Q) ──────────────────────── */
interface SeriesPuzzle {
  id: string;
  tag: string;
  terms: (number | string)[];
  diffs: string[];
  options: number[];
  answer: number;
  explanation: string;
}

const SERIES_PUZZLES: SeriesPuzzle[] = [
  {
    id: 'ser-1',
    tag: '2nd-Order Difference',
    terms: [7, 13, 25, 43, 67, '?'],
    diffs: ['+6', '+12', '+18', '+24', '+30'],
    options: [91, 95, 97, 101],
    answer: 97,
    explanation: 'Differences grow by +6 each step (+6, +12, +18, +24, +30). So 67 + 30 = 97.',
  },
  {
    id: 'ser-2',
    tag: '×2 ± Alternating',
    terms: [5, 11, 21, 43, 85, '?'],
    diffs: ['×2+1', '×2−1', '×2+1', '×2−1', '×2+1'],
    options: [169, 170, 171, 173],
    answer: 171,
    explanation: 'Alternating rule: ×2+1, ×2−1. Next step: 85 × 2 + 1 = 171.',
  },
  {
    id: 'ser-3',
    tag: 'Prime Squares − 1',
    terms: [3, 8, 24, 48, 120, '?'],
    diffs: ['2²−1', '3²−1', '5²−1', '7²−1', '11²−1', '13²−1'],
    options: [143, 168, 169, 195],
    answer: 168,
    explanation: 'Each term is (Prime)² − 1 for primes 2, 3, 5, 7, 11, 13. So 13² − 1 = 168.',
  },
];

/* ── Game 6: Interactive Grammar Error Spotter (E) ──────────────────── */
interface ErrorSpotPuzzle {
  id: string;
  tag: string;
  segments: string[];
  errorIdx: number; // 0..3 or 4 for No Error
  explanation: string;
}

const ERROR_SPOT_PUZZLES: ErrorSpotPuzzle[] = [
  {
    id: 'err-1',
    tag: 'Subject-Verb Agreement',
    segments: [
      'One of my closest friends',
      'have decided to pursue',
      'a career in constitutional law',
      'after graduation.',
    ],
    errorIdx: 1,
    explanation:
      '"One of + Plural Noun" ALWAYS takes a Singular Verb: replace "have decided" with "has decided".',
  },
  {
    id: 'err-2',
    tag: 'Correlative Conjunction',
    segments: [
      'No sooner did the bell ring',
      'when the students rushed out',
      'of the examination hall',
      'with relief.',
    ],
    errorIdx: 1,
    explanation:
      '"No sooner" is ALWAYS paired with "than" (never "when"): replace "when" with "than".',
  },
  {
    id: 'err-3',
    tag: 'Latin Comparative Trap',
    segments: [
      'The newly appointed analyst',
      'is senior than all other',
      'members on the quantitative',
      'research desk.',
    ],
    errorIdx: 1,
    explanation:
      'Adjectives ending in -ior (senior, junior, superior, prior) take "to", never "than".',
  },
];

export const LearningGamesDeck: React.FC = () => {
  const [game, setGame] = useState<GameKind>('seating');

  // Seating state
  const [seatIdx, setSeatIdx] = useState(0);
  const [selectedPerson, setSelectedPerson] = useState<string | null>('A');
  const [placedSeats, setPlacedSeats] = useState<(string | null)[]>([null, null, null, null]);
  const [seatResult, setSeatResult] = useState<'idle' | 'win' | 'fail'>('idle');

  // Fraction Link state
  const [roundIdx, setRoundIdx] = useState(0);
  const [pickedLeft, setPickedLeft] = useState<string | null>(null);
  const [matchedLefts, setMatchedLefts] = useState<string[]>([]);
  const [ratioMistakes, setRatioMistakes] = useState(0);

  // Para-Jumble state
  const [pjIdx, setPjIdx] = useState(0);
  const [pjOrder, setPjOrder] = useState<string[]>(() => PARA_PUZZLES[0].sentences.map((s) => s.key));
  const [pjResult, setPjResult] = useState<'idle' | 'win' | 'fail'>('idle');

  // Syllogism Trap state
  const [sylIdx, setSylIdx] = useState(0);
  const [sylPick, setSylPick] = useState<SylPuzzle['verdict'] | null>(null);

  // Series Decoder state
  const [serIdx, setSerIdx] = useState(0);
  const [serShowDiff, setSerShowDiff] = useState(false);
  const [serPick, setSerPick] = useState<number | null>(null);

  // Grammar Error Spotter state
  const [errIdx, setErrIdx] = useState(0);
  const [errPick, setErrPick] = useState<number | null>(null);

  const seatingPuzzle = SEATING_PUZZLES[seatIdx % SEATING_PUZZLES.length];
  const ratioRound = RATIO_ROUNDS[roundIdx % RATIO_ROUNDS.length];
  const pjPuzzle = PARA_PUZZLES[pjIdx % PARA_PUZZLES.length];
  const sylPuzzle = SYL_PUZZLES[sylIdx % SYL_PUZZLES.length];
  const serPuzzle = SERIES_PUZZLES[serIdx % SERIES_PUZZLES.length];
  const errPuzzle = ERROR_SPOT_PUZZLES[errIdx % ERROR_SPOT_PUZZLES.length];

  const handleSeatClick = (slotIndex: number) => {
    setSeatResult('idle');
    setPlacedSeats((prev) => {
      const next = [...prev];
      if (selectedPerson) {
        // Remove selectedPerson from any previous slot
        for (let i = 0; i < next.length; i++) {
          if (next[i] === selectedPerson) next[i] = null;
        }
        next[slotIndex] = selectedPerson;
        // Auto-select next unplaced person
        const remaining = seatingPuzzle.people.find((p) => !next.includes(p));
        setSelectedPerson(remaining || null);
      } else if (next[slotIndex]) {
        setSelectedPerson(next[slotIndex]);
        next[slotIndex] = null;
      }
      return next;
    });
  };

  const verifySeating = () => {
    if (placedSeats.some((s) => s === null)) {
      showToast('Place all 4 people around the table first', 'warning');
      return;
    }
    const isCorrect = placedSeats.every((p, i) => p === seatingPuzzle.solution[i]);
    if (isCorrect) {
      setSeatResult('win');
      recordStudySession(2, 1, 1, 20);
      triggerCelebration('🧠', 'Seating Solved!', '+20 XP earned');
    } else {
      setSeatResult('fail');
      showToast('Check CCW (Right) vs CW (Left) orientation and retry!', 'warning');
    }
  };

  const resetSeating = (nextPuzzleIdx = seatIdx) => {
    const p = SEATING_PUZZLES[nextPuzzleIdx % SEATING_PUZZLES.length];
    setSeatIdx(nextPuzzleIdx);
    setPlacedSeats([null, null, null, null]);
    setSelectedPerson(p.people[0]);
    setSeatResult('idle');
  };

  const handleRightPick = (rightVal: string) => {
    if (!pickedLeft) {
      showToast('Select a fraction on the left first', 'info');
      return;
    }
    const target = ratioRound.pairs.find((p) => p.left === pickedLeft);
    if (target && target.right === rightVal) {
      const nextMatched = [...matchedLefts, pickedLeft];
      setMatchedLefts(nextMatched);
      setPickedLeft(null);
      if (nextMatched.length === ratioRound.pairs.length) {
        recordStudySession(2, ratioRound.pairs.length, ratioRound.pairs.length, 25);
        triggerCelebration('⚡', 'All Pairs Linked!', `+25 XP (${ratioMistakes} misses)`);
      }
    } else {
      setRatioMistakes((m) => m + 1);
      setPickedLeft(null);
      showToast('Not a match — try another pair', 'warning');
    }
  };

  const resetRatioRound = (nextIdx = roundIdx) => {
    setRoundIdx(nextIdx);
    setPickedLeft(null);
    setMatchedLefts([]);
    setRatioMistakes(0);
  };

  const moveSentence = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= pjOrder.length) return;
    setPjResult('idle');
    setPjOrder((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  };

  const verifyParaJumble = () => {
    const isCorrect = pjOrder.every((k, i) => k === pjPuzzle.correctOrder[i]);
    if (isCorrect) {
      setPjResult('win');
      recordStudySession(2, 1, 1, 20);
      triggerCelebration('✍️', 'Sequence Locked!', '+20 XP earned');
    } else {
      setPjResult('fail');
      showToast('Look for pronoun links & contrast connectors!', 'warning');
    }
  };

  const switchParaPuzzle = (nextIdx: number) => {
    const nextP = PARA_PUZZLES[nextIdx % PARA_PUZZLES.length];
    setPjIdx(nextIdx);
    setPjOrder(nextP.sentences.map((s) => s.key));
    setPjResult('idle');
  };

  return (
    <div className="space-y-5">
      {/* Sub-navigation for the 3 interactive concept games */}
      <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
            <Gamepad2 className="w-3.5 h-3.5" />
            <span>Play-to-Learn Concept Mechanics (Game-Anything)</span>
          </div>
          <p className="text-xs text-[var(--text-secondary)] mt-0.5">
            Apply logic, fractions, and paragraph structure directly inside interactive puzzles.
          </p>
        </div>

        <SlidingSegmentedControl
          layoutGroupId="learning-game-tab"
          value={game}
          onChange={setGame}
          options={[
            { id: 'seating', label: 'Seat Table (R)' },
            { id: 'syllogism', label: 'Syllogism (R)' },
            { id: 'fractions', label: 'Ratio Match (Q)' },
            { id: 'series', label: 'Series (Q)' },
            { id: 'parajumble', label: 'Para-Jumble (E)' },
            { id: 'grammar', label: 'Error Spot (E)' },
          ]}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={game}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {/* GAME 1: CIRCULAR SEATING */}
      {game === 'seating' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <Users className="w-4 h-4" />
                <span>{seatingPuzzle.title}</span>
              </span>
              <button
                type="button"
                onClick={() => resetSeating((seatIdx + 1) % SEATING_PUZZLES.length)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Next Puzzle
              </button>
            </div>

            <ul className="space-y-2 text-xs text-[var(--text-secondary)] bg-[var(--bg-base)] p-4 rounded-2xl border border-[var(--border-subtle)]">
              {seatingPuzzle.clues.map((c, i) => (
                <li key={i} className="leading-relaxed">
                  <strong className="text-[var(--accent)] font-mono">{i + 1}.</strong> {c}
                </li>
              ))}
            </ul>

            <div className="space-y-2">
              <div className="text-[11px] font-mono text-[var(--text-muted)]">
                1. Pick person chip · 2. Click a seat on the circle:
              </div>
              <div className="flex flex-wrap gap-2">
                {seatingPuzzle.people.map((person) => {
                  const isPlaced = placedSeats.includes(person);
                  const isSel = selectedPerson === person;
                  return (
                    <button
                      key={person}
                      type="button"
                      onClick={() => setSelectedPerson(person)}
                      className={`w-10 h-10 rounded-xl font-mono font-black text-sm border cursor-pointer transition-all ${
                        isSel
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] scale-105'
                          : isPlaced
                          ? 'bg-[var(--bg-base)] text-[var(--text-muted)] border-[var(--border-subtle)] opacity-60'
                          : 'bg-[var(--bg-base)] text-[var(--text-primary)] border-[var(--border-strong)] hover:border-[var(--accent)]'
                      }`}
                    >
                      {person}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={verifySeating}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
              >
                Verify Arrangement
              </button>
              <button
                type="button"
                onClick={() => resetSeating(seatIdx)}
                className="px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
              >
                Clear Seats
              </button>
            </div>

            {seatResult !== 'idle' && (
              <div
                className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                  seatResult === 'win'
                    ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                    : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
                }`}
              >
                {seatResult === 'win' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>
                  {seatResult === 'win'
                    ? seatingPuzzle.explanation
                    : 'Arrangement mismatch. Remember: facing center, Left = Clockwise and Right = Counter-Clockwise.'}
                </span>
              </div>
            )}
          </div>

          {/* Interactive SVG Table */}
          <div className="lg:col-span-6 flex justify-center">
            <svg viewBox="0 0 220 220" className="w-60 h-60 select-none">
              <circle
                cx="110"
                cy="110"
                r="54"
                fill="var(--bg-base)"
                stroke="var(--border-strong)"
                strokeWidth="2"
              />
              <text
                x="110"
                y="114"
                textAnchor="middle"
                fill="var(--text-muted)"
                fontSize="10"
                fontFamily="monospace"
              >
                FACING IN
              </text>
              {SEAT_COORDS.map((coord, i) => {
                const occupant = placedSeats[i];
                return (
                  <g
                    key={coord.label}
                    onClick={() => handleSeatClick(i)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={coord.x}
                      cy={coord.y}
                      r="20"
                      fill={occupant ? 'var(--accent)' : 'var(--bg-surface)'}
                      stroke={occupant ? 'var(--accent)' : 'var(--border-strong)'}
                      strokeWidth="2"
                    />
                    <text
                      x={coord.x}
                      y={coord.y + 4}
                      textAnchor="middle"
                      fill={occupant ? 'var(--accent-contrast)' : 'var(--text-muted)'}
                      fontSize="12"
                      fontWeight="bold"
                      fontFamily="monospace"
                    >
                      {occupant || coord.label[0]}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* GAME 2: FRACTION <-> PERCENTAGE LINK */}
      {game === 'fractions' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <Percent className="w-4 h-4" />
                <span>{ratioRound.title}</span>
              </span>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Matched: {matchedLefts.length}/{ratioRound.pairs.length} · Misses: {ratioMistakes}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => resetRatioRound((roundIdx + 1) % RATIO_ROUNDS.length)}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Switch Set
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-xl">
            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                1. Pick Fraction
              </div>
              {ratioRound.pairs.map((p) => {
                const done = matchedLefts.includes(p.left);
                const active = pickedLeft === p.left;
                return (
                  <button
                    key={p.left}
                    type="button"
                    disabled={done}
                    onClick={() => setPickedLeft(p.left)}
                    className={`w-full p-3 rounded-xl border font-mono text-sm font-bold text-left transition-all ${
                      done
                        ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] opacity-60 cursor-default'
                        : active
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] cursor-pointer'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)] cursor-pointer'
                    }`}
                  >
                    {p.left}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                2. Match Percentage
              </div>
              {ratioRound.shuffledRight.map((rVal) => {
                const matchedPair = ratioRound.pairs.find(
                  (p) => p.right === rVal && matchedLefts.includes(p.left)
                );
                return (
                  <button
                    key={rVal}
                    type="button"
                    disabled={Boolean(matchedPair)}
                    onClick={() => handleRightPick(rVal)}
                    className={`w-full p-3 rounded-xl border font-mono text-sm font-bold text-left transition-all ${
                      matchedPair
                        ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] opacity-60 cursor-default'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)] cursor-pointer'
                    }`}
                  >
                    {rVal}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* GAME 3: PARA-JUMBLE ARCHITECT */}
      {game === 'parajumble' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <AlignLeft className="w-4 h-4" />
                <span>{pjPuzzle.title}</span>
              </span>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Reorder sentences from Top (Opening) to Bottom (Conclusion).
              </p>
            </div>
            <button
              type="button"
              onClick={() => switchParaPuzzle((pjIdx + 1) % PARA_PUZZLES.length)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Next Paragraph
            </button>
          </div>

          <div className="space-y-2">
            {pjOrder.map((key, index) => {
              const sentence = pjPuzzle.sentences.find((s) => s.key === key);
              if (!sentence) return null;
              return (
                <div
                  key={key}
                  className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="w-6 h-6 rounded-lg bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] font-mono font-bold text-xs flex items-center justify-center shrink-0">
                      {key}
                    </span>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {sentence.text}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      disabled={index === 0}
                      onClick={() => moveSentence(index, -1)}
                      aria-label="Move sentence up"
                      className="w-7 h-7 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === pjOrder.length - 1}
                      onClick={() => moveSentence(index, 1)}
                      aria-label="Move sentence down"
                      className="w-7 h-7 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={verifyParaJumble}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Verify Sequence ({pjOrder.join('-')})</span>
            </button>
          </div>

          {pjResult !== 'idle' && (
            <div
              className={`p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                pjResult === 'win'
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
              }`}
            >
              {pjResult === 'win' ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>
                {pjResult === 'win'
                  ? `Perfect (${pjPuzzle.correctOrder.join('-')})! ${pjPuzzle.logicNote}`
                  : 'Not quite coherent yet — pair the introductory noun before pronouns ("these", "them") and contrast words ("However").'}
              </span>
            </div>
          )}
        </div>
      )}

      {/* GAME 4: SYLLOGISM TRAP DETECTOR */}
      {game === 'syllogism' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <GitBranch className="w-4 h-4" />
                <span>{sylPuzzle.tag}</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setSylIdx((prev) => (prev + 1) % SYL_PUZZLES.length);
                  setSylPick(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Next Trap
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-3">
              <div>
                <div className="text-[10px] font-mono uppercase text-[var(--text-muted)] mb-1">
                  Statements
                </div>
                {sylPuzzle.statements.map((st, i) => (
                  <div key={i} className="text-xs sm:text-sm font-mono font-bold text-[var(--text-primary)]">
                    {st}
                  </div>
                ))}
              </div>
              <div className="border-t border-[var(--border-subtle)] pt-2.5">
                <div className="text-[10px] font-mono uppercase text-[var(--text-muted)] mb-1">
                  Conclusions
                </div>
                {sylPuzzle.conclusions.map((c, i) => (
                  <div key={i} className="text-xs font-mono text-[var(--text-secondary)]">
                    {c}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {SYL_VERDICTS.map((v) => {
                const picked = sylPick === v.id;
                const isAnswer = v.id === sylPuzzle.verdict;
                let cls =
                  'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
                if (sylPick) {
                  if (isAnswer) {
                    cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                  } else if (picked) {
                    cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                  }
                }
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => {
                      if (sylPick) return;
                      setSylPick(v.id);
                      if (v.id === sylPuzzle.verdict) {
                        recordStudySession(1, 1, 1, 20);
                        triggerCelebration('🎯', 'Trap Cleared!', '+20 XP earned');
                      } else {
                        recordStudySession(1, 1, 0, 4);
                      }
                    }}
                    className={`px-3 py-2 rounded-xl border text-xs font-mono cursor-pointer transition-colors ${cls}`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>

            {sylPick && (
              <div
                className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                  sylPick === sylPuzzle.verdict
                    ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                    : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
                }`}
              >
                {sylPick === sylPuzzle.verdict ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{sylPuzzle.explanation}</span>
              </div>
            )}
          </div>

          {/* Schematic 3-Set Venn SVG */}
          <div className="lg:col-span-5 flex justify-center">
            <svg viewBox="0 0 260 180" className="w-64 h-44 select-none">
              <circle
                cx="90"
                cy="92"
                r="52"
                fill="var(--accent)"
                fillOpacity="0.1"
                stroke="var(--accent)"
                strokeWidth="1.5"
              />
              <circle
                cx="145"
                cy="92"
                r="42"
                fill="var(--emerald)"
                fillOpacity="0.1"
                stroke="var(--emerald)"
                strokeWidth="1.5"
              />
              <circle
                cx="198"
                cy="92"
                r="42"
                fill="var(--gold)"
                fillOpacity="0.1"
                stroke="var(--gold)"
                strokeWidth="1.5"
              />
              <text x="64" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {sylPuzzle.vennLabels[0]}
              </text>
              <text x="145" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {sylPuzzle.vennLabels[1]}
              </text>
              <text x="212" y="96" textAnchor="middle" fill="var(--text-primary)" fontSize="11" fontFamily="monospace" fontWeight="bold">
                {sylPuzzle.vennLabels[2]}
              </text>
            </svg>
          </div>
        </div>
      )}

      {/* GAME 5: NUMBER SERIES PATTERN DECODER */}
      {game === 'series' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <Hash className="w-4 h-4" />
                <span>Number Series Pattern Decoder · {serPuzzle.tag}</span>
              </span>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Inspect the difference layer if needed, then pick the missing term.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSerShowDiff((d) => !d)}
                className={`px-3 py-1.5 rounded-xl border text-xs font-mono cursor-pointer ${
                  serShowDiff
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                {serShowDiff ? 'Hide Δ Layer' : 'Reveal Δ Layer'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSerIdx((i) => (i + 1) % SERIES_PUZZLES.length);
                  setSerPick(null);
                  setSerShowDiff(false);
                }}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Next Series
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {serPuzzle.terms.map((t, i) => (
              <div key={i} className="flex items-center gap-2">
                <div
                  className={`min-w-[54px] h-12 px-3 rounded-2xl border font-mono text-base font-black flex items-center justify-center ${
                    t === '?'
                      ? 'bg-[var(--badge-bg)] border-[var(--accent)] text-[var(--accent)]'
                      : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  {t === '?' && serPick !== null ? serPick : t}
                </div>
                {i < serPuzzle.terms.length - 1 && (
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">
                    {serShowDiff ? serPuzzle.diffs[i] : '→'}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 max-w-lg">
            {serPuzzle.options.map((opt) => {
              const picked = serPick === opt;
              const isAns = opt === serPuzzle.answer;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (serPick !== null) {
                if (isAns) {
                  cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                } else if (picked) {
                  cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (serPick !== null) return;
                    setSerPick(opt);
                    if (opt === serPuzzle.answer) {
                      recordStudySession(1, 1, 1, 20);
                      triggerCelebration('🔢', 'Pattern Cracked!', '+20 XP earned');
                    } else {
                      recordStudySession(1, 1, 0, 4);
                    }
                  }}
                  className={`py-2.5 rounded-xl border font-mono text-sm font-bold cursor-pointer transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {serPick !== null && (
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                serPick === serPuzzle.answer
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
              }`}
            >
              {serPick === serPuzzle.answer ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{serPuzzle.explanation}</span>
            </div>
          )}
        </div>
      )}

      {/* GAME 6: INTERACTIVE GRAMMAR ERROR SPOTTER */}
      {game === 'grammar' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
                <SearchCheck className="w-4 h-4" />
                <span>Interactive Error Spotter · {errPuzzle.tag}</span>
              </span>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">
                Click the exact flawed phrase directly inside the sentence below.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setErrIdx((i) => (i + 1) % ERROR_SPOT_PUZZLES.length);
                setErrPick(null);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Next Sentence
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {errPuzzle.segments.map((seg, i) => {
              const picked = errPick === i;
              const isErr = i === errPuzzle.errorIdx;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (errPick !== null) {
                if (isErr) {
                  cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                } else if (picked) {
                  cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                }
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (errPick !== null) return;
                    setErrPick(i);
                    if (i === errPuzzle.errorIdx) {
                      recordStudySession(1, 1, 1, 20);
                      triggerCelebration('✍️', 'Error Spotted!', '+20 XP earned');
                    } else {
                      recordStudySession(1, 1, 0, 4);
                    }
                  }}
                  className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm flex items-start gap-2.5 cursor-pointer transition-colors ${cls}`}
                >
                  <span className="px-1.5 py-0.5 rounded bg-[var(--badge-bg)] border border-[var(--badge-border)] font-mono text-[10px] text-[var(--accent)] shrink-0">
                    {String.fromCharCode(65 + i)}
                  </span>
                  <span>{seg}</span>
                </button>
              );
            })}
          </div>

          {errPick !== null && (
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2 ${
                errPick === errPuzzle.errorIdx
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
              }`}
            >
              {errPick === errPuzzle.errorIdx ? (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
              )}
              <span>{errPuzzle.explanation}</span>
            </div>
          )}
        </div>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
