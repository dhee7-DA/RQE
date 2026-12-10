import React, { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Database, Download, Upload, Trash2, X, Check, Copy } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import { getStudyActivitySnapshot, resetAllActivity } from '../../services/studyActivityService';
import { getMistakes } from '../../services/mistakeVaultService';
import { getMockHistory } from '../../services/readinessService';
import { showToast } from '../../services/toastService';

const BACKUP_KEYS = [
  'rqe_study_activity_v1',
  'rqe_bookmarks',
  'rqe_chapter_answers_v1',
  'rqe_mistake_vault_v1',
  'rqe_flagged_mcqs_v1',
  'rqe_flagged_mcqs_meta_v1',
  'rqe_srs_boxes_v1',
  'rqe_srs_meta_v1',
  'rqe_custom_srs_cards_v1',
  'rqe_mock_history_v1',
  'rqe_speed_arcade_pb_v1',
  'rqe_daily_challenge_v1',
  'rqe_daily_goal_mins_v1',
  'rqe_split_pane_answers_v1',
  'rqe_spoken_mastered_v1',
  'rqe_daily_spoken_workout_v1',
  'rqe_target_exam_date_v1',
  'rqe_scratchpad_note_v1',
] as const;

export const ProgressVaultModal: React.FC = () => {
  const { vaultModalOpen, setVaultModalOpen, bookmarkedTopics } = useTheme();
  const [confirmReset, setConfirmReset] = useState(false);
  const [copied, setCopied] = useState(false);
  const [syncInput, setSyncInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const buildBackupPayload = () => {
    const store: Record<string, string> = {};
    for (const key of BACKUP_KEYS) {
      const val = localStorage.getItem(key);
      if (val !== null) store[key] = val;
    }
    return {
      app: 'prelims-rqe',
      version: 3,
      exportedAt: new Date().toISOString(),
      store,
    };
  };

  const handleCopySyncCode = () => {
    try {
      const json = JSON.stringify(buildBackupPayload());
      const encoded = btoa(unescape(encodeURIComponent(json)));
      navigator.clipboard?.writeText(encoded);
      showToast('Cross-device Sync Code copied to clipboard', 'success');
    } catch {
      showToast('Failed to generate Sync Code', 'warning');
    }
  };

  const handleApplySyncCode = () => {
    const raw = syncInput.trim();
    if (!raw) return;
    try {
      const decoded = decodeURIComponent(escape(atob(raw)));
      const parsed = JSON.parse(decoded) as { app?: string; store?: Record<string, string> };
      if (parsed.app !== 'prelims-rqe' || !parsed.store || typeof parsed.store !== 'object') {
        showToast('Invalid Sync Code', 'warning');
        return;
      }
      for (const key of BACKUP_KEYS) {
        if (typeof parsed.store[key] === 'string') {
          localStorage.setItem(key, parsed.store[key]);
        }
      }
      showToast('Synced across devices! Reloading...', 'success');
      window.setTimeout(() => window.location.reload(), 600);
    } catch {
      showToast('Could not decode Sync Code', 'warning');
    }
  };

  const activity = getStudyActivitySnapshot();
  const mistakesCount = getMistakes().length;
  const mocksCount = getMockHistory().length;

  const handleExport = () => {
    const store: Record<string, string> = {};
    for (const key of BACKUP_KEYS) {
      const val = localStorage.getItem(key);
      if (val !== null) store[key] = val;
    }
    const payload = {
      app: 'prelims-rqe',
      version: 2,
      exportedAt: new Date().toISOString(),
      store,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `prelims-rqe-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setCopied(true);
    showToast('Full RQE progress backup downloaded', 'success');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as { app?: string; store?: Record<string, string> };
      if (parsed.app !== 'prelims-rqe' || !parsed.store || typeof parsed.store !== 'object') {
        showToast('Invalid RQE backup JSON file', 'warning');
        return;
      }
      for (const key of BACKUP_KEYS) {
        if (typeof parsed.store[key] === 'string') {
          localStorage.setItem(key, parsed.store[key]);
        }
      }
      showToast('Backup restored! Reloading...', 'success');
      window.setTimeout(() => window.location.reload(), 600);
    } catch {
      showToast('Failed to parse backup file', 'warning');
    }
  };

  const handleReset = () => {
    resetAllActivity();
    for (const key of BACKUP_KEYS) {
      localStorage.removeItem(key);
    }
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
                    Local-first backup · 0 external tracking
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
                <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Mocks</div>
                <div className="text-lg font-black font-mono text-[var(--accent)] tabular-nums mt-0.5">
                  {mocksCount}
                </div>
              </div>
              <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <div className="text-[10px] font-mono text-[var(--text-muted)] uppercase">Mistakes</div>
                <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                  {mistakesCount}
                </div>
              </div>
            </div>

            <div className="text-[11px] font-mono text-[var(--text-muted)] flex items-center justify-between px-1">
              <span>XP: {activity.xp} · Streak: {activity.streakDays}d</span>
              <span>Bookmarks: {bookmarkedTopics.length}</span>
            </div>

            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleExport}
                  className="py-2.5 px-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-xs flex items-center justify-center gap-1.5 btn-tactile cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Exported!' : 'Export JSON'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="py-2.5 px-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-primary)] font-bold text-xs flex items-center justify-center gap-1.5 btn-tactile cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Restore JSON</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="application/json,.json"
                  onChange={handleImport}
                  className="hidden"
                />
              </div>

              {/* Cross-Device Sync Code */}
              <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                    Cross-Device Sync Token
                  </span>
                  <button
                    type="button"
                    onClick={handleCopySyncCode}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--accent)] cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> Copy Sync Code
                  </button>
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={syncInput}
                    onChange={(e) => setSyncInput(e.target.value)}
                    placeholder="Paste Sync Code from another device..."
                    className="flex-1 px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  <button
                    type="button"
                    onClick={handleApplySyncCode}
                    className="px-3 py-1.5 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] text-[11px] font-bold cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--error-border)] text-[var(--error-text)] font-mono text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Reset All Progress Data</span>
                </button>
              ) : (
                <div className="p-3 rounded-xl bg-[var(--error-bg)] border border-[var(--error-border)] space-y-2">
                  <div className="text-xs font-mono text-[var(--error-text)] text-center">
                    Clear all XP, solved answers, mocks &amp; mistakes?
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmReset(false)}
                      className="flex-1 py-1.5 rounded-lg bg-[var(--bg-surface)] text-xs font-mono text-[var(--text-primary)] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="flex-1 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Confirm Reset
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
