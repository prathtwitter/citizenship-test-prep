import { useApp } from '../context/AppContext';
import { chapters } from '../data/chapters';
import { getAverageScore, getBestScore, getPassRate, getChapterAccuracy } from '../utils/scoring';
import { ProgressRing } from '../components/common/ProgressRing';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, Cell, Tooltip } from 'recharts';
import { CHAPTER_COLORS } from '../utils/constants';

export function DashboardPage() {
  const { quizHistory } = useApp();
  // Exclude review-mistakes attempts (quizNumber 0) from regular stats
  const attempts = quizHistory.attempts.filter((a) => a.quizNumber !== 0);

  const avg = getAverageScore(attempts);
  const best = getBestScore(attempts);
  const passRate = getPassRate(attempts);
  const chapterAcc = getChapterAccuracy(attempts);

  const trendData = attempts.map((a, i) => ({
    name: `#${i + 1}`,
    score: a.score,
    pass: 15,
  }));

  const chapterData = chapters.map((ch) => ({
    name: ch.title.length > 12 ? ch.title.slice(0, 12) + '...' : ch.title,
    accuracy: chapterAcc[ch.id] || 0,
    id: ch.id,
  }));

  const weakChapters = chapters
    .filter((ch) => (chapterAcc[ch.id] || 0) < 75 && chapterAcc[ch.id] !== undefined)
    .sort((a, b) => (chapterAcc[a.id] || 0) - (chapterAcc[b.id] || 0));

  if (attempts.length === 0) {
    return (
      <div className="py-16 text-center">
        <div className="text-5xl mb-4">📊</div>
        <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100">No Data Yet</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Take a quiz to see your performance stats</p>
      </div>
    );
  }

  return (
    <div className="py-4 space-y-6">
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 text-center">
          <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{attempts.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Quizzes Taken</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 text-center">
          <div className="text-2xl font-bold text-gray-800 dark:text-gray-100">{avg}/20</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Avg Score</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 text-center">
          <div className="text-2xl font-bold text-green-600">{best}/20</div>
          <div className="text-xs text-gray-500 dark:text-gray-400">Best Score</div>
        </div>
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800 text-center">
          <ProgressRing progress={passRate} size={48} strokeWidth={4} className="mx-auto">
            <span className="text-xs font-bold">{passRate}%</span>
          </ProgressRing>
          <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">Pass Rate</div>
        </div>
      </div>

      {trendData.length > 1 && (
        <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
          <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Score Trend</h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis domain={[0, 20]} tick={{ fontSize: 11 }} />
              <Tooltip />
              <Line type="monotone" dataKey="pass" stroke="#d1d5db" strokeDasharray="5 5" dot={false} name="Pass Line" />
              <Line type="monotone" dataKey="score" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626', r: 4 }} name="Score" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
        <h3 className="text-sm font-semibold text-gray-600 dark:text-gray-400 mb-3">Chapter Accuracy</h3>
        <ResponsiveContainer width="100%" height={320}>
          <BarChart data={chapterData} layout="vertical" margin={{ left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 10 }} />
            <YAxis type="category" dataKey="name" width={100} tick={{ fontSize: 10 }} />
            <Tooltip />
            <Bar dataKey="accuracy" radius={[0, 4, 4, 0]} name="Accuracy %">
              {chapterData.map((entry) => (
                <Cell key={entry.id} fill={CHAPTER_COLORS[entry.id] || '#dc2626'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {weakChapters.length > 0 && (
        <div className="bg-amber-50 dark:bg-amber-950/30 rounded-xl p-4 border border-amber-200 dark:border-amber-800">
          <h3 className="text-sm font-semibold text-amber-800 dark:text-amber-300 mb-2">Weak Areas — Focus Here</h3>
          {weakChapters.map((ch) => (
            <div key={ch.id} className="flex items-center justify-between text-sm py-1">
              <span className="text-gray-700 dark:text-gray-300">{ch.icon} {ch.title}</span>
              <span className="text-red-600 font-medium">{chapterAcc[ch.id]}%</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
