import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CalendarCheck, CheckCircle2, XCircle, X, Trophy } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import {
  loadTodayDailyChallenge,
  saveDailyCompletion,
  type DailyChallengeItem,
  type DailyCompletionRecord,
} from '../../services/dailyChallengeService';
import { recordStudySession } from '../../services/studyActivityService';
import { recordMistake } from '../../services/mistakeVaultService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

interface DailyChallengeModalProps {
  open: boolean;
  onClose: () => void;
  onCompleted: (record: DailyCompletionRecord) => void;
}

export const DailyChallengeModal: React.FC<DailyChallengeModalProps> = ({
  open,
  onClose,
  onCompleted,
}) => {
  const [items, setItems] = useState<DailyChallengeItem[]>([]);
  const [loadFailed, setLoadFailed] = useState(false);
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [finished, setFinished] = useState(false);

  const loading = open && items.length === 0 && !loadFailed;

  useEffect(() => {
    if (!open || items.length > 0) return;
    let active = true;
    loadTodayDailyChallenge()
      .then((res) => {
        if (active) setItems(res);
      })
      .catch(() => {
        if (active) setLoadFailed(true);
      });
    return () => {
      active = false;
    };
  }, [open, items.length]);

  const current = items[idx];

  const handlePick = (optIdx: number) => {
    if (!current || answers[current.id] !== undefined) return;
    const nextAns = { ...answers, [current.id]: optIdx };
    setAnswers(nextAns);
    const ok = optIdx === current.correctIndex;
    if (!ok) {
      recordMistake({
        id: current.id,
        pillar: current.pillar,
        chapterTitle: `Daily 10 · ${current.chapterTitle}`,
        examTag: current.examTag,
        prompt: current.prompt,
        chosenOption: current.options[optIdx] || '',
        correctOption: current.options[current.correctIndex] || '',
        explanation: current.explanation,
      });
    }
  };

  const finishChallenge = () => {
    const score = items.filter((q) => answers[q.id] === q.correctIndex).length;
    const rec = saveDailyCompletion(score, items.length);
    recordStudySession(5, items.length, score, score * 10 + 50);
    setFinished(true);
    onCompleted(rec);
    triggerCelebration('🏆', `Daily 10: ${score}/${items.length}!`, '+50 Bonus XP');
    showToast(`Daily 10 saved (${score}/${items.length})`, 'success');
  };

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />

          <motion.div
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            role="dialog"
            aria-label="Daily 10 Challenge"
            className="relative z-10 w-full max-w-xl rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl p-6 space-y-4 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)]">
                <CalendarCheck className="w-4 h-4" />
                <span>Daily 10 Mixed RQE Sprint</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close daily challenge"
                className="w-7 h-7 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {loading && (
              <div className="py-10 text-center text-xs font-mono text-[var(--text-muted)]">
                Loading today&apos;s 10 mixed questions...
              </div>
            )}

            {!loading && finished && (
              <div className="p-6 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-center space-y-3">
                <Trophy className="w-8 h-8 text-amber-400 mx-auto" />
                <div className="text-xl font-black font-mono text-[var(--text-primary)]">
                  Daily 10 Complete: {items.filter((q) => answers[q.id] === q.correctIndex).length}/
                  {items.length}
                </div>
                <p className="text-xs font-mono text-[var(--text-secondary)]">
                  +50 Bonus XP added to your profile. Come back tomorrow for a fresh set!
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}

            {!loading && !finished && current && (
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
                  <span className="uppercase text-[var(--accent)] font-bold">
                    Q{idx + 1}/{items.length} · {current.pillar} · {current.chapterTitle}
                  </span>
                  <span>{current.difficulty}</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs sm:text-sm text-[var(--text-primary)] space-y-1">
                  {current.prompt.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                  {current.subPrompt?.map((sp, i) => (
                    <div key={i} className="text-[var(--text-secondary)]">
                      {sp}
                    </div>
                  ))}
                </div>

                <div className="text-xs font-semibold text-[var(--text-secondary)]">
                  {current.questionPrompt}
                </div>

                <div className="space-y-2">
                  {current.options.map((opt, optIdx) => {
                    const chosen = answers[current.id];
                    const isAnswered = chosen !== undefined;
                    const isRight = optIdx === current.correctIndex;
                    const isPicked = chosen === optIdx;
                    let cls =
                      'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                    if (isAnswered) {
                      if (isRight)
                        cls =
                          'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                      else if (isPicked)
                        cls =
                          'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                    }
                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => handlePick(optIdx)}
                        className={`w-full text-left px-4 py-2.5 rounded-xl border text-xs flex items-center justify-between cursor-pointer ${cls}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                        {isAnswered && isPicked && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {answers[current.id] !== undefined && (
                  <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] text-xs text-[var(--text-secondary)]">
                    <strong className="text-[var(--accent)] font-mono">Solution: </strong>
                    {current.explanation}
                  </div>
                )}

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => setIdx((i) => Math.max(0, i - 1))}
                    className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono disabled:opacity-40 cursor-pointer"
                  >
                    ← Prev
                  </button>
                  {idx < items.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => setIdx((i) => i + 1)}
                      className="px-4 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
                    >
                      Next →
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={finishChallenge}
                      className="px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                    >
                      Finish Daily 10 ✓
                    </button>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
