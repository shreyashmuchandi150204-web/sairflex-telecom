import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowUpRight } from "lucide-react";
import Card from "./Card";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  href: string;
  accent?: "teal" | "navy" | "coral";
  linkLabel?: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
  href,
  accent = "teal",
  linkLabel = "Explore service",
}: ServiceCardProps) {
  const iconTone =
    accent === "navy"
      ? "bg-navy text-white"
      : accent === "coral"
        ? "bg-coral-soft text-coral-dark"
        : "bg-teal-soft text-teal-dark";

  return (
    <Link href={href} className="group block h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-2">
      <Card interactive className="h-full p-6 sm:p-7 flex flex-col">
        <div
          className={`h-12 w-12 rounded-xl flex items-center justify-center mb-5 ${iconTone}`}
          aria-hidden="true"
        >
          <Icon className="h-5 w-5" />
        </div>
        <h3 className="text-lg font-semibold text-navy mb-2 group-hover:text-teal-dark transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-text leading-relaxed flex-1">
          {description}
        </p>
        <div className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-dark">
          <span>{linkLabel}</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </Card>
    </Link>
  );
}
