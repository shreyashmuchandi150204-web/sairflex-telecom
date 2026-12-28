/**
 * Sairflex Telecom Hero Section
 * Main landing banner with headline, subheading, and primary CTA
 */

import Link from "next/link";

export default function Hero() {
  return (
    <section className="bg-navy text-off-white py-16 md:py-24">
      <div className="container mx-auto px-4 text-center">
        {/* Headline */}
        <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          Fast, Reliable <span className="text-teal">Mobile &</span> Broadband
          for Your Business
        </h1>

        {/* Subheading */}
        <p className="text-lg text-navy-light mb-10 max-w-2xl mx-auto">
          Sairflex Telecom delivers seamless 4G/5G connectivity, unlimited data
          bundles, and high-speed home internet. Stay connected, stay in
          control.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4 mb-12">
          <Link
            href="/mobile"
            className="w-full sm:w-auto px-8 py-4 rounded-md font-semibold text-navy"
            style={{ backgroundColor: "var(--color-teal)" }}
          >
            View Mobile Plans
          </Link>
          <Link
            href="/broadband"
            className="w-full sm:w-auto px-8 py-4 rounded-md font-semibold text-white border-2 border-off-white hover:bg-off-white hover:text-navy transition-colors"
          >
            Home Internet
          </Link>
        </div>

        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto text-sm text-navy-light">
          <div>
            <div className="font-bold text-off-white text-xl mb-1">50k+</div>
            <div>Satisfied Customers</div>
          </div>
          <div>
            <div className="font-bold text-off-white text-xl mb-1">99.9%</div>
            <div>Uptime Reliability</div>
          </div>
          <div>
            <div className="font-bold text-off-white text-xl mb-1">24/7</div>
            <div>Support Available</div>
          </div>
        </div>
      </div>
    </section>
  );
}