import React from 'react';
import { Menu, Search, Database, Flame, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { ThemeSelector } from './ThemeSelector';
import { EXAM_PROFILES } from '../../data/examProfiles';
import type { ExamTrackId } from '../../types/rqe';
import { getStudyActivitySnapshot } from '../../services/studyActivityService';

export const Header: React.FC = () => {
  const {
    examTrack,
    setExamTrack,
    setMobileMenuOpen,
    setSearchOpen,
    setVaultModalOpen,
  } = useTheme();

  const snapshot = getStudyActivitySnapshot();

  return (
    <header className="sticky top-0 z-30 h-16 px-3 sm:px-6 border-b border-[var(--border-subtle)] bg-[var(--bg-base)]/85 backdrop-blur-xl flex items-center justify-between gap-2">
      {/* Left: Mobile Drawer Trigger + Brand */}
      <div className="flex items-center gap-2.5 min-w-0">
        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open navigation menu"
          className="lg:hidden w-10 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-primary)] btn-tactile shrink-0 cursor-pointer"
        >
          <Menu className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] font-mono font-black text-xs flex items-center justify-center shrink-0 shadow-sm">
            RQE
          </div>
          <div className="min-w-0 hidden sm:block">
            <div className="text-sm font-bold tracking-tight text-[var(--text-primary)] truncate">
              PRELIMS (RQE)
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">
              Reasoning · Quant · English
            </div>
          </div>
        </div>
      </div>

      {/* Center/Right: Exam Track Selector + Telemetry + Actions */}
      <div className="flex items-center gap-2 shrink-0">
        {/* Exam Track Selector */}
        <div className="relative">
          <select
            aria-label="Select target exam"
            value={examTrack}
            onChange={(e) => setExamTrack(e.target.value as ExamTrackId)}
            className="appearance-none h-10 pl-3 pr-7 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] focus:outline-none focus:border-[var(--accent)] cursor-pointer max-w-[130px] sm:max-w-none truncate"
          >
            {EXAM_PROFILES.map((p) => (
              <option key={p.id} value={p.id}>
                {p.shortName}
              </option>
            ))}
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] pointer-events-none absolute right-2 top-1/2 -translate-y-1/2" />
        </div>

        {/* Clean Inline Telemetry (Zero-seeded) */}
        <div className="hidden md:flex items-center gap-3 px-3 h-10 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono">
          <span className="flex items-center gap-1 text-[var(--text-secondary)] tabular-nums">
            <Flame className="w-3.5 h-3.5 text-[var(--accent)]" />
            {snapshot.streakDays}d
          </span>
          <span className="text-[var(--border-strong)]">|</span>
          <span className="text-[var(--text-primary)] font-bold tabular-nums">
            {snapshot.xp} XP
          </span>
        </div>

        {/* Search Trigger */}
        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          title="Quick Search"
          aria-label="Quick Search"
          className="hidden sm:flex w-10 h-10 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
        >
          <Search className="w-4 h-4" />
        </button>

        {/* Progress Vault Trigger */}
        <button
          type="button"
          onClick={() => setVaultModalOpen(true)}
          title="Progress Vault & Backup"
          aria-label="Progress Vault"
          className="w-10 h-10 rounded-xl bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] btn-tactile cursor-pointer"
        >
          <Database className="w-4 h-4" />
        </button>

        {/* 12 Mono Themes & 6 Fonts Selector */}
        <ThemeSelector />
      </div>
    </header>
  );
};
