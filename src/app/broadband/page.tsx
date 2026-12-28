import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Download, Router, Upload, Wifi } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/ui/PricingCard";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { broadbandPlans } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Fiber Broadband & Home Internet",
  description:
    "Explore high-speed home fiber broadband plans from 50 Mbps to 1 Gbps with modern Wi-Fi routers and unlimited data allowances.",
};

const steps = [
  {
    step: "01",
    title: "Check district availability",
    description:
      "Confirm indicative FTTH readiness in your area using our Coverage Explorer before submitting an order.",
  },
  {
    step: "02",
    title: "Schedule installation",
    description:
      "Pick a preferred appointment slot for optical termination, wall neatening, and Wi-Fi gateway setup.",
  },
  {
    step: "03",
    title: "Connect and verify",
    description:
      "We verify line signal levels, configure your Wi-Fi network, and walk you through portal usage controls.",
  },
];

export default function BroadbandPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Home Internet"
        title="High-speed fiber built for calm, connected homes"
        description="Unlimited monthly data, low latency for video meetings and gaming, and Wi-Fi 6 / 6E gateway options across four clear tiers."
        breadcrumbs={[{ label: "Broadband" }]}
        actions={
          <>
            <ButtonLink href="#plans" variant="primary">
              Compare Fiber Tiers
            </ButtonLink>
            <ButtonLink href="/coverage?service=fiber" variant="outline-dark">
              Check Coverage
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[var(--shadow-hero)] bg-navy-light">
            <Image
              src="/images/broadband-home.jpg"
              alt="Sunlit modern home desk with minimalist white fiber Wi-Fi router"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        }
      />

      {/* Performance Summary */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-mist/70">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {[
              {
                icon: Download,
                metric: "Up to 1 Gbps",
                label: "Peak download tier",
                detail: "Scale from 50 Mbps to Gigabit as household needs grow.",
              },
              {
                icon: Upload,
                metric: "Up to 500 Mbps",
                label: "Peak upload tier",
                detail: "Reliable upstream speed for cloud backups and HD calls.",
              },
              {
                icon: Wifi,
                metric: "Wi-Fi 6 / 6E",
                label: "Modern gateways",
                detail: "Dual-band, Wi-Fi 6, or mesh-ready options paired by tier.",
              },
            ].map((item) => (
              <Card key={item.label} variant="muted" className="p-6 flex items-start gap-4">
                <div className="h-11 w-11 rounded-xl bg-white border border-slate-mist text-teal-dark flex items-center justify-center shrink-0">
                  <item.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xl font-bold text-navy tabular-nums">{item.metric}</p>
                  <p className="text-sm font-medium text-navy mt-0.5">{item.label}</p>
                  <p className="text-xs text-slate-text mt-1 leading-relaxed">{item.detail}</p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Plans Grid */}
      <section id="plans" className="py-16 sm:py-20 bg-off-white border-b border-slate-mist/70 scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Home Fiber Tiers"
            title="Straightforward monthly broadband packages"
            description="Every plan includes unlimited monthly data and a compatible wireless gateway. Illustrative MUR pricing shown."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {broadbandPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>

          <Card className="mt-10 p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div className="flex items-start gap-3.5">
              <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
                <Router className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-semibold text-navy">
                  Need dedicated symmetrical bandwidth or static IPs?
                </h3>
                <p className="text-sm text-slate-text mt-1">
                  Explore our SME and Enterprise fiber circuits with tailored SLA planning.
                </p>
              </div>
            </div>
            <ButtonLink href="/business" variant="secondary" size="sm">
              Business Fiber
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </Card>
        </Container>
      </section>

      {/* Installation Process */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Simple Onboarding"
            title="From coverage check to live Wi-Fi"
            description="A transparent three-step setup designed to minimize downtime."
          />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((item) => (
              <Card key={item.step} className="p-6 sm:p-7">
                <p className="text-xs font-bold tracking-[0.14em] text-teal-dark mb-3 tabular-nums">
                  STEP {item.step}
                </p>
                <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-text leading-relaxed">
                  {item.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-10 rounded-3xl bg-navy-deep text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight">
                See if fiber reaches your district
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-on-dark">
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-bright" aria-hidden="true" />
                  9 Mauritius districts
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-teal-bright" aria-hidden="true" />
                  FTTH &amp; fixed wireless notes
                </li>
              </ul>
            </div>
            <ButtonLink href="/coverage" variant="primary" size="lg">
              Open Coverage Checker
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
