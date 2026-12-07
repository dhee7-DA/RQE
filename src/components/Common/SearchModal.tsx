import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Search, X, ArrowRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { REASONING_FULL_CHAPTERS } from '../../data/reasoningChaptersFull';
import { QUANT_FULL_CHAPTERS } from '../../data/quantChaptersFull';
import { ENGLISH_FULL_CHAPTERS } from '../../data/englishChaptersFull';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import type { ActiveViewTab } from '../../types/rqe';

interface SearchEntry {
  key: string;
  title: string;
  subtitle: string;
  tab: ActiveViewTab;
  chapterId?: string;
  searchBlob: string;
}

const STUDIO_ENTRIES: SearchEntry[] = [
  { key: 'tool-mock', title: 'Exam Simulator', subtitle: 'Tool · Section-Locked Multi-Exam Mocks', tab: 'mock-engine', searchBlob: 'exam simulator mock test cat ibps ssc clat' },
  { key: 'tool-arcade', title: 'Speed Arcade', subtitle: 'Tool · 60s/120s Mental Math & Vocab Sprints', tab: 'speed-arcade', searchBlob: 'speed arcade math sprint vocab logic' },
  { key: 'tool-sets', title: 'Passages & DI Sets', subtitle: 'Tool · Split-Screen RC & DI Lab', tab: 'passages-sets', searchBlob: 'passages di sets reading comprehension' },
  { key: 'tool-srs', title: '5-Box SRS Flashcards', subtitle: 'Tool · Leitner Spaced Repetition', tab: 'flashcards', searchBlob: 'flashcards 5-box srs spaced repetition' },
  { key: 'tool-vault', title: 'Mistake Vault', subtitle: 'Tool · Error Log & Re-Practice', tab: 'mistake-vault', searchBlob: 'mistake vault errors notes' },
  { key: 'tool-sheets', title: 'Master Cheatsheets', subtitle: 'Tool · Formulas, Search & PDF Export', tab: 'cheatsheets', searchBlob: 'cheatsheets formulas pdf export' },
];

export const SearchModal: React.FC = () => {
  const { searchOpen, setSearchOpen, setActiveTab, setPendingChapterId } = useTheme();
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);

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

  const allEntries = useMemo<SearchEntry[]>(() => {
    const chapters = [...REASONING_FULL_CHAPTERS, ...QUANT_FULL_CHAPTERS, ...ENGLISH_FULL_CHAPTERS].map(
      (ch) => ({
        key: `${ch.pillar}-${ch.id}`,
        title: ch.title,
        subtitle: `${ch.pillar} · ${ch.category} · ${ch.types.length * 250} MCQs`,
        tab: ch.pillar as ActiveViewTab,
        chapterId: ch.id,
        searchBlob: `${ch.title} ${ch.category} ${ch.pillar} ${ch.questionTypesList.join(' ')}`.toLowerCase(),
      })
    );
    return [...STUDIO_ENTRIES, ...chapters];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allEntries.slice(0, 10);
    return allEntries.filter((item) => item.searchBlob.includes(q)).slice(0, 12);
  }, [query, allEntries]);

  const safeIdx = results.length > 0 ? Math.min(selectedIdx, results.length - 1) : 0;

  const pickEntry = (entry: SearchEntry) => {
    setPendingChapterId(entry.chapterId || null);
    setActiveTab(entry.tab);
    setSearchOpen(false);
  };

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
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    setSelectedIdx((i) => Math.max(0, i - 1));
                  } else if (e.key === 'Enter' && results[safeIdx]) {
                    e.preventDefault();
                    pickEntry(results[safeIdx]);
                  }
                }}
                placeholder="Search 38 chapters, tools, shortcuts..."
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
              {results.length === 0 ? (
                <div className="py-8 text-center text-xs font-mono text-[var(--text-muted)]">
                  No matching chapters or tools
                </div>
              ) : (
                results.map((item, idx) => {
                  const active = idx === safeIdx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={() => pickEntry(item)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                        active
                          ? 'bg-[var(--bg-base)] border border-[var(--accent)]/40'
                          : 'hover:bg-[var(--bg-base)] border border-transparent'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                          {item.title}
                        </div>
                        <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase truncate">
                          {item.subtitle}
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-[10px] font-mono text-[var(--text-muted)]">
              <span>↑↓ Navigate · Enter Open</span>
              <span>Esc Close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
