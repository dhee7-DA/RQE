import type { StudyActivitySnapshot } from '../types/rqe';

const ACTIVITY_STORAGE_KEY = 'rqe_study_activity_v1';

interface StoredActivityData {
  dailyMinutes: Record<string, number>;
  totalSolved: number;
  totalCorrect: number;
  xp: number;
}

const DEFAULT_ACTIVITY: StoredActivityData = {
  dailyMinutes: {},
  totalSolved: 0,
  totalCorrect: 0,
  xp: 0,
};

function getTodayKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function loadStoredActivity(): StoredActivityData {
  try {
    const raw = localStorage.getItem(ACTIVITY_STORAGE_KEY);
    if (!raw) return { ...DEFAULT_ACTIVITY, dailyMinutes: {} };
    const parsed = JSON.parse(raw) as Partial<StoredActivityData>;
    return {
      dailyMinutes: parsed.dailyMinutes && typeof parsed.dailyMinutes === 'object' ? parsed.dailyMinutes : {},
      totalSolved: typeof parsed.totalSolved === 'number' ? parsed.totalSolved : 0,
      totalCorrect: typeof parsed.totalCorrect === 'number' ? parsed.totalCorrect : 0,
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
    };
  } catch {
    return { ...DEFAULT_ACTIVITY, dailyMinutes: {} };
  }
}

export function recordStudySession(minutesDelta: number, solvedDelta = 0, correctDelta = 0, xpDelta = 0): void {
  const current = loadStoredActivity();
  const today = getTodayKey();
  current.dailyMinutes[today] = (current.dailyMinutes[today] || 0) + Math.max(0, minutesDelta);
  current.totalSolved += Math.max(0, solvedDelta);
  current.totalCorrect += Math.max(0, correctDelta);
  current.xp += Math.max(0, xpDelta);
  try {
    localStorage.setItem(ACTIVITY_STORAGE_KEY, JSON.stringify(current));
  } catch {
    // ignore storage quota errors
  }
}

export function resetAllActivity(): void {
  try {
    localStorage.removeItem(ACTIVITY_STORAGE_KEY);
  } catch {
    // ignore
  }
}

function computeStreakDays(dailyMinutes: Record<string, number>): number {
  let streak = 0;
  const cursor = new Date();
  for (let i = 0; i < 365; i++) {
    const key = getTodayKey(cursor);
    if ((dailyMinutes[key] || 0) > 0) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    } else if (i === 0) {
      // Allow checking yesterday if today has 0 minutes so far
      cursor.setDate(cursor.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getStudyActivitySnapshot(): StudyActivitySnapshot {
  const data = loadStoredActivity();
  const now = new Date();
  const monthLabel = now.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  const todayKey = getTodayKey(now);
  const todayMins = data.dailyMinutes[todayKey] || 0;

  // Day view: 6 study blocks of today (all 0 for new visitors)
  const dayBars = ['06h', '09h', '12h', '15h', '18h', '21h'].map((label, idx) => ({
    label,
    minutes: idx === 5 ? todayMins : 0,
    isToday: idx === 5,
  }));

  // Week view: last 7 days
  const weekBars = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (6 - i));
    const key = getTodayKey(d);
    return {
      label: d.toLocaleDateString('en-US', { weekday: 'short' }),
      minutes: data.dailyMinutes[key] || 0,
      isToday: key === todayKey,
    };
  });

  // Month view: 30 days ending today
  const monthBars = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (29 - i));
    const key = getTodayKey(d);
    return {
      label: String(d.getDate()),
      minutes: data.dailyMinutes[key] || 0,
      isToday: key === todayKey,
    };
  });

  const activeMonthMins = monthBars.reduce((acc, b) => acc + b.minutes, 0);
  const activeDaysCount = monthBars.filter((b) => b.minutes > 0).length;
  const avgDailyMinutes = activeDaysCount > 0 ? Math.round(activeMonthMins / activeDaysCount) : 0;

  const streakDots = monthBars.map((b, i) => {
    const d = new Date(now);
    d.setDate(now.getDate() - (29 - i));
    const level: 0 | 1 | 2 | 3 =
      b.minutes >= 45 ? 3 : b.minutes >= 20 ? 2 : b.minutes > 0 ? 1 : 0;
    return {
      date: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      level,
      isToday: b.isToday,
    };
  });

  return {
    monthLabel,
    streakDays: computeStreakDays(data.dailyMinutes),
    avgDailyMinutes,
    totalSolved: data.totalSolved,
    totalCorrect: data.totalCorrect,
    xp: data.xp,
    dayBars,
    weekBars,
    monthBars,
    streakDots,
  };
}
