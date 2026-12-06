import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, Timer } from 'lucide-react';
import type { MockHistoryRecord } from '../../services/readinessService';

interface ActivitySparklineProps {
  history: MockHistoryRecord[];
  onStartMock: () => void;
}

export const ActivitySparkline: React.FC<ActivitySparklineProps> = ({ history, onStartMock }) => {
  const recent = history.slice(0, 8).reverse();

  return (
    <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-[var(--accent)]" />
          <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
            Mock Accuracy Trajectory
          </span>
        </div>
        {recent.length > 0 && (
          <span className="text-xs font-mono font-bold text-[var(--accent)] tabular-nums">
            Latest: {recent[recent.length - 1].accuracy}%
          </span>
        )}
      </div>

      {recent.length === 0 ? (
        <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs font-mono text-[var(--text-secondary)]">
            Complete your first timed mock to plot accuracy &amp; net-score bars.
          </span>
          <button
            type="button"
            onClick={onStartMock}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer"
          >
            <Timer className="w-3.5 h-3.5" />
            <span>Take First Mock</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-8 gap-2 items-end h-20 pt-2 px-1 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] pb-2">
          {recent.map((m, idx) => {
            const pct = Math.max(12, Math.min(100, m.accuracy));
            return (
              <div key={`${m.date}-${idx}`} className="flex flex-col items-center gap-1 h-full justify-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${pct}%` }}
                  transition={{ duration: 0.45, delay: idx * 0.04 }}
                  title={`${m.examId.toUpperCase()} · ${m.accuracy}% acc (${m.netScore}/${m.maxScore})`}
                  className="w-full max-w-[26px] rounded-t-md bg-[var(--accent)]/85 hover:bg-[var(--accent)] transition-colors"
                />
                <span className="text-[9px] font-mono text-[var(--text-muted)] uppercase">
                  {m.examId.slice(0, 3)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
