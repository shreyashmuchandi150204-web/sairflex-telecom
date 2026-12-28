import type { Metadata } from "next";
import Image from "next/image";
import {
  ArrowRight,
  BarChart3,
  Cloud,
  Network,
  Server,
  Shield,
  Users,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import PricingCard from "@/components/ui/PricingCard";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { businessPackages } from "@/lib/plans";

export const metadata: Metadata = {
  title: "Business & Enterprise Solutions",
  description:
    "Dedicated fiber circuits, SIP voice, managed security, colocation, and tailored connectivity packages for SMEs and enterprises.",
};

const solutions = [
  {
    id: "leased-lines",
    icon: Network,
    title: "Dedicated Leased Lines",
    description:
      "Uncontended fiber circuits with symmetrical speed profiles and optional dual-path redundancy for critical operations.",
    highlights: ["100 Mbps to 10 Gbps options", "Static IPv4 / IPv6 allocations", "Bespoke SLA scoping"],
  },
  {
    id: "collaboration",
    icon: Users,
    title: "Unified Voice & Collaboration",
    description:
      "Cloud PBX, SIP trunking, and multi-extension office calling designed to simplify hybrid work.",
    highlights: ["Scalable seat counts", "Number porting readiness", "Auto-attendant routing"],
  },
  {
    id: "security",
    icon: Shield,
    title: "Managed Network Security",
    description:
      "Perimeter firewall policies, DDoS mitigation integration, and segmented VLAN architecture for distributed teams.",
    highlights: ["Site-to-site VPN design", "Guest Wi-Fi isolation", "Proactive outage escalation"],
  },
  {
    id: "cloud",
    icon: Cloud,
    title: "Cloud Interconnects",
    description:
      "Low-latency routing links between office campuses, backup environments, and regional cloud workloads.",
    highlights: ["Private VLAN handoffs", "Bandwidth burst planning", "Migration consultation"],
  },
  {
    id: "datacenter",
    icon: Server,
    title: "Hosting & Colocation",
    description:
      "Structured cabinet scoping and managed infrastructure support tailored to compliance and uptime objectives.",
    highlights: ["Redundant power planning", "Cross-connect readiness", "Remote hands scoping"],
  },
  {
    id: "custom",
    icon: BarChart3,
    title: "Multi-Site Architecture",
    description:
      "Consolidated billing and centralized monitoring across retail branches, clinics, schools, and logistics hubs.",
    highlights: ["Single commercial contract", "Unified invoice reporting", "Phased rollout support"],
  },
];

export default function BusinessPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Enterprise Connectivity"
        title="Infrastructure engineered around business continuity"
        description="Dedicated fiber, unified voice, and security architecture tailored for SMEs and multi-site organizations in Mauritius."
        breadcrumbs={[{ label: "Business" }]}
        actions={
          <>
            <ButtonLink href="#packages" variant="primary">
              View SME Packages
            </ButtonLink>
            <ButtonLink href="/contact-us?service=business" variant="outline-dark">
              Request Consultation
            </ButtonLink>
          </>
        }
        aside={
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-white/15 shadow-[var(--shadow-hero)] bg-navy-light">
            <Image
              src="/images/business-enterprise.jpg"
              alt="Clean geometric steel and glass enterprise headquarters atrium"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        }
      />

      {/* Capabilities Grid */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-mist/70">
        <Container>
          <SectionHeading
            align="left"
            eyebrow="Solutions Catalog"
            title="Core capabilities for growing organizations"
            description="Every engagement starts with a site feasibility check and clear service scope — no generic off-the-shelf locks."
          />

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((item) => (
              <Card key={item.id} interactive className="p-6 flex flex-col scroll-mt-24">
                <div className="h-11 w-11 rounded-xl bg-navy text-white flex items-center justify-center mb-4">
                  <item.icon className="h-5 w-5 text-teal-bright" aria-hidden="true" />
                </div>
                <h3 className="text-lg font-semibold text-navy mb-2">{item.title}</h3>
                <p className="text-sm text-slate-text leading-relaxed flex-1">
                  {item.description}
                </p>
                <ul className="mt-4 pt-4 border-t border-slate-mist space-y-1.5 text-xs text-slate-text">
                  {item.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-teal shrink-0" aria-hidden="true" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <ButtonLink
                  href={`/contact-us?service=${item.id}`}
                  variant="ghost"
                  size="sm"
                  className="mt-4 w-fit px-0 hover:bg-transparent text-teal-dark hover:text-navy"
                >
                  Discuss {item.title.toLowerCase()}
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </ButtonLink>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* SME Packages */}
      <section id="packages" className="py-16 sm:py-20 bg-off-white border-b border-slate-mist/70 scroll-mt-20">
        <Container>
          <SectionHeading
            eyebrow="Indicative Packages"
            title="Starting tiers for SMEs and enterprises"
            description="Illustrative baseline pricing in MUR. Final proposals reflect exact site distance, redundancy, and SLA targets."
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {businessPackages.map((pkg) => (
              <PricingCard key={pkg.id} plan={pkg} />
            ))}
          </div>
        </Container>
      </section>

      {/* Consultation Process */}
      <section className="py-16 sm:py-20 bg-white">
        <Container>
          <div className="rounded-3xl bg-navy-deep text-white p-8 sm:p-10 lg:p-12 border border-white/10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-teal-bright mb-3">
                  Enterprise Scoping
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  Share your site list and bandwidth goals for a tailored quote
                </h2>
                <p className="mt-3 text-sm sm:text-base text-text-on-dark leading-relaxed max-w-xl">
                  Our inquiry workflow captures your target district, seat count,
                  and failover priorities so a technical advisor can respond with
                  realistic options rather than guesswork.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3">
                <ButtonLink href="/contact-us?service=business" variant="primary" size="lg">
                  Contact Business Team
                </ButtonLink>
                <ButtonLink href="/coverage" variant="outline-dark" size="lg">
                  View Districts
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
