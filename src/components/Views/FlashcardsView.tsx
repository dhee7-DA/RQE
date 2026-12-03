import React, { useState } from 'react';
import { Layers, RotateCw, Check, X } from 'lucide-react';
import { motion } from 'motion/react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';

interface SRSCard {
  id: string;
  pillar: 'R' | 'Q' | 'E';
  front: string;
  back: string;
}

const SRS_DECK: SRSCard[] = [
  // Reasoning (10)
  { id: 'srs-r1', pillar: 'R', front: 'Either-Or Golden Pairs in Syllogisms', back: '(1) Some + No   (2) All + Some Not (same order). NEVER All + No!' },
  { id: 'srs-r2', pillar: 'R', front: '"Only a few A are B" unpacks to:', back: 'Some A are B AND Some A are NOT B.' },
  { id: 'srs-r3', pillar: 'R', front: '"Only A are B" means:', back: 'All B are A, AND B is locked exclusively inside A (No B is C).' },
  { id: 'srs-r4', pillar: 'R', front: 'Clock Angle Formula', back: 'θ = |30H − 5.5M| (take 360° − θ if > 180°).' },
  { id: 'srs-r5', pillar: 'R', front: 'Clock Mirror & Water Time Shortcuts', back: 'Mirror = 11:60 − Time  |  Water = 18:30 − Time.' },
  { id: 'srs-r6', pillar: 'R', front: 'Century Odd Days (100, 200, 300, 400 yrs)', back: '5, 3, 1, 0 odd days respectively.' },
  { id: 'srs-r7', pillar: 'R', front: 'Painted Cube (n×n×n): 0-face & 1-face unpainted/painted', back: '0-face = (n − 2)³  |  1-face = 6(n − 2)²  |  2-face = 12(n − 2)  |  3-face = 8.' },
  { id: 'srs-r8', pillar: 'R', front: 'Order & Ranking Overlap Minimum Formula', back: 'Min Total = L + R − Between − 2 (when Between < min(L, R) − 1).' },
  { id: 'srs-r9', pillar: 'R', front: 'Circular Seating Facing Center: Left vs Right', back: 'Right = Counter-Clockwise (CCW)  |  Left = Clockwise (CW).' },
  { id: 'srs-r10', pillar: 'R', front: 'Critical Reasoning: Assumption Negation Test', back: 'Negate the option: if the conclusion collapses, it is a valid assumption.' },

  // Quant (10)
  { id: 'srs-q1', pillar: 'Q', front: 'CP / MP Ratio Shortcut', back: 'CP / MP = (100 − Discount%) / (100 + Profit%).' },
  { id: 'srs-q2', pillar: 'Q', front: '2-Year & 3-Year CI − SI Difference', back: '2-Yr = P(R/100)²  |  3-Yr = P(R/100)²(3 + R/100).' },
  { id: 'srs-q3', pillar: 'Q', front: 'Average Speed for Equal Distances (u, v)', back: '2uv / (u + v) — Harmonic Mean.' },
  { id: 'srs-q4', pillar: 'Q', front: 'Fraction Equivalents: 1/7, 1/8, 1/9, 1/12', back: '1/7 = 14.28%, 1/8 = 12.5%, 1/9 = 11.11%, 1/12 = 8.33%.' },
  { id: 'srs-q5', pillar: 'Q', front: 'Successive +x% and −x% Net Change', back: 'Always a net decrease of (x² / 100)%.' },
  { id: 'srs-q6', pillar: 'Q', front: 'Boat Speed (b) & Stream Speed (s) from D, U', back: 'b = (D + U) / 2  |  s = (D − U) / 2.' },
  { id: 'srs-q7', pillar: 'Q', front: 'If x + 1/x = k, find x² + 1/x² and x³ + 1/x³', back: 'x² + 1/x² = k² − 2  |  x³ + 1/x³ = k³ − 3k.' },
  { id: 'srs-q8', pillar: 'Q', front: 'Polygon Exterior Angle & Diagonals', back: 'Each Exterior = 360° / n  |  Diagonals = n(n − 3) / 2.' },
  { id: 'srs-q9', pillar: 'Q', front: '3D Volume: Cylinder, Cone, Sphere, Hemisphere', back: 'Cyl = πr²h | Cone = ⅓πr²h | Sphere = ⁴⁄₃πr³ | Hemi TSA = 3πr².' },
  { id: 'srs-q10', pillar: 'Q', front: 'Repeated Replacement Milk-Water Formula', back: 'Pure Left = Total × (1 − Replaced / Total)ⁿ.' },

  // English (10)
  { id: 'srs-e1', pillar: 'E', front: 'No sooner ... ?  |  Hardly / Scarcely ... ?', back: 'No sooner ... THAN  |  Hardly / Scarcely ... WHEN.' },
  { id: 'srs-e2', pillar: 'E', front: 'Disinterested vs Uninterested', back: 'Disinterested = Impartial/Unbiased; Uninterested = Bored.' },
  { id: 'srs-e3', pillar: 'E', front: 'SVA: "As well as / Along with" vs "Neither...nor"', back: 'Along with → 1st Subject  |  Neither...nor → Nearest Subject.' },
  { id: 'srs-e4', pillar: 'E', front: '"A number of" vs "The number of"', back: 'A number of + Plural Verb  |  The number of + Singular Verb.' },
  { id: 'srs-e5', pillar: 'E', front: 'Latin Comparatives (Senior, Junior, Prefer)', back: 'Always take "TO", never "than".' },
  { id: 'srs-e6', pillar: 'E', front: 'Type 3 Conditional ("If + had + V3")', back: 'Main clause MUST use "would have + V3".' },
  { id: 'srs-e7', pillar: 'E', front: 'Bona fide vs Mala fide  |  De facto vs De jure', back: 'Bona=Good faith, Mala=Bad faith | De facto=In fact, De jure=By law.' },
  { id: 'srs-e8', pillar: 'E', front: 'Plutocracy vs Theocracy vs Oligarchy', back: 'Pluto=Wealth, Theo=Religion/God, Olig=Few.' },
  { id: 'srs-e9', pillar: 'E', front: 'Infallible vs Invincible', back: 'Infallible = Never makes mistakes; Invincible = Cannot be defeated.' },
  { id: 'srs-e10', pillar: 'E', front: 'Affect vs Effect', back: 'Affect = Verb (to influence); Effect = Noun (result).' },
];

const SRS_KEY = 'rqe_srs_boxes_v1';

export const FlashcardsView: React.FC = () => {
  const [boxes, setBoxes] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(SRS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [pillarFilter, setPillarFilter] = useState<'ALL' | 'R' | 'Q' | 'E'>('ALL');
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const deck = pillarFilter === 'ALL' ? SRS_DECK : SRS_DECK.filter((c) => c.pillar === pillarFilter);
  const card = deck[idx % deck.length];
  const boxNum = boxes[card.id] || 1;
  const masteredCount = SRS_DECK.filter((c) => (boxes[c.id] || 1) >= 5).length;

  const gradeCard = (known: boolean) => {
    const nextBox = known ? Math.min(5, boxNum + 1) : 1;
    const next = { ...boxes, [card.id]: nextBox };
    setBoxes(next);
    try {
      localStorage.setItem(SRS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    recordStudySession(1, 1, known ? 1 : 0, known ? 8 : 2);
    setFlipped(false);
    setIdx((i) => (i + 1) % deck.length);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>5-Box Leitner Spaced Repetition</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
              RQE Flashcards ({SRS_DECK.length} High-Yield Cards)
            </h1>
          </div>
          <div className="text-xs font-mono text-[var(--text-secondary)] tabular-nums">
            Mastered (Box 5): <strong className="text-[var(--accent)]">{masteredCount}</strong> / {SRS_DECK.length}
          </div>
        </div>

        <SlidingSegmentedControl
          layoutGroupId="srs-pillar-filter"
          value={pillarFilter}
          onChange={(v) => {
            setPillarFilter(v);
            setIdx(0);
            setFlipped(false);
          }}
          options={[
            { id: 'ALL', label: 'All', count: SRS_DECK.length },
            { id: 'R', label: 'Reasoning', count: 10 },
            { id: 'Q', label: 'Quant', count: 10 },
            { id: 'E', label: 'English', count: 10 },
          ]}
        />
      </div>

      <div className="max-w-xl space-y-4">
        <motion.div
          onClick={() => setFlipped((f) => !f)}
          whileTap={{ scale: 0.99 }}
          className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] min-h-[220px] flex flex-col justify-between cursor-pointer shadow-sm"
        >
          <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
            <span className="px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
              Pillar {card.pillar} · Box {boxNum}/5 · Card {(idx % deck.length) + 1}/{deck.length}
            </span>
            <span className="inline-flex items-center gap-1">
              <RotateCw className="w-3 h-3" /> Tap to flip
            </span>
          </div>

          <div className="py-6 text-center text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
            {flipped ? card.back : card.front}
          </div>

          <div className="text-[10px] font-mono text-center text-[var(--text-muted)]">
            {flipped ? 'Answer / Rule' : 'Prompt — Click to reveal'}
          </div>
        </motion.div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => gradeCard(false)}
            className="flex-1 py-3 rounded-xl bg-[var(--error-bg)] border border-[var(--error-border)] text-[var(--error-text)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <X className="w-4 h-4" />
            <span>Reset to Box 1</span>
          </button>
          <button
            type="button"
            onClick={() => gradeCard(true)}
            className="flex-1 py-3 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Promote to Box {Math.min(5, boxNum + 1)}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
