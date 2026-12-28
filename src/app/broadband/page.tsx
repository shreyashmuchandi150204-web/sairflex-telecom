import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Router, Cloud, Download, Upload } from "lucide-react";

export const metadata = {
  title: "Home Internet - Sairflex Telecom",
  description: "High-speed fiber broadband with routers included. Unlimited data, no contracts. Check coverage in your area.",
};

interface BroadbandPlan {
  name: string;
  speed: string;
  data: string;
  price: string;
  features: string[];
  popular?: boolean;
  router?: string;
}

const broadbandPlans: BroadbandPlan[] = [
  {
    name: "Basic Fiber",
    speed: "Up to 50 Mbps",
    data: "Unlimited",
    price: "₦1,500/month",
    router: "Fiber Router",
    features: ["Free installation", "24/7 support", "Wi-Fi included"],
  },
  {
    name: "Standard Fiber",
    speed: "Up to 200 Mbps",
    data: "Unlimited",
    price: "₦2,800/month",
    router: "Wi-Fi 6 Router",
    features: ["Free installation", "24/7 support", "Wi-Fi 6", "5 devices supported"],
    popular: true,
  },
  {
    name: "Premium Fiber",
    speed: "Up to 1 Gbps",
    data: "Unlimited",
    price: "₦4,500/month",
    router: "Wi-Fi 6E Router",
    features: ["Installation & setup included", "Premium support", "Wi-Fi 6E", "Unlimited devices", "Static IP optional"],
  },
  {
    name: "Business Fiber",
    speed: "Up to 1 Gbps",
    data: "Unlimited",
    price: "₦7,500/month",
    router: "Business Router",
    features: ["Dedicated bandwidth", "Static IP included", "SLA guarantee", "On-site support", "Multiple VLANs"],
  },
];

function PlanCard({ plan }: { plan: BroadbandPlan }) {
  return (
    <div className="border border-slate-mist rounded-lg p-6 bg-white relative hover:shadow-lg transition-shadow">
      {plan.popular && (
        <span
          className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 text-xs font-semibold rounded-full"
          style={{
            backgroundColor: "var(--color-teal)",
            color: "var(--color-off-white)",
          }}
        >
          Most Popular
        </span>
      )}
      <div className="text-navy-light text-sm mb-2">Fiber Broadband</div>
      <h3 className="text-xl font-bold text-navy mb-3">{plan.name}</h3>
      <div className="text-navy mb-4">
        <span className="text-2xl font-bold">{plan.speed.split(' ')[2]} Mbps</span>
      </div>
      <div className="text-navy font-bold mb-4">{plan.price.replace('/month', '')}/mo</div>
      <div className="text-navy-light text-sm mb-4">Includes: {plan.router}</div>
      <ul className="text-navy-light text-sm mb-4 space-y-1">
        {plan.features.slice(0, 3).map((feature, i) => (
          <li key={i}>✓ {feature}</li>
        ))}
      </ul>
      <Link
        href="/login"
        className="block w-full text-center py-2 rounded-md text-white font-medium"
        style={{ backgroundColor: plan.popular ? "var(--color-teal)" : "var(--color-navy)" }}
      >
        Get Started
      </Link>
    </div>
  );
}

export default function BroadbandPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Home Internet</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              High-speed fiber broadband with routers included. Unlimited data, no contracts.
            </p>
          </div>
        </section>

        {/* Speed Comparison */}
        <section className="bg-off-white py-16">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Lightning Fast Speeds</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Experience seamless streaming, gaming, and video calls with our ultra-fast fiber connection
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <Download className="h-8 w-8 text-teal mx-auto mb-3" />
                <div className="text-2xl font-bold text-navy mb-1">50 Mbps</div>
                <div className="text-navy-light text-sm">Download</div>
              </div>
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <Upload className="h-8 w-8 text-teal mx-auto mb-3" />
                <div className="text-2xl font-bold text-navy mb-1">10 Mbps</div>
                <div className="text-navy-light text-sm">Upload</div>
              </div>
              <div className="bg-white rounded-lg p-6 text-center shadow-sm">
                <Cloud className="h-8 w-8 text-teal mx-auto mb-3" />
                <div className="text-2xl font-bold text-navy mb-1">Unlimited</div>
                <div className="text-navy-light text-sm">Data</div>
              </div>
            </div>
          </div>
        </section>

        {/* Plans Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Available Plans</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                All plans include a free router and professional installation
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {broadbandPlans.map((plan, index) => (
                <PlanCard key={index} plan={plan} />
              ))}
            </div>
          </div>
        </section>

        {/* Installation Section */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl font-bold text-navy mb-6">Simple Installation</h2>
              <p className="text-navy-light mb-8">
                Our certified technicians will install your router and set up your Wi-Fi network
                in just one appointment.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-teal text-2xl font-bold mb-2">1</div>
                  <h3 className="font-semibold text-navy mb-2">Schedule</h3>
                  <p className="text-navy-light text-sm">Choose a convenient time</p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-teal text-2xl font-bold mb-2">2</div>
                  <h3 className="font-semibold text-navy mb-2">Install</h3>
                  <p className="text-navy-light text-sm">We arrive and set up</p>
                </div>
                <div className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="text-teal text-2xl font-bold mb-2">3</div>
                  <h3 className="font-semibold text-navy mb-2">Connect</h3>
                  <p className="text-navy-light text-sm">Test and go live</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Coverage Checker CTA */}
        <section className="py-16 bg-navy text-off-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Check Coverage in Your Area</h2>
            <p className="text-navy-light max-w-2xl mx-auto mb-8">
              See if fiber broadband is available at your location
            </p>
            <Link
              href="/coverage"
              className="px-8 py-4 rounded-md font-semibold text-navy"
              style={{ backgroundColor: "var(--color-teal)" }}
            >
              Check Coverage
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}