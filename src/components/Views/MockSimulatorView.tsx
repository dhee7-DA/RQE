import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Timer,
  Play,
  Flag,
  CheckCircle2,
  RotateCcw,
  Award,
  Lock,
  Unlock,
  Clock,
  ArrowRight,
  Eraser,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import { triggerCelebration } from '../../services/celebrationService';
import { CompetencyRadarSVG } from '../Common/CompetencyRadarSVG';
import { useTheme } from '../../context/ThemeContext';
import { EXAM_PROFILES, getExamProfile } from '../../data/examProfiles';
import type { ExamTrackId } from '../../types/rqe';
import { recordStudySession } from '../../services/studyActivityService';
import { recordMistake } from '../../services/mistakeVaultService';
import { getMockHistory, recordMockResult } from '../../services/readinessService';
import { showToast } from '../../services/toastService';
import {
  buildSectionBlueprints,
  defaultSectionLocked,
  generateCustomChapterMock,
  generateMockQuestions,
  getAllChaptersByPillar,
  type DifficultyFilter,
  type MockQuestion,
  type MockScale,
  type MockSectionBlueprint,
} from '../../services/mockEngine';
import { DynamicQuestionSVG } from '../VectorDiagrams/DynamicQuestionSVG';
import { ChronometerPulseSVG } from '../VectorDiagrams/EditorialAccentSVGs';
import { GradientText } from '../MotionBrew/gradient-text';
import { BlurText } from '../MotionBrew/blur-text';
import { springs } from '../../lib/motionTokens';

type ReviewFilter = 'all' | 'wrong' | 'skipped' | 'marked' | 'correct';

export const MockSimulatorView: React.FC = () => {
  const { examTrack, setExamTrack } = useTheme();
  const profile = getExamProfile(examTrack);

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [builderMode, setBuilderMode] = useState<'blueprint' | 'custom'>('blueprint');
  const [customCount, setCustomCount] = useState<15 | 30 | 45>(15);
  const [selectedChapters, setSelectedChapters] = useState<string[]>([
    'syllogisms',
    'percentages',
    'error-spotting',
  ]);
  const [scale, setScale] = useState<MockScale>('half');
  const [difficulty, setDifficulty] = useState<DifficultyFilter>('Mixed');
  const [zenMode, setZenMode] = useState(false);

  const chaptersByPillar = useMemo(() => getAllChaptersByPillar(), []);
  const [sectionLockOverride, setSectionLockOverride] = useState<boolean | null>(null);
  const sectionLocked = sectionLockOverride ?? defaultSectionLocked(examTrack);

  const blueprints: MockSectionBlueprint[] = useMemo(
    () => buildSectionBlueprints(examTrack, scale),
    [examTrack, scale]
  );

  const [questions, setQuestions] = useState<MockQuestion[]>([]);
  const [activeBlueprints, setActiveBlueprints] = useState<MockSectionBlueprint[]>([]);
  const [activeSectionIdx, setActiveSectionIdx] = useState(0);
  const [loading, setLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [timeSpent, setTimeSpent] = useState<Record<string, number>>({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [totalElapsedSec, setTotalElapsedSec] = useState(0);
  const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');

  const finishCalledRef = useRef(false);

  const totalBlueprintQs = blueprints.reduce((s, b) => s + b.questionCount, 0);
  const totalBlueprintMins = Math.round(
    blueprints.reduce((s, b) => s + b.durationSeconds, 0) / 60
  );

  // Per-section index bounds helper
  const getSectionBounds = (secIdx: number, qs: MockQuestion[]) => {
    const start = qs.findIndex((q) => q.sectionIndex === secIdx);
    if (start === -1) return { start: 0, end: -1 };
    let end = start;
    while (end + 1 < qs.length && qs[end + 1].sectionIndex === secIdx) {
      end++;
    }
    return { start, end };
  };

  const finishMock = () => {
    if (finishCalledRef.current) return;
    finishCalledRef.current = true;

    let correct = 0;
    let attempted = 0;
    for (const q of questions) {
      const chosen = answers[q.id];
      if (chosen !== undefined) {
        attempted++;
        if (chosen === q.correctIndex) {
          correct++;
        } else {
          recordMistake({
            id: q.id,
            pillar: q.pillar,
            chapterTitle: `${profile.shortName} · ${q.chapterTitle}`,
            examTag: q.examTag,
            prompt: q.prompt,
            chosenOption: q.options[chosen] || '',
            correctOption: q.options[q.correctIndex] || '',
            explanation: q.explanation,
          });
        }
      }
    }

    const minsSpent = Math.max(1, Math.round(totalElapsedSec / 60));
    const acc = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const wrong = attempted - correct;
    const net = Number(
      (correct * profile.positiveMark - wrong * profile.negativeMark).toFixed(2)
    );
    const max = Number((questions.length * profile.positiveMark).toFixed(2));
    recordMockResult({ examId: profile.id, netScore: net, maxScore: max, accuracy: acc });
    recordStudySession(minsSpent, attempted, correct, correct * 15);
    setReviewFilter('all');
    setZenMode(false);
    setPhase('result');
    showToast(`${profile.shortName} Mock scored (${net}/${max})`, 'success');
    if (acc >= 70) {
      triggerCelebration('🎉', `${acc}% Mock Accuracy!`, `${net}/${max} Net`);
    }
  };

  const advanceSectionOrFinish = () => {
    const nextSec = activeSectionIdx + 1;
    if (nextSec < activeBlueprints.length) {
      const bounds = getSectionBounds(nextSec, questions);
      setActiveSectionIdx(nextSec);
      setCurrentIdx(bounds.start);
      setSecondsLeft(activeBlueprints[nextSec].durationSeconds);
    } else {
      finishMock();
    }
  };

  // Timer + per-question time tracker
  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setTotalElapsedSec((e) => e + 1);
      const activeQ = questions[currentIdx];
      if (activeQ) {
        setTimeSpent((prev) => ({
          ...prev,
          [activeQ.id]: (prev[activeQ.id] || 0) + 1,
        }));
      }
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          if (sectionLocked) {
            // Defer section transition outside state updater
            window.setTimeout(() => advanceSectionOrFinish(), 0);
          } else {
            window.setTimeout(() => finishMock(), 0);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  });

  const startMock = async () => {
    setLoading(true);
    finishCalledRef.current = false;
    try {
      let bps: MockSectionBlueprint[];
      let pool: MockQuestion[];
      if (builderMode === 'custom') {
        const res = await generateCustomChapterMock(selectedChapters, customCount, difficulty);
        bps = res.blueprints;
        pool = res.questions;
      } else {
        bps = buildSectionBlueprints(examTrack, scale);
        pool = await generateMockQuestions(bps, difficulty);
      }
      setActiveBlueprints(bps);
      setQuestions(pool);
      setAnswers({});
      setMarked({});
      setTimeSpent({});
      setTotalElapsedSec(0);
      setActiveSectionIdx(0);
      setCurrentIdx(0);
      const initialSeconds = sectionLocked
        ? bps[0]?.durationSeconds || 300
        : bps.reduce((s, b) => s + b.durationSeconds, 0);
      setSecondsLeft(initialSeconds);
      setPhase('running');
    } finally {
      setLoading(false);
    }
  };

  const fmtTime = (s: number) => {
    const h = Math.floor(s / 3600);
    const m = Math.floor((s % 3600) / 60);
    const rem = s % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    const recentMocks = getMockHistory().slice(0, 3);
    return (
      <div className="space-y-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-5">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
            <Timer className="w-3.5 h-3.5" />
            <span>Section-Locked Multi-Exam Engine · All 38 Chapters (29,000 MCQs)</span>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3.5">
              <ChronometerPulseSVG className="w-12 h-12 shrink-0 hidden sm:block" />
              <div>
                <GradientText
                  text="Prelims (RQE) Mock Engine"
                  as="h1"
                  colors={['var(--text-primary)', 'var(--accent)', 'var(--emerald)']}
                  className="text-2xl sm:text-3xl font-black tracking-tight"
                />
                <BlurText
                  text="Choose an authentic Exam Blueprint or pick specific weak chapters across all 38 chapters."
                  as="p"
                  trigger="mount"
                  stagger={0.03}
                  duration={0.45}
                  blur={6}
                  className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed mt-1.5"
                />
              </div>
            </div>

            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono">
              <button
                type="button"
                onClick={() => setBuilderMode('blueprint')}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                  builderMode === 'blueprint'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Exam Blueprint
              </button>
              <button
                type="button"
                onClick={() => setBuilderMode('custom')}
                className={`px-3 py-1.5 rounded-lg font-bold cursor-pointer ${
                  builderMode === 'custom'
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)]'
                }`}
              >
                Custom Chapters
              </button>
            </div>
          </div>

          {/* Exam Track Picker */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {EXAM_PROFILES.map((p) => {
              const active = examTrack === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setExamTrack(p.id as ExamTrackId);
                    setSectionLockOverride(null);
                  }}
                  className={`p-3 rounded-2xl border text-left transition-all btn-tactile cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="text-xs font-bold">{p.shortName}</div>
                  <div className="text-[10px] font-mono opacity-85 mt-0.5">
                    +{p.positiveMark} / -{p.negativeMark} · {p.durationMinutes}m
                  </div>
                </button>
              );
            })}
          </div>

          {/* Controls Row: Scale, Difficulty, Section Lock */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Length */}
            {builderMode === 'blueprint' ? (
              <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                {(
                  [
                    { id: 'mini', label: 'Mini (15 Qs)' },
                    { id: 'half', label: 'Half (30 Qs)' },
                    { id: 'full', label: `Full (${totalBlueprintQs} Qs)` },
                  ] as { id: MockScale; label: string }[]
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setScale(opt.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                      scale === opt.id
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            ) : (
              <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                {([15, 30, 45] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setCustomCount(cnt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                      customCount === cnt
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cnt} Qs ({cnt}m)
                  </button>
                ))}
              </div>
            )}

            {/* Difficulty */}
            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              {(['Mixed', 'Easy', 'Moderate', 'Hard'] as DifficultyFilter[]).map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setDifficulty(d)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                    difficulty === d
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>

            {/* Section Lock Toggle */}
            <button
              type="button"
              onClick={() => setSectionLockOverride(!sectionLocked)}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-mono font-bold cursor-pointer transition-colors ${
                sectionLocked
                  ? 'bg-[var(--badge-bg)] border-[var(--badge-border)] text-[var(--accent)]'
                  : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              {sectionLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
              <span>{sectionLocked ? 'Section-Locked Timers' : 'Open Section Switching'}</span>
            </button>
          </div>

          {/* Section Blueprint OR Custom Chapter Picker */}
          {builderMode === 'blueprint' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {blueprints.map((bp, idx) => (
                <div
                  key={`${bp.pillar}-${idx}`}
                  className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between gap-2"
                >
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                      Section {idx + 1} · {bp.pillar}
                    </div>
                    <div className="text-xs font-bold text-[var(--text-primary)] mt-0.5">
                      {bp.label}
                    </div>
                  </div>
                  <div className="text-right font-mono">
                    <div className="text-xs font-bold text-[var(--accent)]">{bp.questionCount} Qs</div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {sectionLocked ? `${Math.round(bp.durationSeconds / 60)}m lock` : 'Composite'}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {(['reasoning', 'quant', 'english'] as const).map((pil) => {
                const list = chaptersByPillar[pil];
                const pilIds = list.map((c) => c.id);
                const selectedCount = pilIds.filter((id) => selectedChapters.includes(id)).length;
                return (
                  <div
                    key={pil}
                    className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2"
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="uppercase font-bold text-[var(--accent)]">
                        {pil} ({selectedCount}/{list.length})
                      </span>
                      <div className="flex items-center gap-2 text-[10px]">
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedChapters((prev) => Array.from(new Set([...prev, ...pilIds])))
                          }
                          className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                        >
                          All
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setSelectedChapters((prev) => prev.filter((id) => !pilIds.includes(id)))
                          }
                          className="text-[var(--text-muted)] hover:text-[var(--error-text)] cursor-pointer"
                        >
                          Clear
                        </button>
                      </div>
                    </div>
                    <div className="max-h-44 overflow-y-auto space-y-1 pr-1">
                      {list.map((ch) => {
                        const checked = selectedChapters.includes(ch.id);
                        return (
                          <label
                            key={ch.id}
                            className={`flex items-center gap-2 px-2.5 py-1.5 rounded-xl text-[11px] cursor-pointer transition-colors ${
                              checked
                                ? 'bg-[var(--badge-bg)] text-[var(--text-primary)] font-semibold'
                                : 'text-[var(--text-secondary)] hover:bg-[var(--bg-surface)]'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() =>
                                setSelectedChapters((prev) =>
                                  checked ? prev.filter((id) => id !== ch.id) : [...prev, ch.id]
                                )
                              }
                              className="accent-[var(--accent)]"
                            />
                            <span className="truncate">{ch.title}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="text-xs font-mono text-[var(--text-muted)]">
              Total:{' '}
              <strong className="text-[var(--text-primary)]">
                {builderMode === 'custom' ? customCount : totalBlueprintQs} Qs
              </strong>{' '}
              ·{' '}
              <strong className="text-[var(--text-primary)]">
                {builderMode === 'custom' ? customCount : totalBlueprintMins} min
              </strong>{' '}
              · Marking +{profile.positiveMark} / -{profile.negativeMark}
            </div>
            <button
              type="button"
              disabled={loading || (builderMode === 'custom' && selectedChapters.length === 0)}
              onClick={startMock}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer disabled:opacity-60"
            >
              <Play className="w-4 h-4" />
              <span>
                {loading
                  ? 'Preparing Questions...'
                  : builderMode === 'custom'
                  ? `Start Custom (${selectedChapters.length} ch)`
                  : `Start ${profile.shortName} Mock`}
              </span>
            </button>
          </div>
        </div>

        {recentMocks.length > 0 && (
          <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
            <div className="text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
              Recent Mock Runs
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {recentMocks.map((m, i) => (
                <div
                  key={`${m.date}-${i}`}
                  className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-between text-xs font-mono"
                >
                  <div>
                    <div className="font-bold text-[var(--text-primary)] uppercase">{m.examId}</div>
                    <div className="text-[10px] text-[var(--text-muted)]">
                      {new Date(m.date).toLocaleDateString()}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-[var(--accent)]">
                      {m.netScore}/{m.maxScore}
                    </div>
                    <div className="text-[10px] text-[var(--text-muted)]">{m.accuracy}% acc</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  if (phase === 'result') {
    const attempted = questions.filter((q) => answers[q.id] !== undefined).length;
    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const wrong = attempted - correct;
    const skipped = questions.length - attempted;
    const netScore = Number(
      (correct * profile.positiveMark - wrong * profile.negativeMark).toFixed(2)
    );
    const maxScore = Number((questions.length * profile.positiveMark).toFixed(2));
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const avgTime = questions.length > 0 ? Math.round(totalElapsedSec / questions.length) : 0;

    const filteredReview = questions.filter((item) => {
      const chosen = answers[item.id];
      const isOk = chosen === item.correctIndex;
      if (reviewFilter === 'wrong') return chosen !== undefined && !isOk;
      if (reviewFilter === 'skipped') return chosen === undefined;
      if (reviewFilter === 'marked') return !!marked[item.id];
      if (reviewFilter === 'correct') return isOk;
      return true;
    });

    return (
      <div className="p-6 sm:p-8 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Award className="w-6 h-6 text-[var(--accent)]" />
            <div>
              <h2 className="text-xl font-black text-[var(--text-primary)]">
                {profile.shortName} Mock Scorecard
              </h2>
              <p className="text-xs font-mono text-[var(--text-muted)]">
                Marking: +{profile.positiveMark} / -{profile.negativeMark} ·{' '}
                {sectionLocked ? 'Section-Locked' : 'Open Mode'} · Wrong answers saved to Mistake Vault
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Mock</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Net Score</div>
            <div className="text-xl sm:text-2xl font-black font-mono text-[var(--accent)] tabular-nums">
              {netScore} / {maxScore}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Correct</div>
            <div className="text-xl sm:text-2xl font-black font-mono text-[var(--success-text)] tabular-nums">
              {correct}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Wrong</div>
            <div className="text-xl sm:text-2xl font-black font-mono text-[var(--error-text)] tabular-nums">
              {wrong}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Accuracy</div>
            <div className="text-xl sm:text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {accuracy}%
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Avg Pace</div>
            <div className="text-xl sm:text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {avgTime}s / Q
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)]">{skipped} skipped</div>
          </div>
        </div>

        {/* Section-wise Breakdown + Radar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3">
          {activeBlueprints.map((bp, secIdx) => {
            const secQs = questions.filter((q) => q.sectionIndex === secIdx);
            const secCorrect = secQs.filter((q) => answers[q.id] === q.correctIndex).length;
            const secAtt = secQs.filter((q) => answers[q.id] !== undefined).length;
            const secWrong = secAtt - secCorrect;
            const secNet = Number(
              (secCorrect * profile.positiveMark - secWrong * profile.negativeMark).toFixed(2)
            );
            const secSec = secQs.reduce((sum, q) => sum + (timeSpent[q.id] || 0), 0);
            const secAcc = secAtt > 0 ? Math.round((secCorrect / secAtt) * 100) : 0;
            return (
              <div
                key={`${bp.pillar}-${secIdx}`}
                className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono uppercase">
                  <span className="text-[var(--accent)] font-bold">{bp.label}</span>
                  <span className="text-[var(--text-muted)]">{fmtTime(secSec)}</span>
                </div>
                <div className="text-sm font-black font-mono text-[var(--text-primary)] tabular-nums">
                  {secNet} pts · {secCorrect}/{secQs.length} correct
                </div>
                <div className="text-[11px] font-mono text-[var(--text-muted)]">
                  {secAtt} attempted · {secAcc}% acc
                </div>
              </div>
            );
          })}
          </div>
          <div className="lg:col-span-4">
            {(() => {
              const secPct = (pil: 'reasoning' | 'quant' | 'english') => {
                const sq = questions.filter((x) => x.pillar === pil);
                const att = sq.filter((x) => answers[x.id] !== undefined).length;
                const corr = sq.filter((x) => answers[x.id] === x.correctIndex).length;
                return att > 0 ? Math.round((corr / att) * 100) : 0;
              };
              return (
                <CompetencyRadarSVG
                  title="Mock Section Radar"
                  reasoningPct={secPct('reasoning')}
                  quantPct={secPct('quant')}
                  englishPct={secPct('english')}
                />
              );
            })()}
          </div>
        </div>

        {/* Filterable Question-by-Question Review */}
        <div className="space-y-3 pt-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
              Solution Review ({filteredReview.length})
            </div>
            <div className="inline-flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'wrong', label: `Wrong (${wrong})` },
                  { id: 'skipped', label: `Skipped (${skipped})` },
                  { id: 'marked', label: 'Marked' },
                  { id: 'correct', label: `Correct (${correct})` },
                ] as { id: ReviewFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setReviewFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-mono cursor-pointer border ${
                    reviewFilter === f.id
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {filteredReview.map((item) => {
            const globalIdx = questions.indexOf(item);
            const chosen = answers[item.id];
            const isOk = chosen === item.correctIndex;
            return (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[var(--text-primary)]">
                    Q{globalIdx + 1} · {item.chapterTitle} · {item.difficulty} · {timeSpent[item.id] || 0}s
                  </span>
                  <span
                    className={
                      chosen === undefined
                        ? 'text-[var(--text-muted)] font-bold'
                        : isOk
                        ? 'text-[var(--success-text)] font-bold'
                        : 'text-[var(--error-text)] font-bold'
                    }
                  >
                    {chosen === undefined ? 'Skipped' : isOk ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <div className="font-mono text-[var(--text-secondary)] space-y-0.5">
                  {item.prompt.map((line, i) => (
                    <div key={i}>{line}</div>
                  ))}
                  {item.subPrompt?.map((sp, i) => (
                    <div key={i} className="opacity-85">
                      {sp}
                    </div>
                  ))}
                </div>
                {chosen !== undefined && !isOk && (
                  <div className="text-[var(--error-text)]">
                    Your Answer: <strong>{item.options[chosen]}</strong>
                  </div>
                )}
                <div className="text-[var(--success-text)]">
                  Correct Answer: <strong>{item.options[item.correctIndex]}</strong>
                </div>
                <div className="text-[var(--text-muted)]">{item.explanation}</div>
                {item.svgKind && (
                  <div className="pt-1 max-w-md">
                    <DynamicQuestionSVG
                      svgKind={item.svgKind}
                      prompt={item.prompt}
                      title={item.chapterTitle}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];
  const currentSecBounds = getSectionBounds(activeSectionIdx, questions);
  const sectionQs = questions.filter((item) => item.sectionIndex === activeSectionIdx);
  const isLastSection = activeSectionIdx >= activeBlueprints.length - 1;
  const activeSecBp = activeBlueprints[activeSectionIdx];

  const canPrev = sectionLocked ? currentIdx > currentSecBounds.start : currentIdx > 0;
  const canNext = sectionLocked
    ? currentIdx < currentSecBounds.end
    : currentIdx < questions.length - 1;

  const isLowTime = secondsLeft <= 60;

  return (
    <div
      className={
        zenMode
          ? 'fixed inset-0 z-40 bg-[var(--bg-base)] overflow-y-auto p-4 sm:p-8 space-y-4'
          : 'space-y-4'
      }
    >
      {/* Section Tabs + Timer Strip */}
      <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs font-mono font-bold text-[var(--text-primary)]">
            {profile.shortName} · Q {currentIdx + 1}/{questions.length} · +{profile.positiveMark}/-
            {profile.negativeMark}
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setZenMode((z) => !z)}
              title={zenMode ? 'Exit Zen Mode' : 'Distraction-Free Zen Mode'}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
            >
              {zenMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{zenMode ? 'Exit Zen' : 'Zen'}</span>
            </button>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-mono text-sm font-black tabular-nums ${
                isLowTime
                  ? 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
                  : 'bg-[var(--bg-base)] border-[var(--border-strong)] text-[var(--accent)]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              <span>{fmtTime(secondsLeft)}</span>
            </span>

            {sectionLocked && !isLastSection ? (
              <button
                type="button"
                onClick={advanceSectionOrFinish}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
              >
                <span>Submit {activeSecBp?.label}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={finishMock}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
              >
                Submit Mock
              </button>
            )}
          </div>
        </div>

        {/* Section Lock Bar */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {activeBlueprints.map((bp, idx) => {
            const isActive = idx === activeSectionIdx;
            const isPast = sectionLocked && idx < activeSectionIdx;
            const isFutureLocked = sectionLocked && idx > activeSectionIdx;
            const disabled = sectionLocked && !isActive;

            return (
              <button
                key={`${bp.pillar}-${idx}`}
                type="button"
                disabled={disabled}
                onClick={() => {
                  if (disabled) return;
                  const b = getSectionBounds(idx, questions);
                  setActiveSectionIdx(idx);
                  setCurrentIdx(b.start);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-mono font-bold transition-colors ${
                  isActive
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                    : isPast
                    ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] opacity-75 cursor-not-allowed'
                    : isFutureLocked
                    ? 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-60 cursor-not-allowed'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] cursor-pointer'
                }`}
              >
                {(isPast || isFutureLocked) && <Lock className="w-3 h-3" />}
                <span>
                  {idx + 1}. {bp.label} ({bp.questionCount})
                </span>
                {isPast && <span className="text-[10px]">✓</span>}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
          <AnimatePresence mode="wait">
            {q && (
              <motion.div
                key={q.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={springs.snappy}
                className="space-y-4"
              >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
                <span className="uppercase">
                  {activeSecBp?.label} · {q.chapterTitle} · {q.difficulty} · {q.examTag}
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] tabular-nums">{timeSpent[q.id] || 0}s</span>
                  <button
                    type="button"
                    onClick={() => setMarked((m) => ({ ...m, [q.id]: !m[q.id] }))}
                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[11px] cursor-pointer ${
                      marked[q.id]
                        ? 'bg-[var(--warning-bg)] border-[var(--warning-border)] text-[var(--warning-text)]'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{marked[q.id] ? 'Marked' : 'Mark Review'}</span>
                  </button>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs sm:text-sm space-y-1">
                {q.prompt.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                {q.subPrompt?.map((sp, i) => (
                  <div key={i} className="text-[var(--text-secondary)]">
                    {sp}
                  </div>
                ))}
              </div>

              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                {q.questionPrompt}
              </div>

              <div className="space-y-2">
                {q.options.map((opt, idx) => {
                  const selected = answers[q.id] === idx;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setAnswers((a) => ({ ...a, [q.id]: idx }))}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between cursor-pointer btn-tactile ${
                        selected
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                          : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <span>{opt}</span>
                      {selected && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    disabled={!canPrev}
                    onClick={() => {
                      const prevIdx = currentIdx - 1;
                      if (!canPrev) return;
                      setCurrentIdx(prevIdx);
                      if (!sectionLocked && questions[prevIdx]) {
                        setActiveSectionIdx(questions[prevIdx].sectionIndex);
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono disabled:opacity-40 cursor-pointer"
                  >
                    ← Prev
                  </button>
                  {answers[q.id] !== undefined && (
                    <button
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => {
                          const copy = { ...prev };
                          delete copy[q.id];
                          return copy;
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      <Eraser className="w-3.5 h-3.5" />
                      <span>Clear</span>
                    </button>
                  )}
                </div>
                <button
                  type="button"
                  disabled={!canNext}
                  onClick={() => {
                    const nextIdx = currentIdx + 1;
                    if (!canNext) return;
                    setCurrentIdx(nextIdx);
                    if (!sectionLocked && questions[nextIdx]) {
                      setActiveSectionIdx(questions[nextIdx].sectionIndex);
                    }
                  }}
                  className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold disabled:opacity-40 cursor-pointer btn-tactile"
                >
                  Next →
                </button>
              </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Section Question Palette */}
        <div className="lg:col-span-4 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3 h-fit">
          <div className="flex items-center justify-between text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
            <span>{activeSecBp?.label} Palette</span>
            <span>
              {sectionQs.filter((x) => answers[x.id] !== undefined).length}/{sectionQs.length}
            </span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {sectionQs.map((item, localIdx) => {
              const globalIdx = currentSecBounds.start + localIdx;
              const isAns = answers[item.id] !== undefined;
              const isMark = !!marked[item.id];
              const cls = isMark
                ? 'bg-[var(--warning-bg)] border-[var(--warning-border)] text-[var(--warning-text)]'
                : isAns
                ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-muted)]';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCurrentIdx(globalIdx)}
                  className={`h-9 rounded-lg border text-xs font-mono font-bold cursor-pointer ${cls} ${
                    globalIdx === currentIdx ? 'ring-2 ring-[var(--accent)]' : ''
                  }`}
                >
                  {localIdx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
