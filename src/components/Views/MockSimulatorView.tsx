import React, { useEffect, useState } from 'react';
import { Timer, Play, Flag, CheckCircle2, RotateCcw, Award } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { EXAM_PROFILES, getExamProfile } from '../../data/examProfiles';
import type { ChapterPack, CurriculumMCQ } from '../../types/curriculum';
import type { ExamTrackId, PillarId } from '../../types/rqe';
import { recordStudySession } from '../../services/studyActivityService';
import { recordMistake } from '../../services/mistakeVaultService';
import { recordMockResult } from '../../services/readinessService';

interface MockQuestion extends CurriculumMCQ {
  pillar: PillarId;
}

const SAMPLE_PACKS: { pillar: PillarId; url: string }[] = [
  { pillar: 'reasoning', url: '/data/reasoning/syllogisms.json' },
  { pillar: 'reasoning', url: '/data/reasoning/inequalities.json' },
  { pillar: 'quant', url: '/data/quant/percentages.json' },
  { pillar: 'quant', url: '/data/quant/time-work.json' },
  { pillar: 'english', url: '/data/english/reading-comprehension.json' },
  { pillar: 'english', url: '/data/english/error-spotting.json' },
];

export const MockSimulatorView: React.FC = () => {
  const { examTrack, setExamTrack } = useTheme();
  const profile = getExamProfile(examTrack);

  const [phase, setPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [questionCount, setQuestionCount] = useState<15 | 30>(15);
  const [questions, setQuestions] = useState<MockQuestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [marked, setMarked] = useState<Record<string, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(900);

  useEffect(() => {
    if (phase !== 'running') return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(id);
          setPhase('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [phase]);

  const startMock = async () => {
    setLoading(true);
    try {
      const loaded = await Promise.all(
        SAMPLE_PACKS.map(async (p) => {
          const res = await fetch(p.url);
          const data = (await res.json()) as ChapterPack;
          return data.mcqs.slice(0, 5).map((m) => ({ ...m, pillar: p.pillar }));
        })
      );
      const pool = loaded.flat().slice(0, questionCount);
      setQuestions(pool);
      setAnswers({});
      setMarked({});
      setCurrentIdx(0);
      setSecondsLeft(questionCount === 15 ? 15 * 60 : 30 * 60);
      setPhase('running');
    } finally {
      setLoading(false);
    }
  };

  const finishMock = () => {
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
            chapterTitle: `${profile.shortName} Mock`,
            examTag: q.examTag,
            prompt: q.prompt,
            chosenOption: q.options[chosen] || '',
            correctOption: q.options[q.correctIndex] || '',
            explanation: q.explanation,
          });
        }
      }
    }
    const minsSpent = Math.max(1, Math.round(((questionCount === 15 ? 900 : 1800) - secondsLeft) / 60));
    const acc = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;
    const wrong = attempted - correct;
    const net = Number((correct * profile.positiveMark - wrong * profile.negativeMark).toFixed(2));
    const max = Number((questions.length * profile.positiveMark).toFixed(2));
    recordMockResult({ examId: profile.id, netScore: net, maxScore: max, accuracy: acc });
    recordStudySession(minsSpent, attempted, correct, correct * 15);
    setPhase('result');
  };

  const fmtTime = (s: number) => {
    const m = Math.floor(s / 60);
    const rem = s % 60;
    return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  if (phase === 'setup') {
    return (
      <div className="space-y-6">
        <div className="p-6 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
            <Timer className="w-3.5 h-3.5" />
            <span>Multi-Exam Timed Simulator</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
            Prelims (RQE) Mock Engine
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-2xl leading-relaxed">
            Practice mixed Reasoning, Quant, and English sets under authentic negative-marking rules
            for CAT, CLAT, CUET, IBPS/SBI, SSC, UPSC CSAT, and Judiciary.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2">
            {EXAM_PROFILES.filter((p) => p.id !== 'all').map((p) => {
              const active = examTrack === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setExamTrack(p.id as ExamTrackId)}
                  className={`p-3 rounded-2xl border text-left transition-all btn-tactile cursor-pointer ${
                    active
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                      : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="text-xs font-bold">{p.shortName}</div>
                  <div className="text-[10px] font-mono opacity-80 mt-0.5">
                    +{p.positiveMark} / -{p.negativeMark}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-3">
            <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              {[15, 30].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  onClick={() => setQuestionCount(cnt as 15 | 30)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${
                    questionCount === cnt
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)]'
                      : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {cnt} Qs ({cnt} min)
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={startMock}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer"
            >
              <Play className="w-4 h-4" />
              <span>{loading ? 'Preparing Mock...' : `Start ${profile.shortName} Mock`}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (phase === 'result') {
    const attempted = questions.filter((q) => answers[q.id] !== undefined).length;
    const correct = questions.filter((q) => answers[q.id] === q.correctIndex).length;
    const wrong = attempted - correct;
    const netScore = Number(
      (correct * profile.positiveMark - wrong * profile.negativeMark).toFixed(2)
    );
    const maxScore = Number((questions.length * profile.positiveMark).toFixed(2));
    const accuracy = attempted > 0 ? Math.round((correct / attempted) * 100) : 0;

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
                Marking: +{profile.positiveMark} / -{profile.negativeMark} · Wrong answers saved to Mistake Vault
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setPhase('setup')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Mock</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Net Score</div>
            <div className="text-2xl font-black font-mono text-[var(--accent)] tabular-nums">
              {netScore} / {maxScore}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Correct</div>
            <div className="text-2xl font-black font-mono text-[var(--success-text)] tabular-nums">
              {correct}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Wrong</div>
            <div className="text-2xl font-black font-mono text-[var(--error-text)] tabular-nums">
              {wrong}
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Accuracy</div>
            <div className="text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {accuracy}%
            </div>
          </div>
        </div>

        {/* Section-wise Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {(['reasoning', 'quant', 'english'] as PillarId[]).map((pil) => {
            const secQs = questions.filter((q) => q.pillar === pil);
            const secCorrect = secQs.filter((q) => answers[q.id] === q.correctIndex).length;
            const secAtt = secQs.filter((q) => answers[q.id] !== undefined).length;
            return (
              <div key={pil} className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1">
                <div className="text-[10px] font-mono uppercase text-[var(--accent)]">{pil}</div>
                <div className="text-sm font-bold font-mono text-[var(--text-primary)] tabular-nums">
                  {secCorrect} / {secQs.length} correct ({secAtt} attempted)
                </div>
              </div>
            );
          })}
        </div>

        {/* Question-by-Question Review */}
        <div className="space-y-3 pt-2">
          <div className="text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
            Solution Review
          </div>
          {questions.map((item, idx) => {
            const chosen = answers[item.id];
            const isOk = chosen === item.correctIndex;
            return (
              <div key={item.id} className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono font-bold text-[var(--text-primary)]">
                    Q{idx + 1} · {item.pillar.toUpperCase()}
                  </span>
                  <span className={isOk ? 'text-[var(--success-text)] font-bold' : 'text-[var(--error-text)] font-bold'}>
                    {chosen === undefined ? 'Skipped' : isOk ? 'Correct' : 'Incorrect'}
                  </span>
                </div>
                <div className="font-mono text-[var(--text-secondary)]">{item.prompt[0]}</div>
                <div className="text-[var(--success-text)]">
                  Answer: <strong>{item.options[item.correctIndex]}</strong>
                </div>
                <div className="text-[var(--text-muted)]">{item.explanation}</div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const q = questions[currentIdx];

  return (
    <div className="space-y-4">
      {/* Top Timer Strip */}
      <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs font-mono font-bold text-[var(--text-primary)]">
          {profile.shortName} · Q {currentIdx + 1}/{questions.length} · +{profile.positiveMark}/-{profile.negativeMark}
        </div>
        <div className="flex items-center gap-3">
          <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] font-mono text-sm font-black text-[var(--accent)] tabular-nums">
            {fmtTime(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={finishMock}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            Submit Test
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-8 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
          {q && (
            <>
              <div className="flex items-center justify-between text-xs font-mono text-[var(--text-muted)]">
                <span className="uppercase">{q.pillar} · {q.examTag}</span>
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

              <div className="p-3.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] font-mono text-xs sm:text-sm space-y-1">
                {q.prompt.map((line, i) => (
                  <div key={i}>{line}</div>
                ))}
                {q.subPrompt?.map((sp, i) => (
                  <div key={i} className="text-[var(--text-secondary)]">{sp}</div>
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
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between cursor-pointer ${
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

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono disabled:opacity-40 cursor-pointer"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= questions.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold disabled:opacity-40 cursor-pointer"
                >
                  Next →
                </button>
              </div>
            </>
          )}
        </div>

        {/* Question Palette */}
        <div className="lg:col-span-4 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3 h-fit">
          <div className="text-xs font-mono font-bold uppercase text-[var(--text-muted)]">
            Question Palette
          </div>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((item, idx) => {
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
                  onClick={() => setCurrentIdx(idx)}
                  className={`h-9 rounded-lg border text-xs font-mono font-bold cursor-pointer ${cls} ${
                    idx === currentIdx ? 'ring-2 ring-[var(--accent)]' : ''
                  }`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
