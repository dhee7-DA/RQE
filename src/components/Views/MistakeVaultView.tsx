import React, { useState } from 'react';
import { ShieldAlert, Check, Trash2 } from 'lucide-react';
import { getMistakes, removeMistake, clearMistakes, type MistakeEntry } from '../../services/mistakeVaultService';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';

export const MistakeVaultView: React.FC = () => {
  const [items, setItems] = useState<MistakeEntry[]>(() => getMistakes());
  const [filter, setFilter] = useState<'all' | 'reasoning' | 'quant' | 'english'>('all');

  const filtered = filter === 'all' ? items : items.filter((m) => m.pillar === filter);

  const handleRemove = (id: string) => {
    removeMistake(id);
    setItems(getMistakes());
  };

  const handleClear = () => {
    clearMistakes();
    setItems([]);
  };

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Auto-Captured Error Log</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
              Mistake Vault ({items.length})
            </h1>
          </div>
          {items.length > 0 && (
            <button
              type="button"
              onClick={handleClear}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--error-border)] text-xs font-mono text-[var(--error-text)] cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" /> Clear All
            </button>
          )}
        </div>

        <SlidingSegmentedControl
          layoutGroupId="vault-filter"
          value={filter}
          onChange={setFilter}
          options={[
            { id: 'all', label: 'All', count: items.length },
            { id: 'reasoning', label: 'Reasoning' },
            { id: 'quant', label: 'Quant' },
            { id: 'english', label: 'English' },
          ]}
        />
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center space-y-2">
          <div className="text-sm font-bold text-[var(--text-primary)]">
            0 mistakes recorded here yet
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Any wrong answer in Reasoning, Quant, English, or the Mock Simulator is automatically
            captured here for targeted revision.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((m) => (
            <div
              key={m.id}
              className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] uppercase">
                  {m.pillar} · {m.chapterTitle} · {m.examTag}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemove(m.id)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold cursor-pointer"
                >
                  <Check className="w-3.5 h-3.5" /> Mark Mastered
                </button>
              </div>
              <div className="text-xs sm:text-sm font-mono text-[var(--text-primary)] bg-[var(--bg-base)] p-3 rounded-xl border border-[var(--border-subtle)]">
                {m.prompt.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
              </div>
              <div className="flex flex-wrap gap-4 text-xs">
                <span className="text-[var(--error-text)]">
                  Your answer: <strong>{m.chosenOption}</strong>
                </span>
                <span className="text-[var(--success-text)]">
                  Correct: <strong>{m.correctOption}</strong>
                </span>
              </div>
              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {m.explanation}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
