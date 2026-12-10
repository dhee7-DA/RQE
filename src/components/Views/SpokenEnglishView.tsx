import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
} from 'lucide-react';
import {
  CONVERSATION_SCENARIOS,
  DAILY_VOCAB_ITEMS,
  SPEAKING_PROMPTS,
  SPOKEN_EXPRESSIONS,
} from '../../data/spokenEnglishData';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

const SPOKEN_MASTERED_KEY = 'rqe_spoken_mastered_v1';

export const SpokenEnglishView: React.FC = () => {
  const [tab, setTab] = useState<'vocab' | 'conversations' | 'expressions' | 'shadow'>('vocab');
  const [query, setQuery] = useState('');
  const [slowPace, setSlowPace] = useState(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SPOKEN_MASTERED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Speaking Shadow Lab timer
  const [promptIdx, setPromptIdx] = useState(0);
  const [timerSec, setTimerSec] = useState(45);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setTimerSec((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          recordStudySession(1, 1, 1, 15);
          window.setTimeout(
            () => triggerCelebration('🎙️', '45s Fluency Sprint!', '+15 XP earned'),
            0
          );
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const speakText = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      showToast('Speech playback not supported in this browser', 'warning');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = slowPace ? 0.8 : 1.0;
    window.speechSynthesis.speak(utter);
  };

  const toggleMastered = (id: string) => {
    const exists = masteredIds.includes(id);
    const next = exists ? masteredIds.filter((x) => x !== id) : [...masteredIds, id];
    setMasteredIds(next);
    try {
      localStorage.setItem(SPOKEN_MASTERED_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    if (!exists) {
      recordStudySession(1, 1, 1, 5);
      showToast('Marked as mastered (+5 XP)', 'success');
    }
  };

  const q = query.trim().toLowerCase();

  const filteredVocab = useMemo(
    () =>
      DAILY_VOCAB_ITEMS.filter(
        (v) =>
          !q ||
          v.word.toLowerCase().includes(q) ||
          v.meaning.toLowerCase().includes(q) ||
          v.upgradeFrom.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredConversations = useMemo(
    () =>
      CONVERSATION_SCENARIOS.filter(
        (c) =>
          !q ||
          c.title.toLowerCase().includes(q) ||
          c.context.toLowerCase().includes(q) ||
          c.dialogue.some((d) => d.line.toLowerCase().includes(q))
      ),
    [q]
  );

  const filteredExpressions = useMemo(
    () =>
      SPOKEN_EXPRESSIONS.filter(
        (e) =>
          !q ||
          e.phrase.toLowerCase().includes(q) ||
          e.meaning.toLowerCase().includes(q) ||
          e.example.toLowerCase().includes(q)
      ),
    [q]
  );

  const totalMasterable = DAILY_VOCAB_ITEMS.length + SPOKEN_EXPRESSIONS.length;
  const activePrompt = SPEAKING_PROMPTS[promptIdx % SPEAKING_PROMPTS.length];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Daily Vocabulary &amp; Speaking Fluency Lab</span>
            </div>
            <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
              Spoken &amp; Daily English
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSlowPace((s) => !s)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono cursor-pointer transition-colors ${
                slowPace
                  ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                  : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
              }`}
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>Voice: {slowPace ? '0.8x Slow' : '1.0x Natural'}</span>
            </button>

            <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] tabular-nums">
              Mastered:{' '}
              <strong className="text-[var(--accent)]">
                {masteredIds.length}/{totalMasterable}
              </strong>
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SlidingSegmentedControl
            layoutGroupId="spoken-english-tab"
            value={tab}
            onChange={setTab}
            options={[
              { id: 'vocab', label: 'Daily Vocab', count: DAILY_VOCAB_ITEMS.length },
              { id: 'conversations', label: 'Conversations', count: CONVERSATION_SCENARIOS.length },
              { id: 'expressions', label: 'Phrasal & Idioms', count: SPOKEN_EXPRESSIONS.length },
              { id: 'shadow', label: 'Speaking Lab' },
            ]}
          />

          {tab !== 'shadow' && (
            <div className="relative min-w-[200px] flex-1 max-w-xs">
              <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search word, phrase, scenario..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
          )}
        </div>
      </div>

      {/* TAB 1: DAILY VOCABULARY */}
      {tab === 'vocab' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredVocab.map((item) => {
            const mastered = masteredIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="text-lg font-black text-[var(--text-primary)]">
                          {item.word}
                        </h2>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                          {item.pos}
                        </span>
                      </div>
                      <div className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                        {item.phonetic} · Upgrade from:{' '}
                        <span className="text-[var(--text-secondary)] italic">
                          &ldquo;{item.upgradeFrom}&rdquo;
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speakText(`${item.word}. ${item.examples[0]}`)}
                        title="Listen to pronunciation and example"
                        aria-label={`Listen to ${item.word}`}
                        className="w-8 h-8 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--accent)] cursor-pointer"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMastered(item.id)}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-mono cursor-pointer ${
                          mastered
                            ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold'
                            : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{mastered ? 'Used' : 'Use'}</span>
                      </button>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.meaning}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1.5 text-xs text-[var(--text-primary)]">
                  {item.examples.map((ex, i) => (
                    <div key={i} className="flex items-start justify-between gap-2">
                      <span>• {ex}</span>
                      <button
                        type="button"
                        onClick={() => speakText(ex)}
                        aria-label="Speak example sentence"
                        className="text-[var(--text-muted)] hover:text-[var(--accent)] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 2: CONVERSATIONS & ROLEPLAY */}
      {tab === 'conversations' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filteredConversations.map((conv) => (
            <div
              key={conv.id}
              className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                    {conv.register}
                  </span>
                  <h2 className="text-base font-bold text-[var(--text-primary)] mt-2">
                    {conv.title}
                  </h2>
                  <p className="text-xs text-[var(--text-muted)] mt-0.5">{conv.context}</p>
                </div>
                <button
                  type="button"
                  onClick={() => speakText(conv.dialogue.map((d) => d.line).join(' '))}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-xs font-mono text-[var(--accent)] cursor-pointer"
                >
                  <Volume2 className="w-3.5 h-3.5" /> Play Dialogue
                </button>
              </div>

              <div className="space-y-2">
                {conv.dialogue.map((turn, idx) => {
                  const isUser = turn.speaker === 'You';
                  return (
                    <div
                      key={idx}
                      className={`p-3 rounded-2xl border text-xs leading-relaxed flex items-start justify-between gap-2 ${
                        isUser
                          ? 'bg-[var(--accent)]/8 border-[var(--accent)]/25 text-[var(--text-primary)]'
                          : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <div>
                        <span className="font-mono font-bold text-[var(--accent)] mr-1.5">
                          {turn.speaker}:
                        </span>
                        <span>{turn.line}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakText(turn.line)}
                        aria-label="Speak dialogue line"
                        className="text-[var(--text-muted)] hover:text-[var(--accent)] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {conv.keyPhrases.map((kp) => (
                  <span
                    key={kp}
                    className="text-[10px] font-mono px-2 py-0.5 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)]"
                  >
                    {kp}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB 3: PHRASAL VERBS & SPOKEN IDIOMS */}
      {tab === 'expressions' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredExpressions.map((exp) => {
            const mastered = masteredIds.includes(exp.id);
            return (
              <div
                key={exp.id}
                className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-3"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                      {exp.register}
                    </span>
                    <h2 className="text-base font-black text-[var(--text-primary)] mt-1.5">
                      {exp.phrase}
                    </h2>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => speakText(`${exp.phrase}. ${exp.example}`)}
                      aria-label={`Listen to ${exp.phrase}`}
                      className="w-8 h-8 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--accent)] cursor-pointer"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleMastered(exp.id)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-[11px] font-mono cursor-pointer ${
                        mastered
                          ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold'
                          : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{mastered ? 'Used' : 'Use'}</span>
                    </button>
                  </div>
                </div>
                <p className="text-xs text-[var(--text-secondary)]">{exp.meaning}</p>
                <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)]">
                  &ldquo;{exp.example}&rdquo;
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 4: 45-SECOND SPEAKING SHADOW LAB */}
      {tab === 'shadow' && (
        <div className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
              <Mic className="w-4 h-4" />
              <span>45-Second Speaking Fluency Prompt</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setPromptIdx((i) => (i + 1) % SPEAKING_PROMPTS.length);
                setTimerRunning(false);
                setTimerSec(45);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Next Prompt
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-black text-[var(--text-primary)]">{activePrompt.topic}</h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {activePrompt.cue}
            </p>
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent)]">
              Starter: {activePrompt.starter}
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
              Try weaving these target words into your speech:
            </div>
            <div className="flex flex-wrap gap-2">
              {activePrompt.targetWords.map((w) => (
                <span
                  key={w}
                  className="px-2.5 py-1 rounded-xl bg-[var(--badge-bg)] border border-[var(--badge-border)] text-xs font-mono font-bold text-[var(--text-primary)]"
                >
                  {w}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <div className="px-4 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-strong)] font-mono text-lg font-black text-[var(--text-primary)] tabular-nums">
              00:{String(timerSec).padStart(2, '0')}
            </div>

            <button
              type="button"
              onClick={() => {
                if (timerSec === 0) setTimerSec(45);
                setTimerRunning((r) => !r);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{timerRunning ? 'Pause Timer' : timerSec === 0 ? 'Restart 45s' : 'Start Speaking'}</span>
            </button>

            <button
              type="button"
              onClick={() => speakText(activePrompt.starter.replace(/"/g, ''))}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" /> Hear Starter
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
