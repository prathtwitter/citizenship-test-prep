import { useParams, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { QUIZZES, getQuizQuestions } from '../data/questions';
import { chapters } from '../data/chapters';
import { useState, useMemo } from 'react';

export function QuizResultsPage() {
  const { quizNumber } = useParams<{ quizNumber: string }>();
  const { quizHistory } = useApp();
  const num = Number(quizNumber);
  const [showReview, setShowReview] = useState(false);

  const quiz = QUIZZES.find((q) => q.number === num);
  const attempt = quizHistory.attempts.filter((a) => a.quizNumber === num).slice(-1)[0];
  const questions = useMemo(() => (quiz ? getQuizQuestions(quiz) : []), [quiz]);

  if (!attempt || !quiz) return <div className="py-8 text-center text-gray-500">No results found</div>;

  const mins = Math.floor(attempt.timeUsedSeconds / 60);
  const secs = attempt.timeUsedSeconds % 60;

  return (
    <div className="py-4 space-y-6">
      <div className="text-center">
        <div className={`inline-flex items-center justify-center w-24 h-24 rounded-full text-3xl font-bold text-white ${attempt.passed ? 'bg-green-500' : 'bg-red-500'}`}>
          {attempt.score}/20
        </div>
        <div className={`text-xl font-bold mt-3 ${attempt.passed ? 'text-green-600' : 'text-red-600'}`}>
          {attempt.passed ? 'PASSED!' : 'NOT YET'}
        </div>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {attempt.passed ? 'You scored 75% or higher' : 'You need 15/20 (75%) to pass'}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Time: {mins}m {secs}s
        </p>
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
        <Link to={`/quiz/${num}`} className="flex-1 py-3 bg-red-600 text-white rounded-xl font-medium text-sm text-center hover:bg-red-700 transition-colors">
          Retake Quiz
        </Link>
        <Link to="/quiz" className="flex-1 py-3 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl font-medium text-sm text-center text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
          All Quizzes
        </Link>
      </div>
    </div>
  );
}
