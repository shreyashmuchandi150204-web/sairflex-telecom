/**
 * Sairflex Telecom Header Navigation
 * Mobile-first responsive navbar with logo, service links, and CTA button
 */

import Link from "next/link";
import { Menu, X } from "lucide-react";

interface NavLink {
  label: string;
  href: string;
}

const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Mobile", href: "/mobile" },
  { label: "Broadband", href: "/broadband" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-navy">
          <span className="text-teal">Sairflex</span>
          <span className="text-navy-light ml-1">Telecom</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-navy-light hover:text-navy transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <Link
            href="/login"
            className="text-navy-light hover:text-navy transition-colors text-sm"
          >
            Customer Portal
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-md text-white font-medium"
            style={{ backgroundColor: "var(--color-teal)" }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-md hover:bg-slate-mist transition-colors"
        >
          <Menu className="h-6 w-6 text-navy" />
        </button>
      </div>
    </header>
  );
}