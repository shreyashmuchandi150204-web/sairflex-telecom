import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, CreditCard, Clock, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Online Top-Up - Sairflex Telecom",
  description: "Recharge your mobile balance instantly. Prepaid and postpaid top-up options available.",
};

export default function TopUpPage() {
  const prepaidPlans = [
    { amount: "50 MUR", label: "Small", popular: false },
    { amount: "100 MUR", label: "Standard", popular: true },
    { amount: "150 MUR", label: "Large", popular: false },
    { amount: "200 MUR", label: "Extra Large", popular: false },
    { amount: "300 MUR", label: "Bulk", popular: false },
    { amount: "500 MUR", label: "Maximum", popular: false },
  ];

  const postpaidPlans = [
    { name: "Mobile Data", icon: "📱" },
    { name: "International Calling", icon: "🌍" },
    { name: "Roaming Packs", icon: "✈️" },
    { name: "Device Insurance", icon: "🛡️" },
    { name: "Special Offers", icon: "🎁" },
  ];

  const paymentMethods = [
    { name: "Bank Transfer", icon: "🏦", active: true },
    { name: "M-Pesa", icon: "💰", active: true },
    { name: "Credit/Debit Card", icon: "💳", active: true },
    { name: "PayAt", icon: "🏪", active: true },
    { name: "Online Banking", icon: "🏦", active: true },
    { name: "Mobile Wallet", icon: "📲", active: false },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Online Top-Up</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Recharge your mobile balance instantly from any device, anywhere in Mauritius
            </p>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Quick Recharge</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Choose your service and top up in just a few clicks
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
              <Link
                href="/mobile"
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">Prepaid Top-Up</h3>
                <p className="text-navy-light text-sm">Recharge your prepaid balance</p>
              </Link>

              <div
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">Postpaid Payments</h3>
                <p className="text-navy-light text-sm">Pay your postpaid bill</p>
              </div>

              <div
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">Auto-Renew</h3>
                <p className="text-navy-light text-sm">Set up automatic top-ups</p>
              </div>
            </div>
          </div>
        </section>

        {/* Prepaid Plans */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Prepaid Top-Up Amounts</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Quick and easy top-up amounts for your convenience
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                {prepaidPlans.map((plan) => (
                  <button
                    key={plan.amount}
                    className={`px-6 py-3 rounded-full font-medium text-navy border transition-all ${
                      plan.popular
                        ? "bg-teal text-navy font-semibold shadow-md transform scale-105"
                        : "bg-navy-light border-slate-mist hover:bg-slate-mist"
                    }`}
                    style={plan.popular ? { backgroundColor: "var(--color-teal)" } : {}}
                  >
                    {plan.amount}
                    {plan.popular && <CheckCircle className="h-4 w-4 ml-2 inline" />}
                  </button>
                ))}
              </div>

              <div className="bg-navy-light rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-navy mb-4">Custom Amount</h3>
                <div className="flex gap-4">
                  <input
                    type="number"
                    placeholder="Enter amount in MUR"
                    className="flex-grow px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    {[50, 100, 200, 300, 500].map((amt) => (
                      <button
                        key={amt}
                        className="py-2 rounded-md text-sm font-medium text-navy border border-slate-mist bg-navy-light hover:bg-slate-mist"
                      >
                        {amt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Postpaid Options */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Postpaid Services</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Manage your postpaid account and add extra services
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {postpaidPlans.map((plan, i) => (
                  <div key={i} className="bg-navy-light border border-slate-mist rounded-lg p-4">
                    <div className="flex items-center gap-3">
                      <div className="text-2xl">{plan.icon}</div>
                      <span className="font-medium text-navy">{plan.name}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Payment Methods */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Payment Methods</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Fast and secure payment options for all your needs
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {paymentMethods.map((method, i) => (
                  <div
                    key={i}
                    className={`bg-navy-light border rounded-lg p-4 flex items-center gap-3 ${
                      method.active ? "border-slate-mist" : "border-slate-mist opacity-50"
                    }`}
                  >
                    <div className="text-2xl">{method.icon}</div>
                    <span className="font-medium text-navy">{method.name}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 bg-navy-light rounded-lg p-4 shadow-sm">
                <p className="text-navy-light text-sm">
                  <strong className="text-navy">Security Notice:</strong> All transactions are encrypted
                  and secure. Your payment information is protected with bank-level security.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-teal/10 rounded-lg">
                  <CheckCircle className="h-12 w-12 text-teal mx-auto mb-4" />
                  <h3 className="font-semibold text-navy mb-2">Instant Credit</h3>
                  <p className="text-navy-light text-sm">
                    Top-up is credited instantly to your account
                  </p>
                </div>
                <div className="text-center p-6 bg-teal/10 rounded-lg">
                  <div className="bg-teal/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-teal font-bold">24/7</span>
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Available Anytime</h3>
                  <p className="text-navy-light text-sm">
                    Top-up anytime from your phone or computer
                  </p>
                </div>
                <div className="text-center p-6 bg-teal/10 rounded-lg">
                  <div className="bg-teal/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl text-teal font-bold">0%</span>
                  </div>
                  <h3 className="font-semibold text-navy mb-2">No Fees</h3>
                  <p className="text-navy-light text-sm">
                    No transaction fees on top-ups
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}