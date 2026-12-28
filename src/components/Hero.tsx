import Image from "next/image";
import { ArrowRight, Globe2, ShieldCheck, Wifi } from "lucide-react";
import Container from "./ui/Container";
import { ButtonLink } from "./ui/Button";

const capabilityHighlights = [
  {
    icon: Wifi,
    label: "Fiber & 4G/5G Ready",
    detail: "Unified mobile and home broadband tiers",
  },
  {
    icon: ShieldCheck,
    label: "Transparent Billing",
    detail: "Clear MUR pricing with spend-control alerts",
  },
  {
    icon: Globe2,
    label: "Self-Service Portal",
    detail: "Manage plans, invoices, and preferences online",
  },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy-deep text-white border-b border-white/10">
      <Image
        src="/images/hero-telecom.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-right opacity-85"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/35"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent"
      />

      <Container className="relative py-20 sm:py-24 lg:py-28">
        <div className="max-w-2xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-teal-bright mb-6 backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-coral" aria-hidden="true" />
            <span>Connectivity Platform · Mauritius</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] leading-[1.07] text-white">
            Dependable mobile and fiber built for{" "}
            <span className="text-teal-bright">modern work and home</span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-text-on-dark leading-relaxed max-w-xl">
            SairFlex Telecom brings flexible prepaid and postpaid mobile plans,
            high-speed fiber broadband, and business connectivity into one clear,
            self-service platform.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <ButtonLink href="/mobile" variant="primary" size="lg">
              Explore Mobile Plans
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink href="/broadband" variant="outline-dark" size="lg">
              Home Fiber Broadband
            </ButtonLink>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/12 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl">
          {capabilityHighlights.map((item) => (
            <div key={item.label} className="flex items-start gap-3">
              <div
                className="h-10 w-10 rounded-xl bg-white/8 border border-white/12 flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <item.icon className="h-4 w-4 text-teal-bright" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{item.label}</p>
                <p className="text-xs text-text-on-dark mt-0.5 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
