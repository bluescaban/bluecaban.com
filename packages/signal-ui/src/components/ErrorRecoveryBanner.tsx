"use client";

export interface ErrorRecoveryBannerProps {
  title: string;
  message: string;
  actionLabel?: string;
  onRetry?: () => void;
}

/**
 * Accessible alert banner for retryable AI errors, rate limits, or
 * graceful fallback states.
 */
export function ErrorRecoveryBanner({
  title,
  message,
  actionLabel = "Retry",
  onRetry,
}: ErrorRecoveryBannerProps) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#b91c1c]/40 bg-[var(--surface)] px-4 py-3 text-sm"
    >
      <div>
        <p className="font-semibold text-[#b91c1c]">{title}</p>
        <p className="mt-0.5 text-xs text-[var(--muted)]">{message}</p>
      </div>
      {onRetry ? (
        <button
          type="button"
          onClick={onRetry}
          className="inline-flex h-9 items-center rounded-full border border-[var(--border)] px-4 font-mono text-xs uppercase tracking-wider text-[var(--ink)] transition hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:outline-none"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
