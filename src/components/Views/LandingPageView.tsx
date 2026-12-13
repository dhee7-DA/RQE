import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Brain,
  Calculator,
  BookOpen,
  Timer,
  Zap,
  Columns2,
  Layers,
  ShieldAlert,
  FileSpreadsheet,
  Sparkles,
  CheckCircle2,
  XCircle,
  Award,
  RotateCcw,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { EXAM_PROFILES } from '../../data/examProfiles';
import { ThemeSelector } from '../Layout/ThemeSelector';
import { SubjectConceptSVG } from '../VectorDiagrams/SubjectConceptSVG';
import { EditorialHoverCard } from '../Common/EditorialMotionCards';
import { ScrollProgressBar } from '../Common/ScrollProgressBar';
import { FlipWords } from '../MotionBrew/flip-words';
import { MagneticButton } from '../MotionBrew/magnetic-button';
import { HighlightText } from '../MotionBrew/highlight-text';
import { RotatingText } from '../MotionBrew/rotating-text';
import { staggerContainerVariants, staggerItemVariants } from '../../lib/motionTokens';
import type { ActiveViewTab, ExamTrackId } from '../../types/rqe';

interface LandingPageViewProps {
  onEnterWorkbench: (tab?: ActiveViewTab) => void;
}

type DemoPillar = 'reasoning' | 'quant' | 'english';

const HERO_DEMOS: Record<
  DemoPillar,
  {
    label: string;
    svgKind: 'syl-type-4' | 'quant-geo' | 'english-pj';
    stem: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }
> = {
  reasoning: {
    label: 'Reasoning',
    svgKind: 'syl-type-4',
    stem: 'Statements: Only a few Sparks are Flames. No Flame is Cold. Does "Some Sparks are not Cold" follow?',
    options: [
      'Definitely Follows',
      'Does Not Follow',
      'Either-Or',
    ],
    correctIndex: 0,
    explanation: 'The overlapping Sparks inside Flames can never touch Cold ⇒ Definitely Follows.',
  },
  quant: {
    label: 'Quant',
    svgKind: 'quant-geo',
    stem: 'Two similar triangles have sides in ratio 3 : 5. What is the ratio of their areas?',
    options: ['9 : 25', '3 : 5', '6 : 10'],
    correctIndex: 0,
    explanation: 'Area scales with the square of corresponding sides: 3² : 5² = 9 : 25.',
  },
  english: {
    label: 'English',
    svgKind: 'english-pj',
    stem: 'Spot the correct sentence:',
    options: [
      'Neither the mentor nor the students were late.',
      'Neither the mentor nor the students was late.',
      'Neither the mentor or the students were late.',
    ],
    correctIndex: 0,
    explanation: 'With "Neither...nor", the verb agrees with the nearest subject ("students" → were).',
  },
};

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onEnterWorkbench }) => {
  const { theme, examTrack, setExamTrack } = useTheme();
  const isPond = theme === 'pond';
  const [demoPillar, setDemoPillar] = useState<DemoPillar>('reasoning');
  const [demoAnswers, setDemoAnswers] = useState<Partial<Record<DemoPillar, number>>>({});
  const [pondLayer, setPondLayer] = useState<'A' | 'B' | 'C' | 'D'>('B');

  const activeDemo = HERO_DEMOS[demoPillar];
  const demoChoice = demoAnswers[demoPillar];

  const selectExamAndEnter = (id: ExamTrackId) => {
    setExamTrack(id);
    onEnterWorkbench('overview');
  };

  const modules: {
    tab: ActiveViewTab;
    title: string;
    desc: string;
    badge: string;
    icon: React.ReactNode;
  }[] = [
    {
      tab: 'mock-engine',
      title: 'Exam Simulator',
      desc: 'Section-locked CAT & IBPS timers, authentic marking schemes, and chapter-sampled mocks.',
      badge: 'Section-Locked',
      icon: <Timer className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      tab: 'speed-arcade',
      title: 'Speed Arcade',
      desc: '60s & 120s procedural sprints for fractions, squares, cubes, vocab roots & logic blitz.',
      badge: 'Combo Streaks',
      icon: <Zap className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      tab: 'passages-sets',
      title: 'Passages & DI Sets',
      desc: 'Sticky split-pane RC passages, interactive SVG charts, paragraph highlighter & set timer.',
      badge: 'Split Screen',
      icon: <Columns2 className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      tab: 'mistake-vault',
      title: 'Mistake Vault',
      desc: 'Auto-captures wrong answers with personal notes, chapter filters & Re-Practice drill mode.',
      badge: 'Error Recovery',
      icon: <ShieldAlert className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      tab: 'flashcards',
      title: '5-Box SRS',
      desc: 'Leitner spaced-repetition flashcards with due queues, intervals & Box 1–5 mastery.',
      badge: '30 Core Cards',
      icon: <Layers className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      tab: 'cheatsheets',
      title: 'Cheatsheets',
      desc: 'Instant formula & grammar search, Markdown (.md) download & print-ready PDF sheets.',
      badge: 'Export & Print',
      icon: <FileSpreadsheet className="w-4 h-4 text-[var(--accent)]" />,
    },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] workspace-ambient-bg text-[var(--text-primary)]">
      <ScrollProgressBar />
      {/* Top Floating Landing Navbar */}
      <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b border-[var(--border-subtle)] glass-header flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div
            className={`w-9 h-9 font-black text-xs flex items-center justify-center shrink-0 shadow-sm ${
              isPond
                ? 'rounded-sm bg-[#c6f432] text-[#0d0f12] font-editorial italic border border-[#0d0f12]/25'
                : 'rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-mono'
            }`}
          >
            RQE
          </div>
          <div className="min-w-0 flex items-center gap-2">
            <div className="min-w-0">
              <div className="text-sm font-black tracking-tight text-[var(--text-primary)] truncate">
                PRELIMS (RQE)
              </div>
              <div className="text-[10px] font-mono text-[var(--text-muted)] hidden sm:block">
                Reasoning · Quantitative · English
              </div>
            </div>
            {isPond && (
              <div className="hidden lg:flex items-center gap-1.5 pl-2">
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#c9baec] text-[#0d0f12] rounded-sm">
                  [A] Aptitude OS
                </span>
                <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-[#c6f432] text-[#0d0f12] rounded-sm">
                  Pond Edition
                </span>
              </div>
            )}
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-xs font-mono text-[var(--text-secondary)]">
          <a href="#pillars" className="hover:text-[var(--text-primary)] transition-colors">
            3 Pillars
          </a>
          <a href="#exams" className="hover:text-[var(--text-primary)] transition-colors">
            7 Exams
          </a>
          <a href="#studio" className="hover:text-[var(--text-primary)] transition-colors">
            Practice OS
          </a>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <ThemeSelector />
          <button
            type="button"
            onClick={() => onEnterWorkbench('overview')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold shadow-sm btn-tactile cursor-pointer"
          >
            <span>Enter Workbench</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </header>

      <main className="flex-1">
        <motion.div
          variants={staggerContainerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-7xl mx-auto px-4 sm:px-8 py-10 sm:py-16 space-y-16 sm:space-y-20"
        >
          {/* HERO SECTION */}
          <motion.section
            variants={staggerItemVariants}
            className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Subtle Ambient Mesh Orb */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-16 right-8 w-72 h-72 rounded-full bg-[var(--accent)]/10 blur-3xl -z-10"
            />
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>29,000 Unique MCQs · 38 Chapters · 200+ SVGs</span>
                </div>
                {isPond && (
                  <div className="inline-flex items-center gap-1 text-[11px] font-mono font-bold">
                    <span className="px-2 py-1 bg-[#f7c948] text-[#0d0f12]">Early</span>
                    <span className="px-2 py-1 bg-[#f59ca9] text-[#0d0f12]">Mastery</span>
                    <span className="px-2 py-1 bg-[#c6f432] text-[#0d0f12]">OS</span>
                  </div>
                )}
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight leading-[1.08] text-[var(--text-primary)]">
                <FlipWords
                  before="Master"
                  words={['Reasoning,', 'Quant,', 'English,', 'Fluency,']}
                  after="Under One Roof."
                  wordClassName={isPond ? 'px-2 bg-[#c9baec] text-[#0d0f12] rounded-sm' : 'text-[var(--accent)]'}
                  interval={2200}
                />
              </h1>

              <HighlightText
                text="An engineering-grade aptitude workbench built for CAT, CLAT, CUET, IBPS/SBI, SSC, UPSC CSAT & Judiciary. Every chapter ships with visual SVG blueprints, worked examples, and 250 unique-parameter MCQs per type."
                highlights={['visual SVG blueprints', 'worked examples', '250 unique-parameter MCQs']}
                color="color-mix(in srgb, var(--accent) 26%, transparent)"
                className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl"
              />

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MagneticButton
                  size="lg"
                  strength={0.28}
                  onClick={() => onEnterWorkbench('overview')}
                  className="rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold shadow-md cursor-pointer"
                >
                  <span>Enter Workbench</span>
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <button
                  type="button"
                  onClick={() => onEnterWorkbench('mock-engine')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-sm font-mono font-semibold text-[var(--text-primary)] btn-tactile cursor-pointer"
                >
                  <Timer className="w-4 h-4 text-[var(--accent)]" />
                  <span>Try Section-Locked Mock</span>
                </button>
                <button
                  type="button"
                  onClick={() => onEnterWorkbench('cheatsheets')}
                  aria-label="Explore 200 Visual SVGs"
                  className="hidden sm:inline-flex cursor-pointer"
                >
                  <RotatingText
                    text="29,000 MCQS • 200 SVGS • 38 CHAPTERS • "
                    size={76}
                    duration={16}
                    className="text-[var(--accent)]"
                  />
                </button>
              </div>

              {/* Trust / Stat Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[var(--border-subtle)] max-w-xl">
                <div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
                    29,000
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">Unique MCQs</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-[var(--accent)] tabular-nums">
                    38
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">Full Chapters</div>
                </div>
                <div>
                  <div className="text-xl sm:text-2xl font-black font-mono text-[var(--text-primary)] tabular-nums">
                    100%
                  </div>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">Offline &amp; Local</div>
                </div>
              </div>
            </div>

            {/* Interactive Playable Hero Demo + Live SVG (Butterfly Pond Obsidian Dialog Frame) */}
            <div
              className={`lg:col-span-5 p-5 sm:p-6 space-y-3.5 ${
                isPond
                  ? 'rounded-2xl bg-[#0d0f12] border border-[#272b36] text-[#f8fafc] shadow-xl'
                  : 'rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid border-gradient-hairline'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`text-[10px] font-mono font-bold uppercase tracking-wider ${
                    isPond ? 'text-[#c6f432]' : 'text-[var(--accent)]'
                  }`}
                >
                  Try a Live Question
                </span>
                <div
                  className={`inline-flex p-1 rounded-xl text-[10px] font-mono ${
                    isPond
                      ? 'bg-[#171a21] border border-[#2d323e]'
                      : 'bg-[var(--bg-base)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {(['reasoning', 'quant', 'english'] as const).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setDemoPillar(p)}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                        demoPillar === p
                          ? isPond
                            ? 'bg-[#c6f432] text-[#0d0f12] font-bold'
                            : 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                          : isPond
                          ? 'text-zinc-300'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {HERO_DEMOS[p].label}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className={`p-3.5 rounded-2xl space-y-2.5 ${
                  isPond
                    ? 'bg-[#14171e] border border-[#272b36]'
                    : 'bg-[var(--bg-base)] border border-[var(--border-subtle)]'
                }`}
              >
                <div
                  className={`text-xs font-mono leading-relaxed ${
                    isPond ? 'text-zinc-100' : 'text-[var(--text-primary)]'
                  }`}
                >
                  {activeDemo.stem}
                </div>
                <div className="space-y-1.5">
                  {activeDemo.options.map((opt, idx) => {
                    const isAnswered = demoChoice !== undefined;
                    const isRight = idx === activeDemo.correctIndex;
                    const isPicked = demoChoice === idx;
                    let cls = isPond
                      ? 'bg-[#1b1f28] border-[#2d323e] text-zinc-200 hover:border-[#c6f432]/60 hover:text-white'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]';
                    if (isAnswered) {
                      if (isRight)
                        cls =
                          'bg-[#c6f432]/20 border-[#c6f432] text-[#d9f99d] font-bold';
                      else if (isPicked)
                        cls =
                          'bg-rose-500/20 border-rose-500 text-rose-200';
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() =>
                          setDemoAnswers((prev) => ({ ...prev, [demoPillar]: idx }))
                        }
                        className={`w-full text-left px-3 py-2 rounded-xl border text-[11px] font-mono flex items-center justify-between gap-2 cursor-pointer transition-colors ${cls}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isRight && <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />}
                        {isAnswered && isPicked && !isRight && (
                          <XCircle className="w-3.5 h-3.5 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>
                {demoChoice !== undefined && (
                  <div
                    className={`flex items-center justify-between gap-2 pt-1 text-[11px] ${
                      isPond ? 'text-zinc-300' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    <span>{activeDemo.explanation}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setDemoAnswers((prev) => {
                          const copy = { ...prev };
                          delete copy[demoPillar];
                          return copy;
                        })
                      }
                      className={`inline-flex items-center gap-1 text-[10px] font-mono shrink-0 cursor-pointer ${
                        isPond ? 'text-[#c6f432]' : 'text-[var(--accent)]'
                      }`}
                    >
                      <RotateCcw className="w-3 h-3" /> Reset
                    </button>
                  </div>
                )}
              </div>

              <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-2.5 text-[var(--text-primary)]">
                <SubjectConceptSVG svgKind={activeDemo.svgKind} title="Concept Blueprint" />
              </div>
            </div>
          </motion.section>

          {/* BUTTERFLY POND 4-COLUMN FRAMED ISOMETRIC PORTAL CARDS */}
          <motion.section
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            className="pt-8 border-t border-dashed border-[var(--border-strong)] space-y-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  num: '1.',
                  title: 'Reasoning',
                  sub: '14 Chapters · Syllogism & Seating',
                  accent: '#c9baec',
                  tab: 'reasoning' as const,
                },
                {
                  num: '2.',
                  title: 'Quantitative',
                  sub: '14 Chapters · Speed Math & DI',
                  accent: '#c6f432',
                  tab: 'quant' as const,
                },
                {
                  num: '3.',
                  title: 'English',
                  sub: '10 Chapters · RC & Para-Jumbles',
                  accent: '#f7c948',
                  tab: 'english' as const,
                },
                {
                  num: '4.',
                  title: 'Spoken & Lab',
                  sub: 'Tenses · Zero-Umm · 200 SVGs',
                  accent: '#f59ca9',
                  tab: 'spoken-english' as const,
                },
              ].map((card, i) => (
                <button
                  key={card.title}
                  type="button"
                  onClick={() => onEnterWorkbench(card.tab)}
                  className="group text-left p-5 bg-[var(--bg-card)] border border-[var(--border-subtle)] hover:border-[var(--accent)] transition-all card-interactive cursor-pointer flex flex-col justify-between gap-4 rounded-sm"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-editorial text-xl font-semibold text-[var(--text-primary)]">
                      {card.num} {card.title}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:translate-x-1 transition-transform" />
                  </div>
                  {/* Isometric Pond Blueprint Wireframe Mini SVG */}
                  <svg viewBox="0 0 180 76" className="w-full h-auto" aria-hidden="true">
                    <rect x="12" y="10" width="156" height="56" rx="2" fill="var(--bg-base)" stroke="var(--border-strong)" strokeDasharray="3 2" />
                    <polygon points="48,26 106,18 134,32 76,40" fill={card.accent} fillOpacity="0.9" stroke="#0d0f12" strokeWidth="1.2" />
                    <polygon points="48,44 106,36 134,50 76,58" fill="#ffffff" stroke="#0d0f12" strokeWidth="1.2" />
                    <circle cx="30" cy="38" r="7" fill="#0d0f12" />
                    <text x="30" y="41" textAnchor="middle" fill={card.accent} fontSize="8" fontFamily="monospace" fontWeight="bold">
                      {String.fromCharCode(65 + i)}
                    </text>
                  </svg>
                  <div className="text-[11px] font-mono text-[var(--text-muted)]">
                    {card.sub}
                  </div>
                </button>
              ))}
            </div>

            {/* POND INTERACTIVE A-D SYSTEM OVERVIEW */}
            <div className="p-5 sm:p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  System Overview
                </div>
                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                  Four layers built for rapid recall
                </h2>
                <div className="space-y-2 pt-1">
                  {(
                    [
                      { k: 'A', label: 'Visual Blueprints', desc: '200 topic-specific explainer SVGs + 10 interactive clickable drills.' },
                      { k: 'B', label: 'Relevance (29k MCQs)', desc: '250 unique-parameter questions per type filtered to your exam.' },
                      { k: 'C', label: 'Flexibility (Mock OS)', desc: 'Section-locked timers for CAT, CLAT, CUET, IBPS, SSC & CSAT.' },
                      { k: 'D', label: 'Spoken & Grammar', desc: 'US/UK/IN voice coaching, filler highlighter & 6-Tense visuals.' },
                    ] as const
                  ).map((row) => {
                    const active = pondLayer === row.k;
                    return (
                      <button
                        key={row.k}
                        type="button"
                        onClick={() => setPondLayer(row.k)}
                        className={`w-full text-left p-2.5 rounded-xl border flex items-center gap-3 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#c9baec]/35 border-[var(--accent)] text-[var(--text-primary)]'
                            : 'bg-[var(--bg-card)]/60 border-[var(--border-subtle)] text-[var(--text-secondary)]'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full text-xs font-mono font-bold flex items-center justify-center shrink-0 ${
                            active ? 'bg-[#0d0f12] text-[#c6f432]' : 'bg-[var(--bg-base)] border border-[var(--border-strong)]'
                          }`}
                        >
                          {row.k}
                        </span>
                        <div className="min-w-0">
                          <div className="text-xs font-bold">{row.label}</div>
                          <div className="text-[11px] text-[var(--text-muted)]">{row.desc}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-6 p-5 rounded-xl bg-[#0d0f12] text-[#f8fafc] border border-[#272b36] space-y-3">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>SYSTEM LAYER [{pondLayer}]</span>
                  <span className="px-2 py-0.5 bg-[#c6f432] text-[#0d0f12] font-bold rounded-sm">ACTIVE PREVIEW</span>
                </div>
                <svg viewBox="0 0 360 150" className="w-full h-auto" aria-label="Butterfly Pond Isometric Layer Preview">
                  <rect x="18" y="14" width="324" height="122" rx="8" fill="#141820" stroke="#2d3340" strokeDasharray="4 3" />
                  <polygon
                    points="80,62 180,34 280,62 180,90"
                    fill={pondLayer === 'A' ? '#c6f432' : pondLayer === 'B' ? '#c9baec' : pondLayer === 'C' ? '#f7c948' : '#f59ca9'}
                    stroke="#0d0f12"
                    strokeWidth="1.5"
                  />
                  <polygon points="80,88 180,60 280,88 180,116" fill="#232834" stroke="#475569" strokeWidth="1.2" />
                  <text x="180" y="66" textAnchor="middle" fill="#0d0f12" fontSize="11" fontFamily="monospace" fontWeight="bold">
                    {pondLayer === 'A' ? '200 EXPLAINER SVGS' : pondLayer === 'B' ? '29,000 UNIQUE MCQS' : pondLayer === 'C' ? '7 EXAM SIMULATOR' : 'SPOKEN & GRAMMAR LAB'}
                  </text>
                </svg>
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-zinc-300">Instant local response · 0ms latency</span>
                  <button
                    type="button"
                    onClick={() =>
                      onEnterWorkbench(
                        pondLayer === 'A'
                          ? 'cheatsheets'
                          : pondLayer === 'B'
                          ? 'reasoning'
                          : pondLayer === 'C'
                          ? 'mock-engine'
                          : 'spoken-english'
                      )
                    }
                    className="px-3 py-1.5 rounded-lg bg-[#c6f432] text-[#0d0f12] font-bold cursor-pointer btn-tactile"
                  >
                    Open Layer →
                  </button>
                </div>
              </div>
            </div>
          </motion.section>

          {/* LIVING EXAM TICKER */}
          <motion.div
            variants={staggerItemVariants}
            className="py-3 px-4 rounded-2xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] flex flex-wrap items-center justify-center sm:justify-between gap-3 text-[11px] font-mono text-[var(--text-muted)]"
          >
            <span className="text-[var(--accent)] font-bold uppercase tracking-wider">
              Supported Exams
            </span>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[var(--text-secondary)]">
              <span>CAT (+3/-1)</span>
              <span>·</span>
              <span>CLAT (+1/-0.25)</span>
              <span>·</span>
              <span>CUET (+5/-1)</span>
              <span>·</span>
              <span>IBPS / SBI (+1/-0.25)</span>
              <span>·</span>
              <span>SSC (+2/-0.5)</span>
              <span>·</span>
              <span>UPSC CSAT (+2.5/-0.83)</span>
              <span>·</span>
              <span>Judiciary</span>
            </div>
          </motion.div>

          {/* 3 CORE PILLARS */}
          <motion.section
            id="pillars"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="space-y-5"
          >
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase text-[var(--accent)]">
                  Core Curriculum
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                  Three Pillars. Complete Exam Coverage.
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onEnterWorkbench('overview')}
                className="text-xs font-mono font-bold text-[var(--accent)] hover:underline cursor-pointer"
              >
                Open Full Dashboard →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  tab: 'reasoning' as const,
                  badge: 'R · 14 Chapters · 11,000 MCQs',
                  title: 'Reasoning (R)',
                  desc: 'Syllogisms, Seating, Blood Relations, Coding, Clocks, Cubes & Critical Reasoning.',
                  icon: <Brain className="w-5 h-5" />,
                },
                {
                  tab: 'quant' as const,
                  badge: 'Q · 14 Chapters · 10,500 MCQs',
                  title: 'Quantitative (Q)',
                  desc: 'Percentages, Profit & Loss, Time & Work, TSD, Algebra, Geometry, Mensuration & DI.',
                  icon: <Calculator className="w-5 h-5" />,
                },
                {
                  tab: 'english' as const,
                  badge: 'E · 10 Chapters · 7,500 MCQs',
                  title: 'English (E)',
                  desc: 'Reading Comprehension, Para Jumbles, Cloze Test, SVA, Modifiers, Idioms & Roots.',
                  icon: <BookOpen className="w-5 h-5" />,
                },
              ].map((pil) => (
                <EditorialHoverCard
                  key={pil.tab}
                  onClick={() => onEnterWorkbench(pil.tab)}
                  className="p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="w-11 h-11 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)]">
                        {pil.icon}
                      </div>
                      <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                        {pil.badge}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[var(--text-primary)] mt-4">
                      {pil.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] mt-1.5 leading-relaxed">
                      {pil.desc}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] mt-5">
                    <span>Explore {pil.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </EditorialHoverCard>
              ))}
            </div>
          </motion.section>

          {/* 7 TARGET EXAMS */}
          <motion.section
            id="exams"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="space-y-4"
          >
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)] flex items-center gap-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Pick Your Target Exam</span>
              </div>
              <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                Calibrated Marking Schemes &amp; Section Orders
              </h2>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {EXAM_PROFILES.filter((p) => p.id !== 'all').map((p) => {
                const isSelected = examTrack === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectExamAndEnter(p.id as ExamTrackId)}
                    className={`p-4 rounded-2xl border text-left transition-all card-interactive cursor-pointer ${
                      isSelected
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : 'bg-[var(--bg-surface)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-sm font-extrabold">{p.shortName}</div>
                    <div className="text-[11px] font-mono opacity-80 mt-1">
                      +{p.positiveMark} / -{p.negativeMark} · {p.durationMinutes}m · {p.totalQuestions} Qs
                    </div>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => selectExamAndEnter('all')}
                className="p-4 rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--bg-base)] text-left transition-all card-interactive cursor-pointer"
              >
                <div className="text-sm font-extrabold text-[var(--accent)]">All Exams Mode</div>
                <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1">
                  Unified 38-Chapter Bank
                </div>
              </button>
            </div>
          </motion.section>

          {/* 6 PRACTICE STUDIO MODULES */}
          <motion.section
            id="studio"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="space-y-5"
          >
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)]">
                Built-In Training Studio
              </div>
              <h2 className="text-2xl font-black tracking-tight text-[var(--text-primary)]">
                Everything Needed From Concept to Exam Day
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {modules.map((m) => (
                <button
                  key={m.tab}
                  type="button"
                  onClick={() => onEnterWorkbench(m.tab)}
                  className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] surface-specular text-left flex flex-col justify-between gap-4 card-interactive cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="w-9 h-9 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center">
                        {m.icon}
                      </div>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                        {m.badge}
                      </span>
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-[var(--text-primary)]">{m.title}</h3>
                      <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {m.desc}
                      </p>
                    </div>
                  </div>
                  <div className="text-[11px] font-mono font-bold text-[var(--accent)] flex items-center gap-1">
                    <span>Open {m.title}</span>
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              ))}
            </div>
          </motion.section>

          {/* PLATFORM HIGHLIGHTS STRIP */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4"
          >
            {[
              {
                label: 'Zero Repetition',
                title: 'Audited 29,000 Unique Bank',
                body: 'Every chapter generates 250 unique-parameter items per Question Type across Easy, Moderate & Hard.',
              },
              {
                label: 'Visual Learning',
                title: '15+ Parametric SVG Engines',
                body: 'Live Syllogism Venns, Clock dials, Geometry diagrams, Bar charts & Seating grids rendered per question.',
              },
              {
                label: 'Adaptive Craft',
                title: '12 Themes · 6 Editorial Fonts',
                body: 'Monochrome dark & archival light palettes, local Progress Vault backups & built-in Exam Calculator.',
              },
            ].map((item) => (
              <div
                key={item.label}
                className="p-5 rounded-3xl bg-[var(--bg-surface)]/80 border border-[var(--border-subtle)] surface-specular space-y-1.5"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--accent)] font-bold">
                  {item.label}
                </div>
                <div className="text-sm font-bold text-[var(--text-primary)]">{item.title}</div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{item.body}</p>
              </div>
            ))}
          </motion.section>

          {/* FINAL CTA BANNER */}
          <motion.section
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="p-7 sm:p-10 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] bg-editorial-grid border-gradient-hairline flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
                Ready to start practicing?
              </h2>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Jump straight into the 38-chapter workbench, launch a section-locked mock, or run a 60-second speed drill.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onEnterWorkbench('overview')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold shadow-md btn-tactile cursor-pointer shrink-0"
            >
              <span>Launch Workbench</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.section>
        </motion.div>
      </main>

      <footer className="border-t border-[var(--border-subtle)] py-6 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)]">
          <span>PRELIMS (RQE) · 29,000 Unique MCQs · 38 Chapters</span>
          <span className="flex flex-wrap items-center gap-2">
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">Ctrl K</kbd>
            <span>Search</span>
            <span>·</span>
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">← / →</kbd>
            <span>Navigate</span>
            <span>·</span>
            <kbd className="px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-subtle)]">1–4</kbd>
            <span>Arcade</span>
          </span>
        </div>
      </footer>
    </div>
  );
};
