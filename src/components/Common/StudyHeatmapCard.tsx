import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Flame, Target } from 'lucide-react';
import { loadStoredActivity } from '../../services/studyActivityService';

const GOAL_KEY = 'rqe_daily_goal_mins_v1';
const GOAL_OPTIONS = [15, 30, 60] as const;

function toDateKey(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function readGoalMinutes(): number {
  try {
    const raw = localStorage.getItem(GOAL_KEY);
    const parsed = raw ? Number(raw) : 30;
    return GOAL_OPTIONS.includes(parsed as (typeof GOAL_OPTIONS)[number]) ? parsed : 30;
  } catch {
    return 30;
  }
}

function buildHeatmapData() {
  const activity = loadStoredActivity();
  const now = new Date();
  const todayKey = toDateKey(now);
  const todayMins = activity.dailyMinutes[todayKey] || 0;
  const cells: { key: string; label: string; mins: number; isToday: boolean }[] = [];
  let activeDaysCount = 0;
  let totalWindowMins = 0;

  for (let i = 55; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(now.getDate() - i);
    const key = toDateKey(d);
    const mins = activity.dailyMinutes[key] || 0;
    if (mins > 0) activeDaysCount += 1;
    totalWindowMins += mins;
    cells.push({
      key,
      label: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      mins,
      isToday: i === 0,
    });
  }

  const weeks: (typeof cells)[] = [];
  for (let w = 0; w < 8; w++) {
    weeks.push(cells.slice(w * 7, w * 7 + 7));
  }

  return { todayMins, weeks, activeDaysCount, totalWindowMins };
}

export const StudyHeatmapCard: React.FC = () => {
  const [goalMins, setGoalMins] = useState<number>(() => readGoalMinutes());
  const [{ todayMins, weeks, activeDaysCount, totalWindowMins }] = useState(() => buildHeatmapData());
  const goalPct = Math.min(100, Math.round((todayMins / Math.max(1, goalMins)) * 100));

  const handleSelectGoal = (mins: number) => {
    setGoalMins(mins);
    try {
      localStorage.setItem(GOAL_KEY, String(mins));
    } catch {
      // ignore storage errors
    }
  };

  const getCellTone = (mins: number) => {
    if (mins <= 0) return 'bg-[var(--bg-base)] border-[var(--border-subtle)]';
    if (mins <= 15) return 'bg-[var(--accent)]/25 border-[var(--accent)]/35';
    if (mins <= 35) return 'bg-[var(--accent)]/55 border-[var(--accent)]/60';
    return 'bg-[var(--accent)] border-[var(--accent)]';
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between gap-4 h-full min-w-0">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)] flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>8-Week Study Consistency</span>
          </span>
          <h3 className="text-base font-bold text-[var(--text-primary)] mt-1">
            {activeDaysCount} active {activeDaysCount === 1 ? 'day' : 'days'} · {totalWindowMins}m logged
          </h3>
        </div>

        <div className="flex items-center gap-1 text-[10px] font-mono text-[var(--text-muted)]">
          <span>Less</span>
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--bg-base)] border border-[var(--border-subtle)]" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent)]/25 border border-[var(--accent)]/35" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent)]/55 border border-[var(--accent)]/60" />
          <span className="w-2.5 h-2.5 rounded-sm bg-[var(--accent)] border border-[var(--accent)]" />
          <span>More</span>
        </div>
      </div>

      {/* 8 columns x 7 rows heatmap */}
      <div className="grid grid-cols-8 gap-1.5 sm:gap-2">
        {weeks.map((week, wIdx) => (
          <div key={wIdx} className="grid grid-rows-7 gap-1.5 sm:gap-2">
            {week.map((cell) => (
              <div
                key={cell.key}
                title={`${cell.label}: ${cell.mins} min`}
                aria-label={`${cell.label}: ${cell.mins} minutes`}
                className={`h-4 sm:h-5 rounded-md border transition-transform hover:scale-105 ${getCellTone(
                  cell.mins
                )} ${cell.isToday ? 'ring-1 ring-[var(--text-primary)]/40' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Daily Study Target Progress */}
      <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--text-primary)]">
            <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>
              Today: <strong>{todayMins}m</strong> / {goalMins}m goal ({goalPct}%)
            </span>
          </div>

          <div className="flex items-center gap-1">
            {GOAL_OPTIONS.map((opt) => (
              <button
                key={opt}
                type="button"
                onClick={() => handleSelectGoal(opt)}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-mono border cursor-pointer transition-colors ${
                  goalMins === opt
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt}m
              </button>
            ))}
          </div>
        </div>

        <div className="w-full h-2 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] overflow-hidden">
          <motion.div
            className="h-full bg-[var(--accent)]"
            initial={{ width: 0 }}
            animate={{ width: `${goalPct}%` }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>
      </div>
    </div>
  );
};
