import Image from "next/image";
import { ArrowRight, CheckCircle2, Shield, Sparkles, Wifi } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PlansSection from "@/components/PlansSection";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const pillars = [
  {
    icon: Wifi,
    title: "Built for real speeds",
    description:
      "Consistent architecture planning across fiber corridors, urban 5G-ready cells, and fixed wireless bridges.",
  },
  {
    icon: Shield,
    title: "Clear terms, no surprises",
    description:
      "Straightforward plan allowances, usage threshold alerts, and itemized billing views built into the platform.",
  },
  {
    icon: Sparkles,
    title: "Unified self-service",
    description:
      "One clean portal experience to inspect mobile usage, fiber subscriptions, invoices, and notification settings.",
  },
];

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <Services />
      <PlansSection />

      {/* Home Fiber Spotlight */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-mist/70">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-slate-mist shadow-[var(--shadow-elevated)] bg-surface-muted">
                <Image
                  src="/images/broadband-home.jpg"
                  alt="Modern home workspace equipped with a minimalist matte-white fiber Wi-Fi router"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-dark mb-3">
                Home Fiber Broadband
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-navy leading-[1.15]">
                Quiet, dependable Wi-Fi designed for every room
              </h2>
              <p className="mt-4 text-base text-slate-text leading-relaxed">
                From remote video calls to multi-screen streaming and cloud backups,
                our fiber tiers scale cleanly from 50 Mbps to 1 Gbps with modern
                Wi-Fi 6 and 6E gateways.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-text">
                {[
                  "Unlimited monthly data allowance across all home tiers",
                  "Guided installation checklist from booking to activation",
                  "District-level availability explorer before you apply",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-teal-dark shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/broadband" variant="primary">
                  View Fiber Plans
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/coverage" variant="outline">
                  Check Coverage
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Enterprise Spotlight */}
      <section className="py-16 sm:py-20 lg:py-24 bg-navy-deep text-white border-b border-white/10">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 order-2 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright mb-3">
                Business & Enterprise
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-[1.15]">
                Resilient connectivity for teams that cannot stall
              </h2>
              <p className="mt-4 text-base text-text-on-dark leading-relaxed">
                Whether you run a single retail office or coordinate multiple sites
                across Port Louis and Ebène, SairFlex packages dedicated fiber,
                static IP subnets, cloud voice, and security options into a clear
                proposal.
              </p>
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Dedicated Circuits", text: "100 Mbps to 10 Gbps scalable links" },
                  { title: "Unified Voice", text: "Cloud VoIP extensions & SIP trunking" },
                  { title: "Network Security", text: "Firewall & failover planning" },
                  { title: "Named Support", text: "Direct consultation & rollout scoping" },
                ].map((item) => (
                  <Card key={item.title} variant="dark" className="p-4">
                    <p className="text-sm font-semibold text-white">{item.title}</p>
                    <p className="text-xs text-text-on-dark mt-1">{item.text}</p>
                  </Card>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/business" variant="primary">
                  Explore Business Solutions
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href="/contact-us?service=business" variant="outline-dark">
                  Request a Consultation
                </ButtonLink>
              </div>
            </div>

            <div className="lg:col-span-6 order-1 lg:order-2">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[var(--shadow-hero)] bg-navy-light">
                <Image
                  src="/images/business-enterprise.jpg"
                  alt="Modern steel and glass enterprise headquarters atrium illuminated in cool navy and teal tones"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Principles / Trust Band */}
      <section className="py-16 sm:py-20 bg-off-white">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((pillar) => (
              <Card key={pillar.title} className="p-6 sm:p-7">
                <div
                  className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4"
                  aria-hidden="true"
                >
                  <pillar.icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">
                  {pillar.title}
                </h3>
                <p className="text-sm text-slate-text leading-relaxed">
                  {pillar.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-12 rounded-3xl bg-gradient-to-br from-navy to-navy-deep p-8 sm:p-10 lg:p-12 text-white border border-white/10 shadow-[var(--shadow-elevated)] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright mb-2">
                Ready to inspect the platform?
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Preview the self-service portal or speak with our team
              </h2>
              <p className="mt-2.5 text-sm sm:text-base text-text-on-dark">
                Explore interactive usage summaries, billing statements, and
                account settings in our labeled demonstration portal.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <ButtonLink href="/portal" variant="primary" size="lg">
                Open Demo Portal
              </ButtonLink>
              <ButtonLink href="/contact-us" variant="outline-dark" size="lg">
                Contact Us
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
