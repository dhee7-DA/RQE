import React, { createContext, useContext, useEffect, useState } from 'react';
import type { ActiveViewTab, ExamTrackId, FontMode, ThemeMode } from '../types/rqe';

interface ThemeContextType {
  theme: ThemeMode;
  font: FontMode;
  setTheme: (theme: ThemeMode) => void;
  setFont: (font: FontMode) => void;
  activeTab: ActiveViewTab;
  setActiveTab: (tab: ActiveViewTab) => void;
  examTrack: ExamTrackId;
  setExamTrack: (track: ExamTrackId) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean | ((prev: boolean) => boolean)) => void;
  mobileMenuOpen: boolean;
  setMobileMenuOpen: (open: boolean | ((prev: boolean) => boolean)) => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  vaultModalOpen: boolean;
  setVaultModalOpen: (open: boolean) => void;
  bookmarkedTopics: string[];
  toggleBookmark: (topicId: string) => void;
  pendingChapterId: string | null;
  setPendingChapterId: (id: string | null) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const VALID_THEMES: ThemeMode[] = [
  'monochrome',
  'ink',
  'pink',
  'carbon',
  'amber',
  'violet',
  'cobalt',
  'slate',
  'paper',
  'chalk',
  'sage',
  'rose',
];

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem('rqe_theme') as ThemeMode | null;
      return saved && VALID_THEMES.includes(saved) ? saved : 'monochrome';
    } catch {
      return 'monochrome';
    }
  });

  const [font, setFont] = useState<FontMode>(() => {
    try {
      return (localStorage.getItem('rqe_font') as FontMode) || 'geist';
    } catch {
      return 'geist';
    }
  });

  const [activeTab, setActiveTab] = useState<ActiveViewTab>('overview');
  const [examTrack, setExamTrack] = useState<ExamTrackId>(() => {
    try {
      return (localStorage.getItem('rqe_exam_track') as ExamTrackId) || 'all';
    } catch {
      return 'all';
    }
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('rqe_sidebar_collapsed') === 'true';
    } catch {
      return false;
    }
  });

  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [vaultModalOpen, setVaultModalOpen] = useState<boolean>(false);

  const [bookmarkedTopics, setBookmarkedTopics] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('rqe_bookmarks');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('rqe_theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font', font);
    try {
      localStorage.setItem('rqe_font', font);
    } catch {
      // ignore
    }
  }, [font]);

  useEffect(() => {
    try {
      localStorage.setItem('rqe_exam_track', examTrack);
    } catch {
      // ignore
    }
  }, [examTrack]);

  useEffect(() => {
    try {
      localStorage.setItem('rqe_sidebar_collapsed', String(sidebarCollapsed));
    } catch {
      // ignore
    }
  }, [sidebarCollapsed]);

  const [pendingChapterId, setPendingChapterId] = useState<string | null>(null);

  const toggleBookmark = (topicId: string) => {
    setBookmarkedTopics((prev) => {
      const next = prev.includes(topicId)
        ? prev.filter((id) => id !== topicId)
        : [...prev, topicId];
      try {
        localStorage.setItem('rqe_bookmarks', JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        font,
        setTheme,
        setFont,
        activeTab,
        setActiveTab,
        examTrack,
        setExamTrack,
        sidebarCollapsed,
        setSidebarCollapsed,
        mobileMenuOpen,
        setMobileMenuOpen,
        searchOpen,
        setSearchOpen,
        vaultModalOpen,
        setVaultModalOpen,
        bookmarkedTopics,
        toggleBookmark,
        pendingChapterId,
        setPendingChapterId,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
