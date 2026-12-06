import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { subscribeToasts, type ToastPayload } from '../../services/toastService';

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
              initial={{ opacity: 0, y: 16, scale: 0.88 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 460, damping: 22 }}
              className="pointer-events-auto relative overflow-hidden px-3.5 py-2.5 rounded-2xl glass-header border border-[var(--border-strong)] shadow-xl flex items-center gap-2 text-xs font-mono text-[var(--text-primary)]"
            >
              <motion.span
                initial={{ rotate: -14, scale: 0.8 }}
                animate={{ rotate: 0, scale: 1 }}
                transition={{ type: 'spring', stiffness: 500, damping: 18 }}
              >
                {icon}
              </motion.span>
              <span>{t.message}</span>
              <motion.span
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 2.5, ease: 'linear' }}
                className="absolute bottom-0 left-0 right-0 h-[2px] bg-[var(--accent)]/60 origin-left"
              />
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
};
