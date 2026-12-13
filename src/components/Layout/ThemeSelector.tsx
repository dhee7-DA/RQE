import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Palette, Sun, Moon, Sparkles, Feather, Check, Flame, Type } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import type { ThemeMode, FontMode } from '../../types/rqe';
import { popoverPanelVariants, springs } from '../../lib/motionTokens';

const THEMES: { id: ThemeMode; name: string; icon: React.ReactNode; desc: string; sampleColor: string; mode: 'Dark' | 'Light' }[] = [
  {
    id: 'pond',
    name: 'Butterfly Pond',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    desc: 'Pale ice #E1EBF7, Newsreader serif & obsidian OS cards',
    sampleColor: '#C6F432',
    mode: 'Light'
  },
  {
    id: 'monochrome',
    name: 'Monochrome',
    icon: <Moon className="w-3.5 h-3.5" />,
    desc: 'Stark graphite & pure dark contrast',
    sampleColor: '#ffffff',
    mode: 'Dark'
  },
  {
    id: 'ink',
    name: 'Mono Cyan',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    desc: 'Pitch dark black & vivid electric cyan',
    sampleColor: '#00f0ff',
    mode: 'Dark'
  },
  {
    id: 'pink',
    name: 'Mono Pink',
    icon: <Flame className="w-3.5 h-3.5" />,
    desc: 'Monochrome obsidian & hot pink neon',
    sampleColor: '#ff2d75',
    mode: 'Dark'
  },
  {
    id: 'carbon',
    name: 'Mono Emerald',
    icon: <Palette className="w-3.5 h-3.5" />,
    desc: 'Technical anthracite & emerald phosphor',
    sampleColor: '#10b981',
    mode: 'Dark'
  },
  {
    id: 'amber',
    name: 'Mono Amber',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    desc: 'Deep espresso dark & warm amber gold',
    sampleColor: '#f59e0b',
    mode: 'Dark'
  },
  {
    id: 'violet',
    name: 'Mono Violet',
    icon: <Sparkles className="w-3.5 h-3.5" />,
    desc: 'Midnight obsidian & electric violet',
    sampleColor: '#a855f7',
    mode: 'Dark'
  },
  {
    id: 'cobalt',
    name: 'Mono Cobalt',
    icon: <Moon className="w-3.5 h-3.5" />,
    desc: 'Deep navy-slate & crisp cobalt blue',
    sampleColor: '#3b82f6',
    mode: 'Dark'
  },
  {
    id: 'slate',
    name: 'Mono Slate',
    icon: <Sun className="w-3.5 h-3.5" />,
    desc: 'Pure light newsprint & stark charcoal',
    sampleColor: '#18181b',
    mode: 'Light'
  },
  {
    id: 'paper',
    name: 'Mono Crimson',
    icon: <Feather className="w-3.5 h-3.5" />,
    desc: 'Warm archival parchment & rubric crimson',
    sampleColor: '#991b1b',
    mode: 'Light'
  },
  {
    id: 'chalk',
    name: 'Mono Indigo',
    icon: <Sun className="w-3.5 h-3.5" />,
    desc: 'Architectural studio white & royal indigo',
    sampleColor: '#4f46e5',
    mode: 'Light'
  },
  {
    id: 'sage',
    name: 'Mono Sage',
    icon: <Feather className="w-3.5 h-3.5" />,
    desc: 'Botanical alabaster & forest emerald',
    sampleColor: '#047857',
    mode: 'Light'
  },
  {
    id: 'rose',
    name: 'Mono Rose',
    icon: <Sun className="w-3.5 h-3.5" />,
    desc: 'Crisp porcelain white & berry rose',
    sampleColor: '#be185d',
    mode: 'Light'
  }
];

const FONTS: { id: FontMode; label: string; sample: string; desc: string; fontFamily: string }[] = [
  { id: 'geist', label: 'Geist Sans', sample: 'Aa', desc: 'Modern geometric editorial typeface', fontFamily: "'Geist', sans-serif" },
  { id: 'geist-mono', label: 'Geist Mono', sample: '01', desc: 'Technical high-density tabular mono', fontFamily: "'Geist Mono', monospace" },
  { id: 'jetbrains', label: 'JetBrains', sample: 'fn', desc: 'Crisp developer monospace with ligatures', fontFamily: "'JetBrains Mono', monospace" },
  { id: 'bitcount-single', label: 'Bitcount Single', sample: '8b', desc: 'Retro pixel-matrix variable display font', fontFamily: "'Bitcount Single', monospace" },
  { id: 'patrick-hand', label: 'Patrick Hand', sample: 'Ab', desc: 'Warm handwritten notebook study script', fontFamily: "'Patrick Hand', cursive" },
  { id: 'alata', label: 'Alata', sample: 'Al', desc: 'Clean geometric humanist display sans', fontFamily: "'Alata', sans-serif" }
];

export const ThemeSelector: React.FC = () => {
  const { theme, setTheme, font, setFont } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'themes' | 'typography'>('themes');
  const containerRef = useRef<HTMLDivElement>(null);

  const currentTheme = THEMES.find((t) => t.id === theme) || THEMES[0];
  const currentFont = FONTS.find((f) => f.id === font) || FONTS[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        title={`Theme & Display: ${currentTheme.name} (${currentFont.label})`}
        aria-label="Theme and typography selector"
        className={`h-9 px-2.5 rounded-xl flex items-center gap-1.5 transition-[transform,background-color,border-color,box-shadow] duration-150 border btn-tactile shrink-0 cursor-pointer ${
          isOpen
            ? 'bg-[var(--bg-surface-elevated)] border-[var(--accent)] shadow-md ring-2 ring-[var(--accent)]/25'
            : 'bg-[var(--bg-surface)] hover:bg-[var(--bg-surface-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
        }`}
      >
        <Palette className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
        <span
          className="w-2.5 h-2.5 rounded-full ring-1 ring-black/25 dark:ring-white/30"
          style={{ backgroundColor: currentTheme.sampleColor }}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            variants={popoverPanelVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            className="fixed left-3 right-3 top-16 sm:absolute sm:left-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-80 rounded-2xl bg-[var(--bg-surface-elevated)] border border-[var(--border-strong)] shadow-2xl p-3 z-50 backdrop-blur-xl"
          >
            <div className="flex items-center p-1 rounded-xl bg-[var(--bg-base)] border border-[var(--border-subtle)] mb-3 relative">
              <button
                type="button"
                onClick={() => setActiveSubTab('themes')}
                className={`relative flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors z-10 cursor-pointer ${
                  activeSubTab === 'themes'
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {activeSubTab === 'themes' && (
                  <motion.span
                    layoutId="themeSelectorSubTab"
                    transition={springs.snappy}
                    className="absolute inset-0 rounded-lg bg-[var(--bg-surface-elevated)] shadow-sm border border-[var(--border-subtle)] -z-10"
                  />
                )}
                <Palette className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Theme Palettes</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveSubTab('typography')}
                className={`relative flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-mono font-bold transition-colors z-10 cursor-pointer ${
                  activeSubTab === 'typography'
                    ? 'text-[var(--text-primary)]'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                {activeSubTab === 'typography' && (
                  <motion.span
                    layoutId="themeSelectorSubTab"
                    transition={springs.snappy}
                    className="absolute inset-0 rounded-lg bg-[var(--bg-surface-elevated)] shadow-sm border border-[var(--border-subtle)] -z-10"
                  />
                )}
                <Type className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>Typography</span>
              </button>
            </div>

            {activeSubTab === 'themes' && (
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between px-1 pb-1 text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                  <span>Color Atmosphere</span>
                  <span>{THEMES.length} Presets</span>
                </div>
                <div className="flex flex-col gap-1 max-h-[380px] overflow-y-auto pr-0.5">
                  {THEMES.map((t) => {
                    const isActive = theme === t.id;
                    return (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setTheme(t.id)}
                        className={`flex items-center justify-between p-2 rounded-xl text-left transition-all btn-tactile cursor-pointer ${
                          isActive
                            ? 'bg-[var(--accent)]/10 text-[var(--text-primary)] border border-[var(--accent)]/40 shadow-sm'
                            : 'hover:bg-[var(--bg-base)] text-[var(--text-secondary)] border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-3.5 h-3.5 rounded-full ring-2 ring-black/30 shrink-0"
                            style={{ backgroundColor: t.sampleColor }}
                          />
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-bold text-[var(--text-primary)] font-mono">
                                {t.name}
                              </span>
                              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[var(--badge-bg)] text-[var(--text-muted)] border border-[var(--badge-border)]">
                                {t.mode}
                              </span>
                            </div>
                            <p className="text-[10px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                              {t.desc}
                            </p>
                          </div>
                        </div>

                        {isActive && (
                          <Check className="w-4 h-4 text-[var(--accent)] shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeSubTab === 'typography' && (
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between px-1 pb-1 text-[10px] font-mono text-[var(--text-muted)] uppercase tracking-wider">
                  <span>Display Typeface</span>
                  <span>{FONTS.length} Fonts</span>
                </div>
                <div className="flex flex-col gap-1.5 max-h-[380px] overflow-y-auto pr-0.5">
                  {FONTS.map((f) => {
                    const isActive = font === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setFont(f.id)}
                        className={`flex items-center justify-between p-2.5 rounded-xl text-left transition-all btn-tactile cursor-pointer ${
                          isActive
                            ? 'bg-[var(--accent)]/10 text-[var(--text-primary)] border border-[var(--accent)]/40 shadow-sm'
                            : 'hover:bg-[var(--bg-base)] text-[var(--text-secondary)] border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span
                            className="w-8 h-8 rounded-lg bg-[var(--bg-base)] border border-[var(--border-subtle)] flex items-center justify-center text-xs font-bold text-[var(--accent)] shrink-0"
                            style={{ fontFamily: f.fontFamily }}
                          >
                            {f.sample}
                          </span>
                          <div className="min-w-0">
                            <span
                              className="text-xs font-bold text-[var(--text-primary)] block"
                              style={{ fontFamily: f.fontFamily }}
                            >
                              {f.label}
                            </span>
                            <p className="text-[10px] text-[var(--text-muted)] line-clamp-1 mt-0.5">
                              {f.desc}
                            </p>
                          </div>
                        </div>

                        {isActive && (
                          <Check className="w-4 h-4 text-[var(--accent)] shrink-0 ml-2" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
