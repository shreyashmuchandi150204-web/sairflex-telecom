import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Router, Cloud, Server, Shield, Users, BarChart3 } from "lucide-react";

export const metadata = {
  title: "Business Solutions - Sairflex Telecom",
  description: "Enterprise connectivity, cloud solutions, and dedicated business services. Leased lines, SIP trunking, and SME packages.",
};

interface ServiceCard {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
}

const businessServices: ServiceCard[] = [
  {
    icon: Router,
    title: "Leased Lines",
    description: "Dedicated fiber connections with guaranteed bandwidth for your business operations.",
    href: "/business/leased-lines",
  },
  {
    icon: Cloud,
    title: "Cloud Solutions",
    description: "Secure cloud hosting, storage, and collaboration tools tailored for businesses.",
    href: "/business/cloud",
  },
  {
    icon: Server,
    title: "Data Center Services",
    description: "Co-location and managed hosting solutions with 99.9% uptime guarantee.",
    href: "/business/datacenter",
  },
  {
    icon: Shield,
    title: "Security Solutions",
    description: "Firewalls, DDoS protection, and cybersecurity services for enterprise networks.",
    href: "/business/security",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description: "Unified communications with VoIP, video conferencing, and team messaging.",
    href: "/business/collaboration",
  },
  {
    icon: BarChart3,
    title: "Custom Solutions",
    description: "Tailored telecom packages built to meet your specific business requirements.",
    href: "/contact",
  },
];

export default function BusinessPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Business Solutions</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Enterprise connectivity, cloud, and dedicated business services that power your business forward.
            </p>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Our Business Services</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                From basic connectivity to enterprise-grade solutions, we have everything your business needs
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {businessServices.map((service, index) => {
                const Icon = service.icon;
                return (
                  <Link
                    key={index}
                    href={service.href}
                    className="group bg-navy-light border border-slate-mist rounded-lg p-6 hover:shadow-lg transition-shadow"
                  >
                    <div className="mb-4 flex items-center">
                      <div
                        className="p-3 rounded-full flex-shrink-0"
                        style={{
                          backgroundColor: "var(--color-teal)",
                        }}
                      >
                        <Icon
                          className="h-6 w-6"
                          style={{ color: "var(--color-off-white)" }}
                        />
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-navy mb-2">
                      {service.title}
                    </h3>
                    <p className="text-navy-light text-sm">{service.description}</p>
                    <div className="mt-4 text-teal font-medium text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more →
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Solutions */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-navy text-center mb-12">Featured Solutions</h2>

            {/* SME Packages */}
            <div className="mb-16">
              <h3 className="text-2xl font-semibold text-navy mb-6">SME Packages</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-mist">
                  <h4 className="text-lg font-semibold text-navy mb-3">Starter Business</h4>
                  <ul className="text-navy-light text-sm space-y-2 mb-4">
                    <li>✓ 50 Mbps dedicated fiber</li>
                    <li>✓ 5 static IPs</li>
                    <li>✓ VoIP 10 extension bundle</li>
                    <li>✓ Business hours support</li>
                  </ul>
                  <div className="text-navy font-bold mb-4">₦15,000/month</div>
                  <Link
                    href="/contact"
                    className="block text-center py-2 rounded-md text-white font-medium"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    Get a Quote
                  </Link>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-mist">
                  <h4 className="text-lg font-semibold text-navy mb-3">Growth Business</h4>
                  <ul className="text-navy-light text-sm space-y-2 mb-4">
                    <li>✓ 200 Mbps dedicated fiber</li>
                    <li>✓ 10 static IPs</li>
                    <li>✓ VoIP 25 extension bundle</li>
                    <li>✓ 24/7 support</li>
                    <li>✓ Security package included</li>
                  </ul>
                  <div className="text-navy font-bold mb-4">₦35,000/month</div>
                  <Link
                    href="/contact"
                    className="block text-center py-2 rounded-md text-white font-medium"
                    style={{ backgroundColor: "var(--color-navy)" }}
                  >
                    Get a Quote
                  </Link>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-sm border border-slate-mist">
                  <h4 className="text-lg font-semibold text-navy mb-3">Enterprise</h4>
                  <ul className="text-navy-light text-sm space-y-2 mb-4">
                    <li>✓ 1 Gbps dedicated fiber</li>
                    <li>✓ Unlimited static IPs</li>
                    <li>✓ Unlimited VoIP extensions</li>
                    <li>✓ Premium 24/7 support</li>
                    <li>✓ Full security suite</li>
                    <li>✓ SLA guarantee</li>
                  </ul>
                  <div className="text-navy font-bold mb-4">Custom Pricing</div>
                  <Link
                    href="/contact"
                    className="block text-center py-2 rounded-md text-white font-medium"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>

            {/* Testimonials */}
            <div className="bg-navy text-off-white rounded-lg p-8">
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4">What Our Business Clients Say</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-navy-light/20 rounded-lg p-6">
                  <p className="text-navy-light mb-4">
                    "Sairflex's business fiber has transformed our operations. The reliability and speed
                    have allowed us to scale seamlessly."
                  </p>
                  <div className="text-sm font-semibold">— Tech Solutions Ltd</div>
                </div>
                <div className="bg-navy-light/20 rounded-lg p-6">
                  <p className="text-navy-light mb-4">
                    "Their VoIP solution and unified communications platform saved us thousands in
                    infrastructure costs while improving our productivity."
                  </p>
                  <div className="text-sm font-semibold">— Global Trade Corp</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-navy text-off-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-navy-light max-w-2xl mx-auto mb-8">
              Contact our business solutions team for a personalized consultation and quote.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-md font-semibold text-navy"
              style={{ backgroundColor: "var(--color-teal)" }}
            >
              Contact Business Team
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}