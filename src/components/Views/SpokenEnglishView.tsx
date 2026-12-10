import React, { useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Eye,
  HelpCircle,
  MessageCircle,
  Mic,
  Pause,
  Play,
  Puzzle,
  RotateCcw,
  Search,
  Sparkles,
  Volume2,
  XCircle,
  Shuffle,
} from 'lucide-react';
import {
  CONVERSATION_SCENARIOS,
  DAILY_VOCAB_ITEMS,
  SPEAKING_PROMPTS,
  SPOKEN_EXPRESSIONS,
} from '../../data/spokenEnglishData';
import {
  generateExpandedCaseStudies,
  generateExpandedFillBlanks,
  generateExpandedSpokenMcqs,
  generateExpandedUpgrades,
} from '../../services/spokenPracticeGenerator';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

const SPOKEN_MASTERED_KEY = 'rqe_spoken_mastered_v1';
const ALL_FILL_BLANKS = generateExpandedFillBlanks(1400);
const ALL_CASE_STUDIES = generateExpandedCaseStudies(320);
const ALL_SPOKEN_MCQS = generateExpandedSpokenMcqs(960);
const ALL_UPGRADES = generateExpandedUpgrades(480);

type SpokenTab =
  | 'vocab'
  | 'conversations'
  | 'fill-blanks'
  | 'case-studies'
  | 'mcqs'
  | 'upgrades'
  | 'expressions'
  | 'shadow';

export const SpokenEnglishView: React.FC = () => {
  const [tab, setTab] = useState<SpokenTab>('conversations');
  const [query, setQuery] = useState('');
  const [slowPace, setSlowPace] = useState(false);
  const [roleplayMask, setRoleplayMask] = useState(false);
  const [revealedTurns, setRevealedTurns] = useState<Record<string, boolean>>({});

  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(SPOKEN_MASTERED_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  // Fill in the Blanks state
  const [fbIdx, setFbIdx] = useState(0);
  const [fbPick, setFbPick] = useState<number | null>(null);
  const [fbScore, setFbScore] = useState({ solved: 0, correct: 0 });

  // Case Studies state
  const [csIdx, setCsIdx] = useState(0);
  const [csPick, setCsPick] = useState<number | null>(null);

  // Spoken MCQs state
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqPick, setMcqPick] = useState<number | null>(null);
  const [mcqScore, setMcqScore] = useState({ solved: 0, correct: 0 });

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

  // Sentence Upgrades reveal + pagination state
  const [revealedUpgrades, setRevealedUpgrades] = useState<Record<string, boolean>>({});
  const [upgradePage, setUpgradePage] = useState(0);
  const UPGRADES_PER_PAGE = 12;
  const totalUpgradePages = Math.ceil(ALL_UPGRADES.length / UPGRADES_PER_PAGE);
  const pagedUpgrades = ALL_UPGRADES.slice(
    upgradePage * UPGRADES_PER_PAGE,
    (upgradePage + 1) * UPGRADES_PER_PAGE
  );

  const totalMasterable = DAILY_VOCAB_ITEMS.length + SPOKEN_EXPRESSIONS.length;
  const activePrompt = SPEAKING_PROMPTS[promptIdx % SPEAKING_PROMPTS.length];
  const activeFb = ALL_FILL_BLANKS[fbIdx % ALL_FILL_BLANKS.length];
  const activeCs = ALL_CASE_STUDIES[csIdx % ALL_CASE_STUDIES.length];
  const activeMcq = ALL_SPOKEN_MCQS[mcqIdx % ALL_SPOKEN_MCQS.length];

  const showSearch = tab === 'vocab' || tab === 'conversations' || tab === 'expressions';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Daily Conversations, Speaking Games &amp; Case Studies</span>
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
              { id: 'conversations', label: 'Conversations', count: CONVERSATION_SCENARIOS.length },
              { id: 'fill-blanks', label: 'Fill Blanks', count: ALL_FILL_BLANKS.length },
              { id: 'case-studies', label: 'Case Studies', count: ALL_CASE_STUDIES.length },
              { id: 'mcqs', label: 'Spoken MCQs', count: ALL_SPOKEN_MCQS.length },
              { id: 'upgrades', label: 'Say Instead', count: ALL_UPGRADES.length },
              { id: 'vocab', label: 'Daily Vocab', count: DAILY_VOCAB_ITEMS.length },
              { id: 'expressions', label: 'Idioms', count: SPOKEN_EXPRESSIONS.length },
              { id: 'shadow', label: 'Speaking Lab' },
            ]}
          />

          <div className="flex flex-wrap items-center gap-2">
            {tab === 'conversations' && (
              <button
                type="button"
                onClick={() => {
                  setRoleplayMask((m) => !m);
                  setRevealedTurns({});
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono cursor-pointer transition-colors ${
                  roleplayMask
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                <Eye className="w-3.5 h-3.5" />
                <span>{roleplayMask ? 'Roleplay Mask: ON' : 'Practice Your Turn'}</span>
              </button>
            )}

            {showSearch && (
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
      </div>

      {/* TAB 1: CONVERSATIONS & ROLEPLAY (12 SCENARIOS) */}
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
                  const turnKey = `${conv.id}-${idx}`;
                  const isMasked = roleplayMask && isUser && !revealedTurns[turnKey];
                  return (
                    <div
                      key={idx}
                      onClick={() =>
                        isMasked && setRevealedTurns((prev) => ({ ...prev, [turnKey]: true }))
                      }
                      className={`p-3 rounded-2xl border text-xs leading-relaxed flex items-start justify-between gap-2 ${
                        isUser
                          ? 'bg-[var(--accent)]/8 border-[var(--accent)]/25 text-[var(--text-primary)]'
                          : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                      } ${isMasked ? 'cursor-pointer hover:border-[var(--accent)]' : ''}`}
                    >
                      <div>
                        <span className="font-mono font-bold text-[var(--accent)] mr-1.5">
                          {turn.speaker}:
                        </span>
                        <span className={isMasked ? 'blur-[4px] select-none' : ''}>
                          {turn.line}
                        </span>
                        {isMasked && (
                          <span className="ml-2 text-[10px] font-mono text-[var(--accent)]">
                            (Speak aloud, then tap to reveal)
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          speakText(turn.line);
                        }}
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

      {/* TAB 2: FILL IN THE BLANKS CONVERSATION GAME */}
      {tab === 'fill-blanks' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
              <Puzzle className="w-4 h-4" />
              <span>
                Conversational Fill-in-the-Blanks · {(fbIdx % ALL_FILL_BLANKS.length) + 1}/
                {ALL_FILL_BLANKS.length}
              </span>
            </span>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[var(--text-secondary)]">
                Score: <strong className="text-[var(--text-primary)]">{fbScore.correct}</strong>/
                {fbScore.solved}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFbIdx(Math.floor(Math.random() * ALL_FILL_BLANKS.length));
                  setFbPick(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Random
              </button>
              <button
                type="button"
                onClick={() => {
                  setFbIdx(0);
                  setFbPick(null);
                  setFbScore({ solved: 0, correct: 0 });
                }}
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="text-[11px] font-mono text-[var(--text-muted)] uppercase">
            Scenario: {activeFb.context}
          </div>

          <div className="space-y-2.5">
            <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs sm:text-sm text-[var(--text-secondary)] flex items-start justify-between gap-2">
              <div>
                <strong className="font-mono text-[var(--accent)] mr-1.5">Partner:</strong>
                {activeFb.speakerA}
              </div>
              <button
                type="button"
                onClick={() => speakText(activeFb.speakerA)}
                aria-label="Hear partner line"
                className="text-[var(--text-muted)] hover:text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[var(--accent)]/8 border border-[var(--accent)]/25 text-xs sm:text-sm text-[var(--text-primary)] flex items-start justify-between gap-2">
              <div>
                <strong className="font-mono text-[var(--accent)] mr-1.5">You:</strong>
                {fbPick !== null
                  ? activeFb.speakerBTemplate.replace('_____', activeFb.options[activeFb.correctIndex])
                  : activeFb.speakerBTemplate}
              </div>
              {fbPick !== null && (
                <button
                  type="button"
                  onClick={() =>
                    speakText(
                      activeFb.speakerBTemplate.replace('_____', activeFb.options[activeFb.correctIndex])
                    )
                  }
                  aria-label="Hear completed reply"
                  className="text-[var(--accent)] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {activeFb.options.map((opt, i) => {
              const isPicked = fbPick === i;
              const isAns = i === activeFb.correctIndex;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (fbPick !== null) {
                if (isAns) {
                  cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-bold';
                } else if (isPicked) {
                  cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                }
              }
              return (
                <button
                  key={opt}
                  type="button"
                  onClick={() => {
                    if (fbPick !== null) return;
                    setFbPick(i);
                    const ok = i === activeFb.correctIndex;
                    setFbScore((s) => ({
                      solved: s.solved + 1,
                      correct: s.correct + (ok ? 1 : 0),
                    }));
                    recordStudySession(1, 1, ok ? 1 : 0, ok ? 10 : 2);
                    if (ok) triggerCelebration('💬', 'Natural Fit!', '+10 XP earned');
                  }}
                  className={`p-3 rounded-xl border text-xs sm:text-sm font-mono text-left cursor-pointer transition-colors ${cls}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {fbPick !== null && (
            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                {activeFb.explanation}
              </div>
              <button
                type="button"
                onClick={() => {
                  setFbIdx((i) => (i + 1) % ALL_FILL_BLANKS.length);
                  setFbPick(null);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
              >
                Next Blank →
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: REAL-LIFE COMMUNICATION CASE STUDIES */}
      {tab === 'case-studies' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-3xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
              <Briefcase className="w-4 h-4" />
              <span>
                Communication Case Study · {(csIdx % ALL_CASE_STUDIES.length) + 1}/{ALL_CASE_STUDIES.length}
              </span>
            </span>
            <button
              type="button"
              onClick={() => {
                setCsIdx((i) => (i + 1) % ALL_CASE_STUDIES.length);
                setCsPick(null);
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Next Case
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-lg font-black text-[var(--text-primary)]">{activeCs.title}</h2>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {activeCs.situation}
            </p>
            <div className="text-xs font-mono font-bold text-[var(--accent)]">
              Dilemma: {activeCs.dilemma}
            </div>
          </div>

          <div className="space-y-2.5">
            {activeCs.choices.map((ch, i) => {
              const picked = csPick === i;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (csPick !== null) {
                if (ch.isBest) {
                  cls = 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]';
                } else if (picked) {
                  cls = 'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                }
              }
              return (
                <button
                  key={i}
                  type="button"
                  onClick={() => {
                    if (csPick !== null) return;
                    setCsPick(i);
                    recordStudySession(1, 1, ch.isBest ? 1 : 0, ch.isBest ? 15 : 3);
                    if (ch.isBest) triggerCelebration('🎯', 'Sharp Communication!', '+15 XP earned');
                  }}
                  className={`w-full p-4 rounded-2xl border text-left space-y-1.5 cursor-pointer transition-colors ${cls}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs sm:text-sm font-medium">{ch.label}</span>
                    {csPick !== null && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] shrink-0">
                        {ch.tone}
                      </span>
                    )}
                  </div>
                  {csPick !== null && (picked || ch.isBest) && (
                    <div className="text-[11px] opacity-90 pt-1">{ch.feedback}</div>
                  )}
                </button>
              );
            })}
          </div>

          {csPick !== null && (
            <div className="p-3.5 rounded-2xl bg-[var(--badge-bg)] border border-[var(--badge-border)] text-xs font-mono text-[var(--accent)]">
              Pro Formula: {activeCs.proTip}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SPOKEN ENGLISH MCQS */}
      {tab === 'mcqs' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)]">
              <HelpCircle className="w-4 h-4" />
              <span>
                Spoken MCQ {(mcqIdx % ALL_SPOKEN_MCQS.length) + 1}/{ALL_SPOKEN_MCQS.length} · {activeMcq.tag}
              </span>
            </span>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[var(--text-secondary)]">
                Score: <strong className="text-[var(--text-primary)]">{mcqScore.correct}</strong>/
                {mcqScore.solved}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMcqIdx(Math.floor(Math.random() * ALL_SPOKEN_MCQS.length));
                  setMcqPick(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Random
              </button>
              <button
                type="button"
                onClick={() => {
                  setMcqIdx(0);
                  setMcqPick(null);
                  setMcqScore({ solved: 0, correct: 0 });
                }}
                className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-relaxed">
            {activeMcq.question}
          </div>

          <div className="space-y-2">
            {activeMcq.options.map((opt, i) => {
              const picked = mcqPick === i;
              const isAns = i === activeMcq.correctIndex;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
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
                    const ok = i === activeMcq.correctIndex;
                    setMcqScore((s) => ({
                      solved: s.solved + 1,
                      correct: s.correct + (ok ? 1 : 0),
                    }));
                    recordStudySession(1, 1, ok ? 1 : 0, ok ? 10 : 2);
                  }}
                  className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                >
                  <span>
                    <strong className="font-mono mr-2">{String.fromCharCode(65 + i)})</strong>
                    {opt}
                  </span>
                  {mcqPick !== null && isAns && (
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                  )}
                  {mcqPick !== null && picked && !isAns && (
                    <XCircle className="w-4 h-4 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {mcqPick !== null && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] flex items-start justify-between gap-2">
                <span>{activeMcq.explanation}</span>
                <button
                  type="button"
                  onClick={() => speakText(activeMcq.options[activeMcq.correctIndex])}
                  title="Hear natural answer"
                  aria-label="Hear natural answer"
                  className="text-[var(--accent)] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setMcqIdx((i) => (i + 1) % ALL_SPOKEN_MCQS.length);
                  setMcqPick(null);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
              >
                Next Question →
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 5: DAILY VOCABULARY */}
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

      {/* TAB 6: PHRASAL VERBS & SPOKEN IDIOMS */}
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

      {/* TAB 7: 45-SECOND SPEAKING SHADOW LAB */}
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

      {/* TAB 8: SAY THIS INSTEAD (NATURAL REPHRASE UPGRADES) */}
      {tab === 'upgrades' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[var(--text-secondary)]">
            <span>
              Page {upgradePage + 1} of {totalUpgradePages} ({ALL_UPGRADES.length} total upgrades)
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={upgradePage === 0}
                onClick={() => setUpgradePage((p) => Math.max(0, p - 1))}
                className="px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] disabled:opacity-40 cursor-pointer"
              >
                ← Prev
              </button>
              <button
                type="button"
                disabled={upgradePage + 1 >= totalUpgradePages}
                onClick={() => setUpgradePage((p) => Math.min(totalUpgradePages - 1, p + 1))}
                className="px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] disabled:opacity-40 cursor-pointer"
              >
                Next →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pagedUpgrades.map((up) => {
            const revealed = Boolean(revealedUpgrades[up.id]);
            return (
              <div
                key={up.id}
                className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                    {up.tag}
                  </span>
                  <button
                    type="button"
                    onClick={() => speakText(up.natural)}
                    aria-label="Hear natural phrasing"
                    className="w-8 h-8 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent)] flex items-center justify-center text-[var(--accent)] cursor-pointer"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-3 rounded-2xl bg-[var(--error-bg)] border border-[var(--error-border)]/40 text-xs text-[var(--error-text)]">
                  <span className="font-mono font-bold mr-1.5">Avoid:</span>
                  &ldquo;{up.awkward}&rdquo;
                </div>

                <button
                  type="button"
                  onClick={() =>
                    setRevealedUpgrades((prev) => ({ ...prev, [up.id]: !prev[up.id] }))
                  }
                  className="w-full p-3 rounded-2xl bg-[var(--success-bg)] border border-[var(--success-border)]/40 text-left text-xs text-[var(--success-text)] cursor-pointer"
                >
                  <span className="font-mono font-bold mr-1.5">Say Instead:</span>
                  <span className={revealed ? 'font-semibold' : 'blur-[4px] select-none'}>
                    &ldquo;{up.natural}&rdquo;
                  </span>
                </button>

                <p className="text-[11px] text-[var(--text-muted)] leading-relaxed">{up.why}</p>
              </div>
            );
          })}
          </div>
        </div>
      )}
    </div>
  );
};
