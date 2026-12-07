const FLAGGED_KEY = 'rqe_flagged_mcqs_v1';

export function getFlaggedIds(): string[] {
  try {
    const raw = localStorage.getItem(FLAGGED_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function toggleFlaggedId(mcqId: string): string[] {
  const prev = getFlaggedIds();
  const next = prev.includes(mcqId) ? prev.filter((id) => id !== mcqId) : [...prev, mcqId];
  try {
    localStorage.setItem(FLAGGED_KEY, JSON.stringify(next));
  } catch {
    // ignore
  }
  return next;
}
