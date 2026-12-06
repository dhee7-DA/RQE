import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { subscribeCelebrations, type CelebrationPayload } from '../../services/celebrationService';

export const CelebrationPopup: React.FC = () => {
  const [items, setItems] = useState<CelebrationPayload[]>([]);

  useEffect(() => {
    return subscribeCelebrations((payload) => {
      setItems((prev) => [...prev.slice(-1), payload]);
      window.setTimeout(() => {
        setItems((prev) => prev.filter((item) => item.id !== payload.id));
      }, 1750);
    });
  }, []);

  return (
    <div className="fixed top-20 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-2 pointer-events-none">
      <AnimatePresence>
        {items.map((item) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 18, scale: 0.72, rotate: -3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
            exit={{ opacity: 0, y: -22, scale: 0.85, rotate: 2 }}
            transition={{ type: 'spring', stiffness: 460, damping: 20, mass: 0.7 }}
            className="px-4 py-2 rounded-full glass-header border border-[var(--accent)]/60 shadow-xl flex items-center gap-2.5"
          >
            <motion.span
              initial={{ scale: 0.5, rotate: -18 }}
              animate={{ scale: [0.5, 1.28, 1], rotate: [-18, 12, 0] }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="text-base leading-none select-none"
              aria-hidden="true"
            >
              {item.emoji}
            </motion.span>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="font-black text-[var(--accent)]">{item.title}</span>
              {item.subtitle && (
                <span className="text-[11px] text-[var(--text-secondary)] hidden sm:inline">
                  {item.subtitle}
                </span>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};
