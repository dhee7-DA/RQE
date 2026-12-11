import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Eye, EyeOff, RefreshCw, Sparkles } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

const SPOTLIGHT_RULES = [
  {
    pillar: 'Reasoning (R)',
    cue: 'Syllogism: "Only A are B"',
    rule: 'Translates to "All B are A" — B is locked exclusively inside A and cannot relate to any third element.',
  },
  {
    pillar: 'Quantitative (Q)',
    cue: 'CP / MP Discount-Profit Shortcut',
    rule: 'CP / MP = (100 − Discount%) / (100 + Profit%) — skips intermediate SP calculation.',
  },
  {
    pillar: 'English (E)',
    cue: 'Dangling Modifier Rule',
    rule: 'The subject right after an opening "-ing" participle phrase must be the actual doer of that action.',
  },
  {
    pillar: 'Quantitative (Q)',
    cue: '2-Year & 3-Year CI − SI Difference',
    rule: '2-Yr Diff = P(R/100)²  |  3-Yr Diff = P(R/100)²(3 + R/100).',
  },
  {
    pillar: 'Reasoning (R)',
    cue: 'Clock Angle & Mirror Time',
    rule: 'Angle θ = |30H − 5.5M|  |  Mirror Time = 11:60 − Actual Time.',
  },
  {
    pillar: 'English (E)',
    cue: 'Nearest-Subject Agreement',
    rule: 'With "Neither...nor" and "Either...or", the verb agrees with the nearest subject; with "As well as", it agrees with the first.',
  },
];

export const DailyFormulaCard: React.FC = () => {
  const { setActiveTab } = useTheme();
  const [idx, setIdx] = useState(0);
  const [masked, setMasked] = useState(false);

  const item = SPOTLIGHT_RULES[idx % SPOTLIGHT_RULES.length];

  return (
    <div className="p-4 sm:p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col md:flex-row md:items-center justify-between gap-4">
      <div className="space-y-1.5 min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[10px] font-mono font-bold text-[var(--accent)]">
            <Sparkles className="w-3 h-3" />
            <span>Formula &amp; Rule Spotlight</span>
          </span>
          <span className="text-[10px] font-mono text-[var(--text-muted)]">{item.pillar}</span>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="space-y-1"
          >
            <div className="text-sm font-bold text-[var(--text-primary)]">{item.cue}</div>
            <p
              className={`text-xs font-mono leading-relaxed transition-all ${
                masked ? 'blur-[4px] select-none text-[var(--text-muted)]' : 'text-[var(--text-secondary)]'
              }`}
            >
              {item.rule}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => setMasked((m) => !m)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          {masked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
          <span>{masked ? 'Reveal' : 'Hide Rule'}</span>
        </button>

        <button
          type="button"
          onClick={() => setIdx((prev) => (prev + 1) % SPOTLIGHT_RULES.length)}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Next Tip</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('cheatsheets')}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
        >
          <span>All Cheatsheets</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
