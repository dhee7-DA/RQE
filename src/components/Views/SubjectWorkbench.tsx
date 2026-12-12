import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  ArrowDown,
  Bookmark,
  BookOpen,
  Brain,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lightbulb,
  Search,
  Sparkles,
  AlertTriangle,
  XCircle,
  RotateCcw,
  Copy,
  Flag,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { ChapterMeta, ChapterPack, CurriculumMCQ } from '../../types/curriculum';
import { SlidingSegmentedControl, EditorialHoverCard } from '../Common/EditorialMotionCards';
import { SubjectConceptSVG } from '../VectorDiagrams/SubjectConceptSVG';
import { TopicExplainerDeck } from '../VectorDiagrams/ExplainerSvgRenderer';
import { GradientText } from '../MotionBrew/gradient-text';
import { BlurText } from '../MotionBrew/blur-text';
import { BlurAccordion } from '../MotionBrew/blur-accordion';
import { ScrollProgressBar } from '../Common/ScrollProgressBar';
import { SkeletonCard } from '../Common/SkeletonCard';
import { recordStudySession } from '../../services/studyActivityService';
import { recordMistake } from '../../services/mistakeVaultService';
import { getFlaggedIds, toggleFlaggedId } from '../../services/flaggedQuestionsService';
import { showToast } from '../../services/toastService';
import { triggerCelebration } from '../../services/celebrationService';
import { getSimpleGuide } from '../../data/simpleExplanations';
import { getChapterOverview } from '../../data/chapterOverviews';
import { getChapterDeepDive } from '../../data/chapterDeepDives';
import {
  getAnswerMap,
  getChapterStatsMap,
  recordChapterAnswer,
  removeChapterAnswers,
} from '../../services/chapterProgressService';
import { drawerRevealVariants, EDITORIAL_SPRING } from '../../lib/motionTokens';

interface SubjectWorkbenchProps {
  pillarLabel: string;
  heading: string;
  chapters: ChapterMeta[];
  categoryOptions: { id: string; label: string }[];
}

export const SubjectWorkbench: React.FC<SubjectWorkbenchProps> = ({
  pillarLabel,
  heading,
  chapters,
  categoryOptions,
}) => {
  const { examTrack, bookmarkedTopics, toggleBookmark, pendingChapterId, setPendingChapterId } = useTheme();
  const [selectedChapterId, setSelectedChapterId] = useState<string | null>(null);
  const [expandedChapters, setExpandedChapters] = useState<Record<string, boolean>>(() =>
    chapters[0] ? { [chapters[0].id]: true } : {}
  );
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [topicQuery, setTopicQuery] = useState<string>('');
  const [savedOnly, setSavedOnly] = useState(false);
  const [viewMode, setViewMode] = useState<'list' | 'path'>('list');

  const [activeTypeId, setActiveTypeId] = useState<string>('');
  const [packs, setPacks] = useState<Record<string, ChapterPack>>({});
  const [loadingPack, setLoadingPack] = useState<boolean>(false);
  const [packError, setPackError] = useState<string | null>(null);

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | 'Easy' | 'Moderate' | 'Hard'>('All');
  const [flaggedIds, setFlaggedIds] = useState<string[]>(() => getFlaggedIds());
  const [flaggedOnly, setFlaggedOnly] = useState<boolean>(false);
  const [batchIdx, setBatchIdx] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>(() => getAnswerMap());
  const [chapterStats, setChapterStats] = useState<Record<string, { solved: number; correct: number }>>(
    () => getChapterStatsMap()
  );
  const practiceRef = useRef<HTMLDivElement>(null);

  const filteredChapters = useMemo(() => {
    const q = topicQuery.trim().toLowerCase();
    return chapters.filter((ch) => {
      const matchesExam = examTrack === 'all' || ch.exams.includes(examTrack);
      const matchesCat = categoryFilter === 'all' || ch.category === categoryFilter;
      const matchesQuery =
        !q ||
        ch.title.toLowerCase().includes(q) ||
        ch.questionTypesList.some((qt) => qt.toLowerCase().includes(q));
      const matchesSaved = !savedOnly || bookmarkedTopics.includes(ch.id);
      return matchesExam && matchesCat && matchesQuery && matchesSaved;
    });
  }, [chapters, examTrack, categoryFilter, topicQuery, savedOnly, bookmarkedTopics]);

  const selectedChapter = useMemo(
    () => chapters.find((c) => c.id === selectedChapterId) || null,
    [chapters, selectedChapterId]
  );

  const handleOpenChapter = (ch: ChapterMeta, preferredTypeId?: string) => {
    setSelectedChapterId(ch.id);
    setActiveTypeId(preferredTypeId || ch.types[0]?.id || '');
    setDifficultyFilter('All');
    setBatchIdx(0);
    setCurrentIdx(0);
    setPackError(null);
    if (!packs[ch.id]) {
      setLoadingPack(true);
      fetch(ch.packUrl)
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json() as Promise<ChapterPack>;
        })
        .then((data) => {
          setPacks((prev) => ({ ...prev, [ch.id]: data }));
          setLoadingPack(false);
        })
        .catch((err) => {
          setPackError(err instanceof Error ? err.message : 'Failed to load question pack');
          setLoadingPack(false);
        });
    }
  };

  useEffect(() => {
    if (!pendingChapterId) return;
    const match = chapters.find((c) => c.id === pendingChapterId);
    if (match) {
      setPendingChapterId(null);
      window.setTimeout(() => handleOpenChapter(match), 0);
    }
  });

  const activeType = useMemo(() => {
    if (!selectedChapter) return null;
    return selectedChapter.types.find((t) => t.id === activeTypeId) || selectedChapter.types[0] || null;
  }, [selectedChapter, activeTypeId]);

  const allTypeMcqs: CurriculumMCQ[] = useMemo(() => {
    if (!selectedChapter || !activeType) return [];
    const pack = packs[selectedChapter.id];
    if (!pack) return [];
    return pack.mcqs.filter((m) => m.typeId === activeType.id);
  }, [packs, selectedChapter, activeType]);

  const flaggedSet = useMemo(() => new Set(flaggedIds), [flaggedIds]);
  const flaggedTypeCount = useMemo(
    () => allTypeMcqs.filter((m) => flaggedSet.has(m.id)).length,
    [allTypeMcqs, flaggedSet]
  );

  const filteredTypeMcqs: CurriculumMCQ[] = useMemo(() => {
    return allTypeMcqs.filter((m) => {
      if (difficultyFilter !== 'All' && m.difficulty !== difficultyFilter) return false;
      if (flaggedOnly && !flaggedSet.has(m.id)) return false;
      return true;
    });
  }, [allTypeMcqs, difficultyFilter, flaggedOnly, flaggedSet]);

  const BATCH_SIZE = 25;
  const totalBatches = Math.max(1, Math.ceil(filteredTypeMcqs.length / BATCH_SIZE));
  const safeBatchIdx = Math.min(batchIdx, totalBatches - 1);
  const typeMcqs = useMemo(
    () => filteredTypeMcqs.slice(safeBatchIdx * BATCH_SIZE, (safeBatchIdx + 1) * BATCH_SIZE),
    [filteredTypeMcqs, safeBatchIdx]
  );

  const currentMcq = typeMcqs[currentIdx] || typeMcqs[0];

  useEffect(() => {
    if (!selectedChapter || typeMcqs.length === 0) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.key === 'ArrowRight') {
        setCurrentIdx((i) => Math.min(typeMcqs.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setCurrentIdx((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedChapter, typeMcqs.length]);

  const handleSelectOption = (mcq: CurriculumMCQ, optionIdx: number) => {
    if (answers[mcq.id] !== undefined || !selectedChapter) return;
    setAnswers((prev) => ({ ...prev, [mcq.id]: optionIdx }));
    const isCorrect = optionIdx === mcq.correctIndex;
    recordChapterAnswer(mcq.id, selectedChapter.id, optionIdx, isCorrect);
    setChapterStats(getChapterStatsMap());
    recordStudySession(1, 1, isCorrect ? 1 : 0, isCorrect ? 10 : 2);
    if (isCorrect) {
      triggerCelebration('✨', '+10 XP', selectedChapter.title);
    } else {
      recordMistake({
        id: mcq.id,
        pillar: selectedChapter.pillar,
        chapterTitle: selectedChapter.title,
        examTag: mcq.examTag,
        prompt: mcq.prompt,
        chosenOption: mcq.options[optionIdx] || '',
        correctOption: mcq.options[mcq.correctIndex] || '',
        explanation: mcq.explanation,
      });
      showToast('Saved miss to Mistake Vault', 'warning');
    }
  };

  const handleResetType = () => {
    const idsToRemove = typeMcqs.map((m) => m.id);
    removeChapterAnswers(idsToRemove);
    setChapterStats(getChapterStatsMap());
    setAnswers((prev) => {
      const next = { ...prev };
      for (const m of typeMcqs) {
        delete next[m.id];
      }
      return next;
    });
    setCurrentIdx(0);
  };

  const toggleAllChapters = (expand: boolean) => {
    const next: Record<string, boolean> = {};
    for (const ch of chapters) {
      next[ch.id] = expand;
    }
    setExpandedChapters(next);
  };

  // =========================================================================
  // DEEP-DIVE CHAPTER VIEW
  // =========================================================================
  if (selectedChapter && activeType) {
    const typeAnsweredCount = filteredTypeMcqs.filter((m) => answers[m.id] !== undefined).length;
    const typeCorrectCount = filteredTypeMcqs.filter((m) => answers[m.id] === m.correctIndex).length;
    const progressPct =
      filteredTypeMcqs.length > 0 ? Math.round((typeAnsweredCount / filteredTypeMcqs.length) * 100) : 0;
    const easyCount = allTypeMcqs.filter((m) => m.difficulty === 'Easy').length;
    const modCount = allTypeMcqs.filter((m) => m.difficulty === 'Moderate').length;
    const hardCount = allTypeMcqs.filter((m) => m.difficulty === 'Hard').length;

    return (
      <div className="space-y-6">
        <ScrollProgressBar />
        <div className="sticky top-16 z-20 glass-header -mx-3 sm:-mx-6 lg:-mx-8 px-3 sm:px-6 lg:px-8 py-2.5 border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSelectedChapterId(null)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono font-semibold text-[var(--text-primary)] btn-tactile cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All {chapters.length} Chapters</span>
            </button>
            <div className="hidden sm:flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] truncate">
              <span>/</span>
              <span className="font-bold text-[var(--text-primary)] truncate">{selectedChapter.title}</span>
              <span>·</span>
              <span className="text-[var(--accent)] truncate">{activeType.title}</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => practiceRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold btn-tactile cursor-pointer shadow-sm shrink-0"
          >
            <ArrowDown className="w-3.5 h-3.5" />
            <span>Practice ({typeAnsweredCount}/{filteredTypeMcqs.length})</span>
          </button>
        </div>

        <div className="p-5 sm:p-7 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
              Chapter {String(selectedChapter.number).padStart(2, '0')} · {selectedChapter.types.length} Question Types · {selectedChapter.types.length * 250} MCQs
            </span>
            <span className="text-xs font-mono text-[var(--text-muted)]">
              CAT · CLAT · CUET · IBPS · SSC · CSAT · Judiciary
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-[var(--text-primary)]">
            {selectedChapter.title}
          </h1>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl leading-relaxed">
            {activeType.summary}
          </p>

          {(() => {
            const ov = getChapterOverview(selectedChapter.id);
            if (!ov) return null;
            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)]/90 border border-[var(--border-subtle)] space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                    Chapter Big Picture
                  </div>
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">{ov.bigPicture}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--bg-base)]/90 border border-[var(--border-subtle)] space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                    How Question Types Fit Together
                  </div>
                  <p className="text-xs text-[var(--text-secondary)] leading-relaxed">{ov.howTypesConnect}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--success-bg)]/40 border border-[var(--success-border)]/40 space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--success-text)]">
                    Golden Rule
                  </div>
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">{ov.goldenRule}</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-[var(--error-bg)]/40 border border-[var(--error-border)]/40 space-y-1">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--error-text)]">
                    Beginner Mistake to Avoid
                  </div>
                  <p className="text-xs text-[var(--text-primary)] leading-relaxed">{ov.beginnerPitfall}</p>
                </div>
              </div>
            );
          })()}

          {(() => {
            const deep = getChapterDeepDive(selectedChapter.id);
            if (!deep) return null;
            return (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 items-center">
                <div className="lg:col-span-5">
                  <SubjectConceptSVG
                    svgKind={deep.secondarySvgKind}
                    title={deep.secondarySvgTitle}
                  />
                </div>
                <div className="lg:col-span-7 p-4 rounded-2xl bg-[var(--bg-base)]/95 border border-[var(--border-subtle)] space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                      {deep.mentalTraceTitle}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)]">
                      {deep.targetPace}
                    </span>
                  </div>
                  <ol className="space-y-1 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {deep.mentalTraceSteps.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2">
                        <span className="font-mono font-bold text-[var(--accent)] shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                  <div className="pt-2 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--success-text)]">
                    <strong>Pro Tip: </strong>
                    {deep.proTip}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Multi-Diagram Topic Explainer SVGs */}
        <TopicExplainerDeck
          topicId={selectedChapter.id}
          heading={`${selectedChapter.title} · Visual Explainers`}
        />

        {/* Question Type Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {selectedChapter.types.map((t) => {
            const active = t.id === activeType.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => {
                  setActiveTypeId(t.id);
                  setDifficultyFilter('All');
                  setBatchIdx(0);
                  setCurrentIdx(0);
                }}
                className={`relative p-3.5 rounded-2xl text-left border transition-colors btn-tactile cursor-pointer ${
                  active
                    ? 'text-[var(--accent-contrast)] border-[var(--accent)] shadow-sm'
                    : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId={`chapter-type-pill-${selectedChapter.id}`}
                    transition={EDITORIAL_SPRING}
                    className="absolute inset-0 rounded-2xl bg-[var(--accent)] -z-0"
                  />
                )}
                <div className="relative z-10 text-[10px] font-mono opacity-80">Type {t.number} · {t.mcqCount * 10} MCQs</div>
                <div className="relative z-10 text-xs font-bold mt-1 leading-snug">{t.title}</div>
              </button>
            );
          })}
        </div>

        {/* Concept + Visual SVG Blueprint */}
        <motion.div
          key={activeType.id}
          variants={drawerRevealVariants}
          initial="initial"
          animate="animate"
          className="space-y-5"
        >
          <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-[var(--accent)]" />
                <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Type {activeType.number}: {activeType.title}
                </h2>
              </div>
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                {activeType.examFrequency}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-7 space-y-4">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {activeType.theory.coreConcept}
                </p>

                <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5">
                  <div className="text-xs font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                    Core Rules, Formulas &amp; Logic
                  </div>
                  <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {activeType.theory.rules.map((r, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[var(--accent)] font-bold shrink-0">
                          {i + 1}.
                        </span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <SubjectConceptSVG svgKind={activeType.svgKind} title={`Type ${activeType.number} Blueprint`} />

                <div className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-mono font-bold uppercase tracking-wider text-[var(--error-text)]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Common Exam Traps</span>
                  </div>
                  <ul className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {activeType.theory.commonTraps.map((trap, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-[var(--error-text)] font-bold shrink-0">•</span>
                        <span>{trap}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Plain-English Intuition & Easy Warm-Up Examples */}
          {(() => {
            const simple = getSimpleGuide(activeType.id);
            if (!simple) return null;
            return (
              <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--accent)]/30 surface-specular space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      Simple Explanation &amp; Easy Examples
                    </h3>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)]">
                    Zero-Jargon Intuition · 3 Easy Examples
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-6 p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2.5">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                      In Plain English
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-primary)] leading-relaxed">
                      {simple.plainEnglish}
                    </p>
                    {simple.whyItWorks && (
                      <div className="pt-2 border-t border-[var(--border-subtle)] text-[11px] font-mono text-[var(--text-secondary)]">
                        <strong className="text-[var(--accent)]">Why it works: </strong>
                        {simple.whyItWorks}
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-6 p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-2">
                    <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[var(--accent)]">
                      How to Solve Fast (Step-by-Step)
                    </div>
                    <ul className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                      {simple.quickSteps.map((step, sIdx) => (
                        <li key={sIdx} className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[var(--accent)] shrink-0">
                            {sIdx + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {simple.easyExamples.map((ex, eIdx) => (
                    <div
                      key={ex.title}
                      className="p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex flex-col justify-between gap-3"
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                          <span className="text-[var(--accent)] font-bold uppercase">
                            Easy #{eIdx + 1} · {ex.title}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-[var(--text-primary)] leading-snug">
                          {ex.question}
                        </div>
                        <ul className="space-y-1 text-[11px] font-mono text-[var(--text-secondary)] leading-relaxed">
                          {ex.steps.map((st, idx) => (
                            <li key={idx}>• {st}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="pt-2 border-t border-[var(--border-subtle)] text-xs font-mono text-[var(--success-text)]">
                        Answer: <strong>{ex.answer}</strong>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })()}

          {/* Worked Examples */}
          <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-4">
            <div className="flex items-center gap-2">
              <Brain className="w-4 h-4 text-[var(--accent)]" />
              <h3 className="text-base font-bold text-[var(--text-primary)]">
                Worked Examples (Visual Diagram + Step-by-Step)
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {activeType.workedExamples.map((ex, idx) => (
                <div
                  key={ex.id}
                  className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono font-bold text-[var(--text-primary)]">
                      Example {idx + 1}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                      {ex.examTag}
                    </span>
                  </div>

                  <div className="space-y-1 text-xs font-mono text-[var(--text-primary)] bg-[var(--bg-surface)] p-3 rounded-xl border border-[var(--border-subtle)]">
                    {ex.prompt.map((p, i) => (
                      <div key={i}>{p}</div>
                    ))}
                    {ex.subPrompt && ex.subPrompt.length > 0 && (
                      <div className="pt-1.5 space-y-0.5 text-[var(--text-secondary)]">
                        {ex.subPrompt.map((sp, i) => (
                          <div key={i}>{sp}</div>
                        ))}
                      </div>
                    )}
                    {ex.options && (
                      <div className="pt-1.5 space-y-0.5 text-[11px] text-[var(--text-secondary)]">
                        {ex.options.map((o, i) => (
                          <div key={i}>{o}</div>
                        ))}
                      </div>
                    )}
                  </div>

                  <SubjectConceptSVG
                    svgKind={ex.svgKind || activeType.svgKind}
                    statements={ex.svgKind === 'syl-statement' ? ex.prompt : undefined}
                    prompt={ex.prompt}
                    title="Example Visual"
                  />

                  <div className="text-xs font-bold text-[var(--success-text)]">
                    Answer: {ex.correctAnswer}
                  </div>

                  <ol className="space-y-1.5 text-xs text-[var(--text-secondary)] leading-relaxed">
                    {ex.stepByStep.map((step, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="font-mono text-[var(--accent)] shrink-0">
                          Step {i + 1}:
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>

          {/* Tips & Tricks + Memory Hooks */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <Lightbulb className="w-4 h-4 text-[var(--accent)]" />
                <span>Tips &amp; Speed Tricks</span>
              </div>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {activeType.tipsAndTricks.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-[var(--accent)] font-bold shrink-0">→</span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-3">
              <div className="flex items-center gap-2 text-sm font-bold text-[var(--text-primary)]">
                <Sparkles className="w-4 h-4 text-[var(--accent)]" />
                <span>Memory Hooks</span>
              </div>
              <ul className="space-y-2 text-xs text-[var(--text-secondary)] leading-relaxed">
                {activeType.memoryHooks.map((hook, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono text-[var(--accent)] font-bold shrink-0">#</span>
                    <span>{hook}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.div>

        {/* 25-MCQ Practice Runner */}
        <div
          ref={practiceRef}
          className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] surface-specular space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-[11px] font-mono uppercase text-[var(--accent)]">
                Type {activeType.number} Practice Bank
              </div>
              <h3 className="text-lg font-bold text-[var(--text-primary)]">
                {allTypeMcqs.length} Exam-Grade MCQs
              </h3>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[var(--text-secondary)] tabular-nums">
                Score: <strong className="text-[var(--text-primary)]">{typeCorrectCount}</strong> /{' '}
                {typeAnsweredCount} ({progressPct}%)
              </span>
              <button
                type="button"
                onClick={handleResetType}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Difficulty Filter + Flagged Filter + 25-MCQ Batch Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <SlidingSegmentedControl
                layoutGroupId={`diff-filter-${activeType.id}`}
                value={difficultyFilter}
                onChange={(d) => {
                  setDifficultyFilter(d);
                  setBatchIdx(0);
                  setCurrentIdx(0);
                }}
                options={[
                  { id: 'All', label: 'All', count: allTypeMcqs.length },
                  { id: 'Easy', label: 'Easy', count: easyCount },
                  { id: 'Moderate', label: 'Medium', count: modCount },
                  { id: 'Hard', label: 'Hard', count: hardCount },
                ]}
              />

              <button
                type="button"
                onClick={() => {
                  setFlaggedOnly((prev) => !prev);
                  setBatchIdx(0);
                  setCurrentIdx(0);
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono border cursor-pointer transition-colors ${
                  flaggedOnly
                    ? 'bg-amber-500/15 text-amber-500 border-amber-500/40 font-bold'
                    : 'bg-[var(--bg-base)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                <span>Flagged ({flaggedTypeCount})</span>
              </button>
            </div>

            {totalBatches > 1 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {Array.from({ length: totalBatches }, (_, bIdx) => (
                  <button
                    key={bIdx}
                    type="button"
                    onClick={() => {
                      setBatchIdx(bIdx);
                      setCurrentIdx(0);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border cursor-pointer ${
                      bIdx === safeBatchIdx
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)]'
                        : 'bg-[var(--bg-base)] text-[var(--text-muted)] border-[var(--border-subtle)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    B{bIdx + 1} ({bIdx * BATCH_SIZE + 1}–{Math.min((bIdx + 1) * BATCH_SIZE, filteredTypeMcqs.length)})
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="w-full h-1.5 rounded-full bg-[var(--bg-base)] overflow-hidden border border-[var(--border-subtle)]">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>

          {loadingPack && <SkeletonCard />}

          {packError && (
            <div className="p-4 rounded-2xl bg-[var(--error-bg)] border border-[var(--error-border)] text-xs text-[var(--error-text)]">
              Failed to load MCQs: {packError}
            </div>
          )}

          {!loadingPack && !packError && filteredTypeMcqs.length === 0 && (
            <div className="p-5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-center space-y-2">
              <p className="text-xs font-mono text-[var(--text-secondary)]">
                {flaggedOnly
                  ? 'No flagged questions in this type yet. Click Flag on any question card to mark it for later review.'
                  : 'No questions match the current filter.'}
              </p>
              {flaggedOnly && (
                <button
                  type="button"
                  onClick={() => {
                    setFlaggedOnly(false);
                    setBatchIdx(0);
                    setCurrentIdx(0);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-mono font-bold cursor-pointer"
                >
                  Show All Questions
                </button>
              )}
            </div>
          )}

          {currentMcq && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMcq.id}
                    variants={drawerRevealVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-4"
                  >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono font-bold text-[var(--accent)]">
                  Question {currentIdx + 1} of {typeMcqs.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const next = toggleFlaggedId(currentMcq.id, {
                        id: currentMcq.id,
                        pillar: selectedChapter.pillar,
                        chapterTitle: selectedChapter.title,
                        examTag: currentMcq.examTag,
                        prompt: currentMcq.prompt,
                        questionPrompt: currentMcq.questionPrompt,
                        options: currentMcq.options,
                        correctAnswer: currentMcq.correctIndex,
                        explanation: currentMcq.explanation,
                      });
                      setFlaggedIds(next);
                      const isNowFlagged = next.includes(currentMcq.id);
                      showToast(
                        isNowFlagged ? 'Question flagged for review' : 'Removed question flag',
                        'info'
                      );
                    }}
                    title={flaggedSet.has(currentMcq.id) ? 'Unflag question' : 'Flag for review'}
                    aria-label={flaggedSet.has(currentMcq.id) ? 'Unflag question' : 'Flag for review'}
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg border text-[11px] font-mono cursor-pointer transition-colors ${
                      flaggedSet.has(currentMcq.id)
                        ? 'bg-amber-500/15 border-amber-500/40 text-amber-500 font-bold'
                        : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Flag className="w-3 h-3" />
                    <span>{flaggedSet.has(currentMcq.id) ? 'Flagged' : 'Flag'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const txt = [...currentMcq.prompt, currentMcq.questionPrompt, ...currentMcq.options.map((o, i) => `${String.fromCharCode(65 + i)}) ${o}`)].join('\n');
                      navigator.clipboard?.writeText(txt);
                      showToast('Question copied to clipboard', 'info');
                    }}
                    title="Copy question"
                    aria-label="Copy question"
                    className="p-1.5 rounded-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                  </button>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                    {currentMcq.examTag}
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-secondary)]">
                    {currentMcq.difficulty}
                  </span>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] space-y-1.5 font-mono text-xs sm:text-sm text-[var(--text-primary)]">
                {currentMcq.prompt.map((st, i) => (
                  <div key={i}>{st}</div>
                ))}
                {currentMcq.subPrompt && currentMcq.subPrompt.length > 0 && (
                  <div className="pt-1.5 space-y-1 text-[var(--text-secondary)]">
                    {currentMcq.subPrompt.map((sp, i) => (
                      <div key={i}>{sp}</div>
                    ))}
                  </div>
                )}
              </div>

              <div className="text-xs font-semibold text-[var(--text-secondary)]">
                {currentMcq.questionPrompt}
              </div>

              <div className="space-y-2">
                {currentMcq.options.map((opt, optIdx) => {
                  const chosen = answers[currentMcq.id];
                  const isAnswered = chosen !== undefined;
                  const isSelected = chosen === optIdx;
                  const isRight = optIdx === currentMcq.correctIndex;

                  let style =
                    'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-primary)] hover:border-[var(--border-strong)]';
                  if (isAnswered) {
                    if (isRight) {
                      style =
                        'bg-[var(--success-bg)] border-[var(--success-border)] text-[var(--success-text)] font-semibold';
                    } else if (isSelected) {
                      style =
                        'bg-[var(--error-bg)] border-[var(--error-border)] text-[var(--error-text)]';
                    } else {
                      style =
                        'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-muted)] opacity-70';
                    }
                  }

                  return (
                    <motion.button
                      key={optIdx}
                      type="button"
                      disabled={isAnswered}
                      whileHover={!isAnswered ? { x: 2 } : undefined}
                      whileTap={!isAnswered ? { scale: 0.99 } : undefined}
                      transition={EDITORIAL_SPRING}
                      onClick={() => handleSelectOption(currentMcq, optIdx)}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-xs sm:text-sm flex items-center justify-between gap-3 transition-colors ${
                        !isAnswered ? 'cursor-pointer' : 'cursor-default'
                      } ${isAnswered && isSelected && !isRight ? 'animate-shake' : ''} ${style}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                      {isAnswered && isSelected && !isRight && (
                        <XCircle className="w-4 h-4 shrink-0" />
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {answers[currentMcq.id] !== undefined && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-1 items-start"
                >
                  <div className="md:col-span-5">
                    <SubjectConceptSVG
                      svgKind={currentMcq.svgKind || activeType.svgKind}
                      statements={currentMcq.svgKind === 'syl-statement' ? currentMcq.prompt : undefined}
                      prompt={currentMcq.prompt}
                      title="Solution Visual"
                    />
                  </div>
                  <div className="md:col-span-7 p-4 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] space-y-2">
                    <div className="text-xs font-mono font-bold text-[var(--accent)]">
                      Step-by-Step Solution
                    </div>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                      {currentMcq.explanation}
                    </p>
                  </div>
                </motion.div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
                  className="px-3.5 py-2 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs font-mono text-[var(--text-primary)] disabled:opacity-40 cursor-pointer btn-tactile"
                >
                  ← Previous
                </button>
                <button
                  type="button"
                  disabled={currentIdx >= typeMcqs.length - 1}
                  onClick={() => setCurrentIdx((i) => Math.min(typeMcqs.length - 1, i + 1))}
                  className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold disabled:opacity-40 cursor-pointer btn-tactile"
                >
                  Next →
                </button>
              </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Sticky Right Palette & Telemetry */}
              <div className="lg:col-span-4 lg:sticky lg:top-32 p-4 rounded-2xl bg-[var(--bg-base)] border border-[var(--border-subtle)] space-y-3">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="font-bold uppercase text-[var(--text-muted)]">
                    Batch Palette
                  </span>
                  <span className="text-[var(--accent)] font-bold tabular-nums">
                    {typeMcqs.filter((m) => answers[m.id] !== undefined).length}/{typeMcqs.length} done
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {typeMcqs.map((m, idx) => {
                    const chosen = answers[m.id];
                    const isCurrent = idx === currentIdx;
                    let cls =
                      'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)]';
                    if (chosen !== undefined) {
                      cls =
                        chosen === m.correctIndex
                          ? 'bg-[var(--success-bg)] text-[var(--success-text)] border-[var(--success-border)]'
                          : 'bg-[var(--error-bg)] text-[var(--error-text)] border-[var(--error-border)]';
                    }
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setCurrentIdx(idx)}
                        className={`h-8 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer tabular-nums ${cls} ${
                          isCurrent ? 'ring-2 ring-[var(--accent)]' : ''
                        }`}
                      >
                        {idx + 1}
                      </button>
                    );
                  })}
                </div>
                <div className="text-[10px] font-mono text-[var(--text-muted)] pt-1 border-t border-[var(--border-subtle)]">
                  Keys: ← / → to switch questions
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // SYLLABUS INDEX VIEW
  // =========================================================================
  return (
    <div className="space-y-6">
      <div className="p-5 sm:p-6 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] bg-editorial-grid surface-specular space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[11px] font-mono uppercase text-[var(--accent)]">
              {pillarLabel}
            </div>
            <GradientText
              text={heading}
              as="h1"
              colors={['var(--text-primary)', 'var(--accent)', 'var(--emerald)']}
              className="text-2xl sm:text-3xl font-black tracking-tight"
            />
            <BlurText
              text={`Visual SVG blueprints, worked examples & 250 unique-parameter MCQs per type.`}
              as="p"
              trigger="mount"
              stagger={0.03}
              duration={0.4}
              blur={6}
              className="text-xs text-[var(--text-muted)] mt-0.5"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[var(--text-secondary)]">
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <strong className="text-[var(--text-primary)]">{chapters.length}</strong> Chapters
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <strong className="text-[var(--text-primary)]">
                  {chapters.reduce((s, c) => s + c.types.length, 0)}
                </strong>{' '}
                Types
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)]">
                <strong className="text-[var(--accent)]">
                  {(chapters.reduce((s, c) => s + c.types.length, 0) * 250).toLocaleString()}
                </strong>{' '}
                Unique MCQs
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="inline-flex p-0.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] text-[11px] font-mono">
                {(['list', 'path'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setViewMode(m)}
                    className={`px-2.5 py-1 rounded-lg capitalize cursor-pointer ${
                      viewMode === m
                        ? 'bg-[var(--accent)] text-[var(--accent-contrast)] font-bold'
                        : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setSavedOnly((s) => !s)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border text-xs font-mono cursor-pointer ${
                  savedOnly
                    ? 'bg-[var(--accent)] text-[var(--accent-contrast)] border-[var(--accent)] font-bold'
                    : 'bg-[var(--bg-base)] border-[var(--border-subtle)] text-[var(--text-secondary)]'
                }`}
              >
                <Bookmark className="w-3 h-3" />
                <span>Saved</span>
              </button>
              {viewMode === 'list' && (
                <>
                  <button
                    type="button"
                    onClick={() => toggleAllChapters(true)}
                    className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
                  >
                    Expand All
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleAllChapters(false)}
                    className="px-3 py-1.5 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-xs font-mono text-[var(--text-secondary)] cursor-pointer"
                  >
                    Collapse All
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <SlidingSegmentedControl
            layoutGroupId={`cat-filter-${pillarLabel}`}
            value={categoryFilter}
            onChange={setCategoryFilter}
            options={[
              { id: 'all', label: 'All Topics', count: chapters.length },
              ...categoryOptions,
            ]}
          />

          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[var(--text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={topicQuery}
              onChange={(e) => setTopicQuery(e.target.value)}
              placeholder="Filter chapters or types..."
              className="w-full h-9 pl-8 pr-3 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] focus:border-[var(--accent)] text-xs text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
          </div>
        </div>
      </div>

      <BlurAccordion
        className="w-full rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-2"
        defaultOpen={[]}
        items={[
          {
            id: `strat-${pillarLabel}`,
            title: `${heading} — Exam Speed Strategy & Visual Guide`,
            content:
              'Start each chapter by reviewing its 3–5 Visual Explainer SVGs, then solve the 3 Worked Examples before running the 250-MCQ drills. Flag tricky items to review them later in Mistake Vault.',
          },
        ]}
      />

      {viewMode === 'path' ? (
        /* Skill-Tree Connected Path View */
        <div className="relative pl-6 sm:pl-8 space-y-4">
          <div className="absolute left-3 sm:left-4 top-3 bottom-3 w-0.5 bg-[var(--border-strong)]" />
          {filteredChapters.map((ch, idx) => {
            const totalMcqs = ch.types.length * 250;
            const isFirst = idx === 0;
            return (
              <div key={ch.id} className="relative">
                <span
                  className={`absolute -left-6 sm:-left-7 top-5 w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    isFirst
                      ? 'bg-[var(--accent)] border-[var(--accent)] ring-4 ring-[var(--accent)]/25'
                      : 'bg-[var(--bg-base)] border-[var(--border-strong)]'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => handleOpenChapter(ch)}
                  className="w-full p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] hover:border-[var(--accent)] surface-specular flex flex-wrap items-center justify-between gap-3 text-left card-interactive cursor-pointer"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-[var(--accent)] uppercase">
                        Step {String(ch.number).padStart(2, '0')} · {ch.category}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--text-muted)]">
                        {totalMcqs} MCQs
                      </span>
                    </div>
                    <div className="text-sm sm:text-base font-bold text-[var(--text-primary)]">
                      {ch.title}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)]">
                      {ch.questionTypesList.slice(0, 3).join(' · ')}
                    </div>
                  </div>
                  <span className="px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold shrink-0">
                    Start →
                  </span>
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="space-y-3">
          {filteredChapters.map((ch) => {
          const isOpen = !!expandedChapters[ch.id];
          const isSaved = bookmarkedTopics.includes(ch.id);
          const totalMcqs = ch.types.length * 250;
          const st = chapterStats[ch.id];
          const chAcc = st && st.solved > 0 ? Math.round((st.correct / st.solved) * 100) : 0;

          return (
            <EditorialHoverCard
              key={ch.id}
              className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]"
            >
              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                  type="button"
                  onClick={() =>
                    setExpandedChapters((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
                  }
                  className="flex items-start sm:items-center gap-3 text-left w-full sm:flex-1 min-w-0 cursor-pointer"
                >
                  <span className="w-8 h-8 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center font-mono text-xs font-black text-[var(--accent)] shrink-0 mt-0.5 sm:mt-0">
                    {String(ch.number).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <span className="text-sm sm:text-base font-bold text-[var(--text-primary)] leading-snug">
                        {ch.title}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--success-bg)] border border-[var(--success-border)] text-[var(--success-text)] whitespace-nowrap">
                        {totalMcqs} MCQs + SVGs
                      </span>
                      {st && st.solved > 0 && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[var(--badge-bg)] border border-[var(--badge-border)] text-[var(--accent)] font-bold whitespace-nowrap">
                          {st.solved}/{totalMcqs} done · {chAcc}% acc
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] font-mono text-[var(--text-muted)] mt-1 leading-relaxed">
                      {ch.category} · {ch.questionTypesList.length} Question Types · Weightage:{' '}
                      {ch.weightage}
                    </div>
                  </div>
                </button>

                <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto shrink-0 pt-1 sm:pt-0 border-t sm:border-t-0 border-[var(--border-subtle)]/50">
                  <button
                    type="button"
                    onClick={() => toggleBookmark(ch.id)}
                    aria-label="Bookmark chapter"
                    className={`w-8 h-8 rounded-xl border flex items-center justify-center cursor-pointer shrink-0 ${
                      isSaved
                        ? 'border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-base)] text-[var(--text-muted)]'
                    }`}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleOpenChapter(ch)}
                    className="flex-1 sm:flex-initial px-3.5 py-2 rounded-xl bg-[var(--accent)] text-[var(--accent-contrast)] text-xs font-bold text-center btn-tactile cursor-pointer whitespace-nowrap"
                  >
                    Open Chapter →
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setExpandedChapters((prev) => ({ ...prev, [ch.id]: !prev[ch.id] }))
                    }
                    aria-label="Toggle question types"
                    className="w-8 h-8 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
                  >
                    {isOpen ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={EDITORIAL_SPRING}
                    className="overflow-hidden"
                  >
                    <div className="px-4 sm:px-5 pb-4 pt-2 border-t border-[var(--border-subtle)] space-y-2">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                      Click any Question Type to jump straight into Practice
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ch.questionTypesList.map((qt, i) => {
                        const targetType = ch.types[i];
                        return (
                          <button
                            key={i}
                            type="button"
                            onClick={() => handleOpenChapter(ch, targetType?.id)}
                            className="px-3 py-2 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] hover:border-[var(--accent)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center justify-between gap-2 text-left transition-colors cursor-pointer"
                          >
                            <span className="flex items-center gap-2 min-w-0">
                              <span className="font-mono text-[var(--accent)] font-bold shrink-0">
                                T{i + 1}
                              </span>
                              <span className="leading-snug">{qt}</span>
                            </span>
                            <ChevronRight className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                          </button>
                        );
                      })}
                    </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </EditorialHoverCard>
          );
        })}
        </div>
      )}
    </div>
  );
};
