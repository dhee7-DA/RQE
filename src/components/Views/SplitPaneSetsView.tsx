import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Columns2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Timer,
  Highlighter,
  ArrowRight,
  Type,
  Search,
} from 'lucide-react';
import { SPLIT_PANE_SETS } from '../../data/splitPaneSets';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { GradientText } from '../MotionBrew/gradient-text';
import { BlurText } from '../MotionBrew/blur-text';
import { viewTransitionVariants } from '../../lib/motionTokens';
import { recordStudySession } from '../../services/studyActivityService';
import { recordMistake } from '../../services/mistakeVaultService';
import { triggerCelebration } from '../../services/celebrationService';

const SPLIT_ANSWERS_KEY = 'rqe_split_pane_answers_v1';

export const SplitPaneSetsView: React.FC = () => {
  const [kindFilter, setKindFilter] = useState<'all' | 'rc-passage' | 'di-chart' | 'dilr-puzzle'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSetId, setSelectedSetId] = useState(SPLIT_PANE_SETS[0].id);
  const [answers, setAnswers] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(SPLIT_ANSWERS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, number>) : {};
    } catch {
      return {};
    }
  });
  const [highlightedParas, setHighlightedParas] = useState<Record<string, boolean>>({});
  const [textScale, setTextScale] = useState<'sm' | 'md' | 'lg'>('md');
  const [setElapsedSec, setSetElapsedSec] = useState(0);

  const visibleSets = SPLIT_PANE_SETS.filter((s) => {
    if (kindFilter !== 'all' && s.kind !== kindFilter) return false;
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return s.title.toLowerCase().includes(q) || s.examTag.toLowerCase().includes(q);
  });
  const activeSet =
    visibleSets.find((s) => s.id === selectedSetId) || visibleSets[0] || SPLIT_PANE_SETS[0];

  const solvedCount = activeSet.questions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = activeSet.questions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;
  const isSetComplete = solvedCount === activeSet.questions.length;

  useEffect(() => {
    if (isSetComplete) return;
    const id = window.setInterval(() => {
      setSetElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeSet.id, isSetComplete]);

  const selectSet = (id: string) => {
    setSelectedSetId(id);
    setSetElapsedSec(0);
  };

  const handleAnswer = (
    qId: string,
    optIdx: number,
    correctIdx: number,
    qText: string,
    opts: string[],
    exp: string
  ) => {
    if (answers[qId] !== undefined) return;
    setAnswers((prev) => {
      const next = { ...prev, [qId]: optIdx };
      try {
        localStorage.setItem(SPLIT_ANSWERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    const ok = optIdx === correctIdx;
    recordStudySession(1, 1, ok ? 1 : 0, ok ? 10 : 2);
    if (ok) {
      triggerCelebration('🎯', '+10 XP', activeSet.title);
    } else {
      recordMistake({
        id: qId,
        pillar: activeSet.pillar,
        chapterTitle: activeSet.title,
        examTag: activeSet.examTag,
        prompt: [qText],
        chosenOption: opts[optIdx] || '',
        correctOption: opts[correctIdx] || '',
        explanation: exp,
      });
    }
  };

  const resetSet = () => {
    setAnswers((prev) => {
      const next = { ...prev };
      for (const q of activeSet.questions) delete next[q.id];
      try {
        localStorage.setItem(SPLIT_ANSWERS_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    setSetElapsedSec(0);
  };

  const toggleParaHighlight = (paraIdx: number) => {
    const key = `${activeSet.id}-p${paraIdx}`;
    setHighlightedParas((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const activeSetIdx = visibleSets.findIndex((s) => s.id === activeSet.id);
  const nextSet =
    visibleSets.length > 0
      ? visibleSets[(Math.max(0, activeSetIdx) + 1) % visibleSets.length]
      : SPLIT_PANE_SETS[0];

  const maxBar = activeSet.chartBars
    ? Math.max(...activeSet.chartBars.map((b) => b.value), 1)
    : 1;

  const textSizeCls =
    textScale === 'sm'
      ? 'text-xs'
      : textScale === 'lg'
      ? 'text-sm sm:text-base'
      : 'text-xs sm:text-sm';

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <Columns2 className="w-3.5 h-3.5" />
              <span>CAT · CLAT · IBPS Split-Screen Lab</span>
            </div>
            <GradientText
              text="RC Passages, DI Charts & DILR Sets"
              as="h1"
              colors={['var(--text-primary)', 'var(--accent)', 'var(--emerald)']}
              className="text-2xl font-black tracking-tight"
            />
            <BlurText
              text="Sticky split-pane stimulus with paragraph highlighting, live timer & instant explanations."
              as="p"
              trigger="mount"
              stagger={0.03}
              duration={0.45}
              blur={6}
              className="text-xs text-[var(--text-muted)] mt-0.5"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono font-bold text-[var(--accent)] tabular-nums">
              <Timer className="w-3.5 h-3.5" />
              <span>{fmtTime(setElapsedSec)}</span>
            </span>
            <button
              type="button"
              onClick={resetSet}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer hover:border-[var(--border-strong)]"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset Set
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SlidingSegmentedControl
            layoutGroupId="split-pane-kind"
            value={kindFilter}
            onChange={(k) => {
              setKindFilter(k);
              const first =
                k === 'all' ? SPLIT_PANE_SETS[0] : SPLIT_PANE_SETS.find((s) => s.kind === k);
              if (first) selectSet(first.id);
            }}
            options={[
              { id: 'all', label: 'All Sets', count: SPLIT_PANE_SETS.length },
              { id: 'rc-passage', label: 'RC Passages' },
              { id: 'di-chart', label: 'DI Charts' },
              { id: 'dilr-puzzle', label: 'DILR Puzzles' },
            ]}
          />

          {/* Passage Reading Size + Search */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter sets..."
                className="pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] w-40"
              />
            </div>

            <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <Type className="w-3.5 h-3.5 text-[var(--text-muted)] ml-1.5" />
              {(['sm', 'md', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setTextScale(sz)}
                  className={`px-2 py-1 rounded-lg text-[11px] font-mono uppercase cursor-pointer ${
                    textScale === sz
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {visibleSets.map((s) => {
            const active = s.id === activeSet.id;
            const solvedInSet = s.questions.filter((q) => answers[q.id] !== undefined).length;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => selectSet(s.id)}
                className={`px-3 py-2 rounded-xl border text-left text-xs transition-all cursor-pointer ${
                  active
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div>{s.title}</div>
                <div className="text-[10px] font-mono opacity-80">
                  {s.examTag} · {solvedInSet}/{s.questions.length}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Split Pane: Sticky Left Stimulus + Right Linked Questions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSet.id}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start"
        >
        {/* Left Stimulus Pane */}
        <div className="lg:col-span-6 lg:sticky lg:top-20 p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
              {activeSet.title}
            </h2>
            <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
              {activeSet.examTag}
            </span>
          </div>

          {activeSet.paragraphs && (
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)]">
                <Highlighter className="w-3 h-3" />
                <span>Click any paragraph to highlight key lines</span>
              </div>
              <div className={`space-y-3 ${textSizeCls} text-[var(--text-secondary)] leading-relaxed font-editorial`}>
                {activeSet.paragraphs.map((p, idx) => {
                  const isHl = !!highlightedParas[`${activeSet.id}-p${idx}`];
                  return (
                    <p
                      key={idx}
                      onClick={() => toggleParaHighlight(idx)}
                      className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
                        isHl
                          ? 'bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-primary)]'
                          : 'hover:bg-[var(--bg-base)]'
                      }`}
                    >
                      {p}
                    </p>
                  );
                })}
              </div>
            </div>
          )}

          {activeSet.chartBars && (
            <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                Interactive SVG Bar Chart ({activeSet.chartUnit})
              </div>
              <svg viewBox="0 0 360 160" className="w-full h-auto" role="img" aria-label={activeSet.title}>
                <line x1="30" y1="130" x2="335" y2="130" stroke="var(--border-strong)" strokeWidth="1.5" />
                {activeSet.chartBars.map((bar, i) => {
                  const h = Math.round((bar.value / maxBar) * 95);
                  const x = 52 + i * 74;
                  return (
                    <g key={bar.label} className="vector-node">
                      <rect
                        x={x}
                        y={130 - h}
                        width="42"
                        height={h}
                        rx="6"
                        fill="var(--accent)"
                        fillOpacity={0.22 + i * 0.14}
                        stroke="var(--accent)"
                        strokeWidth="1.6"
                      />
                      <text x={x + 21} y={123 - h} textAnchor="middle" fill="var(--text-primary)" fontSize="10" fontFamily="var(--font-code)" fontWeight="700">
                        {bar.value}
                      </text>
                      <text x={x + 21} y="146" textAnchor="middle" fill="var(--text-muted)" fontSize="10" fontFamily="var(--font-code)">
                        {bar.label}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          )}

          {activeSet.tableHeaders && activeSet.tableRows && (
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-[var(--bg-base)] text-[var(--text-muted)]">
                  <tr>
                    {activeSet.tableHeaders.map((h) => (
                      <th key={h} className="px-3 py-2 border-b border-[var(--border-subtle)]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-subtle)]">
                  {activeSet.tableRows.map((row, idx) => (
                    <tr key={idx} className="bg-[var(--bg-surface)]">
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="px-3 py-2 text-[var(--text-primary)]">
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Right Linked Questions */}
        <div className="lg:col-span-6 space-y-4">
          {isSetComplete && (
            <div className="p-4 rounded-2xl bg-[var(--success-bg)] border border-[var(--success-border)] flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-mono font-bold text-[var(--success-text)]">
                Set Complete: {correctCount}/{activeSet.questions.length} correct in {fmtTime(setElapsedSec)}
              </div>
              {nextSet && nextSet.id !== activeSet.id && (
                <button
                  type="button"
                  onClick={() => selectSet(nextSet.id)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
                >
                  <span>Next Set</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}

          {activeSet.questions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3"
              >
                <div className="text-xs font-mono font-bold text-[var(--accent)]">
                  Question {qIdx + 1} of {activeSet.questions.length}
                </div>
                <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug">
                  {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((opt, optIdx) => {
                    const isRight = optIdx === q.correctIndex;
                    const isSelected = chosen === optIdx;
                    let cls =
                      'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                    if (isAnswered) {
                      if (isRight) cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold';
                      else if (isSelected) cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                      else cls = 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          handleAnswer(q.id, optIdx, q.correctIndex, q.question, q.options, q.explanation)
                        }
                        className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                          !isAnswered ? 'cursor-pointer' : 'cursor-default'
                        } ${cls}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {isAnswered && isSelected && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="p-3 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--accent)] font-mono">Solution: </strong>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
