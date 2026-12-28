import type { ReactNode } from "react";

interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: ReactNode;
}

export default function FormField({
  id,
  label,
  required = false,
  hint,
  error,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-navy mb-1.5"
      >
        {label}
        {required && (
          <span className="text-coral-dark ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-medium text-error"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export const inputBaseClasses =
  "w-full rounded-xl border border-slate-mist bg-white px-4 py-2.5 text-sm text-navy placeholder:text-text-muted transition-colors min-h-[44px] focus:outline-none focus:border-teal-dark focus:ring-2 focus:ring-teal/25 disabled:bg-surface-muted disabled:text-text-muted";
