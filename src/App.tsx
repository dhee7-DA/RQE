import React from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { ProgressVaultModal } from './components/Common/ProgressVaultModal';
import { OverviewView } from './components/Views/OverviewView';
import { ModulePlaceholderView } from './components/Views/ModulePlaceholderView';
import { viewTransitionVariants } from './lib/motionTokens';

const WorkspaceShell: React.FC = () => {
  const { activeTab } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-base)] text-[var(--text-primary)]">
      <Header />
      <div className="flex flex-1 min-w-0">
        <Sidebar />
        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8 max-w-7xl mx-auto w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={viewTransitionVariants}
              initial="initial"
              animate="animate"
              exit="exit"
            >
              {activeTab === 'overview' ? (
                <OverviewView />
              ) : (
                <ModulePlaceholderView tab={activeTab} />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      <ProgressVaultModal />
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
