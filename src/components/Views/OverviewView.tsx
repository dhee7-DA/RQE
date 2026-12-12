import React from 'react';
import { motion } from 'motion/react';
import {
  Brain,
  Calculator,
  BookOpen,
  Timer,
  ArrowRight,
  Zap,
  Sparkles,
  Columns2,
  Layers,
  ShieldAlert,
  FileSpreadsheet,
  CalendarCheck,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getExamProfile } from '../../data/examProfiles';
import { getStudyActivitySnapshot } from '../../services/studyActivityService';
import { getMockHistory, getReadinessIndex } from '../../services/readinessService';
import { getDailyCompletion, type DailyCompletionRecord } from '../../services/dailyChallengeService';
import { DailyChallengeModal } from '../Common/DailyChallengeModal';
import {
  EditorialHoverCard,
  UpNextHeroQueue,
  type UpNextQueueItem,
} from '../Common/EditorialMotionCards';
import { AnimatedCounter, ReadinessRing } from '../Common/AnimatedTelemetry';
import { ActivitySparkline } from '../Common/ActivitySparkline';
import { CompetencyRadarSVG } from '../Common/CompetencyRadarSVG';
import { StudyHeatmapCard } from '../Common/StudyHeatmapCard';
import { PillarMasteryCard } from '../Common/PillarMasteryCard';
import { DailyFormulaCard } from '../Common/DailyFormulaCard';
import { DailySpeakingWorkoutCard } from '../Common/DailySpeakingWorkoutCard';
import { ExamCountdownPill } from '../Common/ExamCountdownPill';
import { getMistakes } from '../../services/mistakeVaultService';
import { getChapterStatsMap } from '../../services/chapterProgressService';
import { TiltCard } from '../MotionBrew/tilt-card';
import { GradientText } from '../MotionBrew/gradient-text';
import { MagneticButton } from '../MotionBrew/magnetic-button';
import { BlurAccordion } from '../MotionBrew/blur-accordion';
import { GravityTagPile } from '../MotionBrew/gravity-tag-pile';
import { staggerContainerVariants, staggerItemVariants } from '../../lib/motionTokens';

export const OverviewView: React.FC = () => {
  const { examTrack, setActiveTab, bookmarkedTopics, toggleBookmark } = useTheme();
  const profile = getExamProfile(examTrack);
  const snapshot = getStudyActivitySnapshot();
  const readiness = getReadinessIndex();
  const mockHistory = getMockHistory();
  const mistakes = getMistakes();
  const chapterStats = getChapterStatsMap();
  const [dailyOpen, setDailyOpen] = React.useState(false);
  const [dailyDone, setDailyDone] = React.useState<DailyCompletionRecord | null>(() =>
    getDailyCompletion()
  );

  // Find lowest-accuracy chapter (min 3 attempts) for Smart Weak-Area targeting
  const weakestChapterEntry = React.useMemo(() => {
    let worst: { id: string; acc: number; solved: number } | null = null;
    for (const [id, st] of Object.entries(chapterStats)) {
      if (st.solved >= 3) {
        const acc = Math.round((st.correct / st.solved) * 100);
        if (acc < 80 && (!worst || acc < worst.acc)) {
          worst = { id, acc, solved: st.solved };
        }
      }
    }
    return worst;
  }, [chapterStats]);

  // Build weak-area recommendation from Mistake Vault if user has recorded mistakes
  const topWeakMistake = mistakes[0];
  const weakQueueItem: UpNextQueueItem[] = topWeakMistake
    ? [
        {
          id: `weak-${topWeakMistake.chapterTitle}`,
          tag: 'Weak Topic Focus',
          subtitle: `${topWeakMistake.pillar.toUpperCase()} · ${mistakes.length} logged mistakes`,
          title: `Revise ${topWeakMistake.chapterTitle} in Mistake Vault`,
          ctaLabel: 'Fix Mistakes',
          onStart: () => setActiveTab('mistake-vault'),
        },
      ]
    : [];

  const accuracy =
    snapshot.totalSolved > 0
      ? Math.round((snapshot.totalCorrect / snapshot.totalSolved) * 100)
      : 0;

  const queueItems: UpNextQueueItem[] = [
    ...weakQueueItem,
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
    ...(weakestChapterEntry
      ? [
          {
            id: `weak-ch-${weakestChapterEntry.id}`,
            tag: 'Smart Accuracy Boost',
            subtitle: `${weakestChapterEntry.acc}% accuracy across ${weakestChapterEntry.solved} Qs`,
            title: `Practice Weak Chapter: ${weakestChapterEntry.id.replace(/-/g, ' ')}`,
            ctaLabel: 'Practice Now',
            onStart: () => setActiveTab('quant'),
          },
        ]
      : []),
    {
      id: 'rqe-visual-svg-lab',
      tag: 'Visual SVG Lab',
      subtitle: '10 Interactive Clickable Diagrams',
      title: 'Click Venn, Compass, Clock, Tenses & Fractions',
      ctaLabel: 'Open SVG Lab',
      onStart: () => setActiveTab('speed-arcade'),
    },
  ];

  const pillars = [
    {
      id: 'reasoning' as const,
      tag: 'R · 14 Chapters · 11k MCQs',
      title: 'Reasoning Workbench',
      desc: 'Syllogisms, seating arrangements, blood relations, coding, clocks & critical reasoning.',
      cta: 'Enter Reasoning',
      icon: <Brain className="w-5 h-5" />,
    },
    {
      id: 'quant' as const,
      tag: 'Q · 14 Chapters · 10.5k MCQs',
      title: 'Quantitative Aptitude',
      desc: 'Arithmetic, algebra, geometry, mensuration, number system, modern math & DI charts.',
      cta: 'Enter Quant',
      icon: <Calculator className="w-5 h-5" />,
    },
    {
      id: 'english' as const,
      tag: 'E · 10 Chapters · 7.5k MCQs',
      title: 'English & Verbal Ability',
      desc: 'Reading comprehension, para jumbles, cloze tests, grammar rules & vocab roots.',
      cta: 'Enter English',
      icon: <BookOpen className="w-5 h-5" />,
    },
  ];

  const studioTools = [
    {
      id: 'passages-sets' as const,
      label: 'Passages & DI',
      sub: 'Split-Screen Lab',
      icon: <Columns2 className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      id: 'cheatsheets' as const,
      label: 'Cheatsheets',
      sub: 'Search & PDF Export',
      icon: <FileSpreadsheet className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      id: 'flashcards' as const,
      label: '5-Box SRS',
      sub: 'Leitner Due Queue',
      icon: <Layers className="w-4 h-4 text-[var(--accent)]" />,
    },
    {
      id: 'mistake-vault' as const,
      label: 'Mistake Vault',
      sub: 'Re-Practice & Notes',
      icon: <ShieldAlert className="w-4 h-4 text-[var(--accent)]" />,
    },
  ];

  return (
    <motion.div
      variants={staggerContainerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-5"
    >
      {/* Row 1: 12-Col Bento Hero + Telemetry Card */}
      <motion.section
        variants={staggerItemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
      >
        {/* Main Editorial Hero Card */}
        <div className="lg:col-span-8 p-6 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[11px] font-mono text-[var(--accent)]">
                <Sparkles className="w-3 h-3" />
                <span>{profile.name}</span>
              </div>
              <ExamCountdownPill />
            </div>
            <GradientText
              text="Prelims (RQE) Workbench"
              as="h1"
              colors={['var(--text-primary)', 'var(--accent)', 'var(--emerald)']}
              className="text-2xl sm:text-3xl font-black tracking-tight"
            />
            <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed max-w-2xl">
              {profile.description} Marking:{' '}
              <span className="font-mono font-bold text-[var(--text-primary)]">
                +{profile.positiveMark} / -{profile.negativeMark}
              </span>{' '}
              · {profile.durationMinutes} min · {profile.totalQuestions} Qs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            <MagneticButton
              size="sm"
              strength={0.22}
              onClick={() => setActiveTab('mock-engine')}
              className="h-9 px-4 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold shadow-sm cursor-pointer"
            >
              <Timer className="w-4 h-4" />
              <span>Launch {profile.shortName} Mock</span>
            </MagneticButton>
            <button
              type="button"
              onClick={() => setActiveTab('speed-arcade')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] btn-tactile cursor-pointer"
            >
              <Zap className="w-4 h-4 text-[var(--accent)]" />
              <span>60s Speed Sprint</span>
            </button>
            <button
              type="button"
              onClick={() => setDailyOpen(true)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-mono font-semibold btn-tactile cursor-pointer ${
                dailyDone
                  ? 'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)]'
                  : 'bg-[var(--badge-bg)] border-[var(--badge-border)] text-[var(--accent)]'
              }`}
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{dailyDone ? `Daily 10 ✓ (${dailyDone.score}/${dailyDone.total})` : 'Daily 10 Challenge'}</span>
            </button>
          </div>
        </div>

        {/* Right Telemetry Bento Card */}
        <div className="lg:col-span-4 p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between gap-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
                Session Snapshot
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-mono font-bold text-[var(--accent)]">
                  Readiness Index
                </span>
                <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)]">
                  {accuracy > 0 ? `${accuracy}% acc` : 'Ready'}
                </span>
              </div>
            </div>
            <ReadinessRing percent={readiness} size={56} />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Solved</div>
              <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                <AnimatedCounter value={snapshot.totalSolved} />
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Accuracy</div>
              <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                <AnimatedCounter value={accuracy} suffix="%" />
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">Streak</div>
              <div className="text-lg font-black font-mono text-[var(--text-primary)] tabular-nums mt-0.5">
                <AnimatedCounter value={snapshot.streakDays} suffix="d" />
              </div>
            </div>
            <div className="p-3 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)]">
              <div className="text-[10px] font-mono uppercase text-[var(--text-muted)]">XP</div>
              <div className="text-lg font-black font-mono text-[var(--accent)] tabular-nums mt-0.5">
                <AnimatedCounter value={snapshot.xp} />
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Row 2: 3 Core RQE Pillars */}
      <motion.section variants={staggerItemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {pillars.map((pil) => (
          <TiltCard
            key={pil.id}
            maxTilt={6}
            hoverScale={1.015}
            glareOpacity={0.14}
            className="rounded-3xl bg-transparent border-0 shadow-none p-0 h-full"
          >
            <EditorialHoverCard
              onClick={() => setActiveTab(pil.id)}
              className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between h-full"
            >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-2xl bg-[var(--accent)]/12 border border-[var(--accent)]/25 flex items-center justify-center text-[var(--accent)] shrink-0">
                  {pil.icon}
                </div>
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                  {pil.tag}
                </span>
              </div>
              <h2 className="text-base font-bold text-[var(--text-primary)] mt-4">
                {pil.title}
              </h2>
              <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                {pil.desc}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[var(--accent)] mt-4">
              <span>{pil.cta}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </div>
            </EditorialHoverCard>
          </TiltCard>
        ))}
      </motion.section>

      {/* Row 3: Up Next Queue + Revision Studio Grid Side-by-Side */}
      <motion.section
        variants={staggerItemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
      >
        <div className="lg:col-span-7">
          <UpNextHeroQueue items={queueItems} />
        </div>

        <div className="lg:col-span-5 p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[var(--text-muted)]">
              Revision &amp; Practice Studio
            </span>
            <span className="text-[10px] font-mono text-[var(--accent)]">4 Tools</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 flex-1">
            {studioTools.map((tool) => (
              <button
                key={tool.id}
                type="button"
                onClick={() => setActiveTab(tool.id)}
                className="p-3.5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-left flex flex-col justify-between gap-2.5 transition-all card-interactive cursor-pointer"
              >
                <div className="w-8 h-8 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex items-center justify-center">
                  {tool.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--text-primary)] truncate">
                    {tool.label}
                  </div>
                  <div className="text-[10px] font-mono text-[var(--text-muted)] truncate">
                    {tool.sub}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </motion.section>
      {/* Row 4: Mock Accuracy Sparkline + Competency Radar */}
      <motion.section
        variants={staggerItemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
      >
        <div className="lg:col-span-7">
          <ActivitySparkline history={mockHistory} onStartMock={() => setActiveTab('mock-engine')} />
        </div>
        <div className="lg:col-span-5">
          {(() => {
            const base = accuracy;
            const rErr = mistakes.filter((m) => m.pillar === 'reasoning').length;
            const qErr = mistakes.filter((m) => m.pillar === 'quant').length;
            const eErr = mistakes.filter((m) => m.pillar === 'english').length;
            const adj = (err: number) => (snapshot.totalSolved === 0 ? 0 : Math.max(20, Math.min(100, base - err * 2)));
            return (
              <CompetencyRadarSVG
                reasoningPct={adj(rErr)}
                quantPct={adj(qErr)}
                englishPct={adj(eErr)}
              />
            );
          })()}
        </div>
      </motion.section>
      {/* Row 5: 8-Week Study Consistency Heatmap + Pillar Mastery Matrix */}
      <motion.section
        variants={staggerItemVariants}
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch"
      >
        <div className="lg:col-span-7">
          <StudyHeatmapCard />
        </div>
        <div className="lg:col-span-5">
          <PillarMasteryCard />
        </div>
      </motion.section>

      {/* Row 6: Quick Formula & Rule Spotlight */}
      <motion.section variants={staggerItemVariants}>
        <DailyFormulaCard />
      </motion.section>

      {/* Row 7: Daily 5-Minute Spoken & Grammar Routine */}
      <motion.section variants={staggerItemVariants}>
        <DailySpeakingWorkoutCard />
      </motion.section>

      {/* Row 8: Quick Mastery Playbook (Motion Brew BlurAccordion) */}
      <motion.section variants={staggerItemVariants}>
        <BlurAccordion
          className="w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2.5"
          defaultOpen={[]}
          items={[
            {
              id: 'daily-loop',
              title: 'Recommended 30-Minute Daily Mastery Loop',
              content:
                '1) Complete Today’s 5-Min English Workout above → 2) Solve 15 questions in your weakest chapter → 3) Clear 5 items in Mistake Vault → 4) Run one 60s Speed Arcade sprint or Interactive SVG drill.',
            },
            {
              id: 'svg-learning',
              title: 'How to Use the 200+ Explainer & Interactive SVGs',
              content:
                'Every chapter includes 3–5 topic-specific visual diagrams right inside the chapter view, plus 10 clickable SVG drills in Speed Arcade and Grammar Lab to lock formulas and grammar rules visually.',
            },
            {
              id: 'spoken-fluency',
              title: 'Zero-Umm Spoken English & Grammar Routine',
              content:
                'Switch between US / UK / IN accents in Spoken English, use the Shadow Lab mic to spot highlighted filler words (um, uh, like, basically), and drill Tenses & Modals in Grammar Lab.',
            },
          ]}
        />
      </motion.section>

      {/* Row 9: Interactive 2D Physics Topic Pile (Motion Brew GravityTagPile) */}
      <motion.section variants={staggerItemVariants}>
        <GravityTagPile
          title="Interactive Topic Explorer"
          description="Drag, toss, or click any topic pill to jump straight into practice."
          showReset
          className="w-full h-72 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-primary)]"
          titleClassName="text-[var(--text-primary)]"
          descriptionClassName="text-[var(--text-muted)]"
          tags={[
            'Syllogisms',
            'Seating Puzzles',
            'Profit & Loss',
            'Time & Work',
            'Percentages',
            'Data Interpretation',
            'Para-Jumbles',
            'Zero-Umm Fluency',
            'Tenses & Modals',
            '200 Explainer SVGs',
            'Interactive SVGs',
            '60s Speed Sprint',
          ]}
          onTagClick={(tag) => {
            const label = typeof tag === 'string' ? tag : tag.label;
            if (label === 'Syllogisms' || label === 'Seating Puzzles') setActiveTab('reasoning');
            else if (
              label === 'Profit & Loss' ||
              label === 'Time & Work' ||
              label === 'Percentages' ||
              label === 'Data Interpretation'
            )
              setActiveTab('quant');
            else if (label === 'Para-Jumbles') setActiveTab('english');
            else if (label === 'Zero-Umm Fluency') setActiveTab('spoken-english');
            else if (label === 'Tenses & Modals') setActiveTab('grammar-lab');
            else if (label === '200 Explainer SVGs') setActiveTab('cheatsheets');
            else setActiveTab('speed-arcade');
          }}
        />
      </motion.section>

      <DailyChallengeModal
        open={dailyOpen}
        onClose={() => setDailyOpen(false)}
        onCompleted={(rec) => setDailyDone(rec)}
      />
    </motion.div>
  );
};
