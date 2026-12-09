import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Award, CheckCircle2, Search, XCircle } from 'lucide-react';
import type { CertificateRecord } from '@shared/types';
import { useApp } from '@/context/AppContext';
import { AccessibleButton, GlassCard } from '@/components/ui/GlassPrimitives';

export const CertificateVerifyPage: React.FC = () => {
  const { certificateId: paramId } = useParams<{ certificateId: string }>();
  const { certificates } = useApp();
  const [certId, setCertId] = useState(paramId || '');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    found: boolean;
    certificate?: CertificateRecord;
    disclaimer?: string;
    error?: string;
  } | null>(null);

  const verifyId = async (idToCheck: string) => {
    const clean = idToCheck.trim().toUpperCase();
    if (!clean) return;
    setLoading(true);

    // Check local IndexedDB certificates first (works offline too), then verify with API
    const localMatch = certificates.find((c) => c.certificateId.toUpperCase() === clean);
    try {
      const res = await fetch(`/api/certificates/verify/${encodeURIComponent(clean)}`);
      const data = await res.json();
      if (res.ok && data.found) {
        setResult(data);
      } else if (localMatch) {
        setResult({
          found: true,
          certificate: localMatch,
          disclaimer:
            'Verified from local device record (SahAI Shiksha Learning Platform — not a government-accredited qualification).',
        });
      } else {
        setResult({ found: false, error: data.error || 'Certificate ID not found.' });
      }
    } catch {
      if (localMatch) {
        setResult({
          found: true,
          certificate: localMatch,
          disclaimer: 'Verified offline from local device record.',
        });
      } else {
        setResult({ found: false, error: 'Could not verify while offline.' });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (paramId) {
      setCertId(paramId);
      void verifyId(paramId);
    }
  }, [paramId]);

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <GlassCard variant="elevated" className="p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-royal-500/15 text-royal-600 dark:text-electric-400 flex items-center justify-center">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-extrabold">Certificate Verification</h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Enter a SahAI Shiksha Certificate ID to verify completion details.
            </p>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void verifyId(certId);
          }}
          className="flex flex-col sm:flex-row gap-2.5"
        >
          <label htmlFor="verify-cert-input" className="sr-only">
            Certificate ID
          </label>
          <input
            id="verify-cert-input"
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="e.g., SAHAI-DIGI-..."
            className="flex-1 min-h-[48px] px-4 rounded-2xl bg-white dark:bg-navy-900 border border-royal-500/25 uppercase font-mono text-sm"
          />
          <AccessibleButton type="submit" variant="primary" disabled={loading}>
            <Search className="w-4 h-4" />
            {loading ? 'Checking...' : 'Verify'}
          </AccessibleButton>
        </form>

        {result && (
          <div
            className={`rounded-2xl p-5 border space-y-2 ${
              result.found && result.certificate?.verified
                ? 'bg-emerald-500/12 border-emerald-500/35'
                : 'bg-rose-500/12 border-rose-500/35'
            }`}
          >
            {result.found && result.certificate ? (
              <>
                <div className="flex items-center gap-2 font-extrabold text-lg text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="w-5 h-5" />
                  {result.certificate.verified ? 'Verified Certificate' : 'Certificate Revoked'}
                </div>
                <div className="text-sm space-y-1">
                  <div>
                    <strong>Learner:</strong> {result.certificate.learnerName}
                  </div>
                  <div>
                    <strong>Course:</strong> {result.certificate.courseTitle.en}
                  </div>
                  <div>
                    <strong>Achievement:</strong> {result.certificate.achievementSummary}
                  </div>
                  <div>
                    <strong>Issued:</strong>{' '}
                    {new Date(result.certificate.issueDate).toLocaleDateString('en-IN')}
                  </div>
                  <div>
                    <strong>ID:</strong> {result.certificate.certificateId}
                  </div>
                </div>
                {result.disclaimer && (
                  <p className="text-xs text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-300/40">
                    {result.disclaimer}
                  </p>
                )}
              </>
            ) : (
              <div className="flex items-center gap-2 font-bold text-rose-700 dark:text-rose-300">
                <XCircle className="w-5 h-5" />
                {result.error}
              </div>
            )}
          </div>
        )}
      </GlassCard>
    </div>
  );
};
