# SAMVIDHAN — Project Activity & File Log

> Persistent, auto-synced ledger of every step, file, and commit in the **Samvidhan (Indian Constitution)** project.
> Run `npm run log:update` (or `npm run log:update -- --step "Summary of work"`) to keep this log synchronized.

## Project Snapshot

<!-- AUTO:SNAPSHOT:START -->
| Metric | Value |
| :--- | :--- |
| **Last Log Sync** | 2026-12-13 18:13:57 (+05:30) |
| **Repository** | https://github.com/dhee7-DA/RQE.git |
| **Branch / HEAD** | `main` @ `c63f972` (2026-12-13T17:00:57+05:30) |
| **Total Commits** | 63 |
| **Total Files Indexed** | 166 (166 tracked, 0 new untracked) |
| **Working Tree** | 8 pending change(s) |
<!-- AUTO:SNAPSHOT:END -->

---

## Step-by-Step Activity Log

<!-- AUTO:STEPS:START -->

### [2026-12-13 18:13:57 (+05:30)] Landing Page Butterfly Pond Overhaul, Bento Showcase, Aspirant Inspirations & Visual QA Fixes (DONE)
- **Details:** Added ContourLines hero stage (fixed CanvasGradient CSS var resolution in contour-lines.tsx), playable InteractiveCompassSVG + Obsidian Spoken Fluency Bento cards, Aspirant Inspirations switcher, strict-mode-safe Butterfly Pond theme default, Palette icon in ThemeSelector, BackToTopButton desktop footer clearance, SyllogismVennDiagram callout separation, and 390px mobile responsive polish; verified visually in Chromium + oxlint 0 errors + vite build + smoke_check passed across 12 routes
- **Files Touched (8):** `M src/components/Common/BackToTopButton.tsx`, `M src/components/Layout/ThemeSelector.tsx`, `M src/components/MotionBrew/contour-lines.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`, `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/context/ThemeContext.tsx`, `M src/index.css`
- **Git HEAD:** `main` @ `c63f972`

### [2026-12-13 17:00:48 (+05:30)] Butterfly Pond Design System Transformation (Pond Theme, Obsidian Rail & Blueprint Portals) (DONE)
- **Details:** Applied Butterfly Pond aesthetic (#E1EBF7 pale ice blue canvas, Newsreader editorial serif headings, obsidian dark utility cards & left rail, Acid Lime #C6F432 / Lavender #C9BAEC / Amber #F7C948 / Coral #F59CA9 highlights) across index.css, ThemeContext, ThemeSelector, Sidebar, Header, and LandingPageView (staggered title blocks, 4-column isometric wireframe cards, interactive A-D system overview); oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (7):** `M src/components/Layout/Header.tsx`, `M src/components/Layout/Sidebar.tsx`, `M src/components/Layout/ThemeSelector.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/context/ThemeContext.tsx`, `M src/index.css`, `M src/types/rqe.ts`
- **Git HEAD:** `main` @ `dc545e9`

### [2026-12-12 12:03:40 (+05:30)] Interactive 2D Physics Topic Pile & Live Topographic Contour Lines (DONE)
- **Details:** Added Motion Brew GravityTagPile (gravity-tag-pile.tsx) interactive 2D-physics topic launcher to OverviewView.tsx and ContourLines (contour-lines.tsx) live interactive topographic background to CheatsheetsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (4):** `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/OverviewView.tsx`, `?? src/components/MotionBrew/contour-lines.tsx`, `?? src/components/MotionBrew/gravity-tag-pile.tsx`
- **Git HEAD:** `main` @ `6ef6798`

### [2026-12-12 11:56:37 (+05:30)] Bring Motion Brew Animations & BlurAccordion to All Interior Pages (DONE)
- **Details:** Added BlurAccordion (blur-accordion.tsx) and wired GradientText, BlurText, MagneticButton, and BlurAccordion into OverviewView, SubjectWorkbench (Reasoning/Quant/English), MockSimulatorView, SplitPaneSetsView, and MistakeVaultView; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (6):** `M src/components/Views/MistakeVaultView.tsx`, `M src/components/Views/MockSimulatorView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SplitPaneSetsView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/MotionBrew/blur-accordion.tsx`
- **Git HEAD:** `main` @ `0c310cb`

### [2026-12-12 01:09:20 (+05:30)] Integrate 13 Free Motion Brew Animations Across App (DONE)
- **Details:** Downloaded 13 pure-Motion components from motion-brew.com/mcp into src/components/MotionBrew/ (FlipWords, MagneticButton, TiltCard, HoldToConfirm, ShimmerText, HighlightText, AnnotationText, BlurText, GradientText, BackspaceText, BinaryText, WaveText, RotatingText) and wired them into LandingPageView, OverviewView, MistakeVaultView, SpokenEnglishView, GrammarLabView, SpeedArcadeView, CheatsheetsView, and FlashcardsView; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (9):** `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/FlashcardsView.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/components/Views/MistakeVaultView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SpeedArcadeView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `?? src/components/MotionBrew/`
- **Git HEAD:** `main` @ `ff3c933`

### [2026-12-11 22:49:46 (+05:30)] Spoken Accent Selector, Inline Filler Highlighting & Smart Weak-Area Queue (DONE)
- **Details:** Added US/UK/IN accent selector and inline filler-word highlighting (um/uh/er/hmm/like/basically/actually) in SpokenEnglishView.tsx; added weakest-chapter accuracy targeting and Visual SVG Lab quick-launch in OverviewView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (2):** `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`
- **Git HEAD:** `main` @ `e642069`

### [2026-12-11 21:02:56 (+05:30)] Global Smoothness, Scroll Progress Bar, Header Pill & Modal Spring Animations (DONE)
- **Details:** Mounted ScrollProgressBar & smooth scroll-to-top on route change in App.tsx; added GPU will-change & scroll-behavior in index.css; animated Header route pill & search tactile state; added AnimatePresence to LearningGamesDeck, SplitPaneSetsView & MobilePreviewModal; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (6):** `M src/App.tsx`, `M src/components/Common/MobilePreviewModal.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Views/LearningGamesDeck.tsx`, `M src/components/Views/SplitPaneSetsView.tsx`, `M src/index.css`
- **Git HEAD:** `main` @ `2ffed51`

### [2026-12-11 13:27:11 (+05:30)] 10 Interactive Clickable SVG Drills Across Reasoning, Quant, Grammar & Spoken (DONE)
- **Details:** Added 6 more interactive clickable SVG drills in InteractiveSvgDrills.tsx (ClockAngle, CubePainted, InequalityLadder, QuantGeometry, FractionLadder, ModalPoliteness) bringing total to 10; wired ModalPoliteness into SpokenEnglishView and filterable 10-drill Interactive SVGs arena into SpeedArcadeView; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (3):** `M src/components/VectorDiagrams/InteractiveSvgDrills.tsx`, `M src/components/Views/SpeedArcadeView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`
- **Git HEAD:** `main` @ `320e094`

### [2026-12-11 12:55:31 (+05:30)] Interactive Clickable SVG Drills Across Grammar Lab & Speed Arcade (DONE)
- **Details:** Created InteractiveSvgDrills.tsx (InteractiveTenseTimelineSVG, InteractivePrepositionSpatialSVG, InteractiveSyllogismVennSVG, InteractiveCompassSVG) with direct SVG region/node clicking, spring feedback, XP/session tracking & celebration; wired into GrammarLabView (Visual Tenses & Core Rules) and SpeedArcadeView (Interactive SVGs tab); oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (3):** `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/SpeedArcadeView.tsx`, `?? src/components/VectorDiagrams/InteractiveSvgDrills.tsx`
- **Git HEAD:** `main` @ `9d70563`

### [2026-12-11 12:41:37 (+05:30)] Fix Mobile Chapter Card Text Wrapping & Truncation in SubjectWorkbench (DONE)
- **Details:** Switched chapter list cards in SubjectWorkbench.tsx to flex-col sm:flex-row so titles, badges (whitespace-nowrap), and metadata take full width on 375px/390px mobile viewports instead of squeezing beside Open Chapter ->; removed truncation on question-type labels; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (1):** `M src/components/Views/SubjectWorkbench.tsx`
- **Git HEAD:** `main` @ `2dc8efb`

### [2026-12-11 12:35:07 (+05:30)] 200-Diagram SVG Explainer Atlas Across All 38 Chapters, Grammar & Spoken Labs (DONE)
- **Details:** Created svgExplainerCatalog.ts (200 topic-specific explainer SVGs: 70 Reasoning, 70 Quant, 30 English, 15 Grammar, 15 Spoken) and ExplainerSvgRenderer.tsx (8 visual archetypes: flow, compare, ladder, cycle, timeline, venn, grid, bars + TopicExplainerDeck + searchable VisualSvgAtlasPanel); wired into SubjectWorkbench (all 38 chapters), GrammarLabView, SpokenEnglishView, and CheatsheetsView Atlas tab; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (6):** `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/VectorDiagrams/ExplainerSvgRenderer.tsx`, `?? src/data/svgExplainerCatalog.ts`
- **Git HEAD:** `main` @ `422fe25`

### [2026-12-11 12:25:37 (+05:30)] Topic-Specific Explainer SVGs Across R, Q, E, Grammar & Spoken Labs (DONE)
- **Details:** Split 6 shared SubjectConceptSVG branches into 14 topic-specific explainer diagrams (seating-linear, seating-circular, coding-shift, series-diff, order-line, inequality-chain, puzzle-grid, critical-bridge, quant-geo, quant-number, quant-di, english-rc, english-pj, english-vocab); created LanguageExplainerSVGs.tsx (TenseTimelineExplainerSVG, PrepositionSpatialSVG, ModalPolitenessScaleSVG, ZeroUmmFluencyFlowSVG); integrated into GrammarLabView, SpokenEnglishView, and CheatsheetsView; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (5):** `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `?? src/components/VectorDiagrams/LanguageExplainerSVGs.tsx`
- **Git HEAD:** `main` @ `01f8787`

### [2026-12-11 12:00:22 (+05:30)] Animated Editorial SVGs & Microanimations Everywhere (DONE)
- **Details:** Created EditorialAccentSVGs.tsx (BlueprintCompassSVG, VaultShieldSVG, ChronometerPulseSVG, VelocityGaugeSVG, AcousticWaveSVG, SyntaxTreeSVG); added AnimatePresence, spring transitions & tactile microanimations to CheatsheetsView, MistakeVaultView, MockSimulatorView, SpeedArcadeView, SpokenEnglishView, GrammarLabView, DailySpeakingWorkoutCard, and PillarMasteryCard; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (9):** `M src/components/Common/DailySpeakingWorkoutCard.tsx`, `M src/components/Common/PillarMasteryCard.tsx`, `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/MistakeVaultView.tsx`, `M src/components/Views/MockSimulatorView.tsx`, `M src/components/Views/SpeedArcadeView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `?? src/components/VectorDiagrams/EditorialAccentSVGs.tsx`
- **Git HEAD:** `main` @ `90c6aa8`

### [2026-12-11 11:53:27 (+05:30)] Tactile Microanimations Across Dock, Overview, Spoken English & Grammar Lab (DONE)
- **Details:** Upgraded .btn-tactile/.card-interactive in index.css, added layoutId pill & spring entrance in FloatingCommandDock.tsx, AnimatePresence transitions in DailyFormulaCard.tsx, SpokenEnglishView.tsx & GrammarLabView.tsx, animated progress fill in StudyHeatmapCard.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (6):** `M src/components/Common/DailyFormulaCard.tsx`, `M src/components/Common/StudyHeatmapCard.tsx`, `M src/components/Layout/FloatingCommandDock.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `M src/index.css`
- **Git HEAD:** `main` @ `f95b052`

### [2026-12-11 02:13:11 (+05:30)] Expanded Fluency & Grammar Drills: 20 Transformations, 10 Interview Qs, 14 Ear Pairs & 30 Modal Drills (DONE)
- **Details:** Expanded grammarTransformData.ts (20 drills), spokenCoachData.ts (10 Interview Panel Qs, 14 Silent Letters, 14 Ear Pairs), and spokenModalsData.ts (30 Modal Drills); oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (3):** `M src/data/grammarTransformData.ts`, `M src/data/spokenCoachData.ts`, `M src/data/spokenModalsData.ts`
- **Git HEAD:** `main` @ `e73e842`

### [2026-12-11 02:06:56 (+05:30)] 64-Chunk Spoken Fluency Phrasebook & Muscle-Memory Builder (DONE)
- **Details:** Added spokenFluencyPack.ts (64 ready-to-speak conversation chunks across Openers, Opinions, Reactions, Disagree, Clarify & Pause, Storytelling, Follow-Ups, Closings) and wired Phrasebook tab with category filter, audio playback & mastery tracking in SpokenEnglishView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `?? src/data/spokenFluencyPack.ts`
- **Git HEAD:** `main` @ `967f4e4`

### [2026-12-10 20:58:45 (+05:30)] Mock Interview Simulator, Pronunciation Ear Trainer, Sentence Transformations & Exam Countdown (DONE)
- **Details:** Added ExamCountdownPill.tsx to OverviewView.tsx, grammarTransformData.ts + Transformations tab in GrammarLabView.tsx, and spokenCoachData.ts + Mock Interview & Ear Trainer tabs in SpokenEnglishView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (7):** `M src/components/Common/ProgressVaultModal.tsx`, `M src/components/Views/GrammarLabView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SpokenEnglishView.tsx`, `?? src/components/Common/ExamCountdownPill.tsx`, `?? src/data/grammarTransformData.ts`, `?? src/data/spokenCoachData.ts`
- **Git HEAD:** `main` @ `35c7fc3`

### [2026-12-10 20:31:51 (+05:30)] Spoken Content Expansion: 15 Speaking Prompts, 24 Vocab, 18 Idioms & 20 Modal Drills (DONE)
- **Details:** Expanded spokenEnglishData.ts to 24 Daily Vocab words, 18 Spoken Idioms & 15 Speaking Lab prompts, and expanded spokenModalsData.ts to 20 Modal Quick-Drills (would rather, don't have to vs mustn't, had better, should have + V3, can't vs couldn't); oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (2):** `M src/data/spokenEnglishData.ts`, `M src/data/spokenModalsData.ts`
- **Git HEAD:** `main` @ `2a720ff`

### [2026-12-10 16:10:19 (+05:30)] Overview Daily 5-Minute Speaking, Vocab & Grammar Workout Card (DONE)
- **Details:** Added DailySpeakingWorkoutCard.tsx (date-seeded Word of the Day, Phrase of the Day, Daily Grammar Quick Check, audio playback & +25 XP daily tracker) to OverviewView.tsx and synced rqe_daily_spoken_workout_v1 in ProgressVaultModal.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (3):** `M src/components/Common/ProgressVaultModal.tsx`, `M src/components/Views/OverviewView.tsx`, `?? src/components/Common/DailySpeakingWorkoutCard.tsx`
- **Git HEAD:** `main` @ `562cc63`

### [2026-12-10 16:07:26 (+05:30)] Complete Grammar Lab: Question Tags, Gerunds/Infinitives, Comparatives, Voice & Micro-Fixes (DONE)
- **Details:** Added 5 Core Rule cards (Question Tags, Gerunds vs Infinitives, Comparatives/Superlatives, Passive Voice & Reported Speech, Already/Yet/Too/Enough/Its), 6 Sentence Fixer drills (22 total) in grammarLabData.ts, and 5 more MCQ rules (35 total) in grammarPracticeGenerator.ts; oxlint 0 errors, vite build passed, smoke_check passed across 12 routes
- **Files Touched (2):** `M src/data/grammarLabData.ts`, `M src/services/grammarPracticeGenerator.ts`
- **Git HEAD:** `main` @ `de82d85`

### [2026-12-10 16:02:51 (+05:30)] Practical Grammar Lab Section: All 12 Tenses, Used To & 500 Grammar MCQs (DONE)
- **Details:** Added grammarLabData.ts, grammarPracticeGenerator.ts (500 O(1) MCQs across 30 distinct rules: Tenses, Modals/Used To, Prepositions, Agreement), and GrammarLabView.tsx (Visual Tenses, Core Rules, 500 Grammar MCQs, 16 Sentence Fixer drills, Sentence Builder); wired into Sidebar, Header, App & smoke_check.py (12 routes passed, 0px overflow)
- **Files Touched (8):** `M scripts/smoke_check.py`, `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Layout/Sidebar.tsx`, `M src/types/rqe.ts`, `?? src/components/Views/GrammarLabView.tsx`, `?? src/data/grammarLabData.ts`, `?? src/services/grammarPracticeGenerator.ts`
- **Git HEAD:** `main` @ `741553e`

### [2026-12-10 15:52:05 (+05:30)] Spoken Modal Verbs Mastery (Can/Could/Would/Should) & Anti-Umm Live Mic Lab (DONE)
- **Details:** Added spokenModalsData.ts (4 Modal comparison cards, 12 interactive Modal drills, 6 Zero-Umm bridges) and upgraded SpokenEnglishView.tsx with Can/Could/Would tab + Live Mic Transcript, WPM & um/uh/like filler counter in Speaking Lab; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `?? src/data/spokenModalsData.ts`
- **Git HEAD:** `main` @ `795f395`

### [2026-12-10 15:24:34 (+05:30)] 5,079+ Spoken English Practice Bank via 120-Target Linguistic Matrix (DONE)
- **Details:** Added spokenLinguisticMatrix.ts (50 distinct vocab targets, 40 distinct idiom/phrasal targets, 30 distinct collocation/grammar rules) and updated spokenPracticeGenerator.ts to serve 2,000 Fill-Blanks, 1,600 Spoken MCQs, 420 Case Studies & 1,000 Say Instead Upgrades in O(1); oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/services/spokenPracticeGenerator.ts`, `?? src/data/spokenLinguisticMatrix.ts`
- **Git HEAD:** `main` @ `fc86a44`

### [2026-12-10 14:57:44 (+05:30)] Zero-Repetition Spoken English Suite (Distinct Logics Only) (DONE)
- **Details:** Removed combinatorial repetition in spokenPracticeGenerator.ts and curated 100% unique, distinct-logic items: 24 Conversations, 46 Fill-Blanks, 36 Spoken MCQs, 12 Case Studies, 20 Say Instead Upgrades, 18 Daily Vocab & 12 Idioms; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (1):** `M src/services/spokenPracticeGenerator.ts`
- **Git HEAD:** `main` @ `d1134a9`

### [2026-12-10 14:17:26 (+05:30)] 24 Distinct Real-Life Conversations & Expanded Spoken Templates (DONE)
- **Details:** Added spokenConversationsExtra.ts (12 distinct dialogues: Airport, Hotel, Doctor, Support, Salary, Restaurant, Store Return, Mentor, Reunion, Explain Simply, Apology, Hosting) bringing Conversations to 24, and expanded Fill-Blank (21) & MCQ (13) distinct scenario templates in spokenPracticeGenerator.ts; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (3):** `M src/components/Views/SpokenEnglishView.tsx`, `M src/services/spokenPracticeGenerator.ts`, `?? src/data/spokenConversationsExtra.ts`
- **Git HEAD:** `main` @ `5516c69`

### [2026-12-10 14:10:25 (+05:30)] 10x Spoken English Practice Volume (31,600 Items via O(1) Generator) (DONE)
- **Details:** Upgraded spokenPracticeGenerator.ts to O(1) lazy getters (14,000 Fill-Blanks, 9,600 Spoken MCQs, 3,200 Case Studies, 4,800 Say Instead upgrades) with zero startup allocation and wired into SpokenEnglishView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `M src/services/spokenPracticeGenerator.ts`
- **Git HEAD:** `main` @ `90ce9a8`

### [2026-12-10 13:51:56 (+05:30)] 40x Spoken English Practice Volume (3,160+ Items) (DONE)
- **Details:** Added deterministic spokenPracticeGenerator.ts generating 1,400 Fill-in-the-Blanks, 960 Spoken MCQs, 320 Case Studies & 480 Say Instead rephrases; wired Random jump & 12-per-page pagination in SpokenEnglishView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `?? src/services/spokenPracticeGenerator.ts`
- **Git HEAD:** `main` @ `113d4d3`

### [2026-12-10 13:46:11 (+05:30)] Expanded Spoken English Practice Bank: 35 Fill-Ups, 24 MCQs, 8 Case Studies & 12 Rephrases (DONE)
- **Details:** Created spokenPracticeBank.ts and wired 35 conversational Fill-in-the-Blanks, 24 Spoken MCQs, 8 Communication Case Studies, and new Say Instead tab (12 rephrase upgrades with audio & blur-to-reveal) in SpokenEnglishView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `?? src/data/spokenPracticeBank.ts`
- **Git HEAD:** `main` @ `978c330`

### [2026-12-10 13:36:01 (+05:30)] Spoken English Practice Suite: 12 Conversations, Fill-in-Blanks, Case Studies & MCQs (DONE)
- **Details:** Expanded spokenEnglishData.ts & SpokenEnglishView.tsx with 12 roleplay conversations (+ Roleplay Mask), 10 Fill-in-the-Blanks drills, 4 Communication Case Studies, 8 Spoken MCQs, 18 Daily Vocab upgrades, 12 Idioms & 5 Speaking Lab prompts; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 11 routes
- **Files Touched (2):** `M src/components/Views/SpokenEnglishView.tsx`, `M src/data/spokenEnglishData.ts`
- **Git HEAD:** `main` @ `643c83c`

### [2026-12-10 13:08:38 (+05:30)] Spoken & Daily English Fluency Lab Section (DONE)
- **Details:** Added spokenEnglishData.ts & SpokenEnglishView.tsx (Daily Vocab upgrades, Conversational Roleplays, Phrasal/Spoken Idioms, Web Speech API playback 0.8x/1.0x, 45s Speaking Fluency Lab), wired into Sidebar, Header, App, ProgressVaultModal & smoke_check.py (11 routes passed, 0px overflow)
- **Files Touched (8):** `M scripts/smoke_check.py`, `M src/App.tsx`, `M src/components/Common/ProgressVaultModal.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Layout/Sidebar.tsx`, `M src/types/rqe.ts`, `?? src/components/Views/SpokenEnglishView.tsx`, `?? src/data/spokenEnglishData.ts`
- **Git HEAD:** `main` @ `7389783`

### [2026-12-10 12:56:40 (+05:30)] Cross-Chapter Flagged Queue, Cross-Device Sync Token & Functional E2E Suite (DONE)
- **Details:** Added Flagged Queue tab in MistakeVaultView.tsx with rich MCQ metadata in flaggedQuestionsService.ts, Cross-Device Sync Token & full BACKUP_KEYS in ProgressVaultModal.tsx, and functional E2E tests in scripts/smoke_check.py; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (6):** `M scripts/smoke_check.py`, `M src/components/Common/PillarMasteryCard.tsx`, `M src/components/Common/ProgressVaultModal.tsx`, `M src/components/Views/MistakeVaultView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/services/flaggedQuestionsService.ts`
- **Git HEAD:** `main` @ `8880b35`

### [2026-12-10 12:33:22 (+05:30)] Number Series Pattern Decoder & Interactive Grammar Error Spotter Games (DONE)
- **Details:** Added Game 5 (Series Decoder with Delta-layer reveal) and Game 6 (Interactive Grammar Error Spotter) to LearningGamesDeck.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (1):** `M src/components/Views/LearningGamesDeck.tsx`
- **Git HEAD:** `main` @ `aa42c16`

### [2026-12-10 12:14:25 (+05:30)] Split-Pane RC/DI Lab Persistent Progress & Keyword Filter (DONE)
- **Details:** Added localStorage persistence (rqe_split_pane_answers_v1) and live set keyword search with empty-set guard in SplitPaneSetsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (1):** `M src/components/Views/SplitPaneSetsView.tsx`
- **Git HEAD:** `main` @ `53915c1`

### [2026-12-08 21:05:28 (+05:30)] ExamScratchpadDrawer Quick Solvers & Calculation History (DONE)
- **Details:** Added Calc & Pad / Quick Solvers tab switcher (Successive % Change, Avg Speed 2uv/(u+v) & m/s, Clock Angle |30H-5.5M|) and clickable calculation history in ExamScratchpadDrawer.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (1):** `M src/components/Common/ExamScratchpadDrawer.tsx`
- **Git HEAD:** `main` @ `ffffdc7`

### [2026-12-08 20:54:08 (+05:30)] Syllogism Lab Concept Game & Puzzle Set Expansion (DONE)
- **Details:** Added Syllogism Trap Detector (4th playable concept game with Venn SVG) and expanded Seating, Ratio Match (Squares/Cubes/Surds), and Para Architect puzzle sets in LearningGamesDeck.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (1):** `M src/components/Views/LearningGamesDeck.tsx`
- **Git HEAD:** `main` @ `bee42d9`

### [2026-12-08 00:49:16 (+05:30)] Game-Anything-Inspired Interactive Concept Learning Games (DONE)
- **Details:** Added LearningGamesDeck.tsx (Seat the Table SVG circular puzzle, Ratio Match pair-linking board, Para Architect sentence sequencer) and wired Concept Games mode toggle in SpeedArcadeView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (2):** `M src/components/Views/SpeedArcadeView.tsx`, `?? src/components/Views/LearningGamesDeck.tsx`
- **Git HEAD:** `main` @ `e5b92b9`

### [2026-12-08 00:01:29 (+05:30)] Marked.dev-Inspired Floating Command Dock & Specular Surface Craft (DONE)
- **Details:** Added FloatingCommandDock.tsx (bottom floating command pill for Search, Quick Tabs, Calc, Mobile Preview), upgraded .surface-specular & added .glass-command-pill in index.css, added Readiness accuracy pill in OverviewView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (4):** `M src/App.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/index.css`, `?? src/components/Layout/FloatingCommandDock.tsx`
- **Git HEAD:** `main` @ `7a177ce`

### [2026-12-07 23:47:25 (+05:30)] Interactive Mobile Preview Modal & Mistake Vault Markdown Export (DONE)
- **Details:** Added MobilePreviewModal.tsx (375/390/430px live iframe preview), wired Smartphone trigger in Header.tsx & ?preview=mobile route support in App.tsx, added Export .md in MistakeVaultView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (4):** `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Views/MistakeVaultView.tsx`, `?? src/components/Common/MobilePreviewModal.tsx`
- **Git HEAD:** `main` @ `83f6bfe`

### [2026-12-07 23:39:20 (+05:30)] Custom SRS Flashcards Builder & Card Search (DONE)
- **Details:** Added custom flashcard creation/deletion (rqe_custom_srs_cards_v1) and live keyword search in FlashcardsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (1):** `M src/components/Views/FlashcardsView.tsx`
- **Git HEAD:** `main` @ `9fbe00b`

### [2026-12-07 23:23:01 (+05:30)] Overview UI Expansion: 8-Week Heatmap, Pillar Mastery Matrix & Formula Spotlight (DONE)
- **Details:** Added StudyHeatmapCard.tsx, PillarMasteryCard.tsx, and DailyFormulaCard.tsx to OverviewView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (4):** `M src/components/Views/OverviewView.tsx`, `?? src/components/Common/DailyFormulaCard.tsx`, `?? src/components/Common/PillarMasteryCard.tsx`, `?? src/components/Common/StudyHeatmapCard.tsx`
- **Git HEAD:** `main` @ `35951ad`

### [2026-12-07 22:51:50 (+05:30)] MCQ Flag-for-Review Filter & Full Cheatsheets Self-Test Recall Mode (DONE)
- **Details:** Added flaggedQuestionsService.ts, wired Flagged filter/toggle in SubjectWorkbench.tsx, expanded Self-Test masking to Squares/Cubes, Reasoning & English in CheatsheetsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (3):** `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/services/flaggedQuestionsService.ts`
- **Git HEAD:** `main` @ `4e1804e`

### [2026-12-07 22:45:18 (+05:30)] Progress Vault Full JSON Backup/Restore & Cheatsheets Self-Test Masking Mode (DONE)
- **Details:** Upgraded ProgressVaultModal.tsx (10 localStorage keys export/import) and CheatsheetsView.tsx (Self-Test Values blur/reveal); oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Common/ProgressVaultModal.tsx`, `M src/components/Views/CheatsheetsView.tsx`
- **Git HEAD:** `main` @ `0743c86`

### [2026-12-07 21:11:42 (+05:30)] Deep Learning Playbooks & Bespoke Concept SVGs across all 38 Chapters (DONE)
- **Details:** Expanded SubjectConceptSVG.tsx with 8 bespoke SVG diagrams, created chapterDeepDives.ts for all 38 chapters, wired into SubjectWorkbench.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (3):** `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/data/chapterDeepDives.ts`
- **Git HEAD:** `main` @ `ebdc0ac`

### [2026-12-07 21:04:48 (+05:30)] Added Chapter Big-Picture Guides (Big Picture, Type Connections, Golden Rule, Pitfall) across all 38 chapters (DONE)
- **Details:** Created chapterOverviews.ts covering all 38 R+Q+E chapters, rendered inside SubjectWorkbench.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (2):** `M src/components/Views/SubjectWorkbench.tsx`, `?? src/data/chapterOverviews.ts`
- **Git HEAD:** `main` @ `7b91c52`

### [2026-12-07 20:57:25 (+05:30)] Custom Chapter Mock Builder, Direct Search Chapter Jump, Saved Filter & Copy Question (DONE)
- **Details:** Upgraded mockEngine.ts, MockSimulatorView.tsx, ThemeContext.tsx, SearchModal.tsx, SubjectWorkbench.tsx, DailyChallengeModal.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (6):** `M src/components/Common/DailyChallengeModal.tsx`, `M src/components/Common/SearchModal.tsx`, `M src/components/Views/MockSimulatorView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/context/ThemeContext.tsx`, `M src/services/mockEngine.ts`
- **Git HEAD:** `main` @ `4485a3c`

### [2026-12-07 20:48:34 (+05:30)] Daily 10 Mixed RQE Challenge & Weak-Topic Auto-Recommendations on Overview (DONE)
- **Details:** Added dailyChallengeService.ts and DailyChallengeModal.tsx; upgraded OverviewView.tsx with Daily 10 CTA & Mistake Vault weak-topic focus; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (3):** `M src/components/Views/OverviewView.tsx`, `?? src/components/Common/DailyChallengeModal.tsx`, `?? src/services/dailyChallengeService.ts`
- **Git HEAD:** `main` @ `7f78b1f`

### [2026-12-07 20:29:36 (+05:30)] Persistent Chapter Progress Tracking & Expanded 12 Split-Pane RC/DI/DILR Sets (DONE)
- **Details:** Added chapterProgressService.ts, wired SubjectWorkbench.tsx progress badges, expanded splitPaneSets.ts to 12 sets; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (3):** `M src/components/Views/SubjectWorkbench.tsx`, `M src/data/splitPaneSets.ts`, `?? src/services/chapterProgressService.ts`
- **Git HEAD:** `main` @ `3748b7d`

### [2026-12-07 20:16:53 (+05:30)] Completed 100% Simple Explanations across all 116 RQE Question Types (348 easy examples + whyItWorks) (DONE)
- **Details:** Added simpleExplanationsEnglish.ts (30 English types x 3 examples), merged into simpleExplanations.ts, rendered whyItWorks in SubjectWorkbench.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (4):** `M src/components/Views/SubjectWorkbench.tsx`, `M src/data/simpleExplanations.ts`, `M src/data/simpleExplanationsQuant.ts`, `?? src/data/simpleExplanationsEnglish.ts`
- **Git HEAD:** `main` @ `8312986`

### [2026-12-06 21:28:14 (+05:30)] Added Simple Explanations & 258 Easy Worked Examples across all 86 Quant (42) & Reasoning (44) Question Types (DONE)
- **Details:** Created simpleExplanationsQuant.ts, simpleExplanationsReasoning.ts, simpleExplanations.ts; integrated into SubjectWorkbench.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (4):** `M src/components/Views/SubjectWorkbench.tsx`, `?? src/data/simpleExplanations.ts`, `?? src/data/simpleExplanationsQuant.ts`, `?? src/data/simpleExplanationsReasoning.ts`
- **Git HEAD:** `main` @ `bd9b325`

### [2026-12-06 21:20:23 (+05:30)] Inspiration-Driven UI Magic: RQE Competency Radar SVG, Mock Zen Focus Mode, Skill-Tree Path View, Confetti Burst & Exam Ticker (DONE)
- **Details:** Added CompetencyRadarSVG.tsx; upgraded CelebrationPopup.tsx, OverviewView.tsx, MockSimulatorView.tsx, SubjectWorkbench.tsx, LandingPageView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (6):** `M src/components/Common/CelebrationPopup.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/components/Views/MockSimulatorView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/Common/CompetencyRadarSVG.tsx`
- **Git HEAD:** `main` @ `8aa4206`

### [2026-12-06 20:45:22 (+05:30)] Cute Spring Celebration Pop-Ups & Bouncy Toast Progress Bars across Practice Views (DONE)
- **Details:** Added celebrationService.ts, CelebrationPopup.tsx; upgraded ToastHost.tsx; wired App.tsx, SubjectWorkbench.tsx, SpeedArcadeView.tsx, FlashcardsView.tsx, SplitPaneSetsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (8):** `M src/App.tsx`, `M src/components/Common/ToastHost.tsx`, `M src/components/Views/FlashcardsView.tsx`, `M src/components/Views/SpeedArcadeView.tsx`, `M src/components/Views/SplitPaneSetsView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/Common/CelebrationPopup.tsx`, `?? src/services/celebrationService.ts`
- **Git HEAD:** `main` @ `4e1e757`

### [2026-12-06 20:42:05 (+05:30)] Studio Components Wave 2: Pomodoro Focus Timer in Header, ShortcutsModal (? key) & Animated Mock Accuracy Sparkline (DONE)
- **Details:** Added ShortcutsModal.tsx, ActivitySparkline.tsx; upgraded HeaderFocusPopover.tsx, OverviewView.tsx, App.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (5):** `M src/App.tsx`, `M src/components/Layout/HeaderFocusPopover.tsx`, `M src/components/Views/OverviewView.tsx`, `?? src/components/Common/ActivitySparkline.tsx`, `?? src/components/Common/ShortcutsModal.tsx`
- **Git HEAD:** `main` @ `1e2c247`

### [2026-12-06 20:30:38 (+05:30)] Studio Polish: On-screen Exam Calculator & Scratchpad Drawer, Loading Skeletons & Landing Platform Highlights (DONE)
- **Details:** Added ExamScratchpadDrawer.tsx and SkeletonCard.tsx; wired Header.tsx, App.tsx, SubjectWorkbench.tsx, LandingPageView.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (6):** `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/Common/ExamScratchpadDrawer.tsx`, `?? src/components/Common/SkeletonCard.tsx`
- **Git HEAD:** `main` @ `26ecce5`

### [2026-12-06 20:25:16 (+05:30)] Micro-Animations & Telemetry Components: ReadinessRing, AnimatedCounter, ScrollProgressBar, BackToTopButton & sliding type pills (DONE)
- **Details:** Added AnimatedTelemetry.tsx, BackToTopButton.tsx, ScrollProgressBar.tsx; updated OverviewView.tsx, SubjectWorkbench.tsx, LandingPageView.tsx, App.tsx; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (7):** `M src/App.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? src/components/Common/AnimatedTelemetry.tsx`, `?? src/components/Common/BackToTopButton.tsx`, `?? src/components/Common/ScrollProgressBar.tsx`
- **Git HEAD:** `main` @ `3d2c1a7`

### [2026-12-06 18:55:51 (+05:30)] UI Polish Suite: Interactive Landing Hero Demo, 2-col SubjectWorkbench Palette, Mobile Bottom Dock, Keyboard Search & Toast System (DONE)
- **Details:** Added MobileBottomDock.tsx, ToastHost.tsx, toastService.ts; upgraded LandingPageView.tsx, SubjectWorkbench.tsx, SearchModal.tsx, App.tsx, index.css; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (10):** `M src/App.tsx`, `M src/components/Common/SearchModal.tsx`, `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/LandingPageView.tsx`, `M src/components/Views/MockSimulatorView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/index.css`, `?? src/components/Common/ToastHost.tsx`, `?? src/components/Layout/MobileBottomDock.tsx`, `?? src/services/toastService.ts`
- **Git HEAD:** `main` @ `c859f07`

### [2026-12-06 18:50:28 (+05:30)] Added dedicated LandingPageView with interactive SVG preview, 3 Pillars, 7 Exam Tracks & 6 Studio modules (DONE)
- **Details:** Created LandingPageView.tsx, wired App.tsx & Header.tsx, updated smoke_check.py; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (4):** `M scripts/smoke_check.py`, `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `?? src/components/Views/LandingPageView.tsx`
- **Git HEAD:** `main` @ `f647579`

### [2026-12-06 18:39:12 (+05:30)] Modernize SubjectWorkbench: Sticky frosted chapter bar, pillar summary strip & clickable question-type pills (DONE)
- **Details:** Updated SubjectWorkbench.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (6):** `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Layout/Sidebar.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/index.css`
- **Git HEAD:** `main` @ `ff0a693`

### [2026-12-06 18:04:54 (+05:30)] UI & Component Placement Polish: Centered command search header, sliding sidebar indicator, ambient canvas & 12-col bento Overview (DONE)
- **Details:** Updated index.css, App.tsx, Header.tsx, Sidebar.tsx, OverviewView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (5):** `M src/App.tsx`, `M src/components/Layout/Header.tsx`, `M src/components/Layout/Sidebar.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/index.css`
- **Git HEAD:** `main` @ `ff0a693`

### [2026-12-06 17:53:59 (+05:30)] Step 5: Split-Pane Sets Timers, Highlighter & Font Sizing + Cheatsheets Search, Markdown Export & Print (DONE)
- **Details:** Upgraded SplitPaneSetsView.tsx and CheatsheetsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (2):** `M src/components/Views/CheatsheetsView.tsx`, `M src/components/Views/SplitPaneSetsView.tsx`
- **Git HEAD:** `main` @ `0d0546e`

### [2026-12-06 17:47:55 (+05:30)] Step 4: Mistake Vault Re-Practice & Notes + 5-Box Leitner SRS Due Queues & Mastery Bar (DONE)
- **Details:** Upgraded mistakeVaultService.ts, MistakeVaultView.tsx, and FlashcardsView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (3):** `M src/components/Views/FlashcardsView.tsx`, `M src/components/Views/MistakeVaultView.tsx`, `M src/services/mistakeVaultService.ts`
- **Git HEAD:** `main` @ `a31d45b`

### [2026-12-06 15:49:21 (+05:30)] Step 3: Procedural Speed Arcade & Mental Math Drills with 60s/120s timed sprints, combo streaks, keyboard shortcuts & Personal Bests (DONE)
- **Details:** Added src/services/speedDrillEngine.ts and upgraded SpeedArcadeView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (2):** `M src/components/Views/SpeedArcadeView.tsx`, `?? src/services/speedDrillEngine.ts`
- **Git HEAD:** `main` @ `8b4c5d2`

### [2026-12-06 15:31:12 (+05:30)] Step 2: True Section-Locked Exam Mocks across all 38 chapters with exam blueprints, difficulty filter & per-question time analytics (DONE)
- **Details:** Added src/services/mockEngine.ts and upgraded MockSimulatorView.tsx; oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (2):** `M src/components/Views/MockSimulatorView.tsx`, `?? src/services/mockEngine.ts`
- **Git HEAD:** `main` @ `87c9717`

### [2026-12-06 14:56:28 (+05:30)] Unique 29,000 MCQs Upgrade: All 38 chapters (R:11k, Q:10.5k, E:7.5k) with unique stems, balanced options & Easy/Moderate/Hard split (DONE)
- **Details:** audit_mcqs 0 errors, oxlint 0 errors, vite build passed, smoke_check passed across 3 viewports and 10 routes
- **Files Touched (52):** `M public/data/english/cloze-test.json`, `M public/data/english/error-spotting.json`, `M public/data/english/idioms-phrases.json`, `M public/data/english/odd-one-summary.json`, `M public/data/english/para-jumbles.json`, `M public/data/english/prepositions-voice.json`, `M public/data/english/reading-comprehension.json`, `M public/data/english/roots-one-word.json`, `M public/data/english/sva-tenses-modifiers.json`, `M public/data/english/vocabulary.json`, `M public/data/quant/algebra.json`, `M public/data/quant/averages-ages.json`, `M public/data/quant/data-interpretation.json`, `M public/data/quant/geometry.json`, `M public/data/quant/mensuration.json`, `M public/data/quant/number-system.json`, `M public/data/quant/pc-probability.json`, `M public/data/quant/percentages.json`, `M public/data/quant/profit-loss.json`, `M public/data/quant/progressions-logs-sets.json`, `M public/data/quant/ratio-mixtures.json`, `M public/data/quant/si-ci.json`, `M public/data/quant/time-work.json`, `M public/data/quant/tsd-boats-trains.json`, `M public/data/reasoning/analytical-puzzles.json`, `M public/data/reasoning/blood-relations.json`, `M public/data/reasoning/clocks-calendars-cubes.json`, `M public/data/reasoning/coding-decoding.json`, `M public/data/reasoning/course-of-action.json`, `M public/data/reasoning/critical-reasoning.json`, `M public/data/reasoning/data-sufficiency.json`, `M public/data/reasoning/direction-sense.json`, `M public/data/reasoning/inequalities.json`, `M public/data/reasoning/non-verbal.json`, `M public/data/reasoning/order-ranking.json`, `M public/data/reasoning/seating-arrangement.json`, `M public/data/reasoning/series-analogy.json`, `M public/data/reasoning/syllogisms.json`, `M scripts/generate_english_packs.cjs`, `M scripts/generate_quant_packs.cjs`, `M scripts/generate_reasoning_packs.cjs`, `M scripts/generate_syllogisms_pack.cjs`, `M src/components/Layout/Header.tsx`, `M src/components/VectorDiagrams/DynamicQuestionSVG.tsx`, `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/lib/motionTokens.ts`, `?? scripts/audit_mcqs.cjs`, `?? scripts/expand_10x_packs.cjs`, `?? src/components/Layout/HeaderFocusPopover.tsx`
- **Git HEAD:** `main` @ `97fbd40`

### [2026-12-04 02:15:51 (+05:30)] Header Focus Popover: Move Study Time & Streak Matrix into collapsible header trigger (DONE)
- **Details:** oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (49):** `M public/data/english/cloze-test.json`, `M public/data/english/error-spotting.json`, `M public/data/english/idioms-phrases.json`, `M public/data/english/odd-one-summary.json`, `M public/data/english/para-jumbles.json`, `M public/data/english/prepositions-voice.json`, `M public/data/english/reading-comprehension.json`, `M public/data/english/roots-one-word.json`, `M public/data/english/sva-tenses-modifiers.json`, `M public/data/english/vocabulary.json`, `M public/data/quant/algebra.json`, `M public/data/quant/averages-ages.json`, `M public/data/quant/data-interpretation.json`, `M public/data/quant/geometry.json`, `M public/data/quant/mensuration.json`, `M public/data/quant/number-system.json`, `M public/data/quant/pc-probability.json`, `M public/data/quant/percentages.json`, `M public/data/quant/profit-loss.json`, `M public/data/quant/progressions-logs-sets.json`, `M public/data/quant/ratio-mixtures.json`, `M public/data/quant/si-ci.json`, `M public/data/quant/time-work.json`, `M public/data/quant/tsd-boats-trains.json`, `M public/data/reasoning/analytical-puzzles.json`, `M public/data/reasoning/blood-relations.json`, `M public/data/reasoning/clocks-calendars-cubes.json`, `M public/data/reasoning/coding-decoding.json`, `M public/data/reasoning/course-of-action.json`, `M public/data/reasoning/critical-reasoning.json`, `M public/data/reasoning/data-sufficiency.json`, `M public/data/reasoning/direction-sense.json`, `M public/data/reasoning/inequalities.json`, `M public/data/reasoning/non-verbal.json`, `M public/data/reasoning/order-ranking.json`, `M public/data/reasoning/seating-arrangement.json`, `M public/data/reasoning/series-analogy.json`, `M public/data/reasoning/syllogisms.json`, `M scripts/generate_reasoning_packs.cjs`, `M src/components/Layout/Header.tsx`, `M src/components/VectorDiagrams/DynamicQuestionSVG.tsx`, `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/lib/motionTokens.ts`, `?? scripts/audit_mcqs.cjs`, `?? scripts/expand_10x_packs.cjs`, `?? src/components/Layout/HeaderFocusPopover.tsx`
- **Git HEAD:** `main` @ `97fbd40`

### [2026-12-03 23:53:18 (+05:30)] Thorough 29k Audit & Microanimation Polish: Fixed 60 dup options, balanced A/B/C/D answer distribution, added spring animations (DONE)
- **Details:** 29000 MCQs audited: 0 schema errors, 0 duplicate options; oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (46):** `M public/data/english/cloze-test.json`, `M public/data/english/error-spotting.json`, `M public/data/english/idioms-phrases.json`, `M public/data/english/odd-one-summary.json`, `M public/data/english/para-jumbles.json`, `M public/data/english/prepositions-voice.json`, `M public/data/english/reading-comprehension.json`, `M public/data/english/roots-one-word.json`, `M public/data/english/sva-tenses-modifiers.json`, `M public/data/english/vocabulary.json`, `M public/data/quant/algebra.json`, `M public/data/quant/averages-ages.json`, `M public/data/quant/data-interpretation.json`, `M public/data/quant/geometry.json`, `M public/data/quant/mensuration.json`, `M public/data/quant/number-system.json`, `M public/data/quant/pc-probability.json`, `M public/data/quant/percentages.json`, `M public/data/quant/profit-loss.json`, `M public/data/quant/progressions-logs-sets.json`, `M public/data/quant/ratio-mixtures.json`, `M public/data/quant/si-ci.json`, `M public/data/quant/time-work.json`, `M public/data/quant/tsd-boats-trains.json`, `M public/data/reasoning/analytical-puzzles.json`, `M public/data/reasoning/blood-relations.json`, `M public/data/reasoning/clocks-calendars-cubes.json`, `M public/data/reasoning/coding-decoding.json`, `M public/data/reasoning/course-of-action.json`, `M public/data/reasoning/critical-reasoning.json`, `M public/data/reasoning/data-sufficiency.json`, `M public/data/reasoning/direction-sense.json`, `M public/data/reasoning/inequalities.json`, `M public/data/reasoning/non-verbal.json`, `M public/data/reasoning/order-ranking.json`, `M public/data/reasoning/seating-arrangement.json`, `M public/data/reasoning/series-analogy.json`, `M public/data/reasoning/syllogisms.json`, `M scripts/generate_reasoning_packs.cjs`, `M src/components/VectorDiagrams/DynamicQuestionSVG.tsx`, `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `M src/lib/motionTokens.ts`, `?? scripts/audit_mcqs.cjs`, `?? scripts/expand_10x_packs.cjs`
- **Git HEAD:** `main` @ `97fbd40`

### [2026-12-03 23:42:35 (+05:30)] 10x Scale & 5x SVGs: 29,000 MCQs (Easy/Moderate/Hard), 25-MCQ Batch Pagination & 15+ Parametric SVG Renderers (DONE)
- **Details:** oxlint 0 errors; tsc -b && vite build passed; smoke_check passed
- **Files Touched (43):** `M public/data/english/cloze-test.json`, `M public/data/english/error-spotting.json`, `M public/data/english/idioms-phrases.json`, `M public/data/english/odd-one-summary.json`, `M public/data/english/para-jumbles.json`, `M public/data/english/prepositions-voice.json`, `M public/data/english/reading-comprehension.json`, `M public/data/english/roots-one-word.json`, `M public/data/english/sva-tenses-modifiers.json`, `M public/data/english/vocabulary.json`, `M public/data/quant/algebra.json`, `M public/data/quant/averages-ages.json`, `M public/data/quant/data-interpretation.json`, `M public/data/quant/geometry.json`, `M public/data/quant/mensuration.json`, `M public/data/quant/number-system.json`, `M public/data/quant/pc-probability.json`, `M public/data/quant/percentages.json`, `M public/data/quant/profit-loss.json`, `M public/data/quant/progressions-logs-sets.json`, `M public/data/quant/ratio-mixtures.json`, `M public/data/quant/si-ci.json`, `M public/data/quant/time-work.json`, `M public/data/quant/tsd-boats-trains.json`, `M public/data/reasoning/analytical-puzzles.json`, `M public/data/reasoning/blood-relations.json`, `M public/data/reasoning/clocks-calendars-cubes.json`, `M public/data/reasoning/coding-decoding.json`, `M public/data/reasoning/course-of-action.json`, `M public/data/reasoning/critical-reasoning.json`, `M public/data/reasoning/data-sufficiency.json`, `M public/data/reasoning/direction-sense.json`, `M public/data/reasoning/inequalities.json`, `M public/data/reasoning/non-verbal.json`, `M public/data/reasoning/order-ranking.json`, `M public/data/reasoning/seating-arrangement.json`, `M public/data/reasoning/series-analogy.json`, `M public/data/reasoning/syllogisms.json`, `M src/components/VectorDiagrams/DynamicQuestionSVG.tsx`, `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`, `M src/components/Views/SubjectWorkbench.tsx`, `?? scripts/expand_10x_packs.cjs`
- **Git HEAD:** `main` @ `97fbd40`

### [2026-12-03 23:15:15 (+05:30)] SVG Layout Fix: Eliminate text overflow and constrain SVG container width (max-w-[440px]) (DONE)
- **Details:** oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (3):** `M src/components/VectorDiagrams/DynamicQuestionSVG.tsx`, `M src/components/VectorDiagrams/SubjectConceptSVG.tsx`, `M src/components/VectorDiagrams/SyllogismVennDiagram.tsx`
- **Git HEAD:** `main` @ `97fbd40`

### [2026-12-03 23:08:17 (+05:30)] Milestone Commit: Full RQE Workbench (38 Chapters, 2,900 MCQs, Dynamic SVGs, Split-Pane Lab, Mock Simulator, SRS, Vault, PWA & Smoke Suite) (DONE)
- **Details:** oxlint 0 errors, vite build passed, smoke_check passed
- **Files Touched (34):** `M src/App.tsx`, `M src/components/Layout/Sidebar.tsx`, `D src/components/Views/ModulePlaceholderView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/main.tsx`, `M src/types/rqe.ts`, `?? public/data/`, `?? public/sw.js`, `?? scripts/generate_english_packs.cjs`, `?? scripts/generate_quant_packs.cjs`, `?? scripts/generate_reasoning_packs.cjs`, `?? scripts/generate_syllogisms_pack.cjs`, `?? scripts/smoke_check.py`, `?? src/components/Common/SearchModal.tsx`, `?? src/components/VectorDiagrams/`, `?? src/components/Views/CheatsheetsView.tsx`, `?? src/components/Views/EnglishView.tsx`, `?? src/components/Views/FlashcardsView.tsx`, `?? src/components/Views/MistakeVaultView.tsx`, `?? src/components/Views/MockSimulatorView.tsx`, `?? src/components/Views/QuantView.tsx`, `?? src/components/Views/ReasoningView.tsx`, `?? src/components/Views/SpeedArcadeView.tsx`, `?? src/components/Views/SplitPaneSetsView.tsx`, `?? src/components/Views/SubjectWorkbench.tsx`, `?? src/data/englishChaptersFull.ts`, `?? src/data/quantChaptersFull.ts`, `?? src/data/reasoningChaptersFull.ts`, `?? src/data/reasoningTopics.ts`, `?? src/data/splitPaneSets.ts`, `?? src/services/mistakeVaultService.ts`, `?? src/services/readinessService.ts`, `?? src/types/curriculum.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 21:20:00 (+05:30)] Content & UI Polish: 7 Split-Pane RC/DI/DILR Sets, Enriched Master Cheatsheets, 30-Card SRS Deck, Syllabus Search, Keyboard Nav & Overview Quick-Access (DONE)
- **Details:** oxlint 0 errors; tsc -b && vite build passed; smoke_check.py passed
- **Files Touched (34):** `M src/App.tsx`, `M src/components/Layout/Sidebar.tsx`, `D src/components/Views/ModulePlaceholderView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/main.tsx`, `M src/types/rqe.ts`, `?? public/data/`, `?? public/sw.js`, `?? scripts/generate_english_packs.cjs`, `?? scripts/generate_quant_packs.cjs`, `?? scripts/generate_reasoning_packs.cjs`, `?? scripts/generate_syllogisms_pack.cjs`, `?? scripts/smoke_check.py`, `?? src/components/Common/SearchModal.tsx`, `?? src/components/VectorDiagrams/`, `?? src/components/Views/CheatsheetsView.tsx`, `?? src/components/Views/EnglishView.tsx`, `?? src/components/Views/FlashcardsView.tsx`, `?? src/components/Views/MistakeVaultView.tsx`, `?? src/components/Views/MockSimulatorView.tsx`, `?? src/components/Views/QuantView.tsx`, `?? src/components/Views/ReasoningView.tsx`, `?? src/components/Views/SpeedArcadeView.tsx`, `?? src/components/Views/SplitPaneSetsView.tsx`, `?? src/components/Views/SubjectWorkbench.tsx`, `?? src/data/englishChaptersFull.ts`, `?? src/data/quantChaptersFull.ts`, `?? src/data/reasoningChaptersFull.ts`, `?? src/data/reasoningTopics.ts`, `?? src/data/splitPaneSets.ts`, `?? src/services/mistakeVaultService.ts`, `?? src/services/readinessService.ts`, `?? src/types/curriculum.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 21:12:45 (+05:30)] Depth Upgrade: Dynamic Per-Question SVGs, Split-Pane RC/DI/DILR Lab, Live Readiness Index, PWA sw.js & Playwright Smoke Suite (DONE)
- **Details:** oxlint 0 errors; tsc -b && vite build passed
- **Files Touched (34):** `M src/App.tsx`, `M src/components/Layout/Sidebar.tsx`, `D src/components/Views/ModulePlaceholderView.tsx`, `M src/components/Views/OverviewView.tsx`, `M src/main.tsx`, `M src/types/rqe.ts`, `?? public/data/`, `?? public/sw.js`, `?? scripts/generate_english_packs.cjs`, `?? scripts/generate_quant_packs.cjs`, `?? scripts/generate_reasoning_packs.cjs`, `?? scripts/generate_syllogisms_pack.cjs`, `?? scripts/smoke_check.py`, `?? src/components/Common/SearchModal.tsx`, `?? src/components/VectorDiagrams/`, `?? src/components/Views/CheatsheetsView.tsx`, `?? src/components/Views/EnglishView.tsx`, `?? src/components/Views/FlashcardsView.tsx`, `?? src/components/Views/MistakeVaultView.tsx`, `?? src/components/Views/MockSimulatorView.tsx`, `?? src/components/Views/QuantView.tsx`, `?? src/components/Views/ReasoningView.tsx`, `?? src/components/Views/SpeedArcadeView.tsx`, `?? src/components/Views/SplitPaneSetsView.tsx`, `?? src/components/Views/SubjectWorkbench.tsx`, `?? src/data/englishChaptersFull.ts`, `?? src/data/quantChaptersFull.ts`, `?? src/data/reasoningChaptersFull.ts`, `?? src/data/reasoningTopics.ts`, `?? src/data/splitPaneSets.ts`, `?? src/services/mistakeVaultService.ts`, `?? src/services/readinessService.ts`, `?? src/types/curriculum.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 13:43:18 (+05:30)] Complete RQE Workbench: All 38 Chapters (R:14, Q:14, E:10), 2,900 MCQs, SVG Blueprints, Mock Simulator, Arcade, SRS, Vault & Search (DONE)
- **Details:** oxlint 0 errors; tsc -b && vite build passed; 38 lazy JSON packs generated
- **Files Touched (25):** `M src/App.tsx`, `D src/components/Views/ModulePlaceholderView.tsx`, `?? public/data/`, `?? scripts/generate_english_packs.cjs`, `?? scripts/generate_quant_packs.cjs`, `?? scripts/generate_reasoning_packs.cjs`, `?? scripts/generate_syllogisms_pack.cjs`, `?? src/components/Common/SearchModal.tsx`, `?? src/components/VectorDiagrams/`, `?? src/components/Views/CheatsheetsView.tsx`, `?? src/components/Views/EnglishView.tsx`, `?? src/components/Views/FlashcardsView.tsx`, `?? src/components/Views/MistakeVaultView.tsx`, `?? src/components/Views/MockSimulatorView.tsx`, `?? src/components/Views/QuantView.tsx`, `?? src/components/Views/ReasoningView.tsx`, `?? src/components/Views/SpeedArcadeView.tsx`, `?? src/components/Views/SubjectWorkbench.tsx`, `?? src/data/englishChaptersFull.ts`, `?? src/data/quantChaptersFull.ts`, `?? src/data/reasoningChaptersFull.ts`, `?? src/data/reasoningTopics.ts`, `?? src/services/mistakeVaultService.ts`, `?? src/types/curriculum.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 13:27:23 (+05:30)] Upgrade Chapter 1 (Syllogisms) with Concept SVGs, Per-Question Venn SVGs & Aesthetic UI (DONE)
- **Details:** Added SyllogismVennDiagram.tsx (ConceptSVG + dynamic StatementSVG) and upgraded ReasoningView.tsx; lint & build passed
- **Files Touched (7):** `M src/App.tsx`, `?? public/data/`, `?? scripts/generate_syllogisms_pack.cjs`, `?? src/components/VectorDiagrams/`, `?? src/components/Views/ReasoningView.tsx`, `?? src/data/reasoningTopics.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 13:16:55 (+05:30)] Phase 2A: Reasoning 14-chapter syllabus + Chapter 1 (Syllogisms) deep dive & 125 MCQs (DONE)
- **Details:** 5 question types with theory, step-by-step examples, tips, memory hooks, and 25 MCQs/type; lint & build passed
- **Files Touched (6):** `M src/App.tsx`, `?? public/data/`, `?? scripts/generate_syllogisms_pack.cjs`, `?? src/components/Views/ReasoningView.tsx`, `?? src/data/reasoningTopics.ts`, `?? src/types/reasoning.ts`
- **Git HEAD:** `main` @ `c44697c`

### [2026-12-03 12:57:33 (+05:30)] Phase 1: Scaffold Prelims (RQE) shell, 12 themes, 6 fonts, motion system, and zero-state telemetry (DONE)
- **Details:** tsc -b && vite build passed (33.78s); oxlint 0 errors
- **Files Touched:** No working-tree file diffs
- **Git HEAD:** `master` @ `3d57eda`

<!-- AUTO:STEPS:END -->

---

## Complete File Inventory

<!-- AUTO:FILES:START -->
> Indexed **166** project files across **17** directories (excluding `node_modules/`, `dist/`, `.git/`).

### `(root)` (12 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `.gitignore` | 262 B | 26 | `c44697c` (2026-12-03) |
| `.oxlintrc.json` | 245 B | 9 | `c44697c` (2026-12-03) |
| `AGENTS.md` | 1.4 KB | 19 | `c44697c` (2026-12-03) |
| `index.html` | 1.7 KB | 23 | `c44697c` (2026-12-03) |
| `package-lock.json` | 64.2 KB | 2270 | `c44697c` (2026-12-03) |
| `package.json` | 811 B | 34 | `c44697c` (2026-12-03) |
| `PROJECT_LOG.md` | 78.8 KB | 724 | `c63f972` (2026-12-13) |
| `tsconfig.app.json` | 616 B | 25 | `c44697c` (2026-12-03) |
| `tsconfig.json` | 119 B | 8 | `c44697c` (2026-12-03) |
| `tsconfig.node.json` | 517 B | 22 | `c44697c` (2026-12-03) |
| `vite.config.ts` | 868 B | 38 | `c44697c` (2026-12-03) |
| `wrangler.jsonc` | 164 B | — | `c44697c` (2026-12-03) |

### `public` (2 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `public/manifest.json` | 738 B | 17 | `c44697c` (2026-12-03) |
| `public/sw.js` | 1.2 KB | 39 | `97fbd40` (2026-12-03) |

### `public/data/english` (10 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `public/data/english/cloze-test.json` | 288.9 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/error-spotting.json` | 348.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/idioms-phrases.json` | 290.6 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/odd-one-summary.json` | 456.2 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/para-jumbles.json` | 340.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/prepositions-voice.json` | 345.5 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/reading-comprehension.json` | 507.1 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/roots-one-word.json` | 263.9 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/sva-tenses-modifiers.json` | 326.2 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/english/vocabulary.json` | 256.4 KB | 1 | `87c9717` (2026-12-06) |

### `public/data/quant` (14 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `public/data/quant/algebra.json` | 216.1 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/averages-ages.json` | 250.0 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/data-interpretation.json` | 261.2 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/geometry.json` | 241.4 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/mensuration.json` | 249.4 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/number-system.json` | 231.5 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/pc-probability.json` | 246.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/percentages.json` | 287.6 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/profit-loss.json` | 271.1 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/progressions-logs-sets.json` | 209.2 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/ratio-mixtures.json` | 267.0 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/si-ci.json` | 252.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/time-work.json` | 282.9 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/quant/tsd-boats-trains.json` | 255.9 KB | 1 | `87c9717` (2026-12-06) |

### `public/data/reasoning` (14 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `public/data/reasoning/analytical-puzzles.json` | 266.6 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/blood-relations.json` | 313.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/clocks-calendars-cubes.json` | 267.3 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/coding-decoding.json` | 272.1 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/course-of-action.json` | 398.6 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/critical-reasoning.json` | 471.0 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/data-sufficiency.json` | 378.9 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/direction-sense.json` | 300.4 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/inequalities.json` | 335.8 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/non-verbal.json` | 243.1 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/order-ranking.json` | 243.7 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/seating-arrangement.json` | 345.5 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/series-analogy.json` | 223.4 KB | 1 | `87c9717` (2026-12-06) |
| `public/data/reasoning/syllogisms.json` | 843.3 KB | 1 | `87c9717` (2026-12-06) |

### `scripts` (8 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `scripts/audit_mcqs.cjs` | 2.6 KB | 71 | `87c9717` (2026-12-06) |
| `scripts/expand_10x_packs.cjs` | 3.0 KB | 107 | `87c9717` (2026-12-06) |
| `scripts/generate_english_packs.cjs` | 29.8 KB | 806 | `87c9717` (2026-12-06) |
| `scripts/generate_quant_packs.cjs` | 31.6 KB | 960 | `87c9717` (2026-12-06) |
| `scripts/generate_reasoning_packs.cjs` | 36.2 KB | 999 | `87c9717` (2026-12-06) |
| `scripts/generate_syllogisms_pack.cjs` | 13.7 KB | 329 | `87c9717` (2026-12-06) |
| `scripts/smoke_check.py` | 4.6 KB | — | `de82d85` (2026-12-10) |
| `scripts/updateProjectLog.cjs` | 10.2 KB | 345 | `c44697c` (2026-12-03) |

### `src` (3 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/App.tsx` | 5.8 KB | 169 | `e642069` (2026-12-11) |
| `src/index.css` | 28.5 KB | 1036 | `c63f972` (2026-12-13) |
| `src/main.tsx` | 479 B | 19 | `97fbd40` (2026-12-03) |

### `src/components/Common` (20 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/components/Common/ActivitySparkline.tsx` | 2.9 KB | 68 | `4e1e757` (2026-12-06) |
| `src/components/Common/AnimatedTelemetry.tsx` | 2.2 KB | 78 | `26ecce5` (2026-12-06) |
| `src/components/Common/BackToTopButton.tsx` | 1.4 KB | 37 | `26ecce5` (2026-12-06) |
| `src/components/Common/CelebrationPopup.tsx` | 3.1 KB | 79 | `bd9b325` (2026-12-06) |
| `src/components/Common/CompetencyRadarSVG.tsx` | 3.7 KB | 106 | `bd9b325` (2026-12-06) |
| `src/components/Common/DailyChallengeModal.tsx` | 9.9 KB | 242 | `7b91c52` (2026-12-07) |
| `src/components/Common/DailyFormulaCard.tsx` | 4.5 KB | 109 | `90c6aa8` (2026-12-11) |
| `src/components/Common/DailySpeakingWorkoutCard.tsx` | 9.6 KB | 225 | `01f8787` (2026-12-11) |
| `src/components/Common/EditorialMotionCards.tsx` | 16.9 KB | 458 | `c44697c` (2026-12-03) |
| `src/components/Common/ExamCountdownPill.tsx` | 2.7 KB | 86 | `967f4e4` (2026-12-10) |
| `src/components/Common/ExamScratchpadDrawer.tsx` | 17.2 KB | 416 | `53915c1` (2026-12-08) |
| `src/components/Common/MobilePreviewModal.tsx` | 6.1 KB | 149 | `e642069` (2026-12-11) |
| `src/components/Common/PillarMasteryCard.tsx` | 5.6 KB | 129 | `01f8787` (2026-12-11) |
| `src/components/Common/ProgressVaultModal.tsx` | 13.0 KB | 312 | `967f4e4` (2026-12-10) |
| `src/components/Common/ScrollProgressBar.tsx` | 473 B | 19 | `26ecce5` (2026-12-06) |
| `src/components/Common/SearchModal.tsx` | 7.7 KB | 174 | `7b91c52` (2026-12-07) |
| `src/components/Common/ShortcutsModal.tsx` | 4.8 KB | 133 | `4e1e757` (2026-12-06) |
| `src/components/Common/SkeletonCard.tsx` | 954 B | 25 | `1e2c247` (2026-12-06) |
| `src/components/Common/StudyHeatmapCard.tsx` | 6.2 KB | 160 | `90c6aa8` (2026-12-11) |
| `src/components/Common/ToastHost.tsx` | 2.4 KB | 60 | `8aa4206` (2026-12-06) |

### `src/components/Layout` (6 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/components/Layout/FloatingCommandDock.tsx` | 4.5 KB | 108 | `90c6aa8` (2026-12-11) |
| `src/components/Layout/Header.tsx` | 8.3 KB | 194 | `c63f972` (2026-12-13) |
| `src/components/Layout/HeaderFocusPopover.tsx` | 6.0 KB | 140 | `4e1e757` (2026-12-06) |
| `src/components/Layout/MobileBottomDock.tsx` | 2.0 KB | 50 | `3d2c1a7` (2026-12-06) |
| `src/components/Layout/Sidebar.tsx` | 8.8 KB | 234 | `c63f972` (2026-12-13) |
| `src/components/Layout/ThemeSelector.tsx` | 13.7 KB | 331 | `c63f972` (2026-12-13) |

### `src/components/MotionBrew` (16 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/components/MotionBrew/annotation-text.tsx` | 4.3 KB | 133 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/backspace-text.tsx` | 3.8 KB | 120 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/binary-text.tsx` | 3.1 KB | 100 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/blur-accordion.tsx` | 9.4 KB | 273 | `6ef6798` (2026-12-12) |
| `src/components/MotionBrew/blur-text.tsx` | 3.4 KB | 102 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/contour-lines.tsx` | 12.7 KB | 433 | `dc545e9` (2026-12-12) |
| `src/components/MotionBrew/flip-words.tsx` | 3.7 KB | 110 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/gradient-text.tsx` | 2.1 KB | 68 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/gravity-tag-pile.tsx` | 32.2 KB | 996 | `dc545e9` (2026-12-12) |
| `src/components/MotionBrew/highlight-text.tsx` | 3.4 KB | 98 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/hold-to-confirm.tsx` | 8.5 KB | 266 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/magnetic-button.tsx` | 6.3 KB | 205 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/rotating-text.tsx` | 8.1 KB | 241 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/shimmer-text.tsx` | 2.4 KB | 80 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/tilt-card.tsx` | 4.2 KB | 129 | `0c310cb` (2026-12-12) |
| `src/components/MotionBrew/wave-text.tsx` | 5.3 KB | 163 | `0c310cb` (2026-12-12) |

### `src/components/VectorDiagrams` (7 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/components/VectorDiagrams/DynamicQuestionSVG.tsx` | 26.4 KB | 478 | `87c9717` (2026-12-06) |
| `src/components/VectorDiagrams/EditorialAccentSVGs.tsx` | 7.8 KB | 313 | `01f8787` (2026-12-11) |
| `src/components/VectorDiagrams/ExplainerSvgRenderer.tsx` | 19.6 KB | 514 | `2dc8efb` (2026-12-11) |
| `src/components/VectorDiagrams/InteractiveSvgDrills.tsx` | 56.4 KB | 1345 | `2ffed51` (2026-12-11) |
| `src/components/VectorDiagrams/LanguageExplainerSVGs.tsx` | 10.2 KB | 194 | `422fe25` (2026-12-11) |
| `src/components/VectorDiagrams/SubjectConceptSVG.tsx` | 43.6 KB | 636 | `422fe25` (2026-12-11) |
| `src/components/VectorDiagrams/SyllogismVennDiagram.tsx` | 20.8 KB | 359 | `87c9717` (2026-12-06) |

### `src/components/Views` (15 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/components/Views/CheatsheetsView.tsx` | 24.9 KB | 487 | `dc545e9` (2026-12-12) |
| `src/components/Views/EnglishView.tsx` | 625 B | 19 | `97fbd40` (2026-12-03) |
| `src/components/Views/FlashcardsView.tsx` | 22.8 KB | 514 | `0c310cb` (2026-12-12) |
| `src/components/Views/GrammarLabView.tsx` | 33.8 KB | 771 | `0c310cb` (2026-12-12) |
| `src/components/Views/LandingPageView.tsx` | 52.2 KB | 1139 | `c63f972` (2026-12-13) |
| `src/components/Views/LearningGamesDeck.tsx` | 48.4 KB | 1196 | `e642069` (2026-12-11) |
| `src/components/Views/MistakeVaultView.tsx` | 22.7 KB | 522 | `6ef6798` (2026-12-12) |
| `src/components/Views/MockSimulatorView.tsx` | 45.6 KB | 1043 | `6ef6798` (2026-12-12) |
| `src/components/Views/OverviewView.tsx` | 21.9 KB | 520 | `dc545e9` (2026-12-12) |
| `src/components/Views/QuantView.tsx` | 723 B | 21 | `97fbd40` (2026-12-03) |
| `src/components/Views/ReasoningView.tsx` | 684 B | 20 | `97fbd40` (2026-12-03) |
| `src/components/Views/SpeedArcadeView.tsx` | 23.4 KB | 581 | `0c310cb` (2026-12-12) |
| `src/components/Views/SplitPaneSetsView.tsx` | 18.7 KB | 457 | `6ef6798` (2026-12-12) |
| `src/components/Views/SpokenEnglishView.tsx` | 77.7 KB | 1748 | `0c310cb` (2026-12-12) |
| `src/components/Views/SubjectWorkbench.tsx` | 63.1 KB | 1325 | `6ef6798` (2026-12-12) |

### `src/context` (1 file)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/context/ThemeContext.tsx` | 4.4 KB | 168 | `c63f972` (2026-12-13) |

### `src/data` (22 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/data/chapterDeepDives.ts` | 23.6 KB | 477 | `0743c86` (2026-12-07) |
| `src/data/chapterOverviews.ts` | 24.0 KB | 405 | `ebdc0ac` (2026-12-07) |
| `src/data/englishChaptersFull.ts` | 43.0 KB | 963 | `97fbd40` (2026-12-03) |
| `src/data/examProfiles.ts` | 2.7 KB | 97 | `c44697c` (2026-12-03) |
| `src/data/grammarLabData.ts` | 25.3 KB | 631 | `562cc63` (2026-12-10) |
| `src/data/grammarTransformData.ts` | 9.0 KB | 272 | `f95b052` (2026-12-11) |
| `src/data/quantChaptersFull.ts` | 53.5 KB | 1340 | `97fbd40` (2026-12-03) |
| `src/data/reasoningChaptersFull.ts` | 69.7 KB | 1766 | `97fbd40` (2026-12-03) |
| `src/data/reasoningTopics.ts` | 23.9 KB | 520 | `97fbd40` (2026-12-03) |
| `src/data/simpleExplanations.ts` | 586 B | 16 | `3748b7d` (2026-12-07) |
| `src/data/simpleExplanationsEnglish.ts` | 38.4 KB | 877 | `3748b7d` (2026-12-07) |
| `src/data/simpleExplanationsQuant.ts` | 48.6 KB | 1222 | `3748b7d` (2026-12-07) |
| `src/data/simpleExplanationsReasoning.ts` | 51.2 KB | 1249 | `8312986` (2026-12-06) |
| `src/data/splitPaneSets.ts` | 26.6 KB | 624 | `7f78b1f` (2026-12-07) |
| `src/data/spokenCoachData.ts` | 7.0 KB | 218 | `f95b052` (2026-12-11) |
| `src/data/spokenConversationsExtra.ts` | 9.2 KB | 218 | `d1134a9` (2026-12-10) |
| `src/data/spokenEnglishData.ts` | 40.8 KB | 1133 | `35c7fc3` (2026-12-10) |
| `src/data/spokenFluencyPack.ts` | 13.4 KB | 111 | `e73e842` (2026-12-11) |
| `src/data/spokenLinguisticMatrix.ts` | 23.0 KB | 151 | `795f395` (2026-12-10) |
| `src/data/spokenModalsData.ts` | 12.6 KB | 358 | `f95b052` (2026-12-11) |
| `src/data/spokenPracticeBank.ts` | 24.8 KB | 647 | `113d4d3` (2026-12-10) |
| `src/data/svgExplainerCatalog.ts` | 60.1 KB | 338 | `2dc8efb` (2026-12-11) |

### `src/lib` (1 file)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/lib/motionTokens.ts` | 3.4 KB | 158 | `87c9717` (2026-12-06) |

### `src/services` (12 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/services/celebrationService.ts` | 865 B | 28 | `8aa4206` (2026-12-06) |
| `src/services/chapterProgressService.ts` | 1.6 KB | 59 | `7f78b1f` (2026-12-07) |
| `src/services/dailyChallengeService.ts` | 2.6 KB | 80 | `4485a3c` (2026-12-07) |
| `src/services/flaggedQuestionsService.ts` | 1.8 KB | 70 | `7389783` (2026-12-10) |
| `src/services/grammarPracticeGenerator.ts` | 13.3 KB | 367 | `562cc63` (2026-12-10) |
| `src/services/mistakeVaultService.ts` | 1.6 KB | 67 | `0d0546e` (2026-12-06) |
| `src/services/mockEngine.ts` | 7.6 KB | 215 | `7b91c52` (2026-12-07) |
| `src/services/readinessService.ts` | 1.9 KB | 70 | `97fbd40` (2026-12-03) |
| `src/services/speedDrillEngine.ts` | 11.9 KB | 236 | `a31d45b` (2026-12-06) |
| `src/services/spokenPracticeGenerator.ts` | 7.8 KB | 210 | `795f395` (2026-12-10) |
| `src/services/studyActivityService.ts` | 4.5 KB | 149 | `c44697c` (2026-12-03) |
| `src/services/toastService.ts` | 823 B | 27 | `3d2c1a7` (2026-12-06) |

### `src/types` (3 files)

| File | Size | Lines | Last Commit |
| :--- | ---: | ---: | :--- |
| `src/types/curriculum.ts` | 1.2 KB | 63 | `97fbd40` (2026-12-03) |
| `src/types/reasoning.ts` | 1.2 KB | 59 | `97fbd40` (2026-12-03) |
| `src/types/rqe.ts` | 1.5 KB | 88 | `c63f972` (2026-12-13) |

<!-- AUTO:FILES:END -->

---

## Complete Git Commit History

<!-- AUTO:COMMITS:START -->
> Complete git history (**63** commits, newest first).

| # | Date | Commit | Files | Summary |
| ---: | :--- | :--- | ---: | :--- |
| 63 | 2026-12-13 | `c63f972` | 8 | feat(ui): apply Butterfly Pond design system across app shell and landing page |
| 62 | 2026-12-12 | `dc545e9` | 5 | feat(ui): add 2D physics GravityTagPile on Overview & ContourLines on Cheatsheets |
| 61 | 2026-12-12 | `6ef6798` | 7 | feat(ui): bring Motion Brew animations & BlurAccordion to all interior views |
| 60 | 2026-12-12 | `0c310cb` | 22 | feat(ui): integrate 13 Motion Brew animations across all views |
| 59 | 2026-12-11 | `ff3c933` | 3 | feat(ui): add US/UK/IN accent selector, filler highlighter & smart weak-area queue |
| 58 | 2026-12-11 | `e642069` | 7 | feat(ui): add scroll progress bar, spring modal & smooth transitions across app |
| 57 | 2026-12-11 | `2ffed51` | 4 | feat(ui): expand interactive clickable SVGs to 10 drills across RQE, Grammar & Spoken |
| 56 | 2026-12-11 | `320e094` | 4 | feat(ui): add 4 interactive clickable SVG drills in Grammar Lab & Speed Arcade |
| 55 | 2026-12-11 | `9d70563` | 2 | fix(ui): prevent mobile chapter card text squeeze and truncation |
| 54 | 2026-12-11 | `2dc8efb` | 7 | feat(ui): add 200 explainer SVGs across all 38 chapters, Grammar, Spoken & Visual Atlas |
| 53 | 2026-12-11 | `422fe25` | 6 | feat(ui): add 18 topic-specific explainer SVGs across RQE, Grammar & Spoken Labs |
| 52 | 2026-12-11 | `01f8787` | 10 | feat(ui): add animated editorial SVGs and microanimations across all views |
| 51 | 2026-12-11 | `90c6aa8` | 7 | feat(ui): add spring microanimations across Dock, Overview, Spoken & Grammar Labs |
| 50 | 2026-12-11 | `f95b052` | 4 | feat(practice): expand Transformations (20), Interview Qs (10), Ear Pairs (14) & Modals (30) |
| 49 | 2026-12-11 | `e73e842` | 3 | feat(spoken-english): add 64-chunk Fluency Phrasebook across 8 conversation stages |
| 48 | 2026-12-10 | `967f4e4` | 8 | feat(fluency): add Mock Interview Simulator, Ear Trainer, Sentence Transformations & Exam Countdown |
| 47 | 2026-12-10 | `35c7fc3` | 3 | feat(spoken-english): expand Speaking Prompts (15), Daily Vocab (24), Idioms (18) & Modal Drills (20) |
| 46 | 2026-12-10 | `2a720ff` | 4 | feat(overview): add Daily 5-Minute Spoken & Grammar Workout card |
| 45 | 2026-12-10 | `562cc63` | 3 | feat(grammar-lab): add Question Tags, Gerunds, Comparatives, Voice & Micro-Fixes |
| 44 | 2026-12-10 | `de82d85` | 9 | feat(grammar-lab): add Practical Grammar Lab with all 12 tenses, Used To & 500 MCQs |
| 43 | 2026-12-10 | `741553e` | 3 | feat(spoken-english): add Modal Verbs Mastery & Anti-Umm Live Mic Fluency Lab |
| 42 | 2026-12-10 | `795f395` | 3 | feat(spoken-english): scale to 5,079+ drills via 120-target linguistic matrix |
| 41 | 2026-12-10 | `fc86a44` | 2 | refactor(spoken-english): replace repetitive templates with 100% unique distinct-logic items |
| 40 | 2026-12-10 | `d1134a9` | 4 | feat(spoken-english): add 12 distinct real-life conversations & expand unique drill templates |
| 39 | 2026-12-10 | `5516c69` | 3 | feat(spoken-english): scale 10x to 31,600 items with O(1) lazy getters |
| 38 | 2026-12-10 | `90ce9a8` | 3 | feat(spoken-english): scale practice bank 40x to 3,160+ items via deterministic generator |
| 37 | 2026-12-10 | `113d4d3` | 3 | feat(spoken-english): add 35 Fill-Ups, 24 MCQs, 8 Case Studies & Say Instead tab |
| 36 | 2026-12-10 | `978c330` | 3 | feat(spoken-english): add 12 conversations, Fill-in-Blanks, Case Studies & Spoken MCQs |
| 35 | 2026-12-10 | `643c83c` | 9 | feat(spoken-english): add Daily Vocabulary & Conversational Fluency Lab section |
| 34 | 2026-12-10 | `7389783` | 7 | feat(vault-e2e): add Flagged Queue tab, Cross-Device Sync Token & functional E2E tests |
| 33 | 2026-12-10 | `8880b35` | 2 | feat(games): add Number Series Decoder & Interactive Grammar Error Spotter |
| 32 | 2026-12-10 | `aa42c16` | 2 | feat(passages-di): persist split-pane answers & add live set search |
| 31 | 2026-12-08 | `53915c1` | 2 | feat(tools): add Quick Solvers & calculation history to ExamScratchpadDrawer |
| 30 | 2026-12-08 | `ffffdc7` | 2 | feat(games): add Syllogism Lab concept game & expand RQE puzzle sets |
| 29 | 2026-12-08 | `bee42d9` | 3 | feat(games): add Game-Anything-inspired interactive RQE concept games |
| 28 | 2026-12-08 | `e5b92b9` | 5 | feat(ui): add marked.dev-inspired FloatingCommandDock & specular surface craft |
| 27 | 2026-12-07 | `7a177ce` | 5 | feat(ui): add Live Mobile Preview modal (375/390/430px) & Mistake Vault .md export |
| 26 | 2026-12-07 | `83f6bfe` | 2 | feat(flashcards): add custom SRS card creation, deletion, and live search |
| 25 | 2026-12-07 | `9fbe00b` | 5 | feat(ui): add StudyHeatmapCard, PillarMasteryCard, and DailyFormulaCard to Overview |
| 24 | 2026-12-07 | `35951ad` | 4 | feat(practice-sheets): MCQ Flag-for-Review filter & all-subject Cheatsheets Self-Test |
| 23 | 2026-12-07 | `4e1804e` | 3 | feat(vault-sheets): Progress Vault full JSON backup/restore & Cheatsheets Self-Test mode |
| 22 | 2026-12-07 | `0743c86` | 4 | content(deep-dive): bespoke Concept SVGs & 38-chapter Topper Playbooks |
| 21 | 2026-12-07 | `ebdc0ac` | 3 | content(chapters): Big-Picture Guides, Type Connections, Golden Rule & Pitfalls for all 38 chapters |
| 20 | 2026-12-07 | `7b91c52` | 7 | feat(custom-mock): Custom Chapters Mock Builder, direct Search chapter jump, Saved filter & Copy Q |
| 19 | 2026-12-07 | `4485a3c` | 4 | feat(daily): Daily 10 Mixed RQE Challenge modal & adaptive Weak Topic recommendations |
| 18 | 2026-12-07 | `7f78b1f` | 4 | feat(progress-sets): persistent chapter MCQ progress badges & 12 Split-Pane RC/DI/DILR sets |
| 17 | 2026-12-07 | `3748b7d` | 5 | content(english): plain-English explanations, whyItWorks & 90 easy examples across all 30 English types |
| 16 | 2026-12-06 | `8312986` | 5 | content(rq): plain-English explanations & 258 easy examples across all 86 Quant & Reasoning types |
| 15 | 2026-12-06 | `bd9b325` | 7 | ui(magic): CompetencyRadarSVG, Mock Zen Mode, Skill-Tree Path View, Confetti Burst & Exam Ticker |
| 14 | 2026-12-06 | `8aa4206` | 9 | ui(celebrations): cute spring XP/combo pop-ups & bouncy toast progress bars |
| 13 | 2026-12-06 | `4e1e757` | 6 | ui(studio): Pomodoro focus timer, ShortcutsModal (? key) & ActivitySparkline |
| 12 | 2026-12-06 | `1e2c247` | 7 | ui(studio): exam calculator & scratchpad drawer, MCQ skeletons & landing highlights |
| 11 | 2026-12-06 | `26ecce5` | 8 | ui(motion): ReadinessRing, AnimatedCounter, ScrollProgressBar, BackToTopButton & sliding type pills |
| 10 | 2026-12-06 | `3d2c1a7` | 11 | ui(polish): interactive landing demo, 2-col practice palette, mobile dock, keyboard search & toasts |
| 9 | 2026-12-06 | `c859f07` | 5 | feat(landing): dedicated LandingPageView with live SVG preview, 7 exams & studio showcase |
| 8 | 2026-12-06 | `f647579` | 7 | ui(modernize): glass header command bar, sliding sidebar, bento overview & sticky workbench |
| 7 | 2026-12-06 | `ff0a693` | 3 | feat(sets-sheets): Split-Pane timers & highlighter + Cheatsheets search, export & print |
| 6 | 2026-12-06 | `0d0546e` | 4 | feat(srs-vault): Mistake Vault re-practice & notes + 5-Box SRS due queues |
| 5 | 2026-12-06 | `a31d45b` | 3 | feat(arcade): procedural Speed Arcade sprints, combo streaks & personal bests |
| 4 | 2026-12-06 | `8b4c5d2` | 3 | feat(mock): section-locked multi-exam simulator across all 38 chapters |
| 3 | 2026-12-06 | `87c9717` | 53 | feat: 29k unique MCQs across 38 chapters, 5x parametric SVGs, header focus widget & audit |
| 2 | 2026-12-03 | `97fbd40` | 74 | feat: full RQE workbench (R:14, Q:14, E:10, 2900 MCQs, SVGs, Split-Pane, Simulator, PWA) |
| 1 | 2026-12-03 | `c44697c` | 29 | chore: Phase 1 scaffold (12 themes, 6 fonts, motion system, RQE shell) |
<!-- AUTO:COMMITS:END -->
