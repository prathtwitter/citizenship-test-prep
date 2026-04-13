import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ALL_QUESTIONS } from '../data/questions';
import { chapters } from '../data/chapters';
import { useQuizEngine } from '../hooks/useQuizEngine';
import type { Question } from '../types';

const REVIEW_QUIZ_NUMBER = 0;

/** Collect every question the user has ever answered incorrectly (deduplicated). */
function getIncorrectQuestions(
  attempts: { answers: Record<string, number> }[],
  allQuestions: Question[]
): Question[] {
  const questionMap = new Map(allQuestions.map((q) => [q.id, q]));
  const wrongIds = new Set<string>();

  for (const attempt of attempts) {
    for (const [qId, selected] of Object.entries(attempt.answers)) {
      const q = questionMap.get(qId);
      if (q && selected !== q.correctIndex) {
        wrongIds.add(qId);
      }
    }
  }

  // Return in the original pool order for consistency
  return allQuestions.filter((q) => wrongIds.has(q.id));
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function ReviewQuizPage() {
  const { quizHistory } = useApp();

  // Only consider regular quiz attempts (exclude previous review attempts)
  const regularAttempts = useMemo(
    () => quizHistory.attempts.filter((a) => a.quizNumber !== REVIEW_QUIZ_NUMBER),
    [quizHistory.attempts]
  );

  const questions = useMemo(
    () => getIncorrectQuestions(regularAttempts, ALL_QUESTIONS),
    [regularAttempts]
  );

  // No wrong answers — nothing to review
  if (questions.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-5xl mb-4">🎉</div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">No Mistakes to Review</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
          You haven't answered any questions incorrectly yet — or you haven't taken any quizzes.
        </p>
        <Link to="/quiz" className="inline-block mt-6 px-6 py-3 bg-red-600 text-white rounded-xl font-medium text-sm hover:bg-red-700 transition-colors">
          Back to Quizzes
        </Link>
      </div>
    );
  }

  return <ReviewQuizActive questions={questions} />;
}

/** Active quiz + results — separated so hooks are called unconditionally. */
function ReviewQuizActive({ questions }: { questions: Question[] }) {
  const engine = useQuizEngine(REVIEW_QUIZ_NUMBER, questions);
  const [showReview, setShowReview] = useState(false);

  // ── Results view ──────────────────────────────────────────────────────
  if (engine.isComplete && engine.result) {
    const attempt = engine.result;
    const mins = Math.floor(attempt.timeUsedSeconds / 60);
    const secs = attempt.timeUsedSeconds % 60;
    const total = questions.length;
    const passThreshold = Math.ceil(total * 0.75);
    const passed = attempt.score >= passThreshold;

    return (
      <div className="py-4 space-y-6">
        <div className="text-center">
          <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full text-3xl font-bold text-white ${passed ? 'bg-green-500' : 'bg-red-500'}`}>
            {attempt.score}/{total}
          </div>
          <div className={`text-xl font-bold mt-3 ${passed ? 'text-green-600' : 'text-red-600'}`}>
            {passed ? 'GREAT IMPROVEMENT!' : 'KEEP PRACTISING'}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            You reviewed {total} previously incorrect question{total !== 1 ? 's' : ''}
          </p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">Time: {mins}m {secs}s</p>
        </div>

        <div className="space-y-2">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">By Chapter</h3>
          {Object.entries(attempt.chapterBreakdown).map(([chId, data]) => {
            const ch = chapters.find((c) => c.id === chId);
            const pct = data.total > 0 ? (data.correct / data.total) * 100 : 0;
            return (
              <div key={chId} className="flex items-center gap-3 text-sm">
                <span className="w-32 truncate text-gray-600 dark:text-gray-400">{ch?.title || chId}</span>
                <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                  <div className={`h-2 rounded-full ${pct >= 75 ? 'bg-green-500' : pct >= 50 ? 'bg-amber-500' : 'bg-red-500'}`} style={{ width: `${pct}%` }} />
                </div>
                <span className="text-xs font-medium text-gray-500 dark:text-gray-400 w-10 text-right">{data.correct}/{data.total}</span>
              </div>
            );
          })}
        </div>

        <button
          onClick={() => setShowReview(!showReview)}
          className="w-full py-3 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 font-medium text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          {showReview ? 'Hide' : 'Review'} Answers
        </button>

        {showReview && (
          <div className="space-y-4">
            {questions.map((q, i) => {
              const selected = attempt.answers[q.id];
              const isCorrect = selected === q.correctIndex;
              return (
                <div key={q.id} className={`rounded-xl border-2 p-4 ${isCorrect ? 'border-green-200 dark:border-green-900' : 'border-red-200 dark:border-red-900'}`}>
                  <div className="flex items-start gap-2 mb-2">
                    <span className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`}>
                      {isCorrect ? '✓' : '✗'}
                    </span>
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-100">Q{i + 1}: {q.text}</p>
                  </div>
                  <div className="ml-8 space-y-1">
                    {q.options.map((opt, j) => (
                      <div
                        key={j}
                        className={`text-xs py-1 px-2 rounded ${
                          j === q.correctIndex
                            ? 'bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300 font-medium'
                            : j === selected && !isCorrect
                            ? 'bg-red-100 dark:bg-red-900/40 text-red-700 dark:text-red-300 line-through'
                            : 'text-gray-500 dark:text-gray-400'
                        }`}
                      >
                        {String.fromCharCode(65 + j)}) {opt}
                      </div>
                    ))}
                    <p className="text-xs text-blue-600 dark:text-blue-400 mt-2 italic">{q.explanation}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex gap-3">
          <Link to="/quiz/review" reloadDocument className="flex-1 py-3 bg-red-600 text-white rounded-xl font-medium text-sm text-center hover:bg-red-700 transition-colors">
            Retake Review
          </Link>
          <Link to="/quiz" className="flex-1 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl font-medium text-sm text-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            All Quizzes
          </Link>
        </div>
      </div>
    );
  }

  // ── Quiz view ─────────────────────────────────────────────────────────
  const q = engine.currentQuestion;
  const selectedAnswer = q ? engine.answers[q.id] : undefined;
  const isLowTime = engine.timeRemaining < 300;

  return (
    <div className="py-4 space-y-4">
      <div className="bg-orange-50 dark:bg-orange-950/30 rounded-lg px-3 py-2 text-xs text-orange-700 dark:text-orange-300 font-medium text-center">
        Review Mistakes — {questions.length} question{questions.length !== 1 ? 's' : ''} you previously got wrong
      </div>

      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Q {engine.currentIndex + 1}/{engine.totalQuestions}
        </span>
        <span className={`text-sm font-mono font-bold ${isLowTime ? 'text-red-600 animate-pulse' : 'text-gray-600 dark:text-gray-300'}`}>
          {formatTime(engine.timeRemaining)}
        </span>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {engine.answeredCount}/{engine.totalQuestions} answered
        </span>
      </div>

      <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
        <div className="bg-orange-500 h-1.5 rounded-full transition-all" style={{ width: `${((engine.currentIndex + 1) / engine.totalQuestions) * 100}%` }} />
      </div>

      {q && (
        <div className="space-y-4">
          <p className="text-lg font-semibold text-gray-800 dark:text-gray-100 leading-relaxed">{q.text}</p>
          <div className="space-y-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                onClick={() => engine.selectAnswer(q.id, i)}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all text-sm font-medium ${
                  selectedAnswer === i
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-950 text-orange-800 dark:text-orange-200'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border-2 mr-3 text-xs font-bold flex-shrink-0">
                  {String.fromCharCode(65 + i)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2">
        <button
          onClick={engine.prevQuestion}
          disabled={engine.currentIndex === 0}
          className="flex-1 py-3 rounded-xl font-medium text-sm border border-gray-300 dark:border-gray-700 text-gray-600 dark:text-gray-300 disabled:opacity-30 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
        >
          Previous
        </button>
        {engine.currentIndex < engine.totalQuestions - 1 ? (
          <button onClick={engine.nextQuestion} className="flex-1 py-3 rounded-xl font-medium text-sm bg-orange-500 text-white hover:bg-orange-600 transition-colors">
            Next
          </button>
        ) : (
          <button
            onClick={engine.submitQuiz}
            className="flex-1 py-3 rounded-xl font-medium text-sm bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            Submit Quiz
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 justify-center pt-2">
        {questions.map((_, i) => {
          const answered = engine.answers[questions[i].id] !== undefined;
          const isCurrent = i === engine.currentIndex;
          return (
            <button
              key={i}
              onClick={() => engine.goToQuestion(i)}
              className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${
                isCurrent
                  ? 'bg-orange-500 text-white ring-2 ring-orange-300'
                  : answered
                  ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-400 dark:text-gray-500'
              }`}
            >
              {i + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}
