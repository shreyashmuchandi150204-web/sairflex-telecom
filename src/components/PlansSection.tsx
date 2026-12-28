"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import {
  broadbandPlans,
  dataBundles,
  postpaidPlans,
  prepaidPlans,
  type PlanItem,
} from "@/lib/plans";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import PricingCard from "./ui/PricingCard";
import { ButtonLink } from "./ui/Button";

type PlanTabId = "prepaid" | "postpaid" | "bundles" | "broadband";

const tabs: Array<{ id: PlanTabId; label: string; href: string; plans: PlanItem[]; gridCols: string }> = [
  {
    id: "prepaid",
    label: "Prepaid Mobile",
    href: "/mobile",
    plans: prepaidPlans,
    gridCols: "lg:grid-cols-3",
  },
  {
    id: "postpaid",
    label: "Postpaid Mobile",
    href: "/mobile#postpaid",
    plans: postpaidPlans,
    gridCols: "lg:grid-cols-3",
  },
  {
    id: "bundles",
    label: "Data Bundles",
    href: "/mobile#bundles",
    plans: dataBundles,
    gridCols: "lg:grid-cols-3",
  },
  {
    id: "broadband",
    label: "Home Fiber",
    href: "/broadband",
    plans: broadbandPlans,
    gridCols: "lg:grid-cols-4",
  },
];

export default function PlansSection() {
  const [activeTab, setActiveTab] = useState<PlanTabId>("prepaid");
  const current = tabs.find((tab) => tab.id === activeTab) ?? tabs[0];

  return (
    <section
      id="plans"
      className="py-16 sm:py-20 lg:py-24 bg-off-white border-b border-slate-mist/70"
    >
      <Container>
        <SectionHeading
          eyebrow="Transparent Pricing"
          title="Flexible plans in MUR for every connection"
          description="Switch categories to compare prepaid flexibility, monthly postpaid control, one-off data passes, and home fiber speeds."
        />

        <div className="mt-9 flex justify-center">
          <div
            role="tablist"
            aria-label="Service plan categories"
            className="inline-flex flex-wrap justify-center gap-1 rounded-2xl border border-slate-mist bg-white p-1.5 shadow-[var(--shadow-card)]"
          >
            {tabs.map((tab) => {
              const selected = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer min-h-[42px] ${
                    selected
                      ? "bg-navy text-white shadow-sm"
                      : "text-slate-text hover:text-navy hover:bg-surface-muted"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`panel-${current.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          className={`mt-10 grid grid-cols-1 md:grid-cols-2 ${current.gridCols} gap-5 sm:gap-6 items-stretch`}
        >
          {current.plans.map((plan) => (
            <PricingCard key={plan.id} plan={plan} />
          ))}
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-slate-mist bg-white px-5 py-4">
          <p className="text-xs sm:text-sm text-slate-text text-center sm:text-left">
            Illustrative MUR pricing shown for planning and demonstration. Final
            tariffs, taxes, and contract terms will be confirmed prior to activation.
          </p>
          <ButtonLink href={current.href} variant="outline" size="sm">
            Compare all {current.label.toLowerCase()}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
