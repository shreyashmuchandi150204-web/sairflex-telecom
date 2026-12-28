import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import ContactForm from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Reach SairFlex Telecom for mobile plans, fiber broadband inquiries, business proposals, or technical support.",
};

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Get in Touch"
        title="We're ready to help plan your connection"
        description="Contact our team in Port Louis for residential fiber feasibility, mobile plan advice, or enterprise connectivity quotes."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="py-14 sm:py-20 bg-off-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-5">
              <Card className="p-6">
                <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                  <Phone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-navy">Telephone</h2>
                <p className="mt-1 text-sm text-slate-text">Customer care line (placeholder)</p>
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="mt-2 inline-block text-sm font-semibold text-teal-dark hover:underline tabular-nums"
                >
                  {siteConfig.contact.phone}
                </a>
              </Card>

              <Card className="p-6">
                <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-navy">Email</h2>
                <p className="mt-1 text-sm text-slate-text">General &amp; enterprise inquiries</p>
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="mt-2 inline-block text-sm font-semibold text-teal-dark hover:underline break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </Card>

              <Card className="p-6">
                <div className="h-10 w-10 rounded-xl bg-navy text-teal-bright flex items-center justify-center mb-4">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="text-base font-semibold text-navy">Office</h2>
                <p className="mt-2 text-sm text-slate-text leading-relaxed">
                  {siteConfig.contact.addressLine1}
                  <br />
                  {siteConfig.contact.addressLine2}
                </p>
                <div className="mt-4 pt-4 border-t border-slate-mist flex items-start gap-2 text-xs text-slate-text">
                  <Clock className="h-4 w-4 text-teal-dark shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{siteConfig.contact.hours}</span>
                </div>
              </Card>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
