import React, { useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Info, RefreshCw, Wifi, WifiOff, X } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export const GlassCard: React.FC<{
  children: React.ReactNode;
  variant?: 'subtle' | 'medium' | 'elevated' | 'solid';
  className?: string;
}> = ({ children, variant = 'medium', className = '' }) => {
  const variantClass =
    variant === 'solid'
      ? 'bg-white dark:bg-navy-800 border border-slate-200/80 dark:border-navy-600 shadow-glass'
      : variant === 'elevated'
        ? 'glass-elevated'
        : variant === 'subtle'
          ? 'glass-subtle'
          : 'glass-medium';

  return <div className={`rounded-3xl transition-all duration-200 ${variantClass} ${className}`}>{children}</div>;
};

interface AccessibleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'danger';
  size?: 'md' | 'lg';
}

export const AccessibleButton: React.FC<AccessibleButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const styles: Record<NonNullable<AccessibleButtonProps['variant']>, string> = {
    primary:
      'bg-royal-500 hover:bg-royal-600 text-white shadow-md shadow-royal-500/25 active:scale-[0.98]',
    secondary:
      'bg-white/85 dark:bg-navy-700/90 hover:bg-white dark:hover:bg-navy-600 text-navy-800 dark:text-white border border-royal-500/25 shadow-sm',
    accent:
      'bg-saffron-500 hover:bg-saffron-600 text-navy-900 font-bold shadow-md shadow-saffron-500/25 active:scale-[0.98]',
    ghost:
      'bg-transparent hover:bg-royal-500/10 text-navy-800 dark:text-slate-100',
    danger:
      'bg-rose-600 hover:bg-rose-700 text-white shadow-md active:scale-[0.98]',
  };

  const sizeClass =
    size === 'lg' ? 'min-h-[54px] px-6 py-3.5 text-base rounded-2xl' : 'min-h-[48px] px-4 py-2.5 text-sm rounded-xl';

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed touch-target ${styles[variant]} ${sizeClass} ${className}`}
    >
      {children}
    </button>
  );
};

export const ConnectivityPill: React.FC = () => {
  const { isOnline, pendingSyncCount, syncStatus, syncNow, t } = useApp();

  if (!isOnline) {
    return (
      <div
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-900 dark:text-amber-200 text-xs font-semibold"
        role="status"
      >
        <WifiOff className="w-3.5 h-3.5 shrink-0" />
        <span>{t.status.offline}</span>
        {pendingSyncCount > 0 && <span className="opacity-80">({pendingSyncCount})</span>}
      </div>
    );
  }

  if (pendingSyncCount > 0 || syncStatus === 'syncing') {
    return (
      <button
        type="button"
        onClick={() => void syncNow()}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-royal-500/15 border border-royal-500/35 text-royal-700 dark:text-electric-400 text-xs font-semibold min-h-[36px]"
        title={t.status.syncNow}
      >
        <RefreshCw className={`w-3.5 h-3.5 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
        <span>
          {t.status.syncPending} ({pendingSyncCount})
        </span>
      </button>
    );
  }

  return (
    <div
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-800 dark:text-emerald-300 text-xs font-semibold"
      role="status"
    >
      <Wifi className="w-3.5 h-3.5 shrink-0" />
      <span className="hidden sm:inline">{t.status.online}</span>
      <span className="hidden md:inline opacity-75">• {t.status.syncCompleted}</span>
    </div>
  );
};

export const ToastHost: React.FC = () => {
  const { toasts, dismissToast } = useApp();
  if (!toasts.length) return null;

  return (
    <div
      className="fixed bottom-24 md:bottom-6 right-4 z-50 flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)]"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const icon =
          toast.type === 'success' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
          ) : toast.type === 'warning' || toast.type === 'error' ? (
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0" />
          ) : (
            <Info className="w-5 h-5 text-royal-500 shrink-0" />
          );
        return (
          <div
            key={toast.id}
            className="glass-elevated rounded-2xl px-4 py-3 flex items-center justify-between gap-3 border shadow-lg"
          >
            <div className="flex items-center gap-2.5 text-sm font-medium">
              {icon}
              <span>{toast.title}</span>
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="p-1.5 rounded-lg hover:bg-slate-500/15"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const ConfirmModal: React.FC = () => {
  const { confirmDialog, closeConfirm } = useApp();

  useEffect(() => {
    if (!confirmDialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeConfirm();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmDialog, closeConfirm]);

  if (!confirmDialog) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-navy-950/60 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="glass-elevated rounded-3xl max-w-md w-full p-6 space-y-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-400">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h2 id="confirm-modal-title" className="text-lg font-bold">
              {confirmDialog.title}
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
              {confirmDialog.message}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap justify-end gap-3 pt-2">
          <AccessibleButton variant="secondary" onClick={closeConfirm}>
            Cancel
          </AccessibleButton>
          <AccessibleButton
            variant="danger"
            onClick={async () => {
              await confirmDialog.onConfirm();
              closeConfirm();
            }}
          >
            {confirmDialog.confirmLabel || 'Confirm'}
          </AccessibleButton>
        </div>
      </div>
    </div>
  );
};
