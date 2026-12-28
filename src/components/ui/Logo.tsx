import Link from "next/link";

interface LogoProps {
  variant?: "dark" | "light";
  href?: string;
  compact?: boolean;
}

export default function Logo({
  variant = "dark",
  href = "/",
  compact = false,
}: LogoProps) {
  const textColor = variant === "light" ? "text-white" : "text-navy";
  const subTextColor =
    variant === "light" ? "text-text-on-dark" : "text-slate-text";

  const mark = (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="9"
          fill={variant === "light" ? "#1e293b" : "#0f172a"}
        />
        <path
          d="M8.5 19.5C11.2 19.5 12.2 16 14.8 16C17.4 16 18.2 12.5 23.5 12.5"
          stroke="#2dd4bf"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M8.5 14C10.5 14 11.4 11.5 13.6 11.5"
          stroke="#14b8a6"
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.65"
        />
        <circle cx="23.5" cy="12.5" r="2.2" fill="#f97360" />
        <path
          d="M11 22.5H21.5"
          stroke="rgba(248,250,252,0.28)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
      {!compact && (
        <span className="inline-flex items-baseline gap-1 font-display tracking-tight">
          <span className={`text-xl font-bold ${textColor}`}>SairFlex</span>
          <span className={`text-sm font-medium ${subTextColor}`}>Telecom</span>
        </span>
      )}
    </span>
  );

  if (!href) return mark;

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2"
      aria-label="SairFlex Telecom home"
    >
      {mark}
    </Link>
  );
}
