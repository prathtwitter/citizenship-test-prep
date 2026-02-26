import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { chapters } from '../data/chapters';
import { useState } from 'react';

const FACT_COLORS: Record<string, string> = {
  date: 'border-blue-500 bg-blue-50 dark:bg-blue-950',
  person: 'border-green-500 bg-green-50 dark:bg-green-950',
  event: 'border-amber-500 bg-amber-50 dark:bg-amber-950',
  definition: 'border-purple-500 bg-purple-50 dark:bg-purple-950',
  law: 'border-red-500 bg-red-50 dark:bg-red-950',
};

export function ChapterPage() {
  const { chapterId } = useParams<{ chapterId: string }>();
  const navigate = useNavigate();
  const { progress, markSectionRead, markChapterComplete } = useApp();
  const chapter = chapters.find((c) => c.id === chapterId);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  if (!chapter) return <div className="py-8 text-center text-gray-500">Chapter not found</div>;

  const cp = progress.chapters[chapter.id];
  const completedSections = cp?.completedSections || [];
  const allDone = completedSections.length === chapter.sections.length;

  const handleToggle = (sectionId: string) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId);
  };

  const handleMarkRead = (sectionId: string) => {
    markSectionRead(chapter.id, sectionId);
  };

  const handleCompleteChapter = () => {
    chapter.sections.forEach((s) => markSectionRead(chapter.id, s.id));
    markChapterComplete(chapter.id);
    navigate('/study');
  };

  return (
    <div className="py-4 space-y-4">
      <div className="text-center mb-6">
        <span className="text-4xl">{chapter.icon}</span>
        <h2 className="text-xl font-bold mt-2 text-gray-800 dark:text-gray-100">{chapter.title}</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          {completedSections.length}/{chapter.sections.length} sections read
        </p>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
          <div
            className="bg-red-600 h-2 rounded-full transition-all duration-500"
            style={{ width: `${(completedSections.length / chapter.sections.length) * 100}%` }}
          />
        </div>
      </div>

      {chapter.sections.map((section) => {
        const isRead = completedSections.includes(section.id);
        const isExpanded = expandedSection === section.id;

        return (
          <div key={section.id} className={`bg-white dark:bg-gray-900 rounded-xl border transition-all ${isRead ? 'border-green-200 dark:border-green-900' : 'border-gray-200 dark:border-gray-800'}`}>
            <button
              onClick={() => handleToggle(section.id)}
              className="w-full text-left p-4 flex items-center gap-3"
            >
              <span className={`w-6 h-6 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold ${isRead ? 'bg-green-500 text-white' : 'bg-gray-200 dark:bg-gray-700 text-gray-500'}`}>
                {isRead ? '✓' : ''}
              </span>
              <span className="font-medium text-gray-800 dark:text-gray-100 flex-1">{section.title}</span>
              <svg className={`w-5 h-5 text-gray-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {isExpanded && (
              <div className="px-4 pb-4 space-y-3">
                <div className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line">{section.content}</div>

                {section.keyFacts.length > 0 && (
                  <div className="space-y-2">
                    {section.keyFacts.map((fact) => (
                      <div key={fact.id} className={`border-l-4 rounded-r-lg p-3 text-sm ${FACT_COLORS[fact.type] || 'border-gray-300 bg-gray-50 dark:bg-gray-800'}`}>
                        <span className="font-semibold text-gray-800 dark:text-gray-100">{fact.highlight}</span>
                        <span className="text-gray-600 dark:text-gray-300"> — {fact.text}</span>
                      </div>
                    ))}
                  </div>
                )}

                {!isRead && (
                  <button
                    onClick={() => handleMarkRead(section.id)}
                    className="w-full py-2 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg text-sm font-medium hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                  >
                    Mark as Read
                  </button>
                )}
              </div>
            )}
          </div>
        );
      })}

      {!allDone && (
        <button
          onClick={handleCompleteChapter}
          className="w-full py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors"
        >
          Mark Entire Chapter Complete
        </button>
      )}

      {allDone && (
        <div className="text-center py-4">
          <span className="text-green-600 dark:text-green-400 font-semibold">Chapter Complete!</span>
        </div>
      )}
    </div>
  );
}
