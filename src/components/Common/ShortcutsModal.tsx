import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Keyboard, X } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';

const SHORTCUT_GROUPS: {
  group: string;
  items: { keys: string[]; action: string }[];
}[] = [
  {
    group: 'Global Workspace',
    items: [
      { keys: ['Ctrl', 'K'], action: 'Open Quick Command Search' },
      { keys: ['?'], action: 'Toggle Keyboard Shortcuts Guide' },
      { keys: ['Esc'], action: 'Close Active Modal / Popover' },
    ],
  },
  {
    group: 'Chapter Practice',
    items: [
      { keys: ['←'], action: 'Previous Question in Batch' },
      { keys: ['→'], action: 'Next Question in Batch' },
    ],
  },
  {
    group: 'Speed Arcade',
    items: [
      { keys: ['1', '2', '3', '4'], action: 'Select Option Instantly' },
      { keys: ['Space'], action: 'Advance in Untimed Mode' },
    ],
  },
  {
    group: '5-Box SRS Flashcards',
    items: [
      { keys: ['Space'], action: 'Flip Card Front / Back' },
      { keys: ['1'], action: 'Reset Card to Box 1' },
      { keys: ['2'], action: 'Promote Card to Next Box' },
    ],
  },
];

export const ShortcutsModal: React.FC = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) {
        return;
      }
      if (e.key === '?' && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            role="dialog"
            aria-label="Keyboard Shortcuts"
            className="relative z-10 w-full max-w-lg rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl p-6 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)]">
                <Keyboard className="w-4 h-4" />
                <span>Keyboard Shortcuts</span>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close shortcuts"
                className="w-7 h-7 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SHORTCUT_GROUPS.map((grp) => (
                <div
                  key={grp.group}
                  className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5"
                >
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                    {grp.group}
                  </div>
                  <div className="space-y-2">
                    {grp.items.map((item, idx) => (
                      <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                        <span className="text-[var(--text-secondary)]">{item.action}</span>
                        <span className="flex items-center gap-1 shrink-0">
                          {item.keys.map((k) => (
                            <kbd
                              key={k}
                              className="px-1.5 py-0.5 rounded-md bg-[var(--bg-surface)] border border-[var(--border-strong)] text-[10px] font-mono font-bold text-[var(--text-primary)]"
                            >
                              {k}
                            </kbd>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
