import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, Brain, Calculator, BookOpen, Timer } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { ActiveViewTab } from '../../types/rqe';
import { springs } from '../../lib/motionTokens';

const DOCK_ITEMS: { id: ActiveViewTab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Home', icon: <LayoutDashboard className="w-4 h-4" /> },
  { id: 'reasoning', label: 'R', icon: <Brain className="w-4 h-4" /> },
  { id: 'quant', label: 'Q', icon: <Calculator className="w-4 h-4" /> },
  { id: 'english', label: 'E', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'mock-engine', label: 'Mock', icon: <Timer className="w-4 h-4" /> },
];

export const MobileBottomDock: React.FC = () => {
  const { activeTab, setActiveTab } = useTheme();

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="md:hidden fixed bottom-3 left-3 right-3 z-30 glass-header border border-[var(--border-strong)] rounded-2xl p-1.5 shadow-xl flex items-center justify-around gap-1"
    >
      {DOCK_ITEMS.map((item) => {
        const isActive = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`relative flex-1 py-2 rounded-xl flex flex-col items-center justify-center gap-0.5 text-[10px] font-mono font-bold transition-colors cursor-pointer ${
              isActive ? 'text-[var(--accent-contrast)]' : 'text-[var(--text-secondary)]'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="mobile-bottom-dock-pill"
                transition={springs.snappy}
                className="absolute inset-0 rounded-xl bg-[var(--accent)] shadow-sm"
              />
            )}
            <span className="relative z-10">{item.icon}</span>
            <span className="relative z-10">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
