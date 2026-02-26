import { useApp } from '../context/AppContext';
import { useState } from 'react';

export function SettingsPage() {
  const { settings, updateSettings, resetAll, quizHistory, progress } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  const totalSections = Object.values(progress.chapters).reduce((sum, ch) => sum + ch.completedSections.length, 0);

  return (
    <div className="py-4 space-y-6">
      <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 divide-y divide-gray-100 dark:divide-gray-800">
        <div className="p-4 flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-800 dark:text-gray-100">Dark Mode</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Toggle dark theme</div>
          </div>
          <button
            onClick={() => {
              const next = !settings.darkMode;
              updateSettings({ darkMode: next });
              document.documentElement.classList.toggle('dark', next);
            }}
            className={`w-12 h-7 rounded-full transition-colors relative ${settings.darkMode ? 'bg-red-600' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-white shadow absolute top-1 transition-transform ${settings.darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>

        <div className="p-4 flex items-center justify-between">
          <div>
            <div className="font-medium text-gray-800 dark:text-gray-100">Show Timer</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Display countdown during quizzes</div>
          </div>
          <button
            onClick={() => updateSettings({ showTimer: !settings.showTimer })}
            className={`w-12 h-7 rounded-full transition-colors relative ${settings.showTimer ? 'bg-red-600' : 'bg-gray-300 dark:bg-gray-600'}`}
          >
            <span className={`block w-5 h-5 rounded-full bg-white shadow absolute top-1 transition-transform ${settings.showTimer ? 'translate-x-6' : 'translate-x-1'}`} />
          </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-xl p-4 border border-gray-200 dark:border-gray-800">
        <h3 className="font-medium text-gray-800 dark:text-gray-100 mb-2">Your Data</h3>
        <div className="text-sm text-gray-500 dark:text-gray-400 space-y-1">
          <div>Sections read: {totalSections}</div>
          <div>Quiz attempts: {quizHistory.attempts.length}</div>
          <div>Storage: localStorage (on-device only)</div>
        </div>
      </div>

      <div className="bg-red-50 dark:bg-red-950/30 rounded-xl p-4 border border-red-200 dark:border-red-800">
        {!confirmReset ? (
          <button onClick={() => setConfirmReset(true)} className="w-full text-red-600 font-medium text-sm">
            Reset All Progress
          </button>
        ) : (
          <div className="space-y-3 text-center">
            <p className="text-sm text-red-700 dark:text-red-300 font-medium">This will delete ALL your progress and quiz history. This cannot be undone.</p>
            <div className="flex gap-3">
              <button onClick={() => setConfirmReset(false)} className="flex-1 py-2 rounded-lg border border-gray-300 dark:border-gray-700 text-sm font-medium text-gray-600 dark:text-gray-300">
                Cancel
              </button>
              <button
                onClick={() => { resetAll(); setConfirmReset(false); }}
                className="flex-1 py-2 rounded-lg bg-red-600 text-white text-sm font-medium"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="text-center text-xs text-gray-400 dark:text-gray-600 space-y-1">
        <p>Canadian Citizenship Test Prep</p>
        <p>Based on "Discover Canada" study guide</p>
        <p>Built for personal study use</p>
      </div>
    </div>
  );
}
