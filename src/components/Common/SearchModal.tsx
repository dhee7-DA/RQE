import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { REASONING_FULL_CHAPTERS } from '../../data/reasoningChaptersFull';
import { QUANT_FULL_CHAPTERS } from '../../data/quantChaptersFull';
import { ENGLISH_FULL_CHAPTERS } from '../../data/englishChaptersFull';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, setActiveTab } = useTheme();
  const [query, setQuery] = useState('');

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [setSearchOpen]);

  const allChapters = useMemo(
    () => [...REASONING_FULL_CHAPTERS, ...QUANT_FULL_CHAPTERS, ...ENGLISH_FULL_CHAPTERS],
    []
  );

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allChapters.slice(0, 8);
    return allChapters
      .filter(
        (ch) =>
          ch.title.toLowerCase().includes(q) ||
          ch.category.toLowerCase().includes(q) ||
          ch.questionTypesList.some((qt) => qt.toLowerCase().includes(q))
      )
      .slice(0, 12);
  }, [query, allChapters]);

  return (
    <AnimatePresence>
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 p-4">
          <motion.div
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setSearchOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative w-full max-w-lg rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl overflow-hidden z-10"
          >
            <div className="flex items-center gap-2.5 px-4 py-3.5 border-b border-[var(--border-subtle)]">
              <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search 38 chapters across Reasoning, Quant & English..."
                className="flex-1 bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                aria-label="Close search"
                className="w-7 h-7 rounded-lg bg-[var(--bg-base)] flex items-center justify-center text-[var(--text-muted)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {results.map((ch) => (
                <button
                  key={`${ch.pillar}-${ch.id}`}
                  type="button"
                  onClick={() => {
                    setActiveTab(ch.pillar);
                    setSearchOpen(false);
                  }}
                  className="w-full text-left px-3.5 py-2.5 rounded-xl hover:bg-[var(--bg-base)] flex items-center justify-between gap-3 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                      {ch.title}
                    </div>
                    <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">
                      {ch.pillar} · {ch.category} · {ch.types.length * 25} MCQs
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
