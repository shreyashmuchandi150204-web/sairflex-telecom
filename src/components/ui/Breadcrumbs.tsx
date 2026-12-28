import Link from "next/link";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  theme?: "light" | "dark";
}

export default function Breadcrumbs({
  items,
  theme = "dark",
}: BreadcrumbsProps) {
  const linkColor =
    theme === "dark"
      ? "text-text-on-dark hover:text-white"
      : "text-slate-text hover:text-navy";
  const currentColor = theme === "dark" ? "text-teal-bright" : "text-navy";
  const sepColor = theme === "dark" ? "text-white/35" : "text-border-strong";

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        <li>
          <Link href="/" className={`transition-colors ${linkColor}`}>
            Home
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="inline-flex items-center gap-1.5">
            <ChevronRight className={`h-3.5 w-3.5 ${sepColor}`} aria-hidden="true" />
            {item.href ? (
              <Link href={item.href} className={`transition-colors ${linkColor}`}>
                {item.label}
              </Link>
            ) : (
              <span className={`font-medium ${currentColor}`} aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
