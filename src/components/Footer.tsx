import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import Logo from "./ui/Logo";
import Container from "./ui/Container";

export default function Footer() {
  return (
    <footer className="bg-navy-deep text-text-on-dark border-t border-white/10">
      <Container className="py-14 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-4">
            <Logo variant="light" />
            <p className="text-sm leading-relaxed text-text-on-dark max-w-xs">
              {siteConfig.tagline}
            </p>
            <p className="text-xs text-text-on-dark/75 leading-relaxed max-w-xs">
              Public marketing prices in AUD are illustrative; authenticated
              Customer Portal transactions reflect Teletok backend contracts.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerNav.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-on-dark hover:text-teal-bright transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.footerNav.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-text-on-dark hover:text-teal-bright transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-teal-bright shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
                  className="hover:text-white transition-colors tabular-nums"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-teal-bright shrink-0 mt-0.5" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal-bright shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {siteConfig.contact.addressLine1}, {siteConfig.contact.addressLine2}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-text-on-dark/80">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.footerNav.legal.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
