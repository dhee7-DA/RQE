import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Flag, Layers, ShieldAlert } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { REASONING_FULL_CHAPTERS } from '../../data/reasoningChaptersFull';
import { QUANT_FULL_CHAPTERS } from '../../data/quantChaptersFull';
import { ENGLISH_FULL_CHAPTERS } from '../../data/englishChaptersFull';
import { getChapterStatsMap } from '../../services/chapterProgressService';
import { getFlaggedIds } from '../../services/flaggedQuestionsService';
import { getMistakes } from '../../services/mistakeVaultService';

export const PillarMasteryCard: React.FC = () => {
  const { setActiveTab } = useTheme();
  const chapterStats = useMemo(() => getChapterStatsMap(), []);
  const flaggedCount = useMemo(() => getFlaggedIds().length, []);
  const mistakesCount = useMemo(() => getMistakes().length, []);

  const rows = useMemo(() => {
    const groups = [
      { id: 'reasoning' as const, label: 'Reasoning (R)', chapters: REASONING_FULL_CHAPTERS },
      { id: 'quant' as const, label: 'Quantitative (Q)', chapters: QUANT_FULL_CHAPTERS },
      { id: 'english' as const, label: 'English (E)', chapters: ENGLISH_FULL_CHAPTERS },
    ];

    return groups.map((g) => {
      let solved = 0;
      let correct = 0;
      let touched = 0;
      for (const ch of g.chapters) {
        const st = chapterStats[ch.id];
        if (st && st.solved > 0) {
          touched += 1;
          solved += st.solved;
          correct += st.correct;
        }
      }
      const accuracy = solved > 0 ? Math.round((correct / solved) * 100) : 0;
      const coveragePct = Math.round((touched / Math.max(1, g.chapters.length)) * 100);
      return {
        id: g.id,
        label: g.label,
        totalChapters: g.chapters.length,
        touched,
        solved,
        accuracy,
        coveragePct,
      };
    });
  }, [chapterStats]);

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between gap-4 h-full min-w-0">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
            <Layers className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Chapter Mastery Matrix</span>
          </span>
          <h3 className="text-base font-bold text-[var(--text-primary)] mt-1">
            38 Chapters Across R · Q · E
          </h3>
        </div>
      </div>

      <div className="space-y-3">
        {rows.map((row) => (
          <button
            key={row.id}
            type="button"
            onClick={() => setActiveTab(row.id)}
            className="w-full p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left space-y-2 transition-colors cursor-pointer btn-tactile"
          >
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold text-[var(--text-primary)]">{row.label}</span>
              <span className="font-mono text-[11px] text-[var(--text-secondary)] tabular-nums">
                {row.touched}/{row.totalChapters} ch · {row.solved > 0 ? `${row.accuracy}% acc` : 'Not started'}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden">
              <motion.div
                className="h-full bg-[var(--accent)]"
                initial={{ width: 0 }}
                animate={{ width: `${row.coveragePct}%` }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => setActiveTab('mistake-vault')}
          className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
        >
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)] flex items-center gap-1">
              <Flag className="w-3 h-3 text-amber-500" />
              <span>Flagged</span>
            </div>
            <div className="text-base font-black font-mono text-[var(--text-primary)] tabular-nums">
              {flaggedCount}
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-amber-500 shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('mistake-vault')}
          className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-2 text-left cursor-pointer transition-colors"
        >
          <div className="min-w-0">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)] flex items-center gap-1">
              <ShieldAlert className="w-3 h-3 text-[var(--accent)]" />
              <span>Mistakes</span>
            </div>
            <div className="text-base font-black font-mono text-[var(--text-primary)] tabular-nums">
              {mistakesCount}
            </div>
          </div>
          <ArrowRight className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
        </button>
      </div>
    </div>
  );
};
