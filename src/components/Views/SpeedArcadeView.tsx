import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Zap,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Flame,
  Trophy,
  Timer,
  Play,
  Keyboard,
} from 'lucide-react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { LearningGamesDeck } from './LearningGamesDeck';
import { VelocityGaugeSVG } from '../VectorDiagrams/EditorialAccentSVGs';
import { GradientText } from '../MotionBrew/gradient-text';
import {
  InteractiveClockAngleSVG,
  InteractiveCompassSVG,
  InteractiveCubePaintedSVG,
  InteractiveFractionLadderSVG,
  InteractiveInequalityLadderSVG,
  InteractiveModalPolitenessSVG,
  InteractivePrepositionSpatialSVG,
  InteractiveQuantGeometrySVG,
  InteractiveSyllogismVennSVG,
  InteractiveTenseTimelineSVG,
} from '../VectorDiagrams/InteractiveSvgDrills';
import { viewTransitionVariants } from '../../lib/motionTokens';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import {
  loadArcadePBs,
  nextArcadeDrill,
  saveArcadePB,
  type ArcadeMode,
  type ArcadePersonalBest,
  type DrillItem,
} from '../../services/speedDrillEngine';

type SprintDuration = 0 | 60 | 120; // 0 = Untimed practice

interface MissedEntry {
  q: string;
  chosen: string;
  correct: string;
  hint: string;
}

export const SpeedArcadeView: React.FC = () => {
  const [arenaMode, setArenaMode] = useState<'sprint' | 'games' | 'svg-drills'>('sprint');
  const [svgFilter, setSvgFilter] = useState<'all' | 'reasoning' | 'quant' | 'language'>('all');
  const [mode, setMode] = useState<ArcadeMode>('math');
  const [sprintSec, setSprintSec] = useState<SprintDuration>(60);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'summary'>('ready');
  const [item, setItem] = useState<DrillItem>(() => nextArcadeDrill('math'));
  const [picked, setPicked] = useState<number | null>(null);

  const [score, setScore] = useState(0);
  const [attempted, setAttempted] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(60);
  const [missed, setMissed] = useState<MissedEntry[]>([]);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [pbs, setPbs] = useState<Record<string, ArcadePersonalBest>>(() => loadArcadePBs());

  const autoNextTimerRef = useRef<number | null>(null);

  const pbKey = `${mode}_${sprintSec || 'untimed'}`;
  const currentPB = pbs[pbKey];

  const finishSprint = useCallback(
    (finalScore: number, finalAttempted: number, finalCorrect: number, finalBestStreak: number) => {
      if (autoNextTimerRef.current) {
        window.clearTimeout(autoNextTimerRef.current);
        autoNextTimerRef.current = null;
      }
      const acc = finalAttempted > 0 ? Math.round((finalCorrect / finalAttempted) * 100) : 0;
      const mins = sprintSec > 0 ? Math.max(1, Math.round(sprintSec / 60)) : 1;
      if (finalAttempted > 0) {
        recordStudySession(mins, finalAttempted, finalCorrect, finalScore * 5);
      }
      if (sprintSec > 0 && finalAttempted > 0) {
        const beat = saveArcadePB(pbKey, finalScore, acc, finalBestStreak);
        setIsNewRecord(beat);
        setPbs(loadArcadePBs());
      } else {
        setIsNewRecord(false);
      }
      setPhase('summary');
    },
    [pbKey, sprintSec]
  );

  // Sprint countdown timer
  useEffect(() => {
    if (phase !== 'playing' || sprintSec === 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          window.setTimeout(
            () => finishSprint(score, attempted, correctCount, bestStreak),
            0
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase, sprintSec, score, attempted, correctCount, bestStreak, finishSprint]);

  const startSession = (overrideMode?: ArcadeMode, overrideSec?: SprintDuration) => {
    const m = overrideMode ?? mode;
    const s = overrideSec ?? sprintSec;
    if (autoNextTimerRef.current) {
      window.clearTimeout(autoNextTimerRef.current);
      autoNextTimerRef.current = null;
    }
    setScore(0);
    setAttempted(0);
    setCorrectCount(0);
    setStreak(0);
    setBestStreak(0);
    setMissed([]);
    setPicked(null);
    setIsNewRecord(false);
    setSecondsLeft(s);
    setItem(nextArcadeDrill(m));
    setPhase('playing');
  };

  const advanceQuestion = useCallback(() => {
    setPicked(null);
    setItem(nextArcadeDrill(mode));
  }, [mode]);

  const handlePick = useCallback(
    (optIdx: number) => {
      if (phase !== 'playing' || picked !== null || optIdx >= item.options.length) return;
      setPicked(optIdx);
      const ok = optIdx === item.ans;
      const nextAtt = attempted + 1;
      const nextCorr = ok ? correctCount + 1 : correctCount;
      const nextStr = ok ? streak + 1 : 0;
      const nextBest = Math.max(bestStreak, nextStr);
      // Combo bonus in timed sprint: +1 base, +1 bonus at 5+ streak
      const pts = ok ? (sprintSec > 0 && nextStr >= 5 ? 2 : 1) : 0;
      const nextScore = score + pts;

      setAttempted(nextAtt);
      setCorrectCount(nextCorr);
      setStreak(nextStr);
      setBestStreak(nextBest);
      setScore(nextScore);

      if (ok && (nextStr === 5 || nextStr === 10 || nextStr === 15)) {
        triggerCelebration('🔥', `${nextStr}x Combo!`, '2x Sprint Bonus');
      }

      if (!ok) {
        setMissed((prev) => [
          ...prev,
          {
            q: item.q,
            chosen: item.options[optIdx] || '',
            correct: item.options[item.ans] || '',
            hint: item.hint,
          },
        ]);
      }

      if (sprintSec === 0) {
        recordStudySession(1, 1, ok ? 1 : 0, ok ? 5 : 1);
      } else {
        // Rapid-fire auto-advance after brief flash
        autoNextTimerRef.current = window.setTimeout(() => {
          advanceQuestion();
        }, 320);
      }
    },
    [phase, picked, item, attempted, correctCount, streak, bestStreak, score, sprintSec, advanceQuestion]
  );

  // Keyboard shortcuts: 1-4 to pick option, Enter/Space for next in untimed mode
  useEffect(() => {
    if (phase !== 'playing') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key >= '1' && e.key <= '4') {
        handlePick(Number(e.key) - 1);
      } else if ((e.key === 'Enter' || e.key === ' ') && picked !== null && sprintSec === 0) {
        e.preventDefault();
        advanceQuestion();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, picked, sprintSec, handlePick, advanceQuestion]);

  const accuracy = attempted > 0 ? Math.round((correctCount / attempted) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Header & Mode Selector */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <VelocityGaugeSVG className="w-12 h-12 shrink-0 hidden sm:block" />
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5" />
                <span>Reflex &amp; Mental Math Drills</span>
              </div>
              <GradientText
                text="RQE Speed Arcade"
                as="h1"
                colors={['var(--accent)', 'var(--emerald)', '#f59e0b']}
                className="text-2xl font-black tracking-tight"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono">
            <SlidingSegmentedControl
              layoutGroupId="arcade-arena-mode"
              value={arenaMode}
              onChange={setArenaMode}
              options={[
                { id: 'sprint', label: 'Quiz Sprint' },
                { id: 'games', label: 'Concept Games' },
                { id: 'svg-drills', label: 'Interactive SVGs', count: 10 },
              ]}
            />
            {arenaMode === 'sprint' && currentPB && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)]">
                <Trophy className="w-3.5 h-3.5 text-amber-400" />
                <span>
                  PB: <strong className="text-[var(--text-primary)]">{currentPB.bestScore}</strong>
                </span>
              </div>
            )}
            {arenaMode === 'sprint' && phase === 'playing' && (
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] font-bold text-[var(--text-primary)] tabular-nums">
                <span>Score: <span className="text-[var(--accent)]">{score}</span></span>
                {streak >= 2 && (
                  <span className="inline-flex items-center gap-0.5 text-amber-400">
                    <Flame className="w-3.5 h-3.5" />
                    {streak}x
                  </span>
                )}
              </div>
            )}
          </div>
        </div>

        {arenaMode === 'sprint' && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SlidingSegmentedControl
              layoutGroupId="arcade-mode"
              value={mode}
              onChange={(v) => {
                setMode(v);
                setPhase('ready');
              }}
              options={[
                { id: 'math', label: 'Speed Math' },
              { id: 'vocab', label: 'Vocab & Roots' },
              { id: 'logic', label: 'Logic Blitz' },
              { id: 'mixed', label: 'Mixed Sprint' },
            ]}
          />

          <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            {(
              [
                { sec: 60, label: '60s Sprint' },
                { sec: 120, label: '120s Sprint' },
                { sec: 0, label: 'Untimed' },
              ] as { sec: SprintDuration; label: string }[]
            ).map((opt) => (
              <button
                key={opt.sec}
                type="button"
                onClick={() => {
                  setSprintSec(opt.sec);
                  setPhase('ready');
                }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer transition-colors ${
                  sprintSec === opt.sec
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          </div>
        )}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={arenaMode}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
        >
          {arenaMode === 'games' ? (
            <LearningGamesDeck />
          ) : arenaMode === 'svg-drills' ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: 'all', label: 'All Drills (10)' },
                    { id: 'reasoning', label: 'Reasoning (5)' },
                    { id: 'quant', label: 'Quant (2)' },
                    { id: 'language', label: 'Grammar & Spoken (3)' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setSvgFilter(f.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer btn-tactile ${
                      svgFilter === f.id
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {(svgFilter === 'all' || svgFilter === 'reasoning') && (
                  <>
                    <InteractiveSyllogismVennSVG />
                    <InteractiveCompassSVG />
                    <InteractiveClockAngleSVG />
                    <InteractiveCubePaintedSVG />
                    <InteractiveInequalityLadderSVG />
                  </>
                )}
                {(svgFilter === 'all' || svgFilter === 'quant') && (
                  <>
                    <InteractiveQuantGeometrySVG />
                    <InteractiveFractionLadderSVG />
                  </>
                )}
                {(svgFilter === 'all' || svgFilter === 'language') && (
                  <>
                    <InteractiveTenseTimelineSVG />
                    <InteractivePrepositionSpatialSVG />
                    <InteractiveModalPolitenessSVG />
                  </>
                )}
              </div>
            </div>
          ) : (
        <>
          {/* Phase 1: Ready Card */}
          {phase === 'ready' && (
        <div className="p-6 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] max-w-2xl space-y-4">
          <div className="text-xs font-mono uppercase text-[var(--accent)] font-bold">
            {sprintSec > 0 ? `${sprintSec}-Second Timed Sprint` : 'Untimed Concept Practice'}
          </div>
          <h2 className="text-xl font-black text-[var(--text-primary)]">
            {mode === 'math'
              ? 'Procedural Fractions, Squares, Cubes & Mental Multiplication'
              : mode === 'vocab'
              ? 'High-Yield Roots, Legal Maxims, Idioms & Synonyms'
              : mode === 'logic'
              ? 'Syllogism Rules, Inequalities, Clocks & Cube Shortcuts'
              : 'All-Rounder Rapid Fire across Math, Vocab & Logic'}
          </h2>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
            {sprintSec > 0
              ? 'Answers auto-advance in 320ms for maximum speed. Build a 5+ answer streak for 2x points per question!'
              : 'Take your time on each card and review shortcut hints after every answer.'}
          </p>
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
              <Keyboard className="w-3.5 h-3.5" />
              <span>Tip: Press keys 1–4 for instant selection</span>
            </span>
            <button
              type="button"
              onClick={() => startSession()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{sprintSec > 0 ? `Start ${sprintSec}s Sprint` : 'Start Practice'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Phase 2: Active Drill Card */}
      {phase === 'playing' && (
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4 max-w-2xl">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-muted)]">
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-md bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] font-bold">
                {item.tag}
              </span>
              <span>
                #{attempted + 1} · {accuracy}% acc
              </span>
            </div>
            <div className="flex items-center gap-3">
              {sprintSec > 0 && (
                <span
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border font-bold tabular-nums ${
                    secondsLeft <= 10
                      ? 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]'
                      : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)]'
                  }`}
                >
                  <Timer className="w-3.5 h-3.5" />
                  <span>{secondsLeft}s</span>
                </span>
              )}
              <button
                type="button"
                onClick={() => finishSprint(score, attempted, correctCount, bestStreak)}
                className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" /> End
              </button>
            </div>
          </div>

          <h2 className="text-lg sm:text-xl font-bold font-mono text-[var(--text-primary)]">
            {item.q}
          </h2>

          <div className="space-y-2">
            {item.options.map((opt, oIdx) => {
              const isDone = picked !== null;
              const isRight = oIdx === item.ans;
              const isChosen = picked === oIdx;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
              if (isDone) {
                if (isRight)
                  cls =
                    'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                else if (isChosen)
                  cls =
                    'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
              }
              return (
                <button
                  key={oIdx}
                  type="button"
                  disabled={isDone}
                  onClick={() => handlePick(oIdx)}
                  className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between cursor-pointer ${cls}`}
                >
                  <span className="flex items-center gap-2.5">
                    <span className="text-[10px] font-mono opacity-60 px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                      {oIdx + 1}
                    </span>
                    <span>{opt}</span>
                  </span>
                  {isDone && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {isDone && isChosen && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {picked !== null && sprintSec === 0 && (
            <div className="flex items-center justify-between gap-3 pt-2">
              <span className="text-xs font-mono text-[var(--text-secondary)]">
                Tip: {item.hint}
              </span>
              <button
                type="button"
                onClick={advanceQuestion}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer shrink-0 btn-tactile"
              >
                Next →
              </button>
            </div>
          )}
        </div>
      )}

      {/* Phase 3: Summary */}
      {phase === 'summary' && (
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Trophy className="w-6 h-6 text-amber-400" />
              <div>
                <h2 className="text-xl font-black text-[var(--text-primary)]">
                  Sprint Complete!
                </h2>
                {isNewRecord && (
                  <div className="text-xs font-mono font-bold text-amber-400">
                    New Personal Best!
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => startSession()}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Play Again</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Score</div>
              <div className="text-2xl font-black font-mono text-[var(--accent)] tabular-nums">
                {score}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Correct</div>
              <div className="text-2xl font-black font-mono text-[var(--success-text)] tabular-nums">
                {correctCount}/{attempted}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Accuracy</div>
              <div className="text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
                {accuracy}%
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Best Streak</div>
              <div className="text-2xl font-black font-mono text-amber-400 tabular-nums">
                {bestStreak}x
              </div>
            </div>
          </div>

          {missed.length > 0 && (
            <div className="space-y-2 pt-1">
              <div className="text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
                Missed Cards ({missed.length})
              </div>
              {missed.map((m, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs space-y-1"
                >
                  <div className="font-mono font-bold text-[var(--text-primary)]">{m.q}</div>
                  <div className="text-[var(--error-text)]">
                    Your Answer: <strong>{m.chosen}</strong> · Correct:{' '}
                    <strong className="text-[var(--success-text)]">{m.correct}</strong>
                  </div>
                  <div className="text-[var(--text-muted)]">{m.hint}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
        </>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
