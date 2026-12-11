import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Flame, MessageCircle, Volume2 } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { IDIOM_MATRIX, VOCAB_MATRIX } from '../../data/spokenLinguisticMatrix';
import { getGrammarMcqAt } from '../../services/grammarPracticeGenerator';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';
import { AcousticWaveSVG } from '../VectorDiagrams/EditorialAccentSVGs';

const WORKOUT_DONE_KEY = 'rqe_daily_spoken_workout_v1';

function getTodayDateKey(): string {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function computeDaySeed(): number {
  const key = getTodayDateKey();
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function readTodayDone(): boolean {
  try {
    return localStorage.getItem(WORKOUT_DONE_KEY) === getTodayDateKey();
  } catch {
    return false;
  }
}

export const DailySpeakingWorkoutCard: React.FC = () => {
  const { setActiveTab } = useTheme();
  const [{ daySeed, todayKey }] = useState(() => ({
    daySeed: computeDaySeed(),
    todayKey: getTodayDateKey(),
  }));
  const [doneToday, setDoneToday] = useState<boolean>(() => readTodayDone());
  const [mcqPick, setMcqPick] = useState<number | null>(null);

  const wordItem = VOCAB_MATRIX[daySeed % VOCAB_MATRIX.length];
  const idiomItem = IDIOM_MATRIX[daySeed % IDIOM_MATRIX.length];
  const dailyMcq = getGrammarMcqAt(daySeed, 'all');

  const speak = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Speech playback not supported in this browser', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  };

  const handleCompleteWorkout = () => {
    if (doneToday) return;
    setDoneToday(true);
    try {
      localStorage.setItem(WORKOUT_DONE_KEY, todayKey);
    } catch {
      // ignore
    }
    recordStudySession(5, 3, 3, 25);
    triggerCelebration('🔥', 'Daily Speaking Done!', '+25 XP earned');
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <AcousticWaveSVG className="w-10 h-10 shrink-0 hidden sm:block" />
          <div>
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)] flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5" />
              <span>Today&apos;s 5-Minute English Workout ({todayKey})</span>
            </span>
            <h3 className="text-base sm:text-lg font-black text-[var(--text-primary)] mt-1">
              Daily Speaking, Vocab &amp; Grammar Routine
            </h3>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('spoken-english')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer btn-tactile"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>Spoken Lab</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('grammar-lab')}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
          >
            <span>Grammar Lab</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
        {/* 1. Word of the Day */}
        <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase text-[var(--accent)] font-bold">
                1. Word of the Day
              </span>
              <button
                type="button"
                onClick={() => speak(`${wordItem.word}. ${wordItem.template.replace('_____', wordItem.word)}`)}
                aria-label="Hear word of the day"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-base font-black text-[var(--text-primary)] capitalize">
              {wordItem.word}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{wordItem.meaning}</p>
          </div>
          <div className="text-[11px] font-mono text-[var(--text-muted)] pt-1">
            Say instead of &ldquo;{wordItem.cue}&rdquo;
          </div>
        </div>

        {/* 2. Idiom of the Day */}
        <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase text-[var(--accent)] font-bold">
                2. Phrase of the Day
              </span>
              <button
                type="button"
                onClick={() =>
                  speak(`${idiomItem.phrase}. ${idiomItem.template.replace('_____', idiomItem.phrase)}`)
                }
                aria-label="Hear phrase of the day"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="text-base font-black text-[var(--text-primary)]">
              {idiomItem.phrase}
            </div>
            <p className="text-xs text-[var(--text-secondary)]">{idiomItem.meaning}</p>
          </div>
          <div className="text-[11px] font-mono text-[var(--text-primary)] pt-1">
            &ldquo;{idiomItem.template.replace('_____', idiomItem.phrase)}&rdquo;
          </div>
        </div>

        {/* 3. Daily Grammar Quick Check */}
        <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="text-[10px] font-mono uppercase text-[var(--accent)] font-bold">
              3. Quick Check · {dailyMcq.ruleTag}
            </div>
            <div className="text-xs font-bold text-[var(--text-primary)] leading-snug">
              {mcqPick !== null
                ? dailyMcq.question.replace('_____', dailyMcq.options[dailyMcq.correctIndex])
                : dailyMcq.question}
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {dailyMcq.options.map((opt, i) => {
                const picked = mcqPick === i;
                const isAns = i === dailyMcq.correctIndex;
                let cls =
                  'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
                if (mcqPick !== null) {
                  if (isAns) {
                    cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                  } else if (picked) {
                    cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                  }
                }
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      if (mcqPick !== null) return;
                      setMcqPick(i);
                    }}
                    className={`px-2 py-1.5 rounded-lg border text-[11px] font-mono text-left truncate cursor-pointer transition-colors ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={handleCompleteWorkout}
            disabled={doneToday}
            className={`w-full py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
              doneToday
                ? 'bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] cursor-default'
                : 'bg-[var(--accent)] text-[var(--accent-contrast)] cursor-pointer btn-tactile'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>{doneToday ? 'Today’s Workout Complete ✓' : 'Complete Daily (+25 XP)'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
