import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ShieldAlert,
  Check,
  Trash2,
  Search,
  Play,
  Eye,
  ArrowRight,
  StickyNote,
  Download,
  Flag,
  Eye as EyeIcon,
} from 'lucide-react';
import {
  getMistakes,
  removeMistake,
  clearMistakes,
  updateMistakeNote,
  type MistakeEntry,
} from '../../services/mistakeVaultService';
import {
  clearAllFlagged,
  getFlaggedIds,
  getFlaggedItems,
  toggleFlaggedId,
  type FlaggedMcqItem,
} from '../../services/flaggedQuestionsService';
import { recordStudySession } from '../../services/studyActivityService';
import { showToast } from '../../services/toastService';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { VaultShieldSVG } from '../VectorDiagrams/EditorialAccentSVGs';
import { HoldToConfirm } from '../MotionBrew/hold-to-confirm';
import { GradientText } from '../MotionBrew/gradient-text';
import { BlurText } from '../MotionBrew/blur-text';
import { viewTransitionVariants } from '../../lib/motionTokens';

export const MistakeVaultView: React.FC = () => {
  const [vaultTab, setVaultTab] = useState<'mistakes' | 'flagged'>('mistakes');
  const [items, setItems] = useState<MistakeEntry[]>(() => getMistakes());
  const [flaggedIds, setFlaggedIds] = useState<string[]>(() => getFlaggedIds());
  const [flaggedItems, setFlaggedItems] = useState<FlaggedMcqItem[]>(() => getFlaggedItems());
  const [revealedFlags, setRevealedFlags] = useState<Record<string, boolean>>({});
  const [filter, setFilter] = useState<'all' | 'reasoning' | 'quant' | 'english'>('all');
  const [chapterFilter, setChapterFilter] = useState<string>('ALL');
  const [query, setQuery] = useState('');
  const [drillMode, setDrillMode] = useState(false);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillRevealed, setDrillRevealed] = useState(false);

  const pillarScoped = useMemo(
    () => (filter === 'all' ? items : items.filter((m) => m.pillar === filter)),
    [items, filter]
  );

  const chapterCounts = useMemo(() => {
    const map = new Map<string, number>();
    for (const m of pillarScoped) {
      map.set(m.chapterTitle, (map.get(m.chapterTitle) || 0) + 1);
    }
    return Array.from(map.entries()).sort((a, b) => b[1] - a[1]);
  }, [pillarScoped]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pillarScoped.filter((m) => {
      if (chapterFilter !== 'ALL' && m.chapterTitle !== chapterFilter) return false;
      if (!q) return true;
      return (
        m.chapterTitle.toLowerCase().includes(q) ||
        m.examTag.toLowerCase().includes(q) ||
        m.prompt.join(' ').toLowerCase().includes(q) ||
        (m.note || '').toLowerCase().includes(q)
      );
    });
  }, [pillarScoped, chapterFilter, query]);

  const handleRemove = (id: string) => {
    removeMistake(id);
    setItems(getMistakes());
  };

  const handleClear = () => {
    clearMistakes();
    setItems([]);
    setDrillMode(false);
  };

  const handleNoteChange = (id: string, note: string) => {
    updateMistakeNote(id, note);
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, note } : m)));
  };

  const handleExportMarkdown = () => {
    if (filtered.length === 0) return;
    const lines: string[] = [
      `# PRELIMS (RQE) — Mistake Vault Revision Sheet`,
      `Exported: ${new Date().toLocaleString()} | Items: ${filtered.length}`,
      '',
    ];
    filtered.forEach((m, i) => {
      lines.push(`## ${i + 1}. ${m.chapterTitle} (${m.pillar.toUpperCase()} · ${m.examTag})`);
      m.prompt.forEach((p) => lines.push(p));
      lines.push(`- **Chosen:** ${m.chosenOption}`);
      lines.push(`- **Correct:** ${m.correctOption}`);
      if (m.explanation) lines.push(`- **Explanation:** ${m.explanation}`);
      if (m.note) lines.push(`- **My Note:** ${m.note}`);
      lines.push('');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rqe-mistake-vault-${new Date().toISOString().slice(0, 10)}.md`;
    a.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${filtered.length} mistakes as Markdown`, 'success');
  };

  const currentDrill = filtered.length > 0 ? filtered[drillIdx % filtered.length] : null;

  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <VaultShieldSVG className="w-12 h-12 shrink-0 hidden sm:block" />
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>Auto-Captured Error Log &amp; Targeted Re-Practice</span>
              </div>
              <GradientText
                text={`Mistake Vault (${items.length})`}
                as="h1"
                colors={['var(--text-primary)', 'var(--accent)', 'var(--emerald)']}
                className="text-2xl font-black tracking-tight"
              />
              <BlurText
                text="Every wrong answer is captured here for spaced re-practice and personal takeaways."
                as="p"
                trigger="mount"
                stagger={0.03}
                duration={0.4}
                blur={6}
                className="text-xs text-[var(--text-muted)] mt-0.5"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlidingSegmentedControl
              layoutGroupId="vault-main-tab"
              value={vaultTab}
              onChange={setVaultTab}
              options={[
                { id: 'mistakes', label: 'Mistakes', count: items.length },
                { id: 'flagged', label: 'Flagged Queue', count: flaggedIds.length },
              ]}
            />
            {vaultTab === 'mistakes' && filtered.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setDrillMode((d) => !d);
                  setDrillIdx(0);
                  setDrillRevealed(false);
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                  drillMode
                    ? 'bg-[var(--bg-base)] border border-[var(--border-strong)] text-[var(--text-primary)]'
                    : 'bg-[var(--accent)] text-[var(--accent-contrast)] btn-tactile'
                }`}
              >
                <Play className="w-3.5 h-3.5" />
                <span>{drillMode ? 'Exit Re-Practice' : `Re-Practice (${filtered.length})`}</span>
              </button>
            )}
            {vaultTab === 'mistakes' && filtered.length > 0 && (
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer btn-tactile"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export .md</span>
              </button>
            )}
            {vaultTab === 'mistakes' && items.length > 0 && (
              <HoldToConfirm
                duration={1000}
                onConfirm={handleClear}
                confirmedLabel="Cleared"
                className="h-8 px-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--error-border)] text-xs font-mono text-[var(--error-text)]"
              >
                Hold to Clear
              </HoldToConfirm>
            )}
          </div>
        </div>

        {vaultTab === 'mistakes' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SlidingSegmentedControl
              layoutGroupId="vault-filter"
            value={filter}
            onChange={(v) => {
              setFilter(v);
              setChapterFilter('ALL');
              setDrillIdx(0);
              setDrillRevealed(false);
            }}
            options={[
              { id: 'all', label: 'All', count: items.length },
              {
                id: 'reasoning',
                label: 'Reasoning',
                count: items.filter((m) => m.pillar === 'reasoning').length,
              },
              {
                id: 'quant',
                label: 'Quant',
                count: items.filter((m) => m.pillar === 'quant').length,
              },
              {
                id: 'english',
                label: 'English',
                count: items.filter((m) => m.pillar === 'english').length,
              },
            ]}
          />

          {items.length > 0 && (
            <div className="relative min-w-[220px] flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setDrillIdx(0);
                }}
                placeholder="Search chapter, tag, note..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          )}
        </div>
        )}

        {/* Chapter Breakdown Chips */}
        {vaultTab === 'mistakes' && chapterCounts.length > 1 && (
          <div className="flex flex-wrap gap-1.5 pt-1">
            <button
              type="button"
              onClick={() => {
                setChapterFilter('ALL');
                setDrillIdx(0);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                chapterFilter === 'ALL'
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                  : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
              }`}
            >
              All Chapters
            </button>
            {chapterCounts.slice(0, 10).map(([ch, cnt]) => (
              <button
                key={ch}
                type="button"
                onClick={() => {
                  setChapterFilter(ch);
                  setDrillIdx(0);
                }}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono border cursor-pointer ${
                  chapterFilter === ch
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                }`}
              >
                {ch} ({cnt})
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Empty State */}
      <AnimatePresence mode="wait">
        <motion.div
          key={vaultTab}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="space-y-6"
        >
          {vaultTab === 'flagged' ? (
        <div className="space-y-3">
          {flaggedIds.length === 0 ? (
            <div className="p-10 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center space-y-2">
              <Flag className="w-8 h-8 text-amber-500 mx-auto opacity-80" />
              <div className="text-sm font-bold text-[var(--text-primary)]">
                No Flagged Questions Yet
              </div>
              <p className="text-xs text-[var(--text-muted)] max-w-md mx-auto">
                Click <strong>Flag</strong> on any tricky MCQ inside Reasoning, Quant, or English chapters to save it to your cross-chapter Flagged Queue.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-[var(--text-secondary)]">
                  {flaggedIds.length} flagged question{flaggedIds.length === 1 ? '' : 's'} saved
                </span>
                <button
                  type="button"
                  onClick={() => {
                    clearAllFlagged();
                    setFlaggedIds([]);
                    setFlaggedItems([]);
                    showToast('Cleared all flagged questions', 'info');
                  }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--error-text)] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Clear Flags
                </button>
              </div>
              {flaggedItems.map((f) => {
                const isRevealed = Boolean(revealedFlags[f.id]);
                return (
                  <div
                    key={f.id}
                    className="p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-amber-500 uppercase">
                        {f.pillar} · {f.chapterTitle} · {f.examTag}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const next = toggleFlaggedId(f.id);
                          setFlaggedIds(next);
                          setFlaggedItems(getFlaggedItems());
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-500/15 border border-amber-500/40 text-amber-500 text-xs font-mono font-bold cursor-pointer"
                      >
                        <Flag className="w-3.5 h-3.5" /> Unflag
                      </button>
                    </div>
                    <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs text-[var(--text-primary)] space-y-1">
                      {f.prompt.map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      {f.questionPrompt && (
                        <div className="text-[var(--accent)] font-bold pt-1">{f.questionPrompt}</div>
                      )}
                    </div>
                    {!isRevealed ? (
                      <button
                        type="button"
                        onClick={() => setRevealedFlags((prev) => ({ ...prev, [f.id]: true }))}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
                      >
                        <EyeIcon className="w-3.5 h-3.5" /> Reveal Answer &amp; Explanation
                      </button>
                    ) : (
                      <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--success-border)]/40 text-xs space-y-1">
                        <div className="text-[var(--success-text)] font-bold">
                          Correct: {String.fromCharCode(65 + f.correctAnswer)}) {f.options[f.correctAnswer]}
                        </div>
                        <p className="text-[var(--text-secondary)] leading-relaxed">{f.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </>
          )}
        </div>
      ) : filtered.length === 0 ? (
        <div className="p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center space-y-2">
          <div className="text-sm font-bold text-[var(--text-primary)]">
            {items.length === 0 ? '0 mistakes recorded here yet' : 'No matching mistakes found'}
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            Any wrong answer in Reasoning, Quant, English, or the Mock Simulator is automatically
            captured here for targeted revision.
          </p>
        </div>
      ) : drillMode && currentDrill ? (
        /* Active Re-Practice Mode */
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] max-w-2xl space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
            <span className="px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] uppercase">
              {currentDrill.pillar} · {currentDrill.chapterTitle}
            </span>
            <span>
              Item {(drillIdx % filtered.length) + 1} / {filtered.length}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs sm:text-sm text-[var(--text-primary)] space-y-1">
            {currentDrill.prompt.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
          </div>

          {!drillRevealed ? (
            <button
              type="button"
              onClick={() => setDrillRevealed(true)}
              className="w-full py-3 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Reveal Answer &amp; Explanation</span>
            </button>
          ) : (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2 text-xs">
                <div className="flex flex-wrap gap-4">
                  <span className="text-[var(--error-text)]">
                    Previous miss: <strong>{currentDrill.chosenOption}</strong>
                  </span>
                  <span className="text-[var(--success-text)]">
                    Correct: <strong>{currentDrill.correctOption}</strong>
                  </span>
                </div>
                <p className="text-[var(--text-secondary)] leading-relaxed">
                  {currentDrill.explanation}
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    recordStudySession(1, 1, 1, 10);
                    handleRemove(currentDrill.id);
                    setDrillRevealed(false);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Check className="w-4 h-4" />
                  <span>Mastered (Remove)</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrillRevealed(false);
                    setDrillIdx((i) => (i + 1) % filtered.length);
                  }}
                  className="flex-1 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-primary)] text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Keep &amp; Next</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* List View */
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

              {/* Personal Mistake Note */}
              <div className="flex items-center gap-2 pt-1">
                <StickyNote className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                <input
                  type="text"
                  value={m.note || ''}
                  onChange={(e) => handleNoteChange(m.id, e.target.value)}
                  placeholder="Add personal takeaway (e.g. 'Watch denominator', 'Silly sign flip')..."
                  className="w-full px-2.5 py-1.5 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                />
              </div>
            </div>
          ))}
        </div>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
