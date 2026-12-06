import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame } from 'lucide-react';
import { popoverPanelVariants } from '../../lib/motionTokens';
import { getStudyActivitySnapshot } from '../../services/studyActivityService';
import { StudyTelemetryCard, StreakMatrixCard } from '../Common/EditorialMotionCards';

export const HeaderFocusPopover: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const snapshot = getStudyActivitySnapshot();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsOpen(false);
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Study Time & Streak"
        aria-label="Study time and streak"
        className={`flex items-center gap-2 sm:gap-3 px-2.5 sm:px-3 h-10 rounded-xl border text-xs font-mono transition-all btn-tactile cursor-pointer ${
          isOpen
            ? 'bg-[var(--bg-surface-elevated)] border-[var(--accent)] ring-2 ring-[var(--accent)]/25'
            : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
        }`}
      >
        <span className="flex items-center gap-1 text-[var(--text-secondary)] tabular-nums">
          <Flame className="w-3.5 h-3.5 text-[var(--accent)]" />
          {snapshot.streakDays}d
        </span>
        <span className="hidden sm:inline text-[var(--border-strong)]">|</span>
        <span className="hidden sm:inline text-[var(--text-primary)] font-bold tabular-nums">
          {snapshot.xp} XP
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={popoverPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-[420px] max-h-[82vh] overflow-y-auto rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl p-3 z-50 backdrop-blur-xl space-y-3"
          >
            <StudyTelemetryCard snapshot={snapshot} />
            <StreakMatrixCard snapshot={snapshot} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
