import React from 'react';
import { motion } from 'motion/react';
import { Calculator, FileSpreadsheet, LayoutGrid, Search, Smartphone, Timer, Zap } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { springs } from '../../lib/motionTokens';
import type { ActiveViewTab } from '../../types/rqe';

interface FloatingCommandDockProps {
  onOpenCalc: () => void;
  onOpenMobilePreview: () => void;
}

const QUICK_TABS: { id: ActiveViewTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <LayoutGrid className="w-3.5 h-3.5" /> },
  { id: 'mock-engine', label: 'Mock', icon: <Timer className="w-3.5 h-3.5" /> },
  { id: 'speed-arcade', label: 'Arcade', icon: <Zap className="w-3.5 h-3.5" /> },
  { id: 'cheatsheets', label: 'Sheets', icon: <FileSpreadsheet className="w-3.5 h-3.5" /> },
];

export const FloatingCommandDock: React.FC<FloatingCommandDockProps> = ({
  onOpenCalc,
  onOpenMobilePreview,
}) => {
  const { activeTab, setActiveTab, setSearchOpen } = useTheme();

  return (
    <motion.div
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={springs.snappy}
      className="hidden md:flex fixed bottom-5 left-1/2 -translate-x-1/2 z-30 items-center gap-1.5 px-2 py-1.5 rounded-2xl glass-command-pill border border-[var(--border-strong)] shadow-2xl max-w-[92vw]"
    >
      {/* Search Pill */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.95 }}
        onClick={() => setSearchOpen(true)}
        className="h-8 px-2.5 rounded-xl bg-[var(--bg-base)]/80 hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] flex items-center gap-2 text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
      >
        <Search className="w-3.5 h-3.5 text-[var(--accent)]" />
        <span className="font-mono">Search...</span>
        <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)]">
          /
        </kbd>
      </motion.button>

      <span className="h-5 w-px bg-[var(--border-subtle)] mx-0.5" />

      {/* Quick Route Switcher with layoutId pill */}
      <div className="flex items-center gap-1">
        {QUICK_TABS.map((t) => {
          const isActive = activeTab === t.id;
          return (
            <motion.button
              key={t.id}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab(t.id)}
              className={`relative h-8 px-2.5 rounded-xl flex items-center gap-1.5 text-xs font-mono transition-colors cursor-pointer ${
                isActive
                  ? 'text-[var(--accent-contrast)] font-bold'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="floating-dock-pill"
                  transition={springs.snappy}
                  className="absolute inset-0 rounded-xl bg-[var(--accent)] shadow-sm -z-10"
                />
              )}
              {t.icon}
              <span>{t.label}</span>
            </motion.button>
          );
        })}
      </div>

      <span className="h-5 w-px bg-[var(--border-subtle)] mx-0.5" />

      {/* Utility Actions */}
      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        whileHover={{ y: -1 }}
        onClick={onOpenCalc}
        title="Calculator & Scratchpad"
        aria-label="Calculator & Scratchpad"
        className="h-8 w-8 rounded-xl bg-[var(--bg-base)]/70 hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
      >
        <Calculator className="w-3.5 h-3.5" />
      </motion.button>

      <motion.button
        type="button"
        whileTap={{ scale: 0.92 }}
        whileHover={{ y: -1 }}
        onClick={onOpenMobilePreview}
        title="Live Mobile Preview"
        aria-label="Live Mobile Preview"
        className="h-8 w-8 rounded-xl bg-[var(--bg-base)]/70 hover:bg-[var(--bg-surface-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition-colors"
      >
        <Smartphone className="w-3.5 h-3.5" />
      </motion.button>
    </motion.div>
  );
};
