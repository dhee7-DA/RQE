import React, { useState } from 'react';
import { Calendar, Edit3 } from 'lucide-react';

const EXAM_DATE_KEY = 'rqe_target_exam_date_v1';

function readExamDate(): string {
  try {
    return localStorage.getItem(EXAM_DATE_KEY) || '';
  } catch {
    return '';
  }
}

function computeDaysLeft(dateStr: string): number | null {
  if (!dateStr) return null;
  const target = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const now = new Date();
  const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.ceil((target.getTime() - todayMidnight.getTime()) / (1000 * 60 * 60 * 24));
}

export const ExamCountdownPill: React.FC = () => {
  const [examDate, setExamDate] = useState<string>(() => readExamDate());
  const [editing, setEditing] = useState(false);

  const daysLeft = computeDaysLeft(examDate);
  const dailyPace =
    daysLeft === null
      ? 'Set date for pace'
      : daysLeft <= 0
      ? 'Exam Day / Final Review!'
      : daysLeft <= 14
      ? 'Final Sprint: 50 MCQs + 15m Spoken/day'
      : 'Steady Pace: 25 MCQs + 10m Spoken/day';

  const handleSaveDate = (val: string) => {
    setExamDate(val);
    try {
      if (val) {
        localStorage.setItem(EXAM_DATE_KEY, val);
      } else {
        localStorage.removeItem(EXAM_DATE_KEY);
      }
    } catch {
      // ignore
    }
    setEditing(false);
  };

  return (
    <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono">
      <Calendar className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
      {editing ? (
        <input
          type="date"
          value={examDate}
          onChange={(e) => handleSaveDate(e.target.value)}
          onBlur={() => setEditing(false)}
          autoFocus
          className="bg-[var(--bg-surface)] border border-[var(--accent)] rounded-lg px-2 py-0.5 text-[11px] text-[var(--text-primary)] focus:outline-none"
        />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(true)}
          className="inline-flex items-center gap-1.5 text-left cursor-pointer hover:text-[var(--text-primary)] text-[var(--text-secondary)]"
          title="Click to set target exam date"
        >
          {daysLeft !== null ? (
            <>
              <strong className="text-[var(--accent)]">
                {daysLeft > 0 ? `${daysLeft}d left` : 'Exam Today'}
              </strong>
              <span className="text-[var(--text-muted)]">· {dailyPace}</span>
            </>
          ) : (
            <span>Set Target Exam Date</span>
          )}
          <Edit3 className="w-3 h-3 text-[var(--text-muted)]" />
        </button>
      )}
    </div>
  );
};
