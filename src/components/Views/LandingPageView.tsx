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
  Award,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { EXAM_PROFILES } from '../../data/examProfiles';
import { ThemeSelector } from '../Layout/ThemeSelector';
import { SubjectConceptSVG } from '../VectorDiagrams/SubjectConceptSVG';
import { EditorialHoverCard } from '../Common/EditorialMotionCards';
import { staggerContainerVariants, staggerItemVariants } from '../../lib/motionTokens';
import type { ActiveViewTab, ExamTrackId } from '../../types/rqe';

interface LandingPageViewProps {
  onEnterWorkbench: (tab?: ActiveViewTab) => void;
}

export const LandingPageView: React.FC<LandingPageViewProps> = ({ onEnterWorkbench }) => {
  const { examTrack, setExamTrack } = useTheme();
  const [previewKind, setPreviewKind] = useState<'syl-type-4' | 'quant-geo' | 'english-pj'>('syl-type-4');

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
      {/* Top Floating Landing Navbar */}
      <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b border-[var(--border-subtle)] glass-header flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] font-mono font-black text-xs flex items-center justify-center shrink-0 shadow-sm">
            RQE
          </div>
          <div className="min-w-0">
            <div className="text-sm font-black tracking-tight text-[var(--text-primary)] truncate">
              PRELIMS (RQE)
            </div>
            <div className="text-[10px] font-mono text-[var(--text-muted)] hidden sm:block">
              Reasoning · Quantitative · English
            </div>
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
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>29,000 Unique MCQs · 38 Chapters · Parametric SVGs</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.4rem] font-black tracking-tight leading-[1.08] text-[var(--text-primary)]">
                Master Reasoning, Quant &amp; English — Under One Roof.
              </h1>

              <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
                An engineering-grade aptitude workbench built for{' '}
                <strong className="text-[var(--text-primary)]">
                  CAT, CLAT, CUET, IBPS/SBI, SSC, UPSC CSAT &amp; Judiciary
                </strong>
                . Every chapter ships with visual SVG blueprints, worked examples, and 250 unique-parameter MCQs per type.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onEnterWorkbench('overview')}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[var(--accent)] text-[var(--accent-contrast)] text-sm font-bold shadow-md btn-tactile cursor-pointer"
                >
                  <span>Enter Workbench</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onEnterWorkbench('mock-engine')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-sm font-mono font-semibold text-[var(--text-primary)] btn-tactile cursor-pointer"
                >
                  <Timer className="w-4 h-4 text-[var(--accent)]" />
                  <span>Try Section-Locked Mock</span>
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

            {/* Interactive Blueprint Preview Card */}
            <div className="lg:col-span-5 p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                  Live Visual Blueprint Preview
                </span>
                <div className="inline-flex p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[10px] font-mono">
                  {(
                    [
                      { id: 'syl-type-4', label: 'Reasoning' },
                      { id: 'quant-geo', label: 'Quant' },
                      { id: 'english-pj', label: 'English' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setPreviewKind(item.id)}
                      className={`px-2.5 py-1 rounded-lg cursor-pointer transition-colors ${
                        previewKind === item.id
                          ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] p-3">
                <SubjectConceptSVG svgKind={previewKind} title="Concept Blueprint" />
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)] pt-1">
                <span className="inline-flex items-center gap-1.5 text-[var(--success-text)]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>0 duplicate prompts audited</span>
                </span>
                <span>Easy · Moderate · Hard</span>
              </div>
            </div>
          </motion.section>

          {/* 3 CORE PILLARS */}
          <motion.section id="pillars" variants={staggerItemVariants} className="space-y-5">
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
          <motion.section id="exams" variants={staggerItemVariants} className="space-y-4">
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
          <motion.section id="studio" variants={staggerItemVariants} className="space-y-5">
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

          {/* FINAL CTA BANNER */}
          <motion.section
            variants={staggerItemVariants}
            className="p-7 sm:p-10 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-strong)] bg-editorial-grid surface-specular flex flex-col md:flex-row md:items-center justify-between gap-6"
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

      <footer className="border-t border-[var(--border-subtle)] py-6 px-4 sm:px-8 text-center text-xs font-mono text-[var(--text-muted)]">
        PRELIMS (RQE) · 29,000 Unique MCQs across Reasoning, Quantitative Aptitude &amp; English
      </footer>
    </div>
  );
};
