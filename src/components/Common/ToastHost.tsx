import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { subscribeToasts, type ToastPayload } from '../../services/toastService';
import { springs } from '../../lib/motionTokens';

export const ToastHost: React.FC = () => {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);

  useEffect(() => {
    return subscribeToasts((payload) => {
      setToasts((prev) => [...prev.slice(-2), payload]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== payload.id));
      }, 2600);
    });
  }, []);

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-50 flex flex-col gap-2 pointer-events-none max-w-xs w-full sm:w-auto">
      <AnimatePresence>
        {toasts.map((t) => {
          const icon =
            t.tone === 'success' ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-[var(--success-text)] shrink-0" />
            ) : t.tone === 'warning' ? (
              <AlertTriangle className="w-3.5 h-3.5 text-[var(--warning-text)] shrink-0" />
            ) : (
              <Info className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
            );
          return (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={springs.snappy}
              className="pointer-events-auto px-3.5 py-2.5 rounded-2xl glass-header border border-[var(--border-strong)] shadow-xl flex items-center gap-2 text-xs font-mono text-[var(--text-primary)]"
            >
              {icon}
              <span>{t.message}</span>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
