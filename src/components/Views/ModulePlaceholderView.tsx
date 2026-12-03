import React from 'react';
import { ArrowLeft, Layers } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getExamProfile } from '../../data/examProfiles';
import type { ActiveViewTab } from '../../types/rqe';

interface ModulePlaceholderViewProps {
  tab: Exclude<ActiveViewTab, 'overview'>;
}

const MODULE_META: Record<Exclude<ActiveViewTab, 'overview'>, { title: string; subtitle: string; phase: string }> = {
  reasoning: {
    title: 'Reasoning (R) Workbench',
    subtitle: 'Collapsible topic tiles, 4-mode comprehension lab & lazy-loaded practice packs for CAT, CLAT, IBPS, SSC & CSAT.',
    phase: 'Phase 2',
  },
  quant: {
    title: 'Quantitative Aptitude (Q) Workbench',
    subtitle: 'Arithmetic, Algebra, Geometry, Number System, Modern Math & Data Interpretation with step-by-step shortcuts.',
    phase: 'Phase 2',
  },
  english: {
    title: 'English & Verbal Ability (E) Workbench',
    subtitle: 'Passage-based RC Lab, Para Jumbles, Cloze Tests, Error Spotting & Root Vocabulary.',
    phase: 'Phase 2',
  },
  'mock-engine': {
    title: 'Multi-Exam Mock Simulator',
    subtitle: 'Authentic section timers, question palette, and negative-marking scorer for CAT, CLAT, CUET, IBPS, SSC, CSAT & Judiciary.',
    phase: 'Phase 3',
  },
  'speed-arcade': {
    title: 'Speed Arcade',
    subtitle: 'Calculation Speed Blitz, Vocab Root Sprint, Syllogism Venn Lab & Trap Buster.',
    phase: 'Phase 3',
  },
  flashcards: {
    title: '5-Box Leitner SRS Flashcards',
    subtitle: 'Spaced-repetition deck for quant formulas, vocab roots, idioms, and reasoning rules.',
    phase: 'Phase 3',
  },
  'mistake-vault': {
    title: 'Mistake Vault',
    subtitle: 'Auto-captured errors from mocks and drills with targeted re-test queues.',
    phase: 'Phase 3',
  },
  cheatsheets: {
    title: 'Formula & Grammar Cheatsheets',
    subtitle: 'Pocket reference tables and responsive SVG visualizers.',
    phase: 'Phase 2',
  },
};

export const ModulePlaceholderView: React.FC<ModulePlaceholderViewProps> = ({ tab }) => {
  const { setActiveTab, examTrack } = useTheme();
  const meta = MODULE_META[tab];
  const profile = getExamProfile(examTrack);

  return (
    <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
          <Layers className="w-3.5 h-3.5" />
          <span>{meta.phase} · {profile.shortName}</span>
        </span>
        <button
          type="button"
          onClick={() => setActiveTab('overview')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Overview</span>
        </button>
      </div>

      <div className="space-y-2">
        <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
          {meta.title}
        </h1>
        <p className="text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
          {meta.subtitle}
        </p>
      </div>
    </div>
  );
};
