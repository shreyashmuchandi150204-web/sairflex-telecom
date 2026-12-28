import { Check } from "lucide-react";
import type { PlanItem } from "@/lib/plans";
import { formatMur } from "@/lib/plans";
import Card from "./Card";
import { ButtonLink } from "./Button";

interface PricingCardProps {
  plan: PlanItem;
}

export default function PricingCard({ plan }: PricingCardProps) {
  const isFeatured = Boolean(plan.highlighted);

  return (
    <Card
      variant={isFeatured ? "featured" : "surface"}
      interactive
      className="relative flex flex-col h-full p-6 sm:p-7"
    >
      {plan.badge && (
        <span className="absolute -top-3 left-6 inline-flex items-center rounded-full bg-teal text-navy-deep px-3 py-1 text-xs font-semibold tracking-wide shadow-sm">
          {plan.badge}
        </span>
      )}

      <div className="flex items-start justify-between gap-3 mb-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark mb-1">
            {plan.category}
          </p>
          <h3 className="text-xl font-bold text-navy">{plan.name}</h3>
        </div>
        <div className="text-right shrink-0">
          <div className="text-lg font-bold text-navy tabular-nums">
            {plan.headlineValue}
          </div>
          <div className="text-xs text-text-muted">{plan.unitLabel}</div>
        </div>
      </div>

      <p className="text-sm text-slate-text leading-relaxed mb-5">
        {plan.description}
      </p>

      <div className="pb-5 mb-5 border-b border-slate-mist">
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-bold text-navy tracking-tight tabular-nums">
            {formatMur(plan.priceMur)}
          </span>
          <span className="text-xs font-medium text-text-muted">
            {plan.billingCycle}
          </span>
        </div>
        {plan.hardware && (
          <p className="mt-2 text-xs font-medium text-teal-dark">
            Includes: {plan.hardware}
          </p>
        )}
      </div>

      <ul className="space-y-2.5 text-sm text-slate-text flex-1 mb-6">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <span
              className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-teal-soft text-teal-dark"
              aria-hidden="true"
            >
              <Check className="h-3 w-3 stroke-[2.5]" />
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <ButtonLink
        href={plan.ctaHref}
        variant={isFeatured ? "primary" : "secondary"}
        className="w-full"
      >
        {plan.ctaLabel}
      </ButtonLink>
    </Card>
  );
}
