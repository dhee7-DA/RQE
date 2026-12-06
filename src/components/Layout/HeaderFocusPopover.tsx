import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Flame, Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { popoverPanelVariants } from '../../lib/motionTokens';
import { getStudyActivitySnapshot, recordStudySession } from '../../services/studyActivityService';
import { StudyTelemetryCard, StreakMatrixCard } from '../Common/EditorialMotionCards';
import { showToast } from '../../services/toastService';

export const HeaderFocusPopover: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [pomodoroMode, setPomodoroMode] = useState<'focus' | 'break'>('focus');
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [running, setRunning] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const snapshot = getStudyActivitySnapshot();

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          if (pomodoroMode === 'focus') {
            recordStudySession(25, 0, 0, 25);
            window.setTimeout(() => showToast('25m Focus Session complete (+25 XP)!', 'success'), 0);
            setPomodoroMode('break');
            return 5 * 60;
          } else {
            window.setTimeout(() => showToast('Break over — ready for next Focus block!', 'info'), 0);
            setPomodoroMode('focus');
            return 25 * 60;
          }
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, pomodoroMode]);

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

  const fmt = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title="Study Time, Focus Timer & Streak"
        aria-label="Study time and streak"
        className={`flex items-center gap-2 sm:gap-2.5 px-2.5 sm:px-3 h-9 rounded-xl border text-xs font-mono transition-all btn-tactile cursor-pointer ${
          isOpen || running
            ? 'bg-[var(--bg-surface-elevated)] border-[var(--accent)] ring-2 ring-[var(--accent)]/20'
            : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
        }`}
      >
        <span className="flex items-center gap-1 text-[var(--text-secondary)] tabular-nums">
          <Flame className="w-3.5 h-3.5 text-[var(--accent)]" />
          {running ? fmt(secondsLeft) : `${snapshot.streakDays}d`}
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
            {/* Pomodoro Focus Timer Widget */}
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase text-[var(--accent)] font-bold">
                  <Timer className="w-3 h-3" />
                  <span>{pomodoroMode === 'focus' ? '25m Focus Block' : '5m Recovery Break'}</span>
                </div>
                <div className="text-xl font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                  {fmt(secondsLeft)}
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setRunning((r) => !r)}
                  className="px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold inline-flex items-center gap-1 cursor-pointer btn-tactile"
                >
                  {running ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  <span>{running ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setRunning(false);
                    setSecondsLeft(pomodoroMode === 'focus' ? 25 * 60 : 5 * 60);
                  }}
                  aria-label="Reset focus timer"
                  className="w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <StudyTelemetryCard snapshot={snapshot} />
            <StreakMatrixCard snapshot={snapshot} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
