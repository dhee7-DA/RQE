import React, { useState } from 'react';
import {
  BookCheck,
  CheckCircle2,
  Clock,
  Layers,
  Shuffle,
  Sparkles,
  Volume2,
  Wand2,
  XCircle,
} from 'lucide-react';
import {
  CORE_GRAMMAR_RULES,
  GRAMMAR_FIX_DRILLS,
  TENSE_GUIDE_CARDS,
} from '../../data/grammarLabData';
import { TRANSFORM_DRILLS } from '../../data/grammarTransformData';
import {
  getGrammarCategoryCount,
  getGrammarMcqAt,
  TOTAL_GRAMMAR_MCQS,
  type GrammarCategory,
} from '../../services/grammarPracticeGenerator';
import { AnimatePresence, motion } from 'motion/react';
import { SlidingSegmentedControl } from '../Common/EditorialMotionCards';
import { SyntaxTreeSVG } from '../VectorDiagrams/EditorialAccentSVGs';
import { AnnotationText } from '../MotionBrew/annotation-text';
import { BlurText } from '../MotionBrew/blur-text';
import { PrepositionSpatialSVG, TenseTimelineExplainerSVG } from '../VectorDiagrams/LanguageExplainerSVGs';
import { TopicExplainerDeck } from '../VectorDiagrams/ExplainerSvgRenderer';
import {
  InteractivePrepositionSpatialSVG,
  InteractiveTenseTimelineSVG,
} from '../VectorDiagrams/InteractiveSvgDrills';
import { viewTransitionVariants } from '../../lib/motionTokens';
import { recordStudySession } from '../../services/studyActivityService';
import { triggerCelebration } from '../../services/celebrationService';
import { showToast } from '../../services/toastService';

type GrammarTab = 'tenses' | 'rules' | 'mcqs' | 'fixer' | 'transform' | 'builder';

const BUILDER_SUBJECTS = [
  { id: 'I', label: 'I', isThirdSing: false, isFirstSing: true },
  { id: 'She', label: 'She', isThirdSing: true, isFirstSing: false },
  { id: 'They', label: 'They', isThirdSing: false, isFirstSing: false },
] as const;

const BUILDER_TENSES = [
  { id: 'habit', label: 'Daily Habit (Simple Present)' },
  { id: 'now', label: 'Right Now (Continuous)' },
  { id: 'past', label: 'Yesterday (Simple Past)' },
  { id: 'exp', label: 'So Far (Present Perfect)' },
  { id: 'used-to', label: 'Used to (Past Habit)' },
  { id: 'be-used-to', label: 'Be Used to (Comfortable)' },
  { id: 'polite', label: 'Polite Request (Could / Would)' },
] as const;

const BUILDER_ACTIONS = [
  { id: 'speak', v1: 'practice', v3s: 'practices', ving: 'practicing', v2: 'practiced', v3: 'practiced', obj: 'spoken English' },
  { id: 'review', v1: 'review', v3s: 'reviews', ving: 'reviewing', v2: 'reviewed', v3: 'reviewed', obj: 'my notes' },
  { id: 'finish', v1: 'finish', v3s: 'finishes', ving: 'finishing', v2: 'finished', v3: 'finished', obj: 'the mock test' },
] as const;

export const GrammarLabView: React.FC = () => {
  const [tab, setTab] = useState<GrammarTab>('tenses');
  const [mcqCat, setMcqCat] = useState<GrammarCategory>('all');
  const [mcqIdx, setMcqIdx] = useState(0);
  const [mcqPick, setMcqPick] = useState<number | null>(null);
  const [mcqScore, setMcqScore] = useState({ solved: 0, correct: 0 });

  const [fixIdx, setFixIdx] = useState(0);
  const [fixPick, setFixPick] = useState<number | null>(null);
  const [fixScore, setFixScore] = useState({ solved: 0, correct: 0 });

  const [trIdx, setTrIdx] = useState(0);
  const [trPick, setTrPick] = useState<number | null>(null);
  const [trScore, setTrScore] = useState({ solved: 0, correct: 0 });

  // Sentence Builder state
  const [subIdx, setSubIdx] = useState(0);
  const [tenseIdx, setTenseIdx] = useState(0);
  const [actIdx, setActIdx] = useState(0);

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

  const activeFix = GRAMMAR_FIX_DRILLS[fixIdx % GRAMMAR_FIX_DRILLS.length];
  const activeTransform = TRANSFORM_DRILLS[trIdx % TRANSFORM_DRILLS.length];
  const activeMcq = getGrammarMcqAt(mcqIdx, mcqCat);
  const activeMcqTotal = getGrammarCategoryCount(mcqCat);

  // Assemble live sentence in Sentence Builder
  const sub = BUILDER_SUBJECTS[subIdx];
  const ten = BUILDER_TENSES[tenseIdx];
  const act = BUILDER_ACTIONS[actIdx];

  const builtSentence = (() => {
    if (ten.id === 'habit') {
      const verb = sub.isThirdSing ? act.v3s : act.v1;
      return `${sub.label} ${verb} ${act.obj} every morning.`;
    }
    if (ten.id === 'now') {
      const be = sub.isFirstSing ? 'am' : sub.isThirdSing ? 'is' : 'are';
      return `${sub.label} ${be} ${act.ving} ${act.obj} right now.`;
    }
    if (ten.id === 'past') {
      return `${sub.label} ${act.v2} ${act.obj} yesterday.`;
    }
    if (ten.id === 'exp') {
      const have = sub.isThirdSing ? 'has' : 'have';
      return `${sub.label} ${have} already ${act.v3} ${act.obj}.`;
    }
    if (ten.id === 'used-to') {
      return `${sub.label} used to ${act.v1} ${act.obj} every night, but stopped.`;
    }
    if (ten.id === 'be-used-to') {
      const be = sub.isFirstSing ? 'am' : sub.isThirdSing ? 'is' : 'are';
      return `${sub.label} ${be} used to ${act.ving} ${act.obj} now.`;
    }
    return `Could ${sub.label === 'I' ? 'I' : sub.label.toLowerCase()} ${act.v1} ${act.obj} with you?`;
  })();

  const builderBreakdown = (() => {
    if (ten.id === 'habit') {
      return sub.isThirdSing
        ? `He/She/It adds "-s/-es" to the verb (${act.v3s}).`
        : `${sub.label} uses the plain base verb (${act.v1}).`;
    }
    if (ten.id === 'now') {
      return 'Continuous tense always pairs am/is/are + Verb-ing.';
    }
    if (ten.id === 'past') {
      return 'Finished past actions with a time marker (yesterday) use V2.';
    }
    if (ten.id === 'exp') {
      return `Present Perfect uses ${sub.isThirdSing ? 'has' : 'have'} + V3 (${act.v3}).`;
    }
    if (ten.id === 'used-to') {
      return '"used to + V1" expresses a past habit that no longer happens.';
    }
    if (ten.id === 'be-used-to') {
      return '"am/is/are used to + Verb-ing" means already comfortable with an activity.';
    }
    return 'Polite modal requests ("Could...") always use the plain base verb (V1).';
  })();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <SyntaxTreeSVG className="w-12 h-12 shrink-0 hidden sm:block" />
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
                <BookCheck className="w-3.5 h-3.5" />
                <span>Zero-Jargon Tenses, Prepositions &amp; Sentence Building</span>
              </div>
              <h1 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                Practical{' '}
                <AnnotationText type="underline" color="var(--accent)" strokeWidth={2.5} delay={0.2}>
                  Grammar
                </AnnotationText>{' '}
                Lab
              </h1>
              <BlurText
                text="Master tenses, prepositions & spoken accuracy without memorizing dry textbook jargon."
                as="p"
                trigger="mount"
                stagger={0.035}
                duration={0.45}
                blur={8}
                className="text-xs text-[var(--text-muted)] mt-0.5"
              />
            </div>
          </div>

          <span className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-secondary)]">
            Speak &amp; Write Without Second-Guessing
          </span>
        </div>

        <SlidingSegmentedControl
          layoutGroupId="grammar-lab-tab"
          value={tab}
          onChange={setTab}
          options={[
            { id: 'tenses', label: 'Visual Tenses', count: TENSE_GUIDE_CARDS.length },
            { id: 'rules', label: 'Core Rules', count: CORE_GRAMMAR_RULES.length },
            { id: 'mcqs', label: 'Grammar MCQs', count: TOTAL_GRAMMAR_MCQS },
            { id: 'fixer', label: 'Sentence Fixer', count: GRAMMAR_FIX_DRILLS.length },
            { id: 'transform', label: 'Transformations', count: TRANSFORM_DRILLS.length },
            { id: 'builder', label: 'Sentence Builder' },
          ]}
        />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          variants={viewTransitionVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          className="space-y-6"
        >
          {/* TAB 1: VISUAL 6-TENSE TIMELINE */}
      {tab === 'tenses' && (
        <div className="space-y-4">
          <TenseTimelineExplainerSVG />
          <InteractiveTenseTimelineSVG />
          <TopicExplainerDeck topicId="grammar-tenses" heading="All Tense Explainers" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {TENSE_GUIDE_CARDS.map((card) => (
            <div
              key={card.id}
              className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-black text-[var(--text-primary)] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[var(--accent)]" />
                  <span>{card.name}</span>
                </h2>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                  {card.timeline}
                </span>
              </div>

              <div className="p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs font-mono font-bold text-[var(--accent)]">
                {card.formula}
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {card.whenToUse}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-[var(--error-bg)] border border-[var(--error-border)]/40 text-[var(--error-text)]">
                  <strong className="font-mono block text-[10px] uppercase">Avoid</strong>
                  {card.mistake}
                </div>
                <div className="p-2.5 rounded-xl bg-[var(--success-bg)] border border-[var(--success-border)]/40 text-[var(--success-text)]">
                  <strong className="font-mono block text-[10px] uppercase">Correct</strong>
                  {card.correct}
                </div>
              </div>

              <div className="space-y-1.5 pt-1">
                {card.spokenExamples.map((ex, i) => (
                  <div
                    key={i}
                    className="p-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-primary)] flex items-center justify-between gap-2"
                  >
                    <span>• {ex}</span>
                    <button
                      type="button"
                      onClick={() => speak(ex)}
                      aria-label="Hear tense example"
                      className="text-[var(--text-muted)] hover:text-[var(--accent)] shrink-0 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* TAB 2: CORE GRAMMAR RULES */}
      {tab === 'rules' && (
        <div className="space-y-4">
          <PrepositionSpatialSVG />
          <InteractivePrepositionSpatialSVG />
          <TopicExplainerDeck topicId="grammar-rules" heading="Core Grammar Rule Explainers" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {CORE_GRAMMAR_RULES.map((rule) => (
            <div
              key={rule.id}
              className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-base font-black text-[var(--text-primary)] flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[var(--accent)]" />
                  <span>{rule.title}</span>
                </h2>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                  {rule.tag}
                </span>
              </div>

              <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                {rule.summary}
              </p>

              <div className="space-y-2">
                {rule.bullets.map((b) => (
                  <div
                    key={b.label}
                    className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono font-bold text-[var(--accent)]">{b.label}</span>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">{b.rule}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[var(--text-primary)]">
                      <span>{b.example}</span>
                      <button
                        type="button"
                        onClick={() => speak(b.example)}
                        aria-label={`Hear ${b.label} example`}
                        className="text-[var(--text-muted)] hover:text-[var(--accent)] shrink-0 cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-3 rounded-2xl bg-[var(--badge-bg)] border border-[var(--badge-border)] text-xs text-[var(--accent)]">
                Trap Watch: {rule.trap}
              </div>
            </div>
          ))}
          </div>
        </div>
      )}

      {/* TAB 3: SENTENCE FIXER GAME */}
      {tab === 'fixer' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-[var(--accent)]">
              Sentence Fixer · {(fixIdx % GRAMMAR_FIX_DRILLS.length) + 1}/{GRAMMAR_FIX_DRILLS.length}{' '}
              · {activeFix.tag}
            </span>
            <div className="flex items-center gap-2 text-xs font-mono">
              <span className="text-[var(--text-secondary)]">
                Score: <strong>{fixScore.correct}</strong>/{fixScore.solved}
              </span>
              <button
                type="button"
                onClick={() => {
                  setFixIdx(Math.floor(Math.random() * GRAMMAR_FIX_DRILLS.length));
                  setFixPick(null);
                }}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
              >
                <Shuffle className="w-3 h-3" /> Random
              </button>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--error-bg)] border border-[var(--error-border)]/40 space-y-1">
            <div className="text-[10px] font-mono uppercase text-[var(--error-text)] font-bold">
              Fix this broken sentence:
            </div>
            <div className="text-sm sm:text-base font-bold text-[var(--error-text)]">
              &ldquo;{activeFix.broken}&rdquo;
            </div>
          </div>

          <div className="space-y-2">
            {activeFix.options.map((opt, i) => {
              const picked = fixPick === i;
              const isAns = i === activeFix.correctIndex;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (fixPick !== null) {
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
                    if (fixPick !== null) return;
                    setFixPick(i);
                    const ok = i === activeFix.correctIndex;
                    setFixScore((s) => ({
                      solved: s.solved + 1,
                      correct: s.correct + (ok ? 1 : 0),
                    }));
                    recordStudySession(1, 1, ok ? 1 : 0, ok ? 10 : 2);
                    if (ok) triggerCelebration('✨', 'Clean Grammar!', '+10 XP earned');
                  }}
                  className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                >
                  <span>{opt}</span>
                  {fixPick !== null && isAns && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {fixPick !== null && picked && !isAns && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {fixPick !== null && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] flex items-start justify-between gap-2">
                <span>{activeFix.explanation}</span>
                <button
                  type="button"
                  onClick={() => speak(activeFix.options[activeFix.correctIndex])}
                  aria-label="Hear corrected sentence"
                  className="text-[var(--accent)] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setFixIdx((i) => (i + 1) % GRAMMAR_FIX_DRILLS.length);
                  setFixPick(null);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
              >
                Next Sentence →
              </button>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: INTERACTIVE SENTENCE BUILDER */}
      {tab === 'builder' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-3xl space-y-5">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[var(--accent)]">
            <Wand2 className="w-4 h-4" />
            <span>Interactive Sentence Builder — See How Verbs Change Automatically</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                1. Subject
              </div>
              <div className="flex flex-wrap gap-1.5">
                {BUILDER_SUBJECTS.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSubIdx(i)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono font-bold cursor-pointer ${
                      subIdx === i
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 md:col-span-2">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
                2. Time / Intent
              </div>
              <div className="flex flex-wrap gap-1.5">
                {BUILDER_TENSES.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTenseIdx(i)}
                    className={`px-3 py-1.5 rounded-xl border text-xs font-mono cursor-pointer ${
                      tenseIdx === i
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                        : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
              3. Action
            </div>
            <div className="flex flex-wrap gap-2">
              {BUILDER_ACTIONS.map((a, i) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setActIdx(i)}
                  className={`px-3 py-1.5 rounded-xl border text-xs font-mono cursor-pointer ${
                    actIdx === i
                      ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                      : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                  }`}
                >
                  {a.v1} {a.obj}
                </button>
              ))}
            </div>
          </div>

          <div className="p-5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-strong)] space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase text-[var(--accent)] flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Natural Sentence
              </span>
              <button
                type="button"
                onClick={() => speak(builtSentence)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--accent)] cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" /> Speak
              </button>
            </div>
            <div className="text-lg sm:text-xl font-black text-[var(--text-primary)]">
              {builtSentence}
            </div>
            <div className="text-xs font-mono text-[var(--text-secondary)]">{builderBreakdown}</div>
          </div>
        </div>
      )}

      {/* TAB 5: 500+ GRAMMAR PRACTICE MCQS */}
      {tab === 'mcqs' && (
        <div className="space-y-4 max-w-3xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <SlidingSegmentedControl
              layoutGroupId="grammar-mcq-cat"
              value={mcqCat}
              onChange={(c) => {
                setMcqCat(c);
                setMcqIdx(0);
                setMcqPick(null);
              }}
              options={[
                { id: 'all', label: 'All Rules', count: TOTAL_GRAMMAR_MCQS },
                { id: 'tenses', label: 'Tenses' },
                { id: 'modals', label: 'Modals & Used To' },
                { id: 'prepositions', label: 'Prepositions' },
                { id: 'agreement', label: 'Agreement' },
              ]}
            />
          </div>

          <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-mono font-bold text-[var(--accent)]">
                Grammar MCQ {(mcqIdx % activeMcqTotal) + 1}/{activeMcqTotal} · {activeMcq.ruleTag}
              </span>
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-[var(--text-secondary)]">
                  Score: <strong>{mcqScore.correct}</strong>/{mcqScore.solved}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setMcqIdx(Math.floor(Math.random() * activeMcqTotal));
                    setMcqPick(null);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[var(--text-secondary)] cursor-pointer"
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

            <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-sm sm:text-base font-bold text-[var(--text-primary)] flex items-center justify-between gap-2">
              <span>
                {mcqPick !== null
                  ? activeMcq.question.replace('_____', activeMcq.options[activeMcq.correctIndex])
                  : activeMcq.question}
              </span>
              {mcqPick !== null && (
                <button
                  type="button"
                  onClick={() =>
                    speak(
                      activeMcq.question.replace('_____', activeMcq.options[activeMcq.correctIndex])
                    )
                  }
                  aria-label="Hear completed sentence"
                  className="text-[var(--accent)] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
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
                      if (ok && (mcqScore.correct + 1) % 5 === 0) {
                        triggerCelebration('🎯', '5-Streak Grammar!', '+10 XP earned');
                      }
                    }}
                    className={`p-3.5 rounded-2xl border text-left text-xs sm:text-sm font-mono flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                  >
                    <span>
                      <strong className="mr-2">{String.fromCharCode(65 + i)})</strong>
                      {opt}
                    </span>
                    {mcqPick !== null && isAns && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    {mcqPick !== null && picked && !isAns && <XCircle className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>

            {mcqPick !== null && (
              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)]">
                  {activeMcq.explanation}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setMcqIdx((i) => (i + 1) % activeMcqTotal);
                    setMcqPick(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
                >
                  Next Grammar MCQ →
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 6: SENTENCE TRANSFORMATION REFLEX DRILL */}
      {tab === 'transform' && (
        <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular max-w-2xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-mono font-bold text-[var(--accent)]">
              Transformation Reflex {(trIdx % TRANSFORM_DRILLS.length) + 1}/{TRANSFORM_DRILLS.length} · Convert to{' '}
              {activeTransform.targetType}
            </span>
            <span className="text-xs font-mono text-[var(--text-secondary)]">
              Score: <strong>{trScore.correct}</strong>/{trScore.solved}
            </span>
          </div>

          <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-1">
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">
              Original Statement:
            </div>
            <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
              &ldquo;{activeTransform.source}&rdquo;
            </div>
          </div>

          <div className="space-y-2">
            {activeTransform.options.map((opt, i) => {
              const picked = trPick === i;
              const isAns = i === activeTransform.correctIndex;
              let cls =
                'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--accent)]';
              if (trPick !== null) {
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
                    if (trPick !== null) return;
                    setTrPick(i);
                    const ok = i === activeTransform.correctIndex;
                    setTrScore((s) => ({
                      solved: s.solved + 1,
                      correct: s.correct + (ok ? 1 : 0),
                    }));
                    recordStudySession(1, 1, ok ? 1 : 0, ok ? 10 : 2);
                  }}
                  className={`w-full p-3.5 rounded-2xl border text-left text-xs sm:text-sm flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                >
                  <span>{opt}</span>
                  {trPick !== null && isAns && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {trPick !== null && picked && !isAns && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {trPick !== null && (
            <div className="space-y-3">
              <div className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-xs text-[var(--text-secondary)] flex items-start justify-between gap-2">
                <span>{activeTransform.explanation}</span>
                <button
                  type="button"
                  onClick={() => speak(activeTransform.options[activeTransform.correctIndex])}
                  aria-label="Hear transformed sentence"
                  className="text-[var(--accent)] shrink-0 cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTrIdx((i) => (i + 1) % TRANSFORM_DRILLS.length);
                  setTrPick(null);
                }}
                className="px-4 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold cursor-pointer btn-tactile"
              >
                Next Transformation →
              </button>
            </div>
          )}
        </div>
      )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
