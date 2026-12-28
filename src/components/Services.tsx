/**
 * Sairflex Telecom Services Section
 * Overview of core services with icons and brief descriptions
 */

import Link from "next/link";
import {
  Smartphone,
  Router,
  CreditCard,
  User,
  HelpCircle,
  Shield,
} from "lucide-react";

interface ServiceCard {
  icon: React.ElementType;
  title: string;
  description: string;
  href: string;
  primary?: boolean;
}

const services: ServiceCard[] = [
  {
    icon: Smartphone,
    title: "Mobile Plans",
    description:
      "Prepaid & postpaid plans with 4G/5G data bundles. Flexible plans for every need.",
    href: "/mobile",
    primary: true,
  },
  {
    icon: Router,
    title: "Home Internet",
    description:
      "High-speed fiber broadband with routers included. Unlimited data, no contracts.",
    href: "/broadband",
  },
  {
    icon: CreditCard,
    title: "Online Top-Up",
    description:
      "Quick and secure recharge for your mobile account. Pay with card or mobile money.",
    href: "/topup",
  },
  {
    icon: User,
    title: "Self-Care Account",
    description:
      "Manage your plan, view bills, and track usage online. 24/7 access to your account.",
    href: "/portal",
  },
  {
    icon: Shield,
    title: "Customer Support",
    description:
      "Contact our team anytime. Live chat, phone, and email support available.",
    href: "/support",
  },
  {
    icon: HelpCircle,
    title: "Coverage Checker",
    description:
      "Check network coverage in your area before signing up. Know what you're getting.",
    href: "/coverage",
  },
];

export default function Services() {
  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy mb-4">Our Services</h2>
          <p className="text-navy-light max-w-2xl mx-auto">
            Choose from our range of telecom solutions designed to keep you
            connected and productive.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isPrimary = service.primary;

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
                      backgroundColor: isPrimary
                        ? "var(--color-teal)"
                        : "var(--color-slate-mist)",
                    }}
                  >
                    <Icon
                      className="h-6 w-6"
                      style={{
                        color: isPrimary
                          ? "var(--color-off-white)"
                          : "var(--color-navy)",
                      }}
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
  );
}