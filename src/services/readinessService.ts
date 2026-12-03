import { loadStoredActivity } from './studyActivityService';

const MOCK_HISTORY_KEY = 'rqe_mock_history_v1';
const SRS_KEY = 'rqe_srs_boxes_v1';

export interface MockHistoryRecord {
  examId: string;
  netScore: number;
  maxScore: number;
  accuracy: number;
  date: string;
}

export function getMockHistory(): MockHistoryRecord[] {
  try {
    const raw = localStorage.getItem(MOCK_HISTORY_KEY);
    return raw ? (JSON.parse(raw) as MockHistoryRecord[]) : [];
  } catch {
    return [];
  }
}

export function recordMockResult(entry: Omit<MockHistoryRecord, 'date'>): void {
  const prev = getMockHistory();
  const next: MockHistoryRecord[] = [
    { ...entry, date: new Date().toISOString() },
    ...prev,
  ].slice(0, 50);
  try {
    localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

/**
 * Computes a 0..100 Readiness Index from solved accuracy, volume, SRS mastery, and mocks.
 * Strictly returns 0 for brand-new visitors with zero stored activity.
 */
export function getReadinessIndex(): number {
  const act = loadStoredActivity();
  const mocks = getMockHistory();

  let srsMastered = 0;
  try {
    const raw = localStorage.getItem(SRS_KEY);
    if (raw) {
      const boxes = JSON.parse(raw) as Record<string, number>;
      srsMastered = Object.values(boxes).filter((b) => b >= 5).length;
    }
  } catch {
    // ignore
  }

  if (act.totalSolved === 0 && mocks.length === 0 && srsMastered === 0) {
    return 0;
  }

  const acc = act.totalSolved > 0 ? act.totalCorrect / act.totalSolved : 0;
  const volumeScore = Math.min(40, (act.totalSolved / 100) * 40);
  const accuracyScore = acc * 35;
  const mockScore =
    mocks.length > 0
      ? Math.min(15, (mocks[0].accuracy / 100) * 15)
      : 0;
  const srsScore = Math.min(10, (srsMastered / 8) * 10);

  return Math.min(100, Math.round(volumeScore + accuracyScore + mockScore + srsScore));
}
