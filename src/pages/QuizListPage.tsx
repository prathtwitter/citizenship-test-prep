import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { QUIZZES, ALL_QUESTIONS } from '../data/questions';

export function QuizListPage() {
  const { quizHistory } = useApp();

  const mainQuizzes = QUIZZES.filter((q) => q.number <= 21);
  const bonusQuizzes = QUIZZES.filter((q) => q.number > 21);

  // Count unique questions the user has answered incorrectly across all regular attempts
  const mistakeCount = useMemo(() => {
    const questionMap = new Map(ALL_QUESTIONS.map((q) => [q.id, q]));
    const wrongIds = new Set<string>();
    for (const attempt of quizHistory.attempts) {
      if (attempt.quizNumber === 0) continue; // skip review attempts
      for (const [qId, selected] of Object.entries(attempt.answers)) {
        const q = questionMap.get(qId);
        if (q && selected !== q.correctIndex) wrongIds.add(qId);
      }
    }
    return wrongIds.size;
  }, [quizHistory.attempts]);

  const renderQuizCard = (quiz: typeof QUIZZES[number]) => {
    const attempts = quizHistory.attempts.filter((a) => a.quizNumber === quiz.number);
    const best = attempts.length > 0 ? Math.max(...attempts.map((a) => a.score)) : null;
    const passed = attempts.some((a) => a.passed);
    const isBonus = quiz.number > 21;

    return (
      <Link
        key={quiz.id}
        to={`/quiz/${quiz.number}`}
        className={`block bg-white dark:bg-gray-900 rounded-xl p-4 border transition-all hover:shadow-md ${
          passed ? 'border-green-300 dark:border-green-800' : isBonus ? 'border-amber-200 dark:border-amber-800' : 'border-gray-200 dark:border-gray-800'
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-800 dark:text-gray-100">Quiz #{quiz.number}</span>
              {isBonus && (
                <span className="text-[10px] bg-amber-100 dark:bg-amber-900 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-semibold uppercase tracking-wide">Bonus</span>
              )}
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">{quiz.title}</div>
          </div>
          <div className="text-right">
            {best !== null ? (
              <>
                <div className={`text-lg font-bold ${passed ? 'text-green-600' : 'text-red-600'}`}>{best}/20</div>
                <div className={`text-xs font-medium ${passed ? 'text-green-600' : 'text-red-500'}`}>
                  {passed ? 'PASSED' : 'RETRY'}
                </div>
                <div className="text-xs text-gray-400 dark:text-gray-500">{attempts.length} attempt{attempts.length !== 1 ? 's' : ''}</div>
              </>
            ) : (
              <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full font-medium">NEW</span>
            )}
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="space-y-3 py-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">{QUIZZES.length} quizzes, 20 questions each, 75% to pass</p>

      {mistakeCount > 0 && (
        <Link
          to="/quiz/review"
          className="block bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl p-4 hover:from-orange-600 hover:to-orange-700 transition-all shadow-sm"
        >
          <div className="flex items-center justify-between">
            <div>
              <div className="font-bold text-base">Review Mistakes</div>
              <div className="text-xs text-orange-100 mt-0.5">Practise the {mistakeCount} question{mistakeCount !== 1 ? 's' : ''} you got wrong</div>
            </div>
            <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center text-lg font-bold">
              {mistakeCount}
            </div>
          </div>
        </Link>
      )}

      {mainQuizzes.map(renderQuizCard)}

      {bonusQuizzes.length > 0 && (
        <>
          <div className="flex items-center gap-3 pt-4 pb-1">
            <div className="flex-1 h-px bg-amber-300 dark:bg-amber-700" />
            <span className="text-xs font-semibold text-amber-600 dark:text-amber-400 uppercase tracking-wider">Gap Practice</span>
            <div className="flex-1 h-px bg-amber-300 dark:bg-amber-700" />
          </div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Extra quizzes targeting topics underrepresented in the main set.</p>
          {bonusQuizzes.map(renderQuizCard)}
        </>
      )}
    </div>
  );
}
