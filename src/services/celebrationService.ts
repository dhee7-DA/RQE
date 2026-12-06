export interface CelebrationPayload {
  id: number;
  emoji: string;
  title: string;
  subtitle?: string;
}

const EVENT_NAME = 'rqe:celebrate';

export function triggerCelebration(emoji: string, title: string, subtitle?: string): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<CelebrationPayload>(EVENT_NAME, {
      detail: { id: Date.now() + Math.random(), emoji, title, subtitle },
    })
  );
}

export function subscribeCelebrations(handler: (payload: CelebrationPayload) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => {
    const custom = e as CustomEvent<CelebrationPayload>;
    if (custom.detail) handler(custom.detail);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
