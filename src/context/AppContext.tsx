import { createContext, useContext, ReactNode, useCallback } from 'react';
import { StudyProgress, QuizHistory, QuizAttempt, AppSettings } from '../types';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../utils/constants';

interface AppContextType {
  progress: StudyProgress;
  quizHistory: QuizHistory;
  settings: AppSettings;
  markSectionRead: (chapterId: string, sectionId: string) => void;
  markChapterComplete: (chapterId: string) => void;
  addQuizAttempt: (attempt: QuizAttempt) => void;
  updateSettings: (settings: Partial<AppSettings>) => void;
  resetAll: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

const DEFAULT_PROGRESS: StudyProgress = { version: 1, chapters: {} };
const DEFAULT_HISTORY: QuizHistory = { version: 1, attempts: [] };
const DEFAULT_SETTINGS: AppSettings = { version: 1, darkMode: false, fontSize: 'medium', showTimer: true };

export function AppProvider({ children }: { children: ReactNode }) {
  const [progress, setProgress] = useLocalStorage<StudyProgress>(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS);
  const [quizHistory, setQuizHistory] = useLocalStorage<QuizHistory>(STORAGE_KEYS.QUIZ_HISTORY, DEFAULT_HISTORY);
  const [settings, setSettings] = useLocalStorage<AppSettings>(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  const markSectionRead = useCallback((chapterId: string, sectionId: string) => {
    setProgress((prev) => {
      const ch = prev.chapters[chapterId] || { started: true, completedSections: [] };
      if (ch.completedSections.includes(sectionId)) return prev;
      return {
        ...prev,
        chapters: {
          ...prev.chapters,
          [chapterId]: {
            ...ch,
            started: true,
            completedSections: [...ch.completedSections, sectionId],
            lastReadSection: sectionId,
          },
        },
      };
    });
  }, [setProgress]);

  const markChapterComplete = useCallback((chapterId: string) => {
    setProgress((prev) => ({
      ...prev,
      chapters: {
        ...prev.chapters,
        [chapterId]: {
          ...prev.chapters[chapterId],
          started: true,
          completedSections: prev.chapters[chapterId]?.completedSections || [],
          completedAt: new Date().toISOString(),
        },
      },
    }));
  }, [setProgress]);

  const addQuizAttempt = useCallback((attempt: QuizAttempt) => {
    setQuizHistory((prev) => ({
      ...prev,
      attempts: [...prev.attempts, attempt],
    }));
  }, [setQuizHistory]);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...partial }));
  }, [setSettings]);

  const resetAll = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setQuizHistory(DEFAULT_HISTORY);
    setSettings(DEFAULT_SETTINGS);
  }, [setProgress, setQuizHistory, setSettings]);

  return (
    <AppContext.Provider value={{ progress, quizHistory, settings, markSectionRead, markChapterComplete, addQuizAttempt, updateSettings, resetAll }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
