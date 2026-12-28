import type { ReactNode } from "react";

export type CardVariant = "surface" | "muted" | "dark" | "navy" | "featured";

const variantMap: Record<CardVariant, string> = {
  surface:
    "bg-white border border-slate-mist shadow-[var(--shadow-card)]",
  muted:
    "bg-surface-muted/70 border border-slate-mist",
  dark:
    "bg-navy-light/80 border border-white/10 text-white",
  navy:
    "bg-navy-deep border border-white/10 text-white",
  featured:
    "bg-white border border-teal ring-1 ring-teal/35 shadow-[var(--shadow-elevated)]",
};

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  interactive?: boolean;
  className?: string;
}

export default function Card({
  children,
  variant = "surface",
  interactive = false,
  className = "",
}: CardProps) {
  const interactiveClass = interactive
    ? "transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)] hover:border-border-strong"
    : "";

  return (
    <div className={`rounded-2xl ${variantMap[variant]} ${interactiveClass} ${className}`}>
      {children}
    </div>
  );
}
