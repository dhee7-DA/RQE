import React, { useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { ProgressVaultModal } from './components/Common/ProgressVaultModal';
import { SearchModal } from './components/Common/SearchModal';
import { OverviewView } from './components/Views/OverviewView';
import { ReasoningView } from './components/Views/ReasoningView';
import { QuantView } from './components/Views/QuantView';
import { EnglishView } from './components/Views/EnglishView';
import { SplitPaneSetsView } from './components/Views/SplitPaneSetsView';
import { MockSimulatorView } from './components/Views/MockSimulatorView';
import { SpeedArcadeView } from './components/Views/SpeedArcadeView';
import { FlashcardsView } from './components/Views/FlashcardsView';
import { MistakeVaultView } from './components/Views/MistakeVaultView';
import { CheatsheetsView } from './components/Views/CheatsheetsView';
import { LandingPageView } from './components/Views/LandingPageView';
import { MobileBottomDock } from './components/Layout/MobileBottomDock';
import { ToastHost } from './components/Common/ToastHost';
import { CelebrationPopup } from './components/Common/CelebrationPopup';
import { BackToTopButton } from './components/Common/BackToTopButton';
import { ExamScratchpadDrawer } from './components/Common/ExamScratchpadDrawer';
import { ShortcutsModal } from './components/Common/ShortcutsModal';
import { viewTransitionVariants } from './lib/motionTokens';
import type { ActiveViewTab } from './types/rqe';

const WorkspaceShell: React.FC = () => {
  const { activeTab, setActiveTab } = useTheme();
  const [showLanding, setShowLanding] = useState(true);
  const [calcOpen, setCalcOpen] = useState(false);

  const renderView = () => {
    switch (activeTab) {
      case 'overview':
        return <OverviewView />;
      case 'reasoning':
        return <ReasoningView />;
      case 'quant':
        return <QuantView />;
      case 'english':
        return <EnglishView />;
      case 'passages-sets':
        return <SplitPaneSetsView />;
      case 'mock-engine':
        return <MockSimulatorView />;
      case 'speed-arcade':
        return <SpeedArcadeView />;
      case 'flashcards':
        return <FlashcardsView />;
      case 'mistake-vault':
        return <MistakeVaultView />;
      case 'cheatsheets':
        return <CheatsheetsView />;
    }
  };

  if (showLanding) {
    return (
      <>
        <LandingPageView
          onEnterWorkbench={(tab?: ActiveViewTab) => {
            if (tab) setActiveTab(tab);
            setShowLanding(false);
          }}
        />
        <ProgressVaultModal />
        <SearchModal />
        <BackToTopButton />
        <ShortcutsModal />
        <CelebrationPopup />
        <ToastHost />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] workspace-ambient-bg text-[var(--text-primary)]">
      <Header
        onReturnHome={() => setShowLanding(true)}
        onOpenCalc={() => setCalcOpen(true)}
      />
      <div className="flex flex-1 min-w-0">
        <Sidebar />
        <main className="flex-1 min-w-0 p-3 pb-24 sm:p-6 md:pb-8 lg:p-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={viewTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {renderView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <MobileBottomDock />
      <ProgressVaultModal />
      <SearchModal />
      <ExamScratchpadDrawer open={calcOpen} onClose={() => setCalcOpen(false)} />
      <BackToTopButton />
      <ShortcutsModal />
      <CelebrationPopup />
      <ToastHost />
    </div>
  );
};

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <WorkspaceShell />
      </ThemeProvider>
    </MotionConfig>
  );
}

export default App;
