import type { ReactNode } from "react";
import { AlertTriangle, Inbox, Info, RefreshCw } from "lucide-react";
import { Button } from "./Button";

interface DemoNoticeProps {
  title?: string;
  children: ReactNode;
  className?: string;
}

export function DemoNotice({
  title = "Demonstration Mode",
  children,
  className = "",
}: DemoNoticeProps) {
  return (
    <div
      role="status"
      className={`rounded-xl border border-amber-200 bg-warning-soft px-4 py-3 text-sm text-amber-950 flex items-start gap-3 ${className}`}
    >
      <Info className="h-4 w-4 text-warning shrink-0 mt-0.5" aria-hidden="true" />
      <div>
        <span className="font-semibold">{title}: </span>
        <span className="text-amber-900">{children}</span>
      </div>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description: string;
  action?: ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="rounded-2xl border border-dashed border-border-strong bg-white p-8 sm:p-10 text-center">
      <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-surface-muted text-slate-text flex items-center justify-center">
        <Inbox className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-base font-semibold text-navy">{title}</h3>
      <p className="mt-1.5 text-sm text-slate-text max-w-md mx-auto">{description}</p>
      {action && <div className="mt-5 flex justify-center">{action}</div>}
    </div>
  );
}

interface LoadingStateProps {
  label?: string;
}

export function LoadingState({ label = "Loading content..." }: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="rounded-2xl border border-slate-mist bg-white p-8 sm:p-10"
    >
      <div className="flex items-center gap-3 text-sm font-medium text-slate-text mb-5">
        <RefreshCw className="h-4 w-4 animate-spin text-teal-dark" aria-hidden="true" />
        <span>{label}</span>
      </div>
      <div className="space-y-3 animate-pulse">
        <div className="h-4 w-1/3 rounded bg-surface-muted" />
        <div className="h-4 w-full rounded bg-surface-muted" />
        <div className="h-4 w-4/5 rounded bg-surface-muted" />
      </div>
    </div>
  );
}

interface ErrorStateProps {
  title?: string;
  description: string;
  onRetry?: () => void;
}

export function ErrorState({
  title = "Something went wrong",
  description,
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="rounded-2xl border border-red-200 bg-error-soft p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center gap-4"
    >
      <div className="h-11 w-11 rounded-xl bg-white text-error border border-red-100 flex items-center justify-center shrink-0">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <div className="flex-1">
        <h3 className="text-base font-semibold text-navy">{title}</h3>
        <p className="mt-1 text-sm text-slate-text">{description}</p>
      </div>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          Try again
        </Button>
      )}
    </div>
  );
}
