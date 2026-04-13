import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { chapters } from '../data/chapters';

export function StudyPage() {
  const { progress } = useApp();

  return (
    <div className="space-y-3 py-4">
      <p className="text-sm text-gray-500 dark:text-gray-400">{chapters.length} chapters from "Discover Canada"</p>
      {chapters.map((ch) => {
        const cp = progress.chapters[ch.id];
        const read = cp?.completedSections.length || 0;
        const total = ch.sections.length;
        const pct = total > 0 ? (read / total) * 100 : 0;
        const done = pct === 100;

        return (
          <Link
            key={ch.id}
            to={`/study/${ch.id}`}
            className={`block bg-white dark:bg-gray-900 rounded-xl p-4 border transition-all hover:shadow-md ${
              done ? 'border-green-300 dark:border-green-800' : 'border-gray-200 dark:border-gray-800'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{ch.icon}</span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-gray-400 dark:text-gray-500">CH {ch.number}</span>
                  {done && <span className="text-xs bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 px-2 py-0.5 rounded-full font-medium">Complete</span>}
                </div>
                <div className="font-semibold text-gray-800 dark:text-gray-100 truncate">{ch.title}</div>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div className="bg-red-600 h-1.5 rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                  </div>
                  <span className="text-xs text-gray-400 dark:text-gray-500 whitespace-nowrap">{read}/{total}</span>
                </div>
              </div>
              <span className="text-xs text-gray-400 dark:text-gray-500">{ch.estimatedMinutes}m</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
