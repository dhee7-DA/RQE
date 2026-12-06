export interface ToastPayload {
  id: number;
  message: string;
  tone?: 'info' | 'success' | 'warning';
}

const EVENT_NAME = 'rqe:toast';

export function showToast(message: string, tone: ToastPayload['tone'] = 'info'): void {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(
    new CustomEvent<ToastPayload>(EVENT_NAME, {
      detail: { id: Date.now() + Math.random(), message, tone },
    })
  );
}

export function subscribeToasts(handler: (payload: ToastPayload) => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const listener = (e: Event) => {
    const custom = e as CustomEvent<ToastPayload>;
    if (custom.detail) handler(custom.detail);
  };
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
