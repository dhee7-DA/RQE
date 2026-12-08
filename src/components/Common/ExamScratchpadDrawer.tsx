import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Calculator, X, Delete, Trash2, Copy, Sparkles } from 'lucide-react';
import { modalBackdropVariants, modalPanelVariants } from '../../lib/motionTokens';
import { showToast } from '../../services/toastService';

interface ExamScratchpadDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SCRATCHPAD_KEY = 'rqe_scratchpad_note_v1';

export const ExamScratchpadDrawer: React.FC<ExamScratchpadDrawerProps> = ({ open, onClose }) => {
  const [drawerTab, setDrawerTab] = useState<'calc' | 'solvers'>('calc');
  const [expr, setExpr] = useState('');
  const [result, setResult] = useState('0');
  const [history, setHistory] = useState<{ expr: string; res: string }[]>([]);

  // Quick Solvers state
  const [pctA, setPctA] = useState('10');
  const [pctB, setPctB] = useState('-10');
  const [spdU, setSpdU] = useState('40');
  const [spdV, setSpdV] = useState('60');
  const [clkH, setClkH] = useState('3');
  const [clkM, setClkM] = useState('20');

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
      if (res !== 'Err' && expr.trim()) {
        setHistory((prev) => [{ expr, res }, ...prev.slice(0, 3)]);
        setExpr(res);
      }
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

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <button
                type="button"
                onClick={() => setDrawerTab('calc')}
                className={`py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                  drawerTab === 'calc'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                Calc &amp; Pad
              </button>
              <button
                type="button"
                onClick={() => setDrawerTab('solvers')}
                className={`py-1.5 rounded-lg text-xs font-mono font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors ${
                  drawerTab === 'solvers'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sparkles className="w-3 h-3" />
                <span>Quick Solvers</span>
              </button>
            </div>

            {drawerTab === 'solvers' ? (
              <div className="space-y-3 max-h-[68vh] overflow-y-auto pr-0.5">
                {/* Solver 1: Successive % */}
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-[11px] font-mono font-bold text-[var(--accent)]">
                    Successive % Change (a + b + ab/100)
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={pctA}
                      onChange={(e) => setPctA(e.target.value)}
                      placeholder="A %"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                    <input
                      type="number"
                      value={pctB}
                      onChange={(e) => setPctB(e.target.value)}
                      placeholder="B %"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                  </div>
                  <div className="text-xs font-mono text-[var(--text-secondary)]">
                    Net Effect:{' '}
                    <strong className="text-[var(--text-primary)]">
                      {(() => {
                        const a = Number(pctA) || 0;
                        const b = Number(pctB) || 0;
                        const net = Number((a + b + (a * b) / 100).toFixed(4));
                        return `${net > 0 ? '+' : ''}${net}%`;
                      })()}
                    </strong>
                  </div>
                </div>

                {/* Solver 2: Speed Converter & Harmonic Avg */}
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-[11px] font-mono font-bold text-[var(--accent)]">
                    Avg Speed 2uv/(u+v) &amp; m/s
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={spdU}
                      onChange={(e) => setSpdU(e.target.value)}
                      placeholder="u (km/h)"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                    <input
                      type="number"
                      value={spdV}
                      onChange={(e) => setSpdV(e.target.value)}
                      placeholder="v (km/h)"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                  </div>
                  <div className="text-xs font-mono text-[var(--text-secondary)] space-y-0.5">
                    <div>
                      Avg Speed:{' '}
                      <strong className="text-[var(--text-primary)]">
                        {(() => {
                          const u = Number(spdU) || 0;
                          const v = Number(spdV) || 0;
                          if (u + v === 0) return '0 km/h';
                          return `${((2 * u * v) / (u + v)).toFixed(2)} km/h`;
                        })()}
                      </strong>
                    </div>
                    <div>
                      u in m/s:{' '}
                      <strong className="text-[var(--text-primary)]">
                        {(((Number(spdU) || 0) * 5) / 18).toFixed(2)} m/s
                      </strong>
                    </div>
                  </div>
                </div>

                {/* Solver 3: Clock Angle */}
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                  <div className="text-[11px] font-mono font-bold text-[var(--accent)]">
                    Clock Angle |30H − 5.5M|
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      value={clkH}
                      onChange={(e) => setClkH(e.target.value)}
                      placeholder="Hour (H)"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                    <input
                      type="number"
                      value={clkM}
                      onChange={(e) => setClkM(e.target.value)}
                      placeholder="Min (M)"
                      className="px-2.5 py-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]"
                    />
                  </div>
                  <div className="text-xs font-mono text-[var(--text-secondary)]">
                    {(() => {
                      const h = (Number(clkH) || 0) % 12;
                      const m = Number(clkM) || 0;
                      const raw = Math.abs(30 * h - 5.5 * m);
                      const minor = Math.min(raw, 360 - raw);
                      return (
                        <span>
                          Minor: <strong className="text-[var(--text-primary)]">{minor.toFixed(1)}°</strong> ·
                          Reflex: <strong className="text-[var(--text-primary)]">{(360 - minor).toFixed(1)}°</strong>
                        </span>
                      );
                    })()}
                  </div>
                </div>
              </div>
            ) : (
              <>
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

            {/* Calculation History */}
            {history.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {history.map((h, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      setExpr(h.res);
                      setResult(h.res);
                    }}
                    className="px-2 py-0.5 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer truncate max-w-[140px]"
                    title={`${h.expr} = ${h.res}`}
                  >
                    {h.expr} = <strong className="text-[var(--accent)]">{h.res}</strong>
                  </button>
                ))}
              </div>
            )}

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
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
