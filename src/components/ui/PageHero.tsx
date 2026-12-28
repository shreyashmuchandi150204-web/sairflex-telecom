import type { ReactNode } from "react";
import Container from "./Container";
import Breadcrumbs, { type BreadcrumbItem } from "./Breadcrumbs";

interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  breadcrumbs?: BreadcrumbItem[];
  actions?: ReactNode;
  aside?: ReactNode;
}

export default function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  actions,
  aside,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white border-b border-white/10">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-telecom-grid opacity-80"
      />
      <div
        aria-hidden="true"
        className="absolute -top-24 right-0 h-72 w-72 rounded-full bg-teal/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 h-48 w-64 rounded-full bg-coral/8 blur-3xl"
      />
      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div
          className={
            aside
              ? "grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              : "max-w-3xl"
          }
        >
          <div className={aside ? "lg:col-span-7" : ""}>
            {breadcrumbs && <Breadcrumbs items={breadcrumbs} theme="dark" />}
            {eyebrow && (
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright mb-3">
                {eyebrow}
              </p>
            )}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.1] text-white">
              {title}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-text-on-dark leading-relaxed max-w-2xl">
              {description}
            </p>
            {actions && (
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {actions}
              </div>
            )}
          </div>
          {aside && <div className="lg:col-span-5">{aside}</div>}
        </div>
      </Container>
    </section>
  );
}
