import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  LayoutDashboard,
  Brain,
  Calculator,
  BookOpen,
  Timer,
  Zap,
  Layers,
  ShieldAlert,
  FileSpreadsheet,
  Columns2,
  PanelLeftClose,
  PanelLeftOpen,
  X,
  MessageCircle,
  BookCheck,
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { ActiveViewTab } from '../../types/rqe';
import { springs } from '../../lib/motionTokens';

interface NavItem {
  id: ActiveViewTab;
  label: string;
  badge?: string;
  icon: React.ReactNode;
}

const NAV_GROUPS: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Command',
    items: [
      { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    ],
  },
  {
    heading: 'RQE Pillars',
    items: [
      { id: 'reasoning', label: 'Reasoning (R)', badge: 'LR·AR', icon: <Brain className="w-4 h-4" /> },
      { id: 'quant', label: 'Quantitative (Q)', badge: 'QA·DI', icon: <Calculator className="w-4 h-4" /> },
      { id: 'english', label: 'English (E)', badge: 'RC·VA', icon: <BookOpen className="w-4 h-4" /> },
      { id: 'spoken-english', label: 'Spoken & Daily English', badge: 'Speak', icon: <MessageCircle className="w-4 h-4" /> },
      { id: 'grammar-lab', label: 'Grammar Lab', badge: 'Rules', icon: <BookCheck className="w-4 h-4" /> },
      { id: 'passages-sets', label: 'Passages & DI Sets', badge: 'Split', icon: <Columns2 className="w-4 h-4" /> },
    ],
  },
  {
    heading: 'Practice & Vault',
    items: [
      { id: 'mock-engine', label: 'Exam Simulator', badge: '7 Exams', icon: <Timer className="w-4 h-4" /> },
      { id: 'speed-arcade', label: 'Speed Arcade', icon: <Zap className="w-4 h-4" /> },
      { id: 'flashcards', label: '5-Box SRS', icon: <Layers className="w-4 h-4" /> },
      { id: 'mistake-vault', label: 'Mistake Vault', icon: <ShieldAlert className="w-4 h-4" /> },
      { id: 'cheatsheets', label: 'Cheatsheets', icon: <FileSpreadsheet className="w-4 h-4" /> },
    ],
  },
];

export const Sidebar: React.FC = () => {
  const {
    theme,
    activeTab,
    setActiveTab,
    sidebarCollapsed,
    setSidebarCollapsed,
    mobileMenuOpen,
    setMobileMenuOpen,
  } = useTheme();
  const isPond = theme === 'pond';

  const handleSelect = (id: ActiveViewTab) => {
    setActiveTab(id);
    setMobileMenuOpen(false);
  };

  const renderNavContent = (isMobile: boolean) => (
    <div className="flex flex-col h-full py-4 px-3 gap-5 overflow-y-auto no-scrollbar">
      {isMobile && (
        <div className="flex items-center justify-between px-2 pb-2 border-b border-[var(--border-subtle)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-[var(--accent)] text-[var(--accent-contrast)] font-mono font-black text-xs flex items-center justify-center">
              RQE
            </div>
            <span className="text-sm font-bold text-[var(--text-primary)]">PRELIMS (RQE)</span>
          </div>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation menu"
            className="w-9 h-9 rounded-xl bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      <div className="flex-1 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.heading} className="space-y-1.5">
            {(!sidebarCollapsed || isMobile) && (
              <div
                className={`px-2.5 text-[10px] font-mono font-bold uppercase tracking-wider ${
                  isPond ? 'text-zinc-400' : 'text-[var(--text-muted)]'
                }`}
              >
                {group.heading}
              </div>
            )}
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    title={sidebarCollapsed && !isMobile ? item.label : undefined}
                    className={`relative w-full flex items-center justify-between gap-2.5 px-2.5 py-2.5 rounded-xl text-xs font-medium transition-colors btn-tactile cursor-pointer ${
                      isActive
                        ? isPond
                          ? 'text-[#0d0f12] font-bold'
                          : 'text-[var(--accent-contrast)] font-bold'
                        : isPond
                        ? 'text-zinc-300 hover:text-white hover:bg-white/10'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)]'
                    }`}
                  >
                    {isActive && (
                      <motion.div
                        layoutId={isMobile ? 'sidebar-pill-mobile' : 'sidebar-pill-desktop'}
                        transition={springs.snappy}
                        className={`absolute inset-0 rounded-xl shadow-sm -z-0 ${
                          isPond ? 'bg-[#c6f432]' : 'bg-[var(--accent)]'
                        }`}
                      />
                    )}
                    <div className="relative z-10 flex items-center gap-2.5 min-w-0">
                      <span className="shrink-0">{item.icon}</span>
                      {(!sidebarCollapsed || isMobile) && (
                        <span className="truncate">{item.label}</span>
                      )}
                    </div>
                    {(!sidebarCollapsed || isMobile) && item.badge && (
                      <span
                        className={`relative z-10 text-[9px] font-mono px-1.5 py-0.5 rounded-md shrink-0 ${
                          isActive
                            ? isPond
                              ? 'bg-[#0d0f12]/15 text-[#0d0f12]'
                              : 'bg-black/20 text-[var(--accent-contrast)]'
                            : isPond
                            ? 'bg-white/10 text-zinc-300 border border-white/15'
                            : 'bg-[var(--badge-bg)] text-[var(--text-muted)] border border-[var(--badge-border)]'
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {!isMobile && (
        <button
          type="button"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          className={`w-full flex items-center justify-center gap-2 py-2.5 px-2.5 rounded-xl border text-xs font-mono btn-tactile cursor-pointer ${
            isPond
              ? 'bg-white/10 border-white/15 text-zinc-200 hover:bg-white/15'
              : 'bg-[var(--bg-surface-elevated)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}
        >
          {sidebarCollapsed ? (
            <PanelLeftOpen className="w-4 h-4" />
          ) : (
            <>
              <PanelLeftClose className="w-4 h-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r transition-[width] duration-200 ${
          isPond
            ? 'bg-[#0d0f12] border-[#232730] text-[#f4f6f8]'
            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
        } ${sidebarCollapsed ? 'w-16' : 'w-64'}`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer (390px friendly) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={springs.snappy}
              className={`relative w-72 max-w-[85vw] h-full border-r shadow-2xl z-10 ${
                isPond
                  ? 'bg-[#0d0f12] border-[#232730] text-[#f4f6f8]'
                  : 'bg-[var(--bg-surface)] border-[var(--border-strong)]'
              }`}
            >
              {renderNavContent(true)}
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
