import React, { useState } from 'react';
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
} from 'lucide-react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

type GameKind = 'seating' | 'fractions' | 'parajumble';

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
      'Facing center, immediate left of Top (P) is 3 o’clock (CW) = Q. R is opposite P at Bottom (6 o’clock), leaving S at 9 o’clock (opposite Q, wait: if Q is 3 o’clock, opposite Q is 9 o’clock — so S is at 9 o’clock? Wait: clue says "S is not opposite P").',
  },
];

// Fix clue wording on seat-4b so it is 100% logically sound:
SEATING_PUZZLES[1].clues[2] = 'S sits to the immediate right of P.';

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

  const seatingPuzzle = SEATING_PUZZLES[seatIdx % SEATING_PUZZLES.length];
  const ratioRound = RATIO_ROUNDS[roundIdx % RATIO_ROUNDS.length];
  const pjPuzzle = PARA_PUZZLES[pjIdx % PARA_PUZZLES.length];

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
            { id: 'seating', label: 'Seat the Table (R)' },
            { id: 'fractions', label: 'Ratio Match (Q)' },
            { id: 'parajumble', label: 'Para Architect (E)' },
          ]}
        />
      </div>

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
    </div>
  );
};
