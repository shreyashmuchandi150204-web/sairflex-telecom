import type { Metadata } from "next";
import { Compass, Eye, HeartHandshake, ShieldCheck, Zap } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about SairFlex Telecom's mission, service principles, and commitment to clear, reliable connectivity in Mauritius.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Transparency",
    description:
      "Plain-language tariffs, visible billing breakdowns, and honest communication about service availability.",
  },
  {
    icon: Zap,
    title: "Practical Innovation",
    description:
      "Modern fiber gateways, eSIM readiness, and responsive self-service tools focused on removing customer friction.",
  },
  {
    icon: Compass,
    title: "Dependability",
    description:
      "Network and support workflows designed for predictable performance across homes and business sites.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Respect",
    description:
      "Accessible help channels, clear escalation paths, and straightforward privacy controls.",
  },
];

const milestones = [
  {
    period: "Foundation",
    title: "Service vision established",
    description:
      "SairFlex Telecom began with a clear objective: combine dependable mobile and fiber connectivity with an uncluttered digital experience.",
  },
  {
    period: "Platform Architecture",
    title: "Self-service & district tooling",
    description:
      "Developed the web platform structure encompassing mobile plans, home fiber tiers, enterprise scoping, coverage exploration, and portal workflows.",
  },
  {
    period: "Production Readiness",
    title: "Preparing live backend integrations",
    description:
      "Cleanly separating UI interfaces from BSS billing, authentication, live GIS coverage, and payment gateways ahead of commercial launch.",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="About SairFlex"
        title="Connecting Mauritius with clarity and care"
        description="We believe telecommunications software and service should feel calm, transparent, and effortless to manage across every device."
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-mist/70">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <Card className="p-7 sm:p-9">
              <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-5">
                <Compass className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-3">Our Mission</h2>
              <p className="text-slate-text leading-relaxed">
                To deliver straightforward mobile, fiber broadband, and business
                connectivity backed by responsive support and an intuitive
                self-service platform that respects our customers&apos; time.
              </p>
            </Card>

            <Card variant="navy" className="p-7 sm:p-9">
              <div className="h-11 w-11 rounded-xl bg-white/10 text-teal-bright flex items-center justify-center mb-5">
                <Eye className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-3">Our Vision</h2>
              <p className="text-text-on-dark leading-relaxed">
                To set a thoughtful standard for modern telecommunications in
                Mauritius — pairing durable infrastructure planning with clear
                pricing, strong accessibility, and dependable day-to-day service.
              </p>
            </Card>
          </div>
        </Container>
      </section>

      {/* Milestones */}
      <section className="py-16 sm:py-20 bg-off-white border-b border-slate-mist/70">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Roadmap"
            title="Building step by step"
            description="A pragmatic progression from brand vision to production-ready telecommunications platform."
          />

          <div className="mt-12 space-y-6">
            {milestones.map((item, idx) => (
              <div
                key={item.title}
                className="flex gap-5 rounded-2xl border border-slate-mist bg-white p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex flex-col items-center shrink-0">
                  <span className="h-9 w-9 rounded-full bg-navy text-teal-bright text-sm font-bold flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  {idx < milestones.length - 1 && (
                    <span className="mt-2 w-px flex-1 bg-slate-mist" aria-hidden="true" />
                  )}
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-teal-dark mb-1">
                    {item.period}
                  </p>
                  <h3 className="text-lg font-semibold text-navy mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-text leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Core Values */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <SectionHeading
            eyebrow="Principles"
            title="What guides our decisions"
            description="Four commitments behind every interface, plan structure, and customer interaction."
          />

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((val) => (
              <Card key={val.title} variant="muted" className="p-6">
                <div className="h-10 w-10 rounded-xl bg-white border border-slate-mist text-teal-dark flex items-center justify-center mb-4">
                  <val.icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-semibold text-navy mb-2">{val.title}</h3>
                <p className="text-sm text-slate-text leading-relaxed">
                  {val.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <ButtonLink href="/contact-us" variant="primary" size="lg">
              Get in Touch with SairFlex
            </ButtonLink>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
