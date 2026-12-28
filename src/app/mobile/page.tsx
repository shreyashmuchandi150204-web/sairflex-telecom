import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, MapPin } from "lucide-react";

export const metadata = {
  title: "Mobile Plans - Sairflex Telecom",
  description: "Prepaid and postpaid mobile plans with 4G/5G data bundles. Flexible plans for every need.",
};

interface PlanCard {
  name: string;
  type: string;
  data: string;
  validity: string;
  price: string;
  popular?: boolean;
  features: string[];
}

const prepaidPlans: PlanCard[] = [
  {
    name: "Starter",
    type: "Prepaid",
    data: "5GB",
    validity: "28 days",
    price: "₦500",
    features: ["Free calls to local numbers", "SMS bundle included", "No contract"],
  },
  {
    name: "Value",
    type: "Prepaid",
    data: "15GB",
    validity: "28 days",
    price: "₦1,200",
    features: ["Unlimited local calls", "5GB shared data", "No contract"],
  },
  {
    name: "Power",
    type: "Prepaid",
    data: "50GB",
    validity: "28 days",
    price: "₦3,000",
    features: ["Unlimited calls & SMS", "50GB data", "VIP support"],
  },
];

const postpaidPlans: PlanCard[] = [
  {
    name: "Basic",
    type: "Postpaid",
    data: "Unlimited",
    validity: "Monthly",
    price: "₦2,500",
    features: ["Unlimited calls/data", "4G speed", "Bill protection"],
  },
  {
    name: "Plus",
    type: "Postpaid",
    data: "Unlimited + 5G",
    validity: "Monthly",
    price: "₦4,500",
    popular: true,
    features: ["5G ultra-fast speeds", "Roaming included", "Streaming optimized"],
  },
  {
    name: "Premium",
    type: "Postpaid",
    data: "Unlimited + 5G",
    validity: "Monthly",
    price: "₦8,000",
    features: ["Premium 5G speeds", "International roaming", "Cloud storage", "Priority support"],
  },
];

function PlanCard({ plan }: { plan: PlanCard }) {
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
      <div className="text-navy-light text-sm mb-2">{plan.type}</div>
      <h3 className="text-xl font-bold text-navy mb-3">{plan.name}</h3>
      <div className="text-navy mb-4">
        <span className="text-2xl font-bold">{plan.data}</span>
        <span className="text-navy-light text-sm ml-2">{plan.validity}</span>
      </div>
      <div className="text-navy font-bold mb-4">{plan.price}/month</div>
      <ul className="text-navy-light text-sm mb-4 space-y-1">
        {plan.features.map((feature, i) => (
          <li key={i}>✓ {feature}</li>
        ))}
      </ul>
      <Link
        href="/login"
        className="block w-full text-center py-2 rounded-md text-white font-medium"
        style={{ backgroundColor: plan.popular ? "var(--color-teal)" : "var(--color-navy)" }}
      >
        Get This Plan
      </Link>
    </div>
  );
}

export default function MobilePage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Mobile Plans</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Choose from our range of prepaid and postpaid plans with 4G/5G data bundles. Flexible plans for every need.
            </p>
          </div>
        </section>

        {/* Coverage Info */}
        <section className="bg-teal/10 py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-6">
              <div className="flex items-center gap-3">
                <MapPin className="h-6 w-6 text-teal" />
                <span className="text-navy font-medium">5G coverage available in major cities</span>
              </div>
              <Link
                href="/coverage"
                className="ml-0 md:ml-4 text-navy font-semibold hover:underline"
              >
                Check coverage in your area →
              </Link>
            </div>
          </div>
        </section>

        {/* Plans Section */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            {/* Prepaid Plans */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-navy mb-6">Prepaid Plans</h3>
              <p className="text-navy-light mb-6">Pay as you go - no contracts, no hidden fees</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {prepaidPlans.map((plan, index) => (
                  <PlanCard key={`prepaid-${index}`} plan={plan} />
                ))}
              </div>
            </div>

            {/* Postpaid Plans */}
            <div className="mb-12">
              <h3 className="text-xl font-semibold text-navy mb-6">Postpaid Plans</h3>
              <p className="text-navy-light mb-6">Unlimited data with flexible monthly billing</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {postpaidPlans.map((plan, index) => (
                  <PlanCard key={`postpaid-${index}`} plan={plan} />
                ))}
              </div>
            </div>

            {/* Data Bundles Section */}
            <div>
              <h3 className="text-xl font-semibold text-navy mb-6">Add-On Data Bundles</h3>
              <p className="text-navy-light mb-6">Need more data? Add bundles to your existing plan</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { name: "Daily 500MB", data: "500MB", validity: "1 day", price: "₦150" },
                  { name: "Weekly 5GB", data: "5GB", validity: "7 days", price: "₦500" },
                  { name: "Monthly 25GB", data: "25GB", validity: "30 days", price: "₦1,500" },
                ].map((bundle, index) => (
                  <div key={index} className="border border-slate-mist rounded-lg p-6 bg-white text-center hover:shadow-lg transition-shadow">
                    <div className="text-navy-light text-sm mb-2">Data Bundle</div>
                    <h4 className="text-lg font-semibold text-navy mb-2">{bundle.name}</h4>
                    <div className="text-navy mb-3">
                      <span className="text-xl font-bold">{bundle.data}</span>
                      <span className="text-navy-light text-sm ml-2">{bundle.validity}</span>
                    </div>
                    <div className="text-navy font-bold mb-4">{bundle.price}</div>
                    <Link
                      href="/topup"
                      className="block w-full text-center py-2 rounded-md text-white font-medium"
                      style={{ backgroundColor: "var(--color-navy)" }}
                    >
                      Add to My Plan
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Roaming Section */}
        <section className="py-16 bg-navy text-off-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Roaming Plans</h2>
            <p className="text-navy-light max-w-2xl mx-auto mb-8">
              Stay connected when you travel. Affordable international roaming with 5G capabilities.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-md font-semibold text-navy"
              style={{ backgroundColor: "var(--color-teal)" }}
            >
              View Roaming Options
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}