import { useParams, useNavigate } from 'react-router-dom';
import { useQuizEngine } from '../hooks/useQuizEngine';
import { QUIZZES, getQuizQuestions } from '../data/questions';
import { useMemo } from 'react';

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function QuizPage() {
  const { quizNumber } = useParams<{ quizNumber: string }>();
  const navigate = useNavigate();
  const num = Number(quizNumber);
  const quiz = QUIZZES.find((q) => q.number === num);
  const questions = useMemo(() => (quiz ? getQuizQuestions(quiz) : []), [quiz]);

  const engine = useQuizEngine(num, questions);

  if (!quiz) return <div className="py-8 text-center text-gray-500">Quiz not found</div>;

  if (engine.isComplete) {
    navigate(`/quiz/${num}/results`, { replace: true });
    return null;
  }

  const q = engine.currentQuestion;
  const selectedAnswer = q ? engine.answers[q.id] : undefined;
  const isLowTime = engine.timeRemaining < 300;

  return (
    <div className="py-4 space-y-4">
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
        <div className="bg-red-600 h-1.5 rounded-full transition-all" style={{ width: `${((engine.currentIndex + 1) / engine.totalQuestions) * 100}%` }} />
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
                    ? 'border-red-600 bg-red-50 dark:bg-red-950 text-red-800 dark:text-red-200'
                    : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-300 hover:border-gray-300 dark:hover:border-gray-600'
                }`}
              >
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full border-2 mr-3 text-xs font-bold flex-shrink-0 {selectedAnswer === i ? 'border-red-600 bg-red-600 text-white' : 'border-gray-300 dark:border-gray-600'}">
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
          <button onClick={engine.nextQuestion} className="flex-1 py-3 rounded-xl font-medium text-sm bg-red-600 text-white hover:bg-red-700 transition-colors">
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
                  ? 'bg-red-600 text-white ring-2 ring-red-300'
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
