import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Database, Download, Trash2, X, Check } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import { loadStoredActivity, resetAllActivity } from '../../services/studyActivityService';

export const ProgressVaultModal: React.FC = () => {
  const { vaultModalOpen, setVaultModalOpen, bookmarkedTopics } = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);
  const [copied, setCopied] = useState(false);

  const activity = loadStoredActivity();

  const handleExport = () => {
    const payload = {
      app: 'prelims-rqe',
      exportedAt: new Date().toISOString(),
      activity,
      bookmarks: bookmarkedTopics,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prelims-rqe-vault-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleReset = () => {
    resetAllActivity();
    localStorage.removeItem('rqe_bookmarks');
    setConfirmReset(false);
    setVaultModalOpen(false);
    window.location.reload();
  };

  return (
    <AnimatePresence>
      {vaultModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={() => setVaultModalOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="relative w-full max-w-md rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] p-6 shadow-2xl z-10 space-y-5"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[var(--accent)]/15 border border-[var(--accent)]/30 flex items-center justify-center text-[var(--accent)]">
                  <Database className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">Progress Vault</h3>
                  <p className="text-[11px] font-mono text-[var(--text-muted)]">
                    Local-first storage · 0 external tracking
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVaultModalOpen(false)}
                aria-label="Close vault modal"
                className="w-8 h-8 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Solved</div>
                <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                  {activity.totalSolved}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">XP</div>
                <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                  {activity.xp}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Saved</div>
                <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                  {bookmarkedTopics.length}
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleExport}
                className="w-full py-2.5 px-4 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold flex items-center justify-center gap-2 btn-tactile cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                <span>{copied ? 'Vault Exported' : 'Export Progress JSON'}</span>
              </button>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--error-border)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--error-text)] flex items-center justify-center gap-2 btn-tactile cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset All Local Stats to 0</span>
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-[var(--error-bg)] border border-[var(--error-border)] flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[var(--error-text)]">
                    Erase all local stats?
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Confirm
                    </button>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
