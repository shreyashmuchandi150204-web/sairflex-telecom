import {
  Building2,
  CreditCard,
  Headphones,
  MapPin,
  Router,
  Smartphone,
  UserCog,
} from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import ServiceCard from "./ui/ServiceCard";

const services = [
  {
    icon: Smartphone,
    title: "Mobile Plans & Bundles",
    description:
      "Prepaid packs, monthly postpaid tiers, and one-off data boosts designed around how you actually use mobile data.",
    href: "/mobile",
    accent: "teal" as const,
    linkLabel: "View mobile plans",
  },
  {
    icon: Router,
    title: "Fiber Broadband",
    description:
      "Consistent low-latency internet from 50 Mbps to 1 Gbps with modern Wi-Fi gateways and clear installation steps.",
    href: "/broadband",
    accent: "navy" as const,
    linkLabel: "Explore broadband",
  },
  {
    icon: Building2,
    title: "Business Solutions",
    description:
      "Dedicated circuits, static IP subnets, cloud VoIP extensions, and multi-site architecture consultations.",
    href: "/business",
    accent: "teal" as const,
    linkLabel: "Business packages",
  },
  {
    icon: MapPin,
    title: "Coverage Explorer",
    description:
      "Inspect indicative 4G LTE, 5G-ready, and FTTH broadband availability across all nine districts of Mauritius.",
    href: "/coverage",
    accent: "coral" as const,
    linkLabel: "Check coverage",
  },
  {
    icon: CreditCard,
    title: "Online Top-Up",
    description:
      "Structured recharge flow for prepaid credit and data add-ons with instant amount selection and clear summaries.",
    href: "/topup",
    accent: "navy" as const,
    linkLabel: "Open top-up",
  },
  {
    icon: UserCog,
    title: "Self-Care Portal",
    description:
      "Preview account details, usage breakdowns, itemized invoices, and notification controls in a clean dashboard.",
    href: "/portal",
    accent: "teal" as const,
    linkLabel: "Preview portal",
  },
];

export default function Services() {
  return (
    <section className="py-16 sm:py-20 lg:py-24 bg-white border-b border-slate-mist/70">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <SectionHeading
            align="left"
            eyebrow="Core Services"
            title="Everything needed to stay connected"
            description="Purpose-built telecom tools for individuals, households, and growing enterprises — without hidden jargon."
          />
          <div className="inline-flex items-center gap-2 text-sm text-slate-text bg-surface-muted px-4 py-2.5 rounded-xl border border-slate-mist shrink-0">
            <Headphones className="h-4 w-4 text-teal-dark" aria-hidden="true" />
            <span>Need guidance? Visit our Support Center</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {services.map((service) => (
            <ServiceCard key={service.href} {...service} />
          ))}
        </div>
      </Container>
    </section>
  );
}
