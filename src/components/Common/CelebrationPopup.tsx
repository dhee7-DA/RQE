import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { subscribeCelebrations, type CelebrationPayload } from '../../services/celebrationService';

const CONFETTI_PARTICLES = [
  { x: -46, y: -26, color: 'var(--accent)' },
  { x: -24, y: -38, color: '#10b981' },
  { x: 0, y: -42, color: '#f59e0b' },
  { x: 26, y: -36, color: '#ec4899' },
  { x: 48, y: -24, color: 'var(--accent)' },
  { x: -52, y: 12, color: '#3b82f6' },
  { x: 52, y: 14, color: '#10b981' },
  { x: -22, y: 30, color: '#f59e0b' },
  { x: 24, y: 28, color: '#a855f7' },
];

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
        {items.map((item) => {
          const isBurst = item.emoji === '🏆' || item.emoji === '🎉' || item.emoji === '🔥';
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18, scale: 0.72, rotate: -3 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, y: -22, scale: 0.85, rotate: 2 }}
              transition={{ type: 'spring', stiffness: 460, damping: 20, mass: 0.7 }}
              className="relative px-4 py-2 rounded-full glass-header border border-[var(--accent)]/60 shadow-xl flex items-center gap-2.5"
            >
              {isBurst &&
                CONFETTI_PARTICLES.map((p, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                    animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.1 }}
                    transition={{ duration: 0.65, ease: 'easeOut' }}
                    style={{ backgroundColor: p.color }}
                    className="absolute left-1/2 top-1/2 w-1.5 h-1.5 rounded-full pointer-events-none"
                  />
                ))}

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
          );
        })}
      </AnimatePresence>
    </div>
  );
};
