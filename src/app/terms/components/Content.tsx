import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";

const sections = [
  {
    heading: "1. Acceptance of Terms",
    body: "By accessing or subscribing to SairFlex Telecom services, you agree to abide by these Terms of Service and any plan-specific disclosures presented during checkout.",
  },
  {
    heading: "2. Account Eligibility & Security",
    body: "Account holders must meet the legal age requirement to enter telecommunications contracts in the Republic of Nauru and are responsible for safeguarding account passwords, PIN codes, and linked devices.",
  },
  {
    heading: "3. Pricing, Billing & Taxes",
    body: "All prices shown on this preview website are illustrative AUD figures. Final tariffs, applicable taxes, billing cycles, and payment methods will be confirmed prior to live service activation.",
  },
  {
    heading: "4. Service Availability & Maintenance",
    body: "Connectivity depends on local network conditions, hardware compatibility, and scheduled maintenance windows. Planned maintenance affecting service will be communicated with reasonable notice.",
  },
  {
    heading: "5. Acceptable Use",
    body: "Services must be used lawfully and must not interfere with network security, stability, or other subscribers. Repeated abuse or fraudulent usage may lead to account suspension.",
  },
  {
    heading: "6. Limitation of Liability",
    body: "To the maximum extent permitted by applicable law, SairFlex Telecom is not liable for indirect, incidental, or consequential losses resulting from service interruptions or third-party integrations.",
  },
  {
    heading: "7. Governing Law",
    body: "These terms are governed by the laws of the Republic of Nauru. Any disputes will fall under the jurisdiction of the courts of Nauru.",
  },
];

export default function TermsContent() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Draft service terms outlining customer responsibilities, billing clarity, and network usage."
        breadcrumbs={[{ label: "Terms of Service" }]}
      />
      <section className="py-14 sm:py-20 bg-off-white">
        <Container size="narrow">
          <Card className="p-7 sm:p-10 space-y-8">
            <p className="text-xs font-medium text-text-muted border-b border-slate-mist pb-4">
              Last reviewed: December 2026 · Draft template pending legal counsel review before launch
            </p>
            {sections.map((sec) => (
              <section key={sec.heading}>
                <h2 className="text-lg font-semibold text-navy mb-2">
                  {sec.heading}
                </h2>
                <p className="text-sm sm:text-[15px] text-slate-text leading-relaxed">
                  {sec.body}
                </p>
              </section>
            ))}
            <div className="pt-4 border-t border-slate-mist flex flex-wrap gap-6 text-sm">
              <Link href="/privacy" className="font-semibold text-teal-dark hover:underline">
                View Privacy Policy
              </Link>
              <Link href="/contact-us" className="font-medium text-slate-text hover:text-navy">
                Contact Us
              </Link>
            </div>
          </Card>
        </Container>
      </section>
    </SiteShell>
  );
}
