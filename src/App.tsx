import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/HomePage';
import { StudyPage } from './pages/StudyPage';
import { ChapterPage } from './pages/ChapterPage';
import { QuizListPage } from './pages/QuizListPage';
import { QuizPage } from './pages/QuizPage';
import { ReviewQuizPage } from './pages/ReviewQuizPage';
import { QuizResultsPage } from './pages/QuizResultsPage';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<HomePage />} />
            <Route path="/study" element={<StudyPage />} />
            <Route path="/study/:chapterId" element={<ChapterPage />} />
            <Route path="/quiz" element={<QuizListPage />} />
            <Route path="/quiz/review" element={<ReviewQuizPage />} />
            <Route path="/quiz/:quizNumber" element={<QuizPage />} />
            <Route path="/quiz/:quizNumber/results" element={<QuizResultsPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}
