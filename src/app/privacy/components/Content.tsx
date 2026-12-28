import Link from "next/link";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import { siteConfig } from "@/lib/site-config";

const sections = [
  {
    heading: "1. Information We Collect",
    body: "When production services are enabled, SairFlex Telecom may collect contact details (such as name, email, and phone number), account identifiers, billing preferences, and network usage metrics required to deliver and support telecommunications services.",
  },
  {
    heading: "2. How We Use Information",
    body: "Collected information is used strictly to provision mobile and broadband services, process billing, communicate service updates, protect network integrity, prevent fraud, and satisfy applicable regulatory obligations in the Republic of Nauru.",
  },
  {
    heading: "3. Security & Access Controls",
    body: "We design our systems around least-privilege access, encrypted transport (HTTPS/TLS), and strict separation between frontend interfaces and credentialed backend APIs. This preview site does not persist or transmit personal form submissions.",
  },
  {
    heading: "4. Your Privacy Rights",
    body: "Customers may request access to, correction of, or deletion of personal records subject to statutory retention obligations for telecommunications billing and lawful compliance.",
  },
  {
    heading: "5. Contact Privacy Team",
    body: `For privacy questions or data requests, reach us at ${siteConfig.contact.privacyEmail} or call ${siteConfig.contact.phone}.`,
  },
];

export default function PrivacyContent() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Draft overview of how SairFlex Telecom collects, protects, and respects personal information."
        breadcrumbs={[{ label: "Privacy Policy" }]}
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
              <Link href="/terms" className="font-semibold text-teal-dark hover:underline">
                View Terms of Service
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
