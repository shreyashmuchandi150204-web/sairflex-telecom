import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Globe2, MapPin, ShieldCheck, Smartphone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/ui/PricingCard";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { dataBundles, postpaidPlans, prepaidPlans } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Mobile Plans & Data Bundles",
  description:
    "Compare flexible prepaid and postpaid mobile plans, one-off data bundles, and roaming options from SairFlex Telecom.",
};

export default function MobilePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Mobile Connectivity"
        title="Flexible mobile plans for every routine"
        description="Pick a contract-free prepaid pack, predictable monthly postpaid plan, or stackable data pass — all priced transparently in MUR."
        breadcrumbs={[{ label: "Mobile" }]}
        actions={
          <>
            <ButtonLink href="#prepaid" variant="primary">
              Prepaid Plans
            </ButtonLink>
            <ButtonLink href="#postpaid" variant="outline-dark">
              Postpaid Plans
            </ButtonLink>
          </>
        }
        aside={
          <Card variant="dark" className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-xl bg-teal/15 text-teal-bright flex items-center justify-center">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">4G LTE &amp; 5G-Ready</p>
                <p className="text-xs text-text-on-dark">Check indicative reach by district</p>
              </div>
            </div>
            <p className="text-sm text-text-on-dark leading-relaxed">
              Urban corridors in Port Louis and Plaines Wilhems are prioritized
              for 5G-ready capacity while 4G LTE anchors regional coverage.
            </p>
            <Link
              href="/coverage"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-bright hover:underline"
            >
              Open Coverage Explorer
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Card>
        }
      />

      {/* Prepaid Plans */}
      <section id="prepaid" className="py-16 sm:py-20 bg-white border-b border-slate-mist/70 scroll-mt-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="No Contract"
            title="Prepaid Plans"
            description="Top up on your own schedule with clear 28-day allowances and no surprise overage bills."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {prepaidPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      {/* Postpaid Plans */}
      <section id="postpaid" className="py-16 sm:py-20 bg-off-white border-b border-slate-mist/70 scroll-mt-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Monthly Billing"
            title="Postpaid Plans"
            description="Consolidated billing, built-in spend controls, and high-capacity data built for daily work."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {postpaidPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>
        </Container>
      </section>

      {/* Data Bundles */}
      <section id="bundles" className="py-16 sm:py-20 bg-white border-b border-slate-mist/70 scroll-mt-20">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="One-Off Add-Ons"
            title="Data Bundles"
            description="Need extra data for a busy week or trip? Add a standalone pass without auto-renewal."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {dataBundles.map((bundle) => (
              <PricingCard key={bundle.id} plan={bundle} />
            ))}
          </div>
          <p className="mt-6 text-xs text-text-muted">
            Note: All MUR prices shown are illustrative until final production tariffs are connected.
          </p>
        </Container>
      </section>

      {/* Roaming & Features */}
      <section className="py-16 sm:py-20 bg-off-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              {
                icon: Smartphone,
                title: "eSIM & Physical SIM Ready",
                text: "Designed to support quick digital eSIM provisioning alongside standard tri-cut SIM cards.",
              },
              {
                icon: ShieldCheck,
                title: "Spend & Usage Alerts",
                text: "Receive threshold notifications inside the Customer Portal before hitting your plan limit.",
              },
              {
                icon: Globe2,
                title: "International Roaming",
                text: "Request travel data packs prior to departure to avoid unexpected pay-as-you-go roaming charges.",
              },
            ].map((item) => (
              <Card key={item.title} className="p-6">
                <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-text leading-relaxed">{item.text}</p>
              </Card>
            ))}
          </div>

          <div className="rounded-3xl bg-navy text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Planning international travel or corporate SIM fleets?
              </h2>
              <p className="mt-2 text-sm sm:text-base text-text-on-dark">
                Reach out to our team for roaming options or multi-line business inquiries.
              </p>
            </div>
            <ButtonLink href="/contact-us?service=roaming" variant="primary" size="lg">
              Request Roaming Info
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
