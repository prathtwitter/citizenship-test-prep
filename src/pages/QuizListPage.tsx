import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { QUIZZES } from '../data/questions';

export function QuizListPage() {
  const { quizHistory } = useApp();

  return (
    <div className="space-y-3 py-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">{QUIZZES.length} quizzes, 20 questions each, 75% to pass</p>
      {QUIZZES.map((quiz) => {
        const attempts = quizHistory.attempts.filter((a) => a.quizNumber === quiz.number);
        const best = attempts.length > 0 ? Math.max(...attempts.map((a) => a.score)) : null;
        const passed = attempts.some((a) => a.passed);

        return (
          <Link
            key={quiz.id}
            to={`/quiz/${quiz.number}`}
            className={`block bg-white dark:bg-gray-900 rounded-xl p-4 border transition-all hover:shadow-md ${
              passed ? 'border-green-300 dark:border-green-800' : 'border-gray-200 dark:border-gray-800'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-semibold text-gray-800 dark:text-gray-100">Quiz #{quiz.number}</div>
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
      })}
    </div>
  );
}
