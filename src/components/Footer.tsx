/**
 * Sairflex Telecom Footer
 * Standard footer with quick links, contact info, and legal links
 */

import Link from "next/link";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Mobile Plans", href: "/mobile" },
  { label: "Broadband", href: "/broadband" },
];

const supportLinks = [
  { label: "Contact Us", href: "/contact-us" },
  { label: "Support", href: "/support" },
  { label: "Coverage Checker", href: "/coverage" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Service", href: "/terms" },
];

export default function Footer() {
  return (
    <footer className="bg-navy text-off-white py-12">
      <div className="container mx-auto px-4">
        {/* Top Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand/Logo */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-white">
              <span className="text-teal">Sairflex</span>
              <span className="text-navy-light ml-1">Telecom</span>
            </h2>
            <p className="text-navy-light text-sm">
              Fast, reliable telecommunications for your business and
              personal needs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-off-white mb-3">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-navy-light hover:text-off-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="font-semibold text-off-white mb-3">Support</h3>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-navy-light hover:text-off-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-off-white mb-3">Contact</h3>
            <div className="text-navy-light text-sm space-y-2">
              <div>📞 +230 123 4567</div>
              <div>📧 info@sairflex.tm</div>
              <div>🏢 Port Louis, Mauritius</div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-navy-light pt-6 flex flex-col md:flex-row justify-between items-center text-navy-light text-sm">
          <p>
            © 2026 Sairflex Telecom. All rights reserved.
          </p>
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            {legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="hover:text-off-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}