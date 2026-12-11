import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Layers, RotateCw, Check, X, Clock, Keyboard, Plus, Trash2, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { WaveText } from '../MotionBrew/wave-text';
import { showToast } from '../../services/toastService';

interface SRSCard {
  id: string;
  pillar: 'R' | 'Q' | 'E';
  front: string;
  back: string;
  isCustom?: boolean;
}

interface SRSMetaEntry {
  nextDueAt: number;
  reviews: number;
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
const SRS_META_KEY = 'rqe_srs_meta_v1';
const CUSTOM_CARDS_KEY = 'rqe_custom_srs_cards_v1';
const BOX_INTERVAL_DAYS: Record<number, number> = { 1: 0, 2: 1, 3: 3, 4: 7, 5: 14 };
const BOX_LABELS: Record<number, string> = {
  1: 'Now',
  2: '+1d',
  3: '+3d',
  4: '+7d',
  5: 'Mastered',
};

export const FlashcardsView: React.FC = () => {
  const [boxes, setBoxes] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(SRS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [meta, setMeta] = useState<Record<string, SRSMetaEntry>>(() => {
    try {
      const raw = localStorage.getItem(SRS_META_KEY);
      return raw ? (JSON.parse(raw) as Record<string, SRSMetaEntry>) : {};
    } catch {
      return {};
    }
  });

  const [customCards, setCustomCards] = useState<SRSCard[]>(() => {
    try {
      const raw = localStorage.getItem(CUSTOM_CARDS_KEY);
      return raw ? (JSON.parse(raw) as SRSCard[]) : [];
    } catch {
      return [];
    }
  });
  const [composerOpen, setComposerOpen] = useState(false);
  const [newPillar, setNewPillar] = useState<'R' | 'Q' | 'E'>('Q');
  const [newFront, setNewFront] = useState('');
  const [newBack, setNewBack] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const [pillarFilter, setPillarFilter] = useState<'ALL' | 'R' | 'Q' | 'E'>('ALL');
  const [boxFilter, setBoxFilter] = useState<number | null>(null);
  const [dueOnly, setDueOnly] = useState(false);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [nowTs, setNowTs] = useState(() => Date.now());

  const allCards = useMemo(() => [...customCards, ...SRS_DECK], [customCards]);

  const dueCount = useMemo(
    () =>
      allCards.filter((c) => {
        const m = meta[c.id];
        return !m || m.nextDueAt <= nowTs;
      }).length,
    [allCards, meta, nowTs]
  );

  const deck = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allCards.filter((c) => {
      if (pillarFilter !== 'ALL' && c.pillar !== pillarFilter) return false;
      const b = boxes[c.id] || 1;
      if (boxFilter !== null && b !== boxFilter) return false;
      if (dueOnly) {
        const m = meta[c.id];
        if (m && m.nextDueAt > nowTs) return false;
      }
      if (q && !c.front.toLowerCase().includes(q) && !c.back.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [allCards, pillarFilter, boxFilter, dueOnly, boxes, meta, nowTs, searchQuery]);

  const card = deck.length > 0 ? deck[idx % deck.length] : null;
  const boxNum = card ? boxes[card.id] || 1 : 1;
  const masteredCount = allCards.filter((c) => (boxes[c.id] || 1) >= 5).length;
  const masteryPct = Math.round((masteredCount / Math.max(1, allCards.length)) * 100);

  const boxCounts = [1, 2, 3, 4, 5].map((b) => ({
    box: b,
    count: allCards.filter((c) => (boxes[c.id] || 1) === b).length,
  }));

  const handleAddCustomCard = (e: React.FormEvent) => {
    e.preventDefault();
    const front = newFront.trim();
    const back = newBack.trim();
    if (!front || !back) return;
    const entry: SRSCard = {
      id: `custom-${Date.now()}`,
      pillar: newPillar,
      front,
      back,
      isCustom: true,
    };
    const next = [entry, ...customCards];
    setCustomCards(next);
    try {
      localStorage.setItem(CUSTOM_CARDS_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setNewFront('');
    setNewBack('');
    setComposerOpen(false);
    setIdx(0);
    setFlipped(false);
    showToast('Custom flashcard added to Box 1', 'success');
  };

  const handleDeleteCustomCard = (id: string) => {
    const next = customCards.filter((c) => c.id !== id);
    setCustomCards(next);
    try {
      localStorage.setItem(CUSTOM_CARDS_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    setFlipped(false);
    setIdx(0);
    showToast('Custom flashcard removed', 'info');
  };

  const gradeCard = useCallback(
    (known: boolean) => {
      if (!card) return;
      const currentBox = boxes[card.id] || 1;
      const nextBox = known ? Math.min(5, currentBox + 1) : 1;
      const nextBoxes = { ...boxes, [card.id]: nextBox };
      const days = BOX_INTERVAL_DAYS[nextBox] || 0;
      const ts = Date.now();
      const nextMeta: Record<string, SRSMetaEntry> = {
        ...meta,
        [card.id]: {
          nextDueAt: ts + days * 24 * 60 * 60 * 1000,
          reviews: (meta[card.id]?.reviews || 0) + 1,
        },
      };

      setBoxes(nextBoxes);
      setMeta(nextMeta);
      setNowTs(ts);

      try {
        localStorage.setItem(SRS_KEY, JSON.stringify(nextBoxes));
        localStorage.setItem(SRS_META_KEY, JSON.stringify(nextMeta));
      } catch {
        // ignore
      }

      recordStudySession(1, 1, known ? 1 : 0, known ? 8 : 2);
      if (nextBox === 5 && currentBox < 5) {
        triggerCelebration('🏆', 'Box 5 Mastered!', card.front.slice(0, 32));
      }
      setFlipped(false);
      setIdx((i) => (deck.length > 0 ? (i + 1) % deck.length : 0));
    },
    [card, boxes, meta, deck.length]
  );

  // Keyboard shortcuts: Space to flip, 1 = Reset, 2 = Promote
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === ' ') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (e.key === '1') {
        gradeCard(false);
      } else if (e.key === '2') {
        gradeCard(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gradeCard]);

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <Layers className="w-3.5 h-3.5" />
              <span>5-Box Leitner Spaced Repetition</span>
            </div>
            <WaveText
              text={`RQE Flashcards (${allCards.length} Cards)`}
              as="h1"
              strength={22}
              className="text-2xl font-black tracking-tight text-[var(--text-primary)]"
            />
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-[var(--text-secondary)] tabular-nums">
            <span>
              Due Today: <strong className="text-[var(--accent)]">{dueCount}</strong>
            </span>
            <span>
              Mastered: <strong className="text-[var(--success-text)]">{masteredCount}/{allCards.length}</strong> ({masteryPct}%)
            </span>
            <button
              type="button"
              onClick={() => setComposerOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{composerOpen ? 'Close' : 'Add Card'}</span>
            </button>
          </div>
        </div>

        {composerOpen && (
          <form
            onSubmit={handleAddCustomCard}
            className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-3"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">
                Create Custom SRS Card
              </span>
              <div className="flex items-center gap-1.5">
                {(['R', 'Q', 'E'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setNewPillar(p)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer ${
                      newPillar === p
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                    }`}
                  >
                    {p === 'R' ? 'Reasoning' : p === 'Q' ? 'Quant' : 'English'}
                  </button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                value={newFront}
                onChange={(e) => setNewFront(e.target.value)}
                placeholder="Front prompt or formula name..."
                required
                className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
              <input
                type="text"
                value={newBack}
                onChange={(e) => setNewBack(e.target.value)}
                placeholder="Back answer or rule..."
                required
                className="px-3 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-4 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
              >
                Save to Box 1
              </button>
            </div>
          </form>
        )}

        {/* Mastery Progress Bar */}
        <div className="h-1.5 w-full rounded-full bg-[var(--bg-base)] overflow-hidden border border-[var(--border-subtle)]">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${masteryPct}%` }}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SlidingSegmentedControl
            layoutGroupId="srs-pillar-filter"
            value={pillarFilter}
            onChange={(v) => {
              setPillarFilter(v);
              setIdx(0);
              setFlipped(false);
            }}
            options={[
              { id: 'ALL', label: 'All', count: allCards.length },
              { id: 'R', label: 'Reasoning', count: allCards.filter((c) => c.pillar === 'R').length },
              { id: 'Q', label: 'Quant', count: allCards.filter((c) => c.pillar === 'Q').length },
              { id: 'E', label: 'English', count: allCards.filter((c) => c.pillar === 'E').length },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIdx(0);
                  setFlipped(false);
                }}
                placeholder="Search cards..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] w-44"
              />
            </div>

            <button
              type="button"
              onClick={() => {
                setDueOnly((d) => !d);
                setIdx(0);
                setFlipped(false);
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold cursor-pointer transition-colors ${
                dueOnly
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>Due Only ({dueCount})</span>
            </button>
          </div>
        </div>

        {/* Leitner Box Filter Strip */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 pt-1">
          <button
            type="button"
            onClick={() => {
              setBoxFilter(null);
              setIdx(0);
              setFlipped(false);
            }}
            className={`p-2 rounded-xl border text-left text-[11px] font-mono cursor-pointer ${
              boxFilter === null
                ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
            }`}
          >
            <div>All Boxes</div>
            <div className="text-xs font-black">{allCards.length}</div>
          </button>
          {boxCounts.map(({ box, count }) => (
            <button
              key={box}
              type="button"
              onClick={() => {
                setBoxFilter(boxFilter === box ? null : box);
                setIdx(0);
                setFlipped(false);
              }}
              className={`p-2 rounded-xl border text-left text-[11px] font-mono cursor-pointer ${
                boxFilter === box
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              <div>
                Box {box} ({BOX_LABELS[box]})
              </div>
              <div className="text-xs font-black">{count}</div>
            </button>
          ))}
        </div>
      </div>

      {!card ? (
        <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] max-w-xl text-center space-y-2">
          <div className="text-sm font-bold text-[var(--text-primary)]">
            No cards match this filter
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Switch off &ldquo;Due Only&rdquo; or select &ldquo;All Boxes&rdquo; to keep reviewing.
          </p>
        </div>
      ) : (
        <div className="max-w-xl space-y-4">
          <motion.div
            onClick={() => setFlipped((f) => !f)}
            whileTap={{ scale: 0.99 }}
            className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] min-h-[220px] flex flex-col justify-between cursor-pointer shadow-sm"
          >
            <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
              <span className="px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                Pillar {card.pillar} · Box {boxNum}/5 ({BOX_LABELS[boxNum]}) · Card{' '}
                {(idx % deck.length) + 1}/{deck.length}
              </span>
              <div className="flex items-center gap-2">
                {card.isCustom && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteCustomCard(card.id);
                    }}
                    title="Delete custom card"
                    aria-label="Delete custom card"
                    className="p-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--error-text)] cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <span className="inline-flex items-center gap-1">
                  <RotateCw className="w-3 h-3" /> Tap or Space
                </span>
              </div>
            </div>

            <div className="py-6 text-center text-base sm:text-lg font-bold text-[var(--text-primary)] leading-relaxed">
              {flipped ? card.back : card.front}
            </div>

            <div className="text-[10px] font-mono text-center text-[var(--text-muted)]">
              {flipped ? 'Answer / Rule' : 'Prompt — Click or press Space to reveal'}
            </div>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => gradeCard(false)}
              className="flex-1 py-3 rounded-xl bg-[var(--error-bg)] border border-[var(--error-border)] text-[var(--error-text)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <X className="w-4 h-4" />
              <span>[1] Reset to Box 1</span>
            </button>
            <button
              type="button"
              onClick={() => gradeCard(true)}
              className="flex-1 py-3 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>[2] Promote to Box {Math.min(5, boxNum + 1)}</span>
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
            <Keyboard className="w-3.5 h-3.5" />
            <span>Shortcuts: Space = Flip · 1 = Reset · 2 = Promote</span>
          </div>
        </div>
      )}
    </div>
  );
};
