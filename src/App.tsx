import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppProvider, useApp } from '@/context/AppContext';
import { AppShell } from '@/components/layout/AppShell';
import { ConfirmModal, ToastHost } from '@/components/ui/GlassPrimitives';
import { OnboardingPage } from '@/pages/OnboardingPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { LibraryPage } from '@/pages/LibraryPage';
import { LessonPlayerPage } from '@/pages/LessonPlayerPage';
import { QuizPage } from '@/pages/QuizPage';
import { TutorPage } from '@/pages/TutorPage';
import { ProgressPage } from '@/pages/ProgressPage';
import { CertificateVerifyPage } from '@/pages/CertificateVerifyPage';
import { AccessibilityPage } from '@/pages/AccessibilityPage';
import { ProfilePage } from '@/pages/ProfilePage';
import { AdminDashboardPage } from '@/pages/AdminDashboardPage';

const AppRoutes: React.FC = () => {
  const { ready, onboarded } = useApp();

  if (!ready) {
    return (
      <div className="min-h-screen bg-navy-900 text-white flex items-center justify-center">
        <div className="text-center space-y-2">
          <div className="w-10 h-10 rounded-full border-4 border-royal-500 border-t-saffron-500 animate-spin mx-auto" />
          <p className="text-sm font-semibold">Loading SahAI Shiksha...</p>
        </div>
      </div>
    );
  }

  if (!onboarded) {
    return <OnboardingPage />;
  }

  return (
    <AppShell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/learn" element={<LibraryPage />} />
        <Route path="/lesson/:lessonId" element={<LessonPlayerPage />} />
        <Route path="/quiz/:quizId" element={<QuizPage />} />
        <Route path="/tutor" element={<TutorPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="/verify" element={<CertificateVerifyPage />} />
        <Route path="/verify/:certificateId" element={<CertificateVerifyPage />} />
        <Route path="/accessibility" element={<AccessibilityPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/admin" element={<AdminDashboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AppShell>
  );
};

export function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <AppRoutes />
        <ToastHost />
        <ConfirmModal />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
