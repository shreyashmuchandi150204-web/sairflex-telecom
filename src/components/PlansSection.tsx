/**
 * Sairflex Telecom Plans Section
 * Showcases prepaid/postpaid mobile plans and data bundles
 */

import Link from "next/link";

interface PlanCard {
  name: string;
  type: string;
  data: string;
  validity: string;
  price: string;
  popular?: boolean;
}

const prepaidPlans: PlanCard[] = [
  {
    name: "Starter",
    type: "Prepaid",
    data: "5GB",
    validity: "28 days",
    price: "₦500",
  },
  {
    name: "Value",
    type: "Prepaid",
    data: "15GB",
    validity: "28 days",
    price: "₦1,200",
  },
  {
    name: "Power",
    type: "Prepaid",
    data: "50GB",
    validity: "28 days",
    price: "₦3,000",
  },
];

const postpaidPlans: PlanCard[] = [
  {
    name: "Basic",
    type: "Postpaid",
    data: "Unlimited",
    validity: "Monthly",
    price: "₦2,500",
  },
  {
    name: "Plus",
    type: "Postpaid",
    data: "Unlimited",
    validity: "Monthly",
    price: "₦4,500",
    popular: true,
  },
  {
    name: "Premium",
    type: "Postpaid",
    data: "Unlimited + 5G",
    validity: "Monthly",
    price: "₦8,000",
  },
];

const dataBundles: PlanCard[] = [
  {
    name: "Daily 500MB",
    type: "Data",
    data: "500MB",
    validity: "1 day",
    price: "₦150",
  },
  {
    name: "Weekly 5GB",
    type: "Data",
    data: "5GB",
    validity: "7 days",
    price: "₦500",
  },
  {
    name: "Monthly 25GB",
    type: "Data",
    data: "25GB",
    validity: "30 days",
    price: "₦1,500",
  },
];

function PlanCard({ plan }: { plan: PlanCard }) {
  return (
    <div
      className="border border-slate-mist rounded-lg p-6 bg-white relative hover:shadow-lg transition-shadow"
      style={{
        borderColor:
          plan.popular ? "var(--color-teal)" : "var(--color-slate-mist)",
      }}
    >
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
      <div className="text-navy font-bold mb-4">{plan.price}</div>
      <Link
        href="/mobile"
        className="block w-full text-center py-2 rounded-md text-white font-medium"
        style={{ backgroundColor: plan.popular ? "var(--color-teal)" : "var(--color-navy)" }}
      >
        Get This Plan
      </Link>
    </div>
  );
}

export default function PlansSection() {
  return (
    <section className="py-16 bg-off-white">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-navy mb-4">
            Mobile Plans & Data Bundles
          </h2>
          <p className="text-navy-light max-w-2xl mx-auto">
            Choose from our range of prepaid and postpaid plans with flexible
            data options for 4G and 5G networks.
          </p>
        </div>

        {/* Prepaid Plans */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-navy mb-6">
            Prepaid Plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {prepaidPlans.map((plan, index) => (
              <PlanCard key={`prepaid-${index}`} plan={plan} />
            ))}
          </div>
        </div>

        {/* Postpaid Plans */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold text-navy mb-6">
            Postpaid Plans
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {postpaidPlans.map((plan, index) => (
              <PlanCard key={`postpaid-${index}`} plan={plan} />
            ))}
          </div>
        </div>

        {/* Data Bundles */}
        <div>
          <h3 className="text-xl font-semibold text-navy mb-6">Data Bundles</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {dataBundles.map((bundle, index) => (
              <PlanCard key={`bundle-${index}`} plan={bundle} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}