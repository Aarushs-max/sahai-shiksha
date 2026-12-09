import React, { useCallback, useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Download,
  Lock,
  Plus,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import type { Category, CertificateRecord, DifficultyLevel, Lesson, Quiz } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';

interface AdminOverviewData {
  metrics: {
    totalLearners: number;
    activeLearners: number;
    publishedLessons: number;
    totalLessons: number;
    totalCategories: number;
    totalQuizzes: number;
    totalCertificates: number;
    totalCompletions: number;
    averageQuizScore: number;
  };
  learners: Array<{
    uid: string;
    displayName: string;
    role: string;
    preferredLanguage: string;
    lessonsCompleted: number;
    quizzesCompleted: number;
    averageQuizScore: number;
    minutesLearned: number;
    isSample?: boolean;
  }>;
  categories: Category[];
  lessons: Lesson[];
  quizzes: Quiz[];
  certificates: CertificateRecord[];
}

export const AdminDashboardPage: React.FC = () => {
  const {
    staffSession,
    setStaffSession,
    firebaseUser,
    refreshCurriculum,
    requestConfirm,
    pushToast,
  } = useApp();

  const [setupSecret, setSetupSecret] = useState('');
  const [setupRole, setSetupRole] = useState<'admin' | 'teacher'>('admin');
  const [setupName, setSetupName] = useState('Nirman Lab Educator');
  const [authError, setAuthError] = useState<string | null>(null);

  const [overview, setOverview] = useState<AdminOverviewData | null>(null);
  const [tab, setTab] = useState<'overview' | 'lessons' | 'learners' | 'certificates'>('overview');
  const [loading, setLoading] = useState(false);

  // Create Lesson Form
  const [showLessonForm, setShowLessonForm] = useState(false);
  const [newLessonCat, setNewLessonCat] = useState('digital-literacy');
  const [newTitleEn, setNewTitleEn] = useState('');
  const [newTitleHi, setNewTitleHi] = useState('');
  const [newTitleMr, setNewTitleMr] = useState('');
  const [newDescEn, setNewDescEn] = useState('');
  const [newNarrationEn, setNewNarrationEn] = useState('');
  const [newNarrationHi, setNewNarrationHi] = useState('');
  const [newNarrationMr, setNewNarrationMr] = useState('');
  const [newDifficulty, setNewDifficulty] = useState<DifficultyLevel>('beginner');

  const getAuthToken = useCallback(async (): Promise<string | null> => {
    if (staffSession?.token) return staffSession.token;
    if (firebaseUser) {
      return firebaseUser.getIdToken();
    }
    return null;
  }, [staffSession?.token, firebaseUser]);

  const loadOverview = useCallback(async () => {
    const token = await getAuthToken();
    if (!token) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/overview', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = (await res.json()) as AdminOverviewData;
        setOverview(data);
        setAuthError(null);
      } else {
        const err = await res.json().catch(() => ({}));
        setAuthError(err.error || 'Access denied.');
        setOverview(null);
      }
    } catch {
      setAuthError('Could not connect to server admin API.');
    } finally {
      setLoading(false);
    }
  }, [getAuthToken]);

  useEffect(() => {
    void loadOverview();
  }, [loadOverview]);

  const handleDemoStaffLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    const res = await fetch('/api/auth/setup-demo-role', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        setupSecret,
        role: setupRole,
        displayName: setupName,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setAuthError(data.error || 'Setup failed');
      return;
    }
    setStaffSession({
      token: data.token,
      role: data.user.role,
      displayName: data.user.displayName,
      uid: data.user.uid,
    });
    pushToast(`Signed in as ${data.user.role}`, 'success');
  };

  const handleCreateLesson = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getAuthToken();
    if (!token) return;

    const id = `custom-${Date.now().toString(36)}`;
    const payload = {
      lessonId: id,
      categoryId: newLessonCat,
      localizedTitles: {
        en: newTitleEn,
        hi: newTitleHi || newTitleEn,
        mr: newTitleMr || newTitleEn,
      },
      localizedDescriptions: {
        en: newDescEn || newTitleEn,
        hi: newDescEn || newTitleHi || newTitleEn,
        mr: newDescEn || newTitleMr || newTitleEn,
      },
      difficulty: newDifficulty,
      durationMinutes: 5,
      illustrationKey: 'smartphone-guide',
      learningObjectives: {
        en: [newDescEn || newTitleEn],
        hi: [newTitleHi || newTitleEn],
        mr: [newTitleMr || newTitleEn],
      },
      sections: [
        {
          sectionId: `${id}-s1`,
          localizedHeading: {
            en: newTitleEn,
            hi: newTitleHi || newTitleEn,
            mr: newTitleMr || newTitleEn,
          },
          localizedBody: {
            en: newDescEn || newNarrationEn,
            hi: newNarrationHi || newDescEn || newNarrationEn,
            mr: newNarrationMr || newDescEn || newNarrationEn,
          },
          localizedNarration: {
            en: newNarrationEn,
            hi: newNarrationHi || newNarrationEn,
            mr: newNarrationMr || newNarrationEn,
          },
          estimatedSeconds: 45,
          keyTakeaway: {
            en: newDescEn || newTitleEn,
            hi: newTitleHi || newTitleEn,
            mr: newTitleMr || newTitleEn,
          },
        },
      ],
      quizId: `quiz-${newLessonCat}`,
      downloadableSizeKb: 35,
      published: true,
    };

    const res = await fetch('/api/admin/lessons', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      pushToast('Lesson saved and published!', 'success');
      setShowLessonForm(false);
      setNewTitleEn('');
      setNewTitleHi('');
      setNewTitleMr('');
      setNewDescEn('');
      setNewNarrationEn('');
      setNewNarrationHi('');
      setNewNarrationMr('');
      await refreshCurriculum();
      await loadOverview();
    } else {
      const err = await res.json().catch(() => ({}));
      pushToast(err.error || 'Failed to save lesson', 'error');
    }
  };

  const handleDeleteLesson = async (lessonId: string) => {
    const token = await getAuthToken();
    if (!token) return;
    const res = await fetch(`/api/admin/lessons/${encodeURIComponent(lessonId)}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    });
    if (res.ok) {
      pushToast('Lesson deleted.', 'info');
      await refreshCurriculum();
      await loadOverview();
    } else {
      const err = await res.json().catch(() => ({}));
      pushToast(err.error || 'Only admins can delete lessons.', 'error');
    }
  };

  const handleExportReport = async (format: 'csv' | 'json') => {
    const token = await getAuthToken();
    if (!token) return;
    const res = await fetch(`/api/admin/reports/export?format=${format}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) return;
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sahai-shiksha-report.${format}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!overview) {
    return (
      <div className="max-w-lg mx-auto">
        <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-5">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-navy-800 text-white flex items-center justify-center">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-display text-2xl font-extrabold">Teacher & Admin Portal</h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Server-verified role access required (RBAC).
              </p>
            </div>
          </div>

          {authError && (
            <div className="rounded-2xl bg-rose-500/15 border border-rose-500/30 p-3 text-sm text-rose-700 dark:text-rose-200">
              {authError}
            </div>
          )}

          <form onSubmit={(e) => void handleDemoStaffLogin(e)} className="space-y-3">
            <div>
              <label htmlFor="staff-name" className="block text-xs font-bold mb-1">
                Educator Name
              </label>
              <input
                id="staff-name"
                type="text"
                value={setupName}
                onChange={(e) => setSetupName(e.target.value)}
                className="w-full min-h-[48px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm"
              />
            </div>

            <div>
              <label htmlFor="staff-role" className="block text-xs font-bold mb-1">
                Role
              </label>
              <select
                id="staff-role"
                value={setupRole}
                onChange={(e) => setSetupRole(e.target.value as 'admin' | 'teacher')}
                className="w-full min-h-[48px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm"
              >
                <option value="admin">Admin (Full Curriculum & Reports)</option>
                <option value="teacher">Teacher (Monitor Learners & Reports)</option>
              </select>
            </div>

            <div>
              <label htmlFor="staff-secret" className="block text-xs font-bold mb-1">
                Server Setup Secret (<code>ADMIN_SETUP_SECRET</code>)
              </label>
              <input
                id="staff-secret"
                type="password"
                required
                value={setupSecret}
                onChange={(e) => setSetupSecret(e.target.value)}
                placeholder="Default dev: sahai-nirman-setup-2026"
                className="w-full min-h-[48px] px-3 rounded-xl bg-white dark:bg-navy-900 border border-royal-500/25 text-sm"
              />
            </div>

            <AccessibleButton type="submit" variant="primary" size="lg" className="w-full">
              <ShieldCheck className="w-5 h-5" />
              {loading ? 'Verifying...' : 'Authenticate Staff Session'}
            </AccessibleButton>
          </form>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-royal-600 dark:text-electric-400">
            Role: {staffSession?.role || 'staff'} • {staffSession?.displayName}
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold">
            Educator & Admin Console
          </h1>
        </div>

        <div className="flex flex-wrap gap-2">
          <AccessibleButton variant="secondary" onClick={() => void handleExportReport('csv')}>
            <Download className="w-4 h-4" />
            Export CSV
          </AccessibleButton>
          <AccessibleButton variant="secondary" onClick={() => setStaffSession(null)}>
            Lock Console
          </AccessibleButton>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2">
        {(['overview', 'lessons', 'learners', 'certificates'] as const).map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setTab(item)}
            className={`min-h-[44px] px-4 rounded-2xl text-sm font-bold capitalize ${
              tab === item ? 'bg-royal-500 text-white' : 'glass-subtle'
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {tab === 'overview' && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Learners', value: overview.metrics.totalLearners, icon: Users },
            { label: 'Active Learners', value: overview.metrics.activeLearners, icon: ShieldCheck },
            { label: 'Published Lessons', value: overview.metrics.publishedLessons, icon: BookOpen },
            { label: 'Avg Quiz Score', value: `${overview.metrics.averageQuizScore}%`, icon: Award },
          ].map(({ label, value, icon: Icon }) => (
            <GlassCard key={label} variant="solid" className="p-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-300">
                <span>{label}</span>
                <Icon className="w-4 h-4 text-royal-500" />
              </div>
              <div className="font-display text-2xl sm:text-3xl font-extrabold">{value}</div>
            </GlassCard>
          ))}
        </div>
      )}

      {tab === 'lessons' && (
        <div className="space-y-4">
          {staffSession?.role === 'admin' && (
            <div className="flex justify-end">
              <AccessibleButton variant="primary" onClick={() => setShowLessonForm((v) => !v)}>
                <Plus className="w-4 h-4" />
                Create Multilingual Lesson
              </AccessibleButton>
            </div>
          )}

          {showLessonForm && (
            <GlassCard variant="solid" className="p-5 space-y-3">
              <h2 className="font-bold text-lg">Add New Multilingual Lesson</h2>
              <form onSubmit={(e) => void handleCreateLesson(e)} className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <select
                  value={newLessonCat}
                  onChange={(e) => setNewLessonCat(e.target.value)}
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                >
                  {overview.categories.map((c) => (
                    <option key={c.categoryId} value={c.categoryId}>
                      {c.localizedTitles.en}
                    </option>
                  ))}
                </select>
                <select
                  value={newDifficulty}
                  onChange={(e) => setNewDifficulty(e.target.value as DifficultyLevel)}
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                >
                  <option value="beginner">Beginner</option>
                  <option value="intermediate">Intermediate</option>
                  <option value="practical">Practical</option>
                </select>
                <input
                  required
                  value={newTitleEn}
                  onChange={(e) => setNewTitleEn(e.target.value)}
                  placeholder="English Title *"
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <input
                  value={newTitleHi}
                  onChange={(e) => setNewTitleHi(e.target.value)}
                  placeholder="Hindi Title (हिंदी)"
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <input
                  value={newTitleMr}
                  onChange={(e) => setNewTitleMr(e.target.value)}
                  placeholder="Marathi Title (मराठी)"
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <input
                  value={newDescEn}
                  onChange={(e) => setNewDescEn(e.target.value)}
                  placeholder="Short Description"
                  className="min-h-[46px] px-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <textarea
                  required
                  rows={2}
                  value={newNarrationEn}
                  onChange={(e) => setNewNarrationEn(e.target.value)}
                  placeholder="English Spoken Narration *"
                  className="md:col-span-2 p-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <textarea
                  rows={2}
                  value={newNarrationHi}
                  onChange={(e) => setNewNarrationHi(e.target.value)}
                  placeholder="Hindi Narration (optional)"
                  className="p-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <textarea
                  rows={2}
                  value={newNarrationMr}
                  onChange={(e) => setNewNarrationMr(e.target.value)}
                  placeholder="Marathi Narration (optional)"
                  className="p-3 rounded-xl bg-surface-light dark:bg-navy-900 border border-royal-500/20 text-sm"
                />
                <div className="md:col-span-2 flex justify-end gap-2">
                  <AccessibleButton type="button" variant="secondary" onClick={() => setShowLessonForm(false)}>
                    Cancel
                  </AccessibleButton>
                  <AccessibleButton type="submit" variant="primary">
                    Publish Lesson
                  </AccessibleButton>
                </div>
              </form>
            </GlassCard>
          )}

          <GlassCard variant="solid" className="divide-y divide-slate-200/70 dark:divide-navy-700">
            {overview.lessons.map((lesson) => (
              <div key={lesson.lessonId} className="p-4 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-bold truncate">{lesson.localizedTitles.en}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    {lesson.categoryId} • {lesson.sections.length} sections •{' '}
                    {lesson.isSampleSeed ? 'Seeded Curriculum' : 'Custom'}
                  </div>
                </div>
                {staffSession?.role === 'admin' && (
                  <button
                    type="button"
                    aria-label={`Delete ${lesson.localizedTitles.en}`}
                    onClick={() =>
                      requestConfirm({
                        title: `Delete "${lesson.localizedTitles.en}"?`,
                        message: 'This will remove the lesson from the curriculum.',
                        confirmLabel: 'Delete Lesson',
                        onConfirm: () => handleDeleteLesson(lesson.lessonId),
                      })
                    }
                    className="min-h-[44px] min-w-[44px] rounded-xl hover:bg-rose-500/15 text-rose-600 flex items-center justify-center"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </GlassCard>
        </div>
      )}

      {tab === 'learners' && (
        <GlassCard variant="solid" className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-navy-700 text-xs uppercase text-slate-500">
                <th className="p-4">Learner</th>
                <th className="p-4">Language</th>
                <th className="p-4">Lessons</th>
                <th className="p-4">Avg Quiz</th>
                <th className="p-4">Type</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-navy-800">
              {overview.learners.map((l) => (
                <tr key={l.uid}>
                  <td className="p-4 font-bold">{l.displayName}</td>
                  <td className="p-4 uppercase">{l.preferredLanguage}</td>
                  <td className="p-4">{l.lessonsCompleted}</td>
                  <td className="p-4">{l.averageQuizScore}%</td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                        l.isSample
                          ? 'bg-slate-200/80 dark:bg-navy-700'
                          : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                      }`}
                    >
                      {l.isSample ? 'Sample Seed' : 'Live Activity'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </GlassCard>
      )}

      {tab === 'certificates' && (
        <GlassCard variant="solid" className="p-5 space-y-3">
          <h2 className="font-bold text-lg">Issued Certificates ({overview.certificates.length})</h2>
          {overview.certificates.length === 0 ? (
            <p className="text-sm text-slate-600 dark:text-slate-300">
              No certificates issued yet.
            </p>
          ) : (
            overview.certificates.map((cert) => (
              <div
                key={cert.certificateId}
                className="p-3.5 rounded-2xl bg-surface-light dark:bg-navy-900/70 flex flex-wrap items-center justify-between gap-2"
              >
                <div>
                  <div className="font-bold">
                    {cert.learnerName} — {cert.courseTitle.en}
                  </div>
                  <div className="text-xs text-slate-500">
                    {cert.certificateId} • {cert.verified ? 'Verified' : 'Revoked'}
                  </div>
                </div>
              </div>
            ))
          )}
        </GlassCard>
      )}
    </div>
  );
};
