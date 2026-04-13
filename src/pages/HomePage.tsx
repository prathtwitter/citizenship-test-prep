import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { chapters } from '../data/chapters';
import { ProgressRing } from '../components/common/ProgressRing';
import { QUIZZES } from '../data/questions';

export function HomePage() {
  const { progress, quizHistory } = useApp();

  const totalSections = chapters.reduce((sum, ch) => sum + ch.sections.length, 0);
  const completedSections = Object.values(progress.chapters).reduce((sum, ch) => sum + ch.completedSections.length, 0);
  const studyPercent = totalSections > 0 ? (completedSections / totalSections) * 100 : 0;

  const regularAttempts = quizHistory.attempts.filter((a) => a.quizNumber !== 0);
  const quizzesTaken = new Set(regularAttempts.map((a) => a.quizNumber)).size;
  const quizPercent = (quizzesTaken / QUIZZES.length) * 100;

  const overallPercent = (studyPercent + quizPercent) / 2;

  const lastAttempt = regularAttempts[regularAttempts.length - 1];

  const nextUnreadChapter = chapters.find((ch) => {
    const cp = progress.chapters[ch.id];
    return !cp || cp.completedSections.length < ch.sections.length;
  });

  const nextQuiz = QUIZZES.find((q) => !regularAttempts.some((a) => a.quizNumber === q.number));

  return (
    <div className="space-y-6 py-4">
      <div className="text-center">
        <div className="inline-block mb-3">
          <ProgressRing progress={overallPercent} size={140} strokeWidth={10}>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800 dark:text-gray-100">{Math.round(overallPercent)}%</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Overall</div>
            </div>
          </ProgressRing>
        </div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">Canadian Citizenship Prep</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Based on "Discover Canada" study guide</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
          <div className="text-2xl font-bold text-red-600">{Math.round(studyPercent)}%</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Chapters Read</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
          <div className="text-2xl font-bold text-blue-600">{quizzesTaken}/{QUIZZES.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Quizzes Done</div>
        </div>
      </div>

      {nextUnreadChapter && (
        <Link to={`/study/${nextUnreadChapter.id}`} className="block bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl p-4 hover:from-red-700 hover:to-red-800 transition-all">
          <div className="text-sm font-medium opacity-80">Continue Studying</div>
          <div className="text-lg font-bold mt-1">{nextUnreadChapter.icon} {nextUnreadChapter.title}</div>
        </Link>
      )}

      {nextQuiz && (
        <Link to={`/quiz/${nextQuiz.number}`} className="block bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl p-4 hover:from-blue-700 hover:to-blue-800 transition-all">
          <div className="text-sm font-medium opacity-80">Next Quiz</div>
          <div className="text-lg font-bold mt-1">Quiz #{nextQuiz.number}</div>
        </Link>
      )}

      {lastAttempt && (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
          <div className="text-sm text-gray-500 dark:text-gray-400">Last Quiz Result</div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-lg font-bold">Quiz #{lastAttempt.quizNumber}</span>
            <span className={`text-lg font-bold ${lastAttempt.passed ? 'text-green-600' : 'text-red-600'}`}>
              {lastAttempt.score}/20 {lastAttempt.passed ? 'PASS' : 'FAIL'}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
