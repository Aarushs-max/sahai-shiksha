import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  Flame,
  Lock,
  Star,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';
import { downloadCertificatePdf } from '@/services/certificatePdf';

export const ProgressPage: React.FC = () => {
  const {
    t,
    language,
    categories,
    lessons,
    progressList,
    quizAttempts,
    badges,
    achievements,
    certificates,
    activityLogs,
    streakDays,
    totalStars,
    issueCertificate,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  const completedLessonsCount = progressList.filter((p) => p.completed).length;
  const lessonsStartedCount = progressList.length;
  const totalMinutes = Math.round(activityLogs.reduce((sum, l) => sum + l.minutesLearned, 0));
  const avgQuizScore = quizAttempts.length
    ? Math.round(
        quizAttempts.reduce((sum, q) => sum + q.scorePercentage, 0) / quizAttempts.length
      )
    : 0;

  // Build real 7-day chart from stored activityLogs (0 for days with no activity)
  const weeklyChartData = Array.from({ length: 7 }).map((_, offset) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - offset));
    const dateKey = d.toISOString().slice(0, 10);
    const log = activityLogs.find((l) => l.date === dateKey);
    return {
      day: d.toLocaleDateString('en-IN', { weekday: 'short' }),
      minutes: Math.round(log?.minutesLearned ?? 0),
      lessons: log?.lessonsCompleted ?? 0,
    };
  });

  const earnedBadgeIds = new Set(achievements.map((a) => a.badgeId));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">{t.nav.progress}</h1>
        <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
          All statistics reflect your actual completed lessons, quizzes, and study minutes.
        </p>
      </div>

      {/* Top Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Lessons Completed', value: `${completedLessonsCount}/${lessons.length}`, icon: CheckCircle2, color: 'text-emerald-500' },
          { label: 'Lessons Started', value: String(lessonsStartedCount), icon: BookOpen, color: 'text-royal-500' },
          { label: 'Avg Quiz Score', value: quizAttempts.length ? `${avgQuizScore}%` : '—', icon: Award, color: 'text-saffron-500' },
          { label: 'Minutes & Streak', value: `${totalMinutes}m • ${streakDays}d`, icon: Flame, color: 'text-orange-500' },
        ].map(({ label, value, icon: Icon, color }) => (
          <GlassCard key={label} variant="solid" className="p-4 sm:p-5 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500 dark:text-slate-300">{label}</span>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold">{value}</div>
          </GlassCard>
        ))}
      </div>

      {/* Weekly Activity Chart + Category Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <GlassCard variant="solid" className="lg:col-span-7 p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-extrabold">Weekly Learning Minutes</h2>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-saffron-600 dark:text-saffron-400">
              <Star className="w-4 h-4 fill-current" />
              {totalStars} Stars
            </span>
          </div>
          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyChartData}>
                <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis allowDecimals={false} fontSize={12} />
                <Tooltip />
                <Bar dataKey="minutes" fill="#326BFF" radius={[8, 8, 0, 0]} name="Minutes" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard variant="solid" className="lg:col-span-5 p-5 space-y-4">
          <h2 className="font-display text-lg font-extrabold">Category Progress & Certificates</h2>
          <div className="space-y-3.5">
            {categories.map((cat) => {
              const catLessons = lessons.filter((l) => l.categoryId === cat.categoryId);
              const done = catLessons.filter((l) =>
                progressList.some((p) => p.lessonId === l.lessonId && p.completed)
              ).length;
              const pct = catLessons.length ? Math.round((done / catLessons.length) * 100) : 0;
              const bestQuiz = quizAttempts
                .filter((q) => q.categoryId === cat.categoryId)
                .sort((a, b) => b.scorePercentage - a.scorePercentage)[0];
              const existingCert = certificates.find((c) => c.categoryId === cat.categoryId);
              const eligible = pct === 100 && bestQuiz && bestQuiz.scorePercentage >= 60;

              return (
                <div key={cat.categoryId} className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs sm:text-sm font-bold">
                    <span className="truncate">{cat.localizedTitles[language]}</span>
                    <span>
                      {done}/{catLessons.length}
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-slate-200 dark:bg-navy-900 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${pct}%`, backgroundColor: cat.accentColor }}
                    />
                  </div>
                  {existingCert ? (
                    <button
                      type="button"
                      onClick={() => downloadCertificatePdf(existingCert)}
                      className="text-xs font-bold text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1 hover:underline"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Download Certificate ({existingCert.certificateId})
                    </button>
                  ) : eligible ? (
                    <button
                      type="button"
                      onClick={async () => {
                        try {
                          const cert = await issueCertificate(cat.categoryId);
                          downloadCertificatePdf(cert);
                        } catch (err) {
                          pushToast(err instanceof Error ? err.message : 'Unable to issue', 'error');
                        }
                      }}
                      className="text-xs font-bold text-royal-600 dark:text-electric-400 hover:underline"
                    >
                      Claim & Download Certificate →
                    </button>
                  ) : null}
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>

      {/* Achievement Badges */}
      <GlassCard variant="solid" className="p-5 space-y-4">
        <h2 className="font-display text-lg font-extrabold">Achievement Badges</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {badges.map((badge) => {
            const unlocked = earnedBadgeIds.has(badge.badgeId);
            return (
              <div
                key={badge.badgeId}
                className={`rounded-2xl p-4 border transition-all ${
                  unlocked
                    ? 'bg-gradient-to-br from-saffron-500/15 to-royal-500/10 border-saffron-500/40'
                    : 'bg-slate-100/70 dark:bg-navy-900/60 border-slate-200/70 dark:border-navy-700 opacity-70'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div
                    className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      unlocked
                        ? 'bg-saffron-500 text-navy-900'
                        : 'bg-slate-200 dark:bg-navy-800 text-slate-400'
                    }`}
                  >
                    {unlocked ? <Award className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                  </div>
                  <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400">
                    +{badge.starsReward} ★
                  </span>
                </div>
                <div className="font-bold text-sm">{badge.localizedTitle[language]}</div>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {badge.localizedDescription[language]}
                </p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      {/* Earned Certificates List */}
      <GlassCard variant="solid" className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-extrabold">Your Certificates</h2>
            <p className="text-xs text-slate-500 dark:text-slate-300">
              Platform-issued completion certificates (not government-accredited qualifications).
            </p>
          </div>
          <AccessibleButton variant="secondary" onClick={() => navigate('/verify')}>
            <ExternalLink className="w-4 h-4" />
            {t.nav.verify}
          </AccessibleButton>
        </div>

        {certificates.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Complete all lessons in any category and pass its quiz (60%+) to earn a downloadable PDF certificate.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {certificates.map((cert) => (
              <div
                key={cert.certificateId}
                className="rounded-2xl p-4 border border-royal-500/25 bg-surface-light dark:bg-navy-900/70 flex items-center justify-between gap-3"
              >
                <div className="min-w-0">
                  <div className="font-bold truncate">{cert.courseTitle[language]}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-300">
                    ID: {cert.certificateId} • {new Date(cert.issueDate).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <AccessibleButton
                    variant="primary"
                    onClick={() => downloadCertificatePdf(cert)}
                  >
                    <Download className="w-4 h-4" />
                    PDF
                  </AccessibleButton>
                  <AccessibleButton
                    variant="secondary"
                    onClick={() => navigate(`/verify/${cert.certificateId}`)}
                  >
                    Verify
                  </AccessibleButton>
                </div>
              </div>
            ))}
          </div>
        )}
      </GlassCard>
    </div>
  );
};
