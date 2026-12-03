import React, { useState } from 'react';
import { Zap, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';

interface DrillItem {
  q: string;
  options: string[];
  ans: number;
  hint: string;
}

const SPEED_MATH_DRILLS: DrillItem[] = [
  { q: '1/7 as a percentage =', options: ['14.28%', '16.67%', '12.5%', '11.11%'], ans: 0, hint: '100 / 7 = 14.28%' },
  { q: '1/8 as a percentage =', options: ['12.5%', '11.11%', '14.28%', '8.33%'], ans: 0, hint: '100 / 8 = 12.5%' },
  { q: '17² =', options: ['289', '279', '299', '269'], ans: 0, hint: '17 × 17 = 289' },
  { q: '12³ =', options: ['1728', '1331', '1440', '2197'], ans: 0, hint: '12 × 12 × 12 = 1728' },
  { q: '37.5% of 160 =', options: ['60', '56', '64', '48'], ans: 0, hint: '37.5% = 3/8 ⇒ (3/8)×160 = 60' },
  { q: '1/12 as a percentage =', options: ['8.33%', '9.09%', '7.14%', '6.67%'], ans: 0, hint: '100 / 12 = 8.33%' },
];

const VOCAB_DRILLS: DrillItem[] = [
  { q: 'Root "BENE" means:', options: ['Good / Well', 'Bad / Evil', 'Time', 'Speak'], ans: 0, hint: 'Benevolent, Benefit' },
  { q: 'Root "CHRON" means:', options: ['Time', 'Place', 'Sound', 'Light'], ans: 0, hint: 'Chronology, Synchronous' },
  { q: '"Bona fide" means:', options: ['In good faith', 'In bad faith', 'By law', 'At first sight'], ans: 0, hint: 'Genuine / Good faith' },
  { q: '"Plutocracy" is rule by:', options: ['The wealthy', 'Religious leaders', 'One monarch', 'The military'], ans: 0, hint: 'Pluto = Wealth' },
  { q: 'Antonym of "LUCID":', options: ['Obscure', 'Clear', 'Pellucid', 'Bright'], ans: 0, hint: 'Lucid = clear; Obscure = unclear' },
];

const SYLLOGISM_DRILLS: DrillItem[] = [
  { q: '"All A are B. No B is C." ⇒ No A is C?', options: ['Definitely True', 'Definitely False', 'Uncertain'], ans: 0, hint: 'A ⊆ B and B ∩ C = ∅' },
  { q: '"All A are B" + "No A is B" is an Either-Or pair?', options: ['False (Never Either-Or)', 'True (Always Either-Or)'], ans: 0, hint: 'Both can be false when Some A are B' },
  { q: '"Only a few A are B" implies:', options: ['Some A are B AND Some A are not B', 'All A are B', 'No A is B'], ans: 0, hint: 'Twin positive + negative' },
  { q: 'Two "Some" statements yield a definite link between extreme terms?', options: ['False', 'True'], ans: 0, hint: 'Minimum overlap can keep extremes disjoint' },
];

export const SpeedArcadeView: React.FC = () => {
  const [mode, setMode] = useState<'math' | 'vocab' | 'logic'>('math');
  const [idx, setIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const deck = mode === 'math' ? SPEED_MATH_DRILLS : mode === 'vocab' ? VOCAB_DRILLS : SYLLOGISM_DRILLS;
  const item = deck[idx % deck.length];

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    const ok = optIdx === item.ans;
    if (ok) setScore((s) => s + 1);
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 5 : 1);
  };

  const nextItem = () => {
    setPicked(null);
    setIdx((i) => (i + 1) % deck.length);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5" />
              <span>Reflex &amp; Speed Drills</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
              RQE Speed Arcade
            </h1>
          </div>
          <div className="text-xs font-mono font-bold text-[var(--text-primary)] tabular-nums">
            Session Score: <span className="text-[var(--accent)]">{score}</span>
          </div>
        </div>

        <SlidingSegmentedControl
          layoutGroupId="arcade-mode"
          value={mode}
          onChange={(v) => {
            setMode(v);
            setIdx(0);
            setPicked(null);
          }}
          options={[
            { id: 'math', label: 'Speed Math' },
            { id: 'vocab', label: 'Vocab & Roots' },
            { id: 'logic', label: 'Syllogism Blitz' },
          ]}
        />
      </div>

      <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4 max-w-2xl">
        <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
          <span>Card {(idx % deck.length) + 1} / {deck.length}</span>
          <button
            type="button"
            onClick={() => {
              setIdx(0);
              setScore(0);
              setPicked(null);
            }}
            className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" /> Reset
          </button>
        </div>

        <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--text-primary)]">
          {item.q}
        </h2>

        <div className="space-y-2">
          {item.options.map((opt, oIdx) => {
            const isDone = picked !== null;
            const isRight = oIdx === item.ans;
            const isChosen = picked === oIdx;
            let cls = 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
            if (isDone) {
              if (isRight) cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
              else if (isChosen) cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
            }
            return (
              <button
                key={oIdx}
                type="button"
                disabled={isDone}
                onClick={() => handlePick(oIdx)}
                className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between cursor-pointer ${cls}`}
              >
                <span>{opt}</span>
                {isDone && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                {isDone && isChosen && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
              </button>
            );
          })}
        </div>

        {picked !== null && (
          <div className="flex items-center justify-between gap-3 pt-2">
            <span className="text-xs font-mono text-[var(--text-secondary)]">
              Tip: {item.hint}
            </span>
            <button
              type="button"
              onClick={nextItem}
              className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer shrink-0"
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
