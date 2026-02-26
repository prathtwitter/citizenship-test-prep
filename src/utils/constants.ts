export const PASS_THRESHOLD = 15;
export const QUIZ_SIZE = 20;
export const TIMER_MINUTES = 45;
export const TIMER_SECONDS = TIMER_MINUTES * 60;
export const TOTAL_QUIZZES = 21;

export const STORAGE_KEYS = {
  PROGRESS: 'ct_progress',
  QUIZ_HISTORY: 'ct_quiz_history',
  SETTINGS: 'ct_settings',
} as const;

export const CHAPTER_COLORS: Record<string, string> = {
  ch01: '#dc2626',
  ch02: '#ea580c',
  ch03: '#d97706',
  ch04: '#65a30d',
  ch05: '#0891b2',
  ch06: '#2563eb',
  ch07: '#7c3aed',
  ch08: '#c026d3',
  ch09: '#e11d48',
  ch10: '#059669',
};
