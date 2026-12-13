import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, Database, ChevronDown, Calculator, Smartphone } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ThemeSelector } from './ThemeSelector';
import { HeaderFocusPopover } from './HeaderFocusPopover';
import { EXAM_PROFILES } from '../../data/examProfiles';
import type { ActiveViewTab, ExamTrackId } from '../../types/rqe';

const TAB_LABELS: Record<ActiveViewTab, string> = {
  overview: 'Overview',
  reasoning: 'Reasoning',
  quant: 'Quant',
  english: 'English',
  'spoken-english': 'Spoken English',
  'grammar-lab': 'Grammar Lab',
  'passages-sets': 'Passages & DI',
  'mock-engine': 'Exam Mock',
  'speed-arcade': 'Speed Arcade',
  flashcards: '5-Box SRS',
  'mistake-vault': 'Mistake Vault',
  cheatsheets: 'Cheatsheets',
};

interface HeaderProps {
  onReturnHome?: () => void;
  onOpenCalc?: () => void;
  onOpenMobilePreview?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  onReturnHome,
  onOpenCalc,
  onOpenMobilePreview,
}) => {
  const {
    theme,
    activeTab,
    setActiveTab,
    examTrack,
    setExamTrack,
    setMobileMenuOpen,
    setSearchOpen,
    setVaultModalOpen,
  } = useTheme();
  const isPond = theme === 'pond';

  return (
    <header className="sticky top-0 z-30 h-16 px-3 sm:px-6 border-b border-[var(--border-subtle)] glass-header flex items-center justify-between gap-3">
      {/* Left: Mobile Drawer Trigger + Brand + Active Route Pill */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="lg:hidden w-9 h-9 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] btn-tactile shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => (onReturnHome ? onReturnHome() : setActiveTab('overview'))}
          title="Back to Landing Page"
          className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer group"
        >
          <div
            className={`w-8 h-8 font-black text-xs flex items-center justify-center shrink-0 shadow-sm group-hover:scale-105 transition-transform ${
              isPond
                ? 'rounded-sm bg-[#c6f432] text-[#0d0f12] font-editorial italic border border-[#0d0f12]/20'
                : 'rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-mono'
            }`}
          >
            RQE
          </div>
          <div className="min-w-0 hidden sm:block">
            <div className="flex items-center gap-2">
              <span className="text-sm font-extrabold tracking-tight text-[var(--text-primary)] truncate">
                PRELIMS (RQE)
              </span>
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeTab}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16 }}
                  className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]"
                >
                  {TAB_LABELS[activeTab]}
                </motion.span>
              </AnimatePresence>
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">
              38 Chapters · 29,000 Unique MCQs
            </div>
          </div>
        </button>
      </div>

      {/* Center: Command Search Bar (Desktop) */}
      <div className="hidden md:flex flex-1 max-w-md justify-center">
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="w-full h-9 px-3.5 rounded-xl bg-[var(--bg-surface)]/90 hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-between gap-3 text-xs text-[var(--text-muted)] transition-colors btn-tactile cursor-pointer"
        >
          <span className="flex items-center gap-2 truncate">
            <Search className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0" />
            <span className="truncate">Search chapters, shortcuts, formulas...</span>
          </span>
          <kbd className="text-[10px] font-mono px-1.5 py-0.5 rounded-md bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-muted)] shrink-0">
            Ctrl K
          </kbd>
        </button>
      </div>

      {/* Right: Exam Track Selector + Hidden Focus Telemetry + Actions */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        {/* Exam Track Selector */}
        <div className="relative">
          <select
            aria-label="Select target exam"
            value={examTrack}
            onChange={(e) => setExamTrack(e.target.value as ExamTrackId)}
            className="appearance-none h-9 pl-3 pr-7 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] cursor-pointer max-w-[126px] sm:max-w-none truncate"
          >
            {EXAM_PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.shortName}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
        </div>

        {/* Hidden-by-default Study Time & Streak Popover Trigger */}
        <HeaderFocusPopover />

        {/* Mobile Search Trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          title="Quick Search"
          aria-label="Quick Search"
          className="md:hidden w-9 h-9 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Live Mobile Preview Trigger (Desktop/Tablet) */}
        {onOpenMobilePreview && (
          <button
            type="button"
            onClick={onOpenMobilePreview}
            title="Live Mobile Preview"
            aria-label="Live Mobile Preview"
            className="hidden md:flex w-9 h-9 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
          >
            <Smartphone className="w-4 h-4" />
          </button>
        )}

        {/* Exam Calculator & Rough Pad */}
        {onOpenCalc && (
          <button
            type="button"
            onClick={onOpenCalc}
            title="Calculator & Scratchpad"
            aria-label="Calculator and Scratchpad"
            className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
          >
            <Calculator className="w-4 h-4" />
          </button>
        )}

        {/* Progress Vault Trigger */}
        <button
          type="button"
          onClick={() => setVaultModalOpen(true)}
          title="Progress Vault & Backup"
          aria-label="Progress Vault"
          className="w-9 h-9 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
        >
          <Database className="w-4 h-4" />
        </button>

        {/* 12 Mono Themes & 6 Fonts Selector */}
        <ThemeSelector />
      </div>
    </header>
  );
};
