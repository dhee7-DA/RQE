import type { PillarId } from '../types/rqe';

export interface MistakeEntry {
  id: string;
  pillar: PillarId;
  chapterTitle: string;
  examTag: string;
  prompt: string[];
  chosenOption: string;
  correctOption: string;
  explanation: string;
  recordedAt: string;
  note?: string;
}

const MISTAKE_STORAGE_KEY = 'rqe_mistake_vault_v1';

export function getMistakes(): MistakeEntry[] {
  try {
    const raw = localStorage.getItem(MISTAKE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as MistakeEntry[]) : [];
  } catch {
    return [];
  }
}

export function recordMistake(entry: Omit<MistakeEntry, 'recordedAt'>): void {
  const existing = getMistakes();
  const prev = existing.find((m) => m.id === entry.id);
  const filtered = existing.filter((m) => m.id !== entry.id);
  const next: MistakeEntry[] = [
    { ...entry, note: entry.note ?? prev?.note, recordedAt: new Date().toISOString() },
    ...filtered,
  ].slice(0, 200);
  try {
    localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function updateMistakeNote(id: string, note: string): void {
  const next = getMistakes().map((m) => (m.id === id ? { ...m, note } : m));
  try {
    localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function removeMistake(id: string): void {
  const next = getMistakes().filter((m) => m.id !== id);
  try {
    localStorage.setItem(MISTAKE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
}

export function clearMistakes(): void {
  try {
    localStorage.removeItem(MISTAKE_STORAGE_KEY);
  } catch {
    // ignore
  }
}
