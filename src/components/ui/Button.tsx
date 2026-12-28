import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "outline-dark"
  | "ghost"
  | "accent";

export type ButtonSize = "sm" | "md" | "lg";

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-teal text-navy-deep hover:bg-teal-bright shadow-[0_1px_2px_rgba(7,13,26,0.12)] font-semibold",
  secondary:
    "bg-navy text-white hover:bg-navy-light shadow-[0_1px_2px_rgba(15,23,42,0.15)] font-semibold",
  outline:
    "border border-border-strong bg-white text-navy hover:bg-surface-muted font-medium",
  "outline-dark":
    "border border-white/25 bg-white/5 text-white hover:bg-white/12 font-medium",
  ghost:
    "text-navy hover:bg-surface-muted font-medium",
  accent:
    "bg-coral text-navy-deep hover:bg-[#fb8574] font-semibold",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3.5 py-2 text-sm rounded-lg min-h-[38px]",
  md: "px-5 py-2.5 text-sm rounded-xl min-h-[44px]",
  lg: "px-6 py-3.5 text-[15px] rounded-xl min-h-[48px]",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = ""
) {
  return `inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className = "",
  children,
  ariaLabel,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={buttonClasses(variant, size, className)}
    >
      {children}
    </Link>
  );
}
