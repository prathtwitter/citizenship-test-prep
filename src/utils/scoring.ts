import { Question, QuizAttempt } from '../types';
import { PASS_THRESHOLD } from './constants';

export function calculateScore(
  questions: Question[],
  answers: Record<string, number>
): { score: number; passed: boolean; chapterBreakdown: Record<string, { correct: number; total: number }> } {
  let score = 0;
  const chapterBreakdown: Record<string, { correct: number; total: number }> = {};

  for (const q of questions) {
    if (!chapterBreakdown[q.chapterId]) {
      chapterBreakdown[q.chapterId] = { correct: 0, total: 0 };
    }
    chapterBreakdown[q.chapterId].total++;

    if (answers[q.id] === q.correctIndex) {
      score++;
      chapterBreakdown[q.chapterId].correct++;
    }
  }

  return { score, passed: score >= PASS_THRESHOLD, chapterBreakdown };
}

export function getAverageScore(attempts: QuizAttempt[]): number {
  if (attempts.length === 0) return 0;
  return Math.round(attempts.reduce((sum, a) => sum + a.score, 0) / attempts.length);
}

export function getBestScore(attempts: QuizAttempt[]): number {
  if (attempts.length === 0) return 0;
  return Math.max(...attempts.map((a) => a.score));
}

export function getPassRate(attempts: QuizAttempt[]): number {
  if (attempts.length === 0) return 0;
  return Math.round((attempts.filter((a) => a.passed).length / attempts.length) * 100);
}

export function getChapterAccuracy(attempts: QuizAttempt[]): Record<string, number> {
  const totals: Record<string, { correct: number; total: number }> = {};

  for (const attempt of attempts) {
    for (const [ch, data] of Object.entries(attempt.chapterBreakdown)) {
      if (!totals[ch]) totals[ch] = { correct: 0, total: 0 };
      totals[ch].correct += data.correct;
      totals[ch].total += data.total;
    }
  }

  const result: Record<string, number> = {};
  for (const [ch, data] of Object.entries(totals)) {
    result[ch] = data.total > 0 ? Math.round((data.correct / data.total) * 100) : 0;
  }
  return result;
}
