import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calculator, X, Delete, Trash2, Copy } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import { showToast } from '../../services/toastService';

interface ExamScratchpadDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SCRATCHPAD_KEY = 'rqe_scratchpad_note_v1';

export const ExamScratchpadDrawer: React.FC<ExamScratchpadDrawerProps> = ({ open, onClose }) => {
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');
  const [note, setNote] = useState<string>(() => {
    try {
      return localStorage.getItem(SCRATCHPAD_KEY) || '';
    } catch {
      return '';
    }
  });

  const handleNoteChange = (val: string) => {
    setNote(val);
    try {
      localStorage.setItem(SCRATCHPAD_KEY, val);
    } catch {
      // ignore
    }
  };

  const evalSafe = (raw: string): string => {
    const cleaned = raw.replace(/[^0-9+\-*/().%]/g, '');
    if (!cleaned) return '0';
    try {
      const normalized = cleaned.replace(/(\d+(?:\.\d+)?)%/g, '($1/100)');
      const fn = new Function(`"use strict"; return (${normalized});`);
      const out = fn();
      if (typeof out !== 'number' || !Number.isFinite(out)) return 'Err';
      return String(Number(out.toFixed(6)));
    } catch {
      return 'Err';
    }
  };

  const press = (tok: string) => {
    if (tok === 'C') {
      setExpr('');
      setResult('0');
      return;
    }
    if (tok === 'BACK') {
      const next = expr.slice(0, -1);
      setExpr(next);
      if (!next) setResult('0');
      return;
    }
    if (tok === '=') {
      const res = evalSafe(expr);
      setResult(res);
      if (res !== 'Err') setExpr(res);
      return;
    }
    if (tok === '√') {
      const cur = Number(evalSafe(expr || result));
      if (!Number.isFinite(cur) || cur < 0) {
        setResult('Err');
      } else {
        const sq = String(Number(Math.sqrt(cur).toFixed(6)));
        setResult(sq);
        setExpr(sq);
      }
      return;
    }
    if (tok === 'x²') {
      const cur = Number(evalSafe(expr || result));
      if (!Number.isFinite(cur)) {
        setResult('Err');
      } else {
        const sq = String(Number((cur * cur).toFixed(6)));
        setResult(sq);
        setExpr(sq);
      }
      return;
    }
    setExpr((prev) => prev + tok);
  };

  const keys = [
    ['C', '(', ')', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '%', '='],
  ];

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-end p-3 sm:p-5">
          <motion.div
            variants={modalBackdropVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm"
          />

          <motion.aside
            variants={modalPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            aria-label="Exam Calculator and Scratchpad"
            className="relative z-10 w-full max-w-sm rounded-3xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl p-5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)]">
                <Calculator className="w-4 h-4" />
                <span>Exam Calculator &amp; Rough Pad</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close calculator"
                className="w-7 h-7 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Display */}
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1">
              <div className="text-[11px] font-mono text-[var(--text-muted)] truncate min-h-[16px]">
                {expr || ' '}
              </div>
              <div className="flex items-center justify-between gap-2">
                <div className="text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums truncate">
                  {result}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(result);
                    showToast(`Copied ${result}`, 'info');
                  }}
                  title="Copy result"
                  className="p-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Math Row */}
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => press('√')}
                className="py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-bold text-[var(--accent)] cursor-pointer"
              >
                √x
              </button>
              <button
                type="button"
                onClick={() => press('x²')}
                className="py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-bold text-[var(--accent)] cursor-pointer"
              >
                x²
              </button>
              <button
                type="button"
                onClick={() => press('BACK')}
                className="py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] flex items-center justify-center cursor-pointer"
                aria-label="Backspace"
              >
                <Delete className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Keypad */}
            <div className="grid grid-cols-4 gap-2">
              {keys.flat().map((k) => {
                const isEq = k === '=';
                const isOp = ['/', '*', '-', '+', 'C', '%'].includes(k);
                return (
                  <button
                    key={k}
                    type="button"
                    onClick={() => press(k)}
                    className={`h-10 rounded-xl border text-xs font-mono font-bold btn-tactile cursor-pointer ${
                      isEq
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : isOp
                        ? 'bg-[var(--badge-bg)] border-[var(--badge-border)] text-[var(--accent)]'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    {k}
                  </button>
                );
              })}
            </div>

            {/* Persistent Rough Work Note */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase text-[var(--text-muted)]">
                <span>Rough Work Scratchpad</span>
                {note && (
                  <button
                    type="button"
                    onClick={() => handleNoteChange('')}
                    className="inline-flex items-center gap-1 text-[var(--error-text)] cursor-pointer"
                  >
                    <Trash2 className="w-3 h-3" /> Clear
                  </button>
                )}
              </div>
              <textarea
                rows={4}
                value={note}
                onChange={(e) => handleNoteChange(e.target.value)}
                placeholder="Jot down ratios, equations, or seating clues..."
                className="w-full p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none resize-none"
              />
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
