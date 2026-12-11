import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ExternalLink, RotateCw, Smartphone, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { springs } from '../../lib/motionTokens';

interface MobilePreviewModalProps {
  open: boolean;
  onClose: () => void;
}

const VIEWPORTS = [
  { label: '375px', width: 375 },
  { label: '390px', width: 390 },
  { label: '430px', width: 430 },
] as const;

export const MobilePreviewModal: React.FC<MobilePreviewModalProps> = ({ open, onClose }) => {
  const { activeTab } = useTheme();
  const [viewportWidth, setViewportWidth] = useState<number>(390);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const previewUrl = `${window.location.origin}${window.location.pathname}?preview=mobile&tab=${encodeURIComponent(
    activeTab
  )}&_r=${reloadNonce}`;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Preview"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={springs.snappy}
            className="w-full max-w-2xl rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] shadow-2xl p-4 sm:p-5 flex flex-col items-center gap-4 max-h-[95vh]"
            onClick={(e) => e.stopPropagation()}
          >
        {/* Top Controls Bar */}
        <div className="w-full flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent)]">
              <Smartphone className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-sm font-bold text-[var(--text-primary)]">
                Live Mobile Preview
              </h2>
              <p className="text-[10px] font-mono text-[var(--text-muted)]">
                Interactive {viewportWidth}px responsive viewport
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {VIEWPORTS.map((vp) => (
              <button
                key={vp.width}
                type="button"
                onClick={() => setViewportWidth(vp.width)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer transition-colors ${
                  viewportWidth === vp.width
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                }`}
              >
                {vp.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setReloadNonce((n) => n + 1)}
              title="Reload preview"
              aria-label="Reload mobile preview"
              className="w-8 h-8 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>

            <a
              href={previewUrl}
              target="_blank"
              rel="noopener noreferrer"
              title="Open mobile view in new tab"
              aria-label="Open mobile view in new tab"
              className="w-8 h-8 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={onClose}
              title="Close preview"
              aria-label="Close mobile preview"
              className="w-8 h-8 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Phone Bezel Frame */}
        <div
          className="rounded-[2.25rem] border-[8px] border-[var(--border-strong)] bg-[var(--bg-base)] shadow-2xl overflow-hidden flex flex-col shrink-0 transition-all duration-200 max-w-full"
          style={{ width: `${viewportWidth + 16}px`, height: 'min(740px, 74vh)' }}
        >
          <div className="h-5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex items-center justify-center shrink-0">
            <div className="w-16 h-1.5 rounded-full bg-[var(--border-strong)]" />
          </div>

          <iframe
            key={previewUrl}
            src={previewUrl}
            title="PRELIMS RQE Mobile Preview"
            className="w-full flex-1 border-0 bg-[var(--bg-base)]"
          />

          <div className="h-4 bg-[var(--bg-surface)] border-t border-[var(--border-subtle)] flex items-center justify-center shrink-0">
            <div className="w-24 h-1 rounded-full bg-[var(--border-strong)]" />
          </div>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
