import type { Metadata } from "next";
import { CreditCard, Mail, MapPin, Phone, UserCog } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import FaqAccordion from "@/components/support/FaqAccordion";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Support & Help Center",
  description:
    "Search FAQs, troubleshoot mobile or broadband services, check coverage, or contact SairFlex Telecom support.",
};

export default function SupportPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Help Center"
        title="Clear answers for mobile, fiber, and billing"
        description="Browse searchable FAQs, check district coverage, or send an inquiry straight to our support workflow."
        breadcrumbs={[{ label: "Support" }]}
      />

      <section className="py-14 sm:py-16 bg-white border-b border-slate-mist/70">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            <ServiceCard
              icon={CreditCard}
              title="Online Top-Up"
              description="Preview prepaid credit amounts and one-off data bundle selection."
              href="/topup"
              linkLabel="Open top-up"
            />
            <ServiceCard
              icon={MapPin}
              title="Coverage Explorer"
              description="Inspect indicative 4G, 5G-ready, and FTTH availability across Mauritius."
              href="/coverage"
              accent="coral"
              linkLabel="Check districts"
            />
            <ServiceCard
              icon={UserCog}
              title="Self-Care Portal"
              description="Review sample usage meters, invoices, and notification preferences."
              href="/portal"
              accent="navy"
              linkLabel="Preview portal"
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20 bg-off-white border-b border-slate-mist/70">
        <Container size="narrow">
          <SectionHeading
            eyebrow="Knowledge Base"
            title="Frequently Asked Questions"
            description="Filter by service category or type a keyword to find practical guidance quickly."
          />
          <div className="mt-10">
            <FaqAccordion />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16 bg-white">
        <Container size="narrow">
          <Card className="p-7 sm:p-9 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-3">
              <h2 className="text-xl sm:text-2xl font-bold text-navy">
                Still need assistance?
              </h2>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-text">
                <span className="inline-flex items-center gap-2">
                  <Phone className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                  {siteConfig.contact.phone}
                </span>
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-4 w-4 text-teal-dark" aria-hidden="true" />
                  {siteConfig.contact.supportEmail}
                </span>
              </div>
            </div>
            <ButtonLink href="/contact-us" variant="primary" size="lg">
              Contact Support
            </ButtonLink>
          </Card>
        </Container>
      </section>
    </SiteShell>
  );
}
