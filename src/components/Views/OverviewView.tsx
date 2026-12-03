import React from 'react';
import { motion } from 'motion/react';
import { Brain, Calculator, BookOpen, Timer, ArrowRight, Target, Sparkles, Columns2, Layers, ShieldAlert, FileSpreadsheet } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getExamProfile } from '../../data/examProfiles';
import { getStudyActivitySnapshot } from '../../services/studyActivityService';
import { getReadinessIndex } from '../../services/readinessService';
import {
  EditorialHoverCard,
  StudyTelemetryCard,
  StreakMatrixCard,
  UpNextHeroQueue,
  type UpNextQueueItem,
} from '../Common/EditorialMotionCards';
import { staggerContainerVariants, staggerItemVariants } from '../../lib/motionTokens';

export const OverviewView: React.FC = () => {
  const { examTrack, setActiveTab, bookmarkedTopics, toggleBookmark } = useTheme();
  const profile = getExamProfile(examTrack);
  const snapshot = getStudyActivitySnapshot();
  const readiness = getReadinessIndex();

  const accuracy =
    snapshot.totalSolved > 0
      ? Math.round((snapshot.totalCorrect / snapshot.totalSolved) * 100)
      : 0;

  const queueItems: UpNextQueueItem[] = [
    {
      id: 'rqe-reasoning-starter',
      tag: 'Reasoning (R)',
      subtitle: `${profile.shortName} · Syllogisms & Seating`,
      title: 'Analytical & Critical Reasoning Drill Set',
      ctaLabel: 'Open Reasoning',
      onStart: () => setActiveTab('reasoning'),
      onBookmark: () => toggleBookmark('rqe-reasoning-starter'),
      isBookmarked: bookmarkedTopics.includes('rqe-reasoning-starter'),
    },
    {
      id: 'rqe-quant-starter',
      tag: 'Quantitative (Q)',
      subtitle: `${profile.shortName} · Arithmetic & DI`,
      title: 'Percentages, Ratio & Speed Math Foundations',
      ctaLabel: 'Open Quant',
      onStart: () => setActiveTab('quant'),
    },
    {
      id: 'rqe-english-starter',
      tag: 'English (E)',
      subtitle: `${profile.shortName} · RC & Para Jumbles`,
      title: 'Reading Comprehension Inference & Verbal Lab',
      ctaLabel: 'Open English',
      onStart: () => setActiveTab('english'),
    },
  ];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Editorial Hero Banner */}
      <motion.section
        variants={staggerItemVariants}
        className="relative p-5 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular overflow-hidden"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
              <Sparkles className="w-3 h-3" />
              <span>{profile.name}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
              Prelims (RQE) Workbench
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
              {profile.description} Marking scheme:{' '}
              <span className="font-mono font-bold text-[var(--text-primary)]">
                +{profile.positiveMark} / -{profile.negativeMark}
              </span>{' '}
              · {profile.durationMinutes} min · {profile.totalQuestions} Qs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab('mock-engine')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold shadow-sm btn-tactile cursor-pointer"
            >
              <Timer className="w-4 h-4" />
              <span>Launch {profile.shortName} Mock</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('speed-arcade')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] btn-tactile cursor-pointer"
            >
              <Target className="w-4 h-4 text-[var(--accent)]" />
              <span>Speed Drill</span>
            </button>
          </div>
        </div>

        {/* Clean Inline Zero-State Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-[var(--border-subtle)]">
          <div>
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Solved</div>
            <div className="text-xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {snapshot.totalSolved}
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Accuracy</div>
            <div className="text-xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {accuracy}%
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Streak</div>
            <div className="text-xl font-black font-mono text-[var(--text-primary)] tabular-nums">
              {snapshot.streakDays} days
            </div>
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Readiness</div>
            <div className="text-xl font-black font-mono text-[var(--accent)] tabular-nums">
              {readiness}%
            </div>
          </div>
        </div>
      </motion.section>

      {/* 3 Core RQE Pillars */}
      <motion.section variants={staggerItemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <EditorialHoverCard
          onClick={() => setActiveTab('reasoning')}
          className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)]">
              <Brain className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
              R · LR &amp; AR
            </span>
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)] mt-4">
            Reasoning Workbench
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            Seating arrangements, syllogisms, blood relations, coding, and CAT/CLAT critical reasoning.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] mt-4">
            <span>Enter Reasoning</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </EditorialHoverCard>

        <EditorialHoverCard
          onClick={() => setActiveTab('quant')}
          className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)]">
              <Calculator className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
              Q · QA &amp; DI
            </span>
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)] mt-4">
            Quantitative Aptitude
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            Arithmetic, algebra, geometry, number system, modern math, and data interpretation sets.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] mt-4">
            <span>Enter Quant</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </EditorialHoverCard>

        <EditorialHoverCard
          onClick={() => setActiveTab('english')}
          className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)]">
              <BookOpen className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
              E · RC &amp; VA
            </span>
          </div>
          <h2 className="text-base font-bold text-[var(--text-primary)] mt-4">
            English &amp; Verbal Ability
          </h2>
          <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
            Reading comprehension passages, para jumbles, cloze tests, grammar rules, and vocab roots.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] mt-4">
            <span>Enter English</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </EditorialHoverCard>
      </motion.section>

      {/* Quick-Access Tools Strip */}
      <motion.section variants={staggerItemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {[
          { id: 'passages-sets' as const, label: 'Passages & DI Sets', sub: '7 Split-Screen Sets', icon: <Columns2 className="w-4 h-4 text-[var(--accent)]" /> },
          { id: 'cheatsheets' as const, label: 'Master Cheatsheets', sub: 'Formulas & Grammar', icon: <FileSpreadsheet className="w-4 h-4 text-[var(--accent)]" /> },
          { id: 'flashcards' as const, label: '5-Box SRS', sub: '30 High-Yield Cards', icon: <Layers className="w-4 h-4 text-[var(--accent)]" /> },
          { id: 'mistake-vault' as const, label: 'Mistake Vault', sub: 'Auto Error Capture', icon: <ShieldAlert className="w-4 h-4 text-[var(--accent)]" /> },
        ].map((tool) => (
          <button
            key={tool.id}
            type="button"
            onClick={() => setActiveTab(tool.id)}
            className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left flex items-center gap-3 transition-all btn-tactile cursor-pointer"
          >
            <div className="w-9 h-9 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center shrink-0">
              {tool.icon}
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[var(--text-primary)] truncate">{tool.label}</div>
              <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">{tool.sub}</div>
            </div>
          </button>
        ))}
      </motion.section>

      {/* Telemetry, Streak Matrix & Up Next Queue */}
      <motion.section variants={staggerItemVariants} className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-5">
          <StudyTelemetryCard snapshot={snapshot} />
        </div>
        <div className="lg:col-span-3">
          <StreakMatrixCard snapshot={snapshot} />
        </div>
        <div className="lg:col-span-4">
          <UpNextHeroQueue items={queueItems} />
        </div>
      </motion.section>
    </motion.div>
  );
};
