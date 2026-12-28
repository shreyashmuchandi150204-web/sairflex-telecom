"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { faqItems, type FaqItem } from "@/lib/faqs";
import { EmptyState } from "@/components/ui/StateViews";
import { Button } from "@/components/ui/Button";
import { inputBaseClasses } from "@/components/ui/FormField";

type CategoryFilter = "All" | FaqItem["category"];

const categories: CategoryFilter[] = ["All", "Mobile", "Broadband", "Billing", "Account"];

export default function FaqAccordion() {
  const [category, setCategory] = useState<CategoryFilter>("All");
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>(faqItems[0].id);

  const visibleFaqs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      if (category !== "All" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center gap-4">
        <div className="relative flex-1">
          <label htmlFor="faq-search" className="sr-only">
            Search frequently asked questions
          </label>
          <Search
            className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-text-muted"
            aria-hidden="true"
          />
          <input
            id="faq-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles (e.g., eSIM, router, invoice, PIN)..."
            className={`${inputBaseClasses} pl-10`}
          />
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="FAQ categories">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`px-3.5 py-2 rounded-xl text-sm font-medium border transition-colors cursor-pointer min-h-[42px] ${
                category === cat
                  ? "bg-navy text-white border-navy"
                  : "bg-white text-slate-text border-slate-mist hover:bg-surface-muted hover:text-navy"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {visibleFaqs.length === 0 ? (
        <EmptyState
          title="No matching questions"
          description="Try a different keyword or reset the category filter to browse all support topics."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuery("");
                setCategory("All");
              }}
            >
              Show all FAQs
            </Button>
          }
        />
      ) : (
        <div className="space-y-3">
          {visibleFaqs.map((item) => {
            const expanded = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-mist bg-white overflow-hidden shadow-[var(--shadow-card)]"
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(expanded ? null : item.id)}
                    className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 hover:bg-off-white transition-colors cursor-pointer"
                  >
                    <div>
                      <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.12em] text-teal-dark mb-1">
                        {item.category}
                      </span>
                      <span className="block text-[15px] sm:text-base font-semibold text-navy">
                        {item.question}
                      </span>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-text shrink-0 transition-transform duration-200 ${
                        expanded ? "rotate-180 text-teal-dark" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {expanded && (
                  <div
                    id={`faq-panel-${item.id}`}
                    className="px-5 sm:px-6 pb-5 pt-1 text-sm text-slate-text leading-relaxed border-t border-slate-mist/60"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
