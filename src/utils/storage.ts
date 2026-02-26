import { StudyProgress, QuizHistory, AppSettings } from '../types';
import { STORAGE_KEYS } from './constants';

const DEFAULT_PROGRESS: StudyProgress = {
  version: 1,
  chapters: {},
};

const DEFAULT_QUIZ_HISTORY: QuizHistory = {
  version: 1,
  attempts: [],
};

const DEFAULT_SETTINGS: AppSettings = {
  version: 1,
  darkMode: false,
  fontSize: 'medium',
  showTimer: true,
};

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function save<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function loadProgress(): StudyProgress {
  return load(STORAGE_KEYS.PROGRESS, DEFAULT_PROGRESS);
}

export function saveProgress(data: StudyProgress): void {
  save(STORAGE_KEYS.PROGRESS, data);
}

export function loadQuizHistory(): QuizHistory {
  return load(STORAGE_KEYS.QUIZ_HISTORY, DEFAULT_QUIZ_HISTORY);
}

export function saveQuizHistory(data: QuizHistory): void {
  save(STORAGE_KEYS.QUIZ_HISTORY, data);
}

export function loadSettings(): AppSettings {
  return load(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
}

export function saveSettings(data: AppSettings): void {
  save(STORAGE_KEYS.SETTINGS, data);
}

export function resetAllData(): void {
  localStorage.removeItem(STORAGE_KEYS.PROGRESS);
  localStorage.removeItem(STORAGE_KEYS.QUIZ_HISTORY);
  localStorage.removeItem(STORAGE_KEYS.SETTINGS);
}
