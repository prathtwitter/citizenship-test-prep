import { useState, useCallback, useEffect, useRef } from 'react';
import { Question, QuizAttempt } from '../types';
import { TIMER_SECONDS } from '../utils/constants';
import { calculateScore } from '../utils/scoring';
import { useApp } from '../context/AppContext';

interface QuizState {
  currentIndex: number;
  answers: Record<string, number>;
  timeRemaining: number;
  isComplete: boolean;
  result: QuizAttempt | null;
}

export function useQuizEngine(quizNumber: number, questions: Question[]) {
  const { addQuizAttempt } = useApp();
  const startTime = useRef(new Date().toISOString());
  const autoSubmitRef = useRef(false);

  const [state, setState] = useState<QuizState>({
    currentIndex: 0,
    answers: {},
    timeRemaining: TIMER_SECONDS,
    isComplete: false,
    result: null,
  });

  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    if (state.isComplete) return;
    timerRef.current = setInterval(() => {
      setState((prev) => {
        if (prev.timeRemaining <= 1) {
          clearInterval(timerRef.current);
          autoSubmitRef.current = true;
          return { ...prev, timeRemaining: 0 };
        }
        return { ...prev, timeRemaining: prev.timeRemaining - 1 };
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [state.isComplete]);

  const selectAnswer = useCallback((questionId: string, optionIndex: number) => {
    setState((prev) => ({
      ...prev,
      answers: { ...prev.answers, [questionId]: optionIndex },
    }));
  }, []);

  const nextQuestion = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex: Math.min(prev.currentIndex + 1, questions.length - 1),
    }));
  }, [questions.length]);

  const prevQuestion = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentIndex: Math.max(prev.currentIndex - 1, 0),
    }));
  }, []);

  const goToQuestion = useCallback((index: number) => {
    setState((prev) => ({ ...prev, currentIndex: index }));
  }, []);

  const submitQuiz = useCallback(() => {
    clearInterval(timerRef.current);
    const { score, passed, chapterBreakdown } = calculateScore(questions, state.answers);
    const attempt: QuizAttempt = {
      id: crypto.randomUUID(),
      quizNumber,
      startedAt: startTime.current,
      completedAt: new Date().toISOString(),
      timeUsedSeconds: TIMER_SECONDS - state.timeRemaining,
      answers: state.answers,
      score,
      passed,
      chapterBreakdown,
    };
    addQuizAttempt(attempt);
    setState((prev) => ({ ...prev, isComplete: true, result: attempt }));
  }, [questions, state.answers, state.timeRemaining, quizNumber, addQuizAttempt]);

  // Auto-submit when timer expires (via setTimeout to avoid render-cycle issues)
  useEffect(() => {
    if (autoSubmitRef.current && !state.isComplete) {
      autoSubmitRef.current = false;
      setTimeout(() => submitQuiz(), 0);
    }
  }, [state.timeRemaining, state.isComplete, submitQuiz]);

  return {
    ...state,
    currentQuestion: questions[state.currentIndex],
    totalQuestions: questions.length,
    answeredCount: Object.keys(state.answers).length,
    selectAnswer,
    nextQuestion,
    prevQuestion,
    goToQuestion,
    submitQuiz,
  };
}
