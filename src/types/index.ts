export interface KeyFact {
  id: string;
  type: 'date' | 'person' | 'event' | 'definition' | 'law';
  text: string;
  highlight: string;
}

export interface Section {
  id: string;
  title: string;
  content: string;
  keyFacts: KeyFact[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  icon: string;
  estimatedMinutes: number;
  sections: Section[];
}

export interface Question {
  id: string;
  chapterId: string;
  text: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  number: number;
  title: string;
  questionIds: string[];
}

export interface ChapterProgress {
  started: boolean;
  completedSections: string[];
  completedAt?: string;
  lastReadSection?: string;
}

export interface StudyProgress {
  version: number;
  chapters: Record<string, ChapterProgress>;
}

export interface QuizAttempt {
  id: string;
  quizNumber: number;
  startedAt: string;
  completedAt: string;
  timeUsedSeconds: number;
  answers: Record<string, number>;
  score: number;
  passed: boolean;
  chapterBreakdown: Record<string, { correct: number; total: number }>;
}

export interface QuizHistory {
  version: number;
  attempts: QuizAttempt[];
}

export interface AppSettings {
  version: number;
  darkMode: boolean;
  fontSize: 'small' | 'medium' | 'large';
  showTimer: boolean;
}
