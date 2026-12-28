import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { CreditCard, Calculator, Phone } from "lucide-react";

export const metadata = {
  title: "Billing - Sairflex Telecom",
  description: "Pay your Sairflex Telecom bill online. Multiple secure payment options available.",
};

export default function BillingPage() {
  const currentBill = {
    amount: "MUR 450.00",
    dueDate: "Dec 15, 2026",
    usagePeriod: "Dec 1 - Dec 31, 2026",
    plan: "Data Plus 15GB",
    breakdown: [
      { item: "Monthly Plan Fee", amount: "MUR 350.00", description: "Data Plus 15GB" },
      { item: "Overage Charges", amount: "MUR 0.00", description: "No overage" },
      { item: "Taxes", amount: "MUR 100.00", description: "VAT 20%" },
    ],
  };

  const paymentMethods = [
    { name: "Bank Transfer", icon: CreditCard, active: true, details: "Mauritius Bank, Account: 123456789" },
    { name: "Credit/Debit Card", icon: CreditCard, active: true, details: "Visa, Mastercard, Amex" },
    { name: "Mobile Wallet", icon: Phone, active: true, details: "M-Pesa, EatOut, Orange Money" },
    { name: "PayPal", icon: CreditCard, active: false, details: "Coming soon" },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Pay Your Bill</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Pay securely online and manage all your billing needs
            </p>
          </div>
        </section>

        {/* Current Bill */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Current Bill</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Your outstanding amount is due soon
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center p-4 bg-teal/10 rounded-lg">
                    <p className="text-navy-light text-xs mb-1">Total Due</p>
                    <p className="font-bold text-2xl text-navy">{currentBill.amount}</p>
                  </div>
                  <div className="text-center p-4 bg-teal/10 rounded-lg">
                    <p className="text-navy-light text-xs mb-1">Due Date</p>
                    <p className="font-bold text-navy">Dec 15</p>
                  </div>
                  <div className="text-center p-4 bg-teal/10 rounded-lg">
                    <p className="text-navy-light text-xs mb-1">Usage Period</p>
                    <p className="font-bold text-navy text-sm">{currentBill.usagePeriod}</p>
                  </div>
                </div>

                <h3 className="font-semibold text-navy mb-4">Bill Breakdown</h3>
                <div className="border border-slate-mist rounded-lg overflow-hidden">
                  <div className="grid grid-cols-3 gap-4 bg-slate-mist/20 px-4 py-3 border-b border-slate-mist">
                    <p className="font-medium text-navy text-sm">Item</p>
                    <p className="font-medium text-navy text-sm text-right">Amount</p>
                    <p className="font-medium text-navy text-sm">Description</p>
                  </div>
                  {currentBill.breakdown.map((item, i) => (
                    <div
                      key={i}
                      className="grid grid-cols-3 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0"
                    >
                      <p className="text-navy text-sm">{item.item}</p>
                      <p className="text-navy font-medium text-sm text-right">{item.amount}</p>
                      <p className="text-navy-light text-sm">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-mist pt-4 mt-4">
                  <div className="flex justify-between items-center">
                    <span className="font-semibold text-navy">Total</span>
                    <span className="font-bold text-navy text-lg">{currentBill.amount}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Payment Options */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Choose Payment Method</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Fast, secure, and convenient payment options
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-4 mb-8">
                {paymentMethods.map((method, i) => (
                  <label
                    key={i}
                    className="flex items-center p-4 bg-navy-light border border-slate-mist rounded-lg cursor-pointer hover:bg-slate-mist/10"
                  >
                    <input
                      type="radio"
                      name="payment"
                      defaultChecked={i === 0}
                      className="mr-4 w-5 h-5 text-teal"
                    />
                    <div className="bg-teal/10 w-12 h-12 rounded-full flex items-center justify-center mr-4">
                      <method.icon className="h-6 w-6 text-teal" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-navy">{method.name}</p>
                      <p className="text-navy-light text-sm">{method.details}</p>
                    </div>
                    {!method.active && (
                      <span className="px-3 py-1 rounded-full text-xs font-medium text-navy-light bg-slate-mist">
                        Coming Soon
                      </span>
                    )}
                  </label>
                ))}
              </div>

              <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-navy mb-4">Payment Amount</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {[450, 250, 500, 1000].map((amt) => (
                    <button
                      key={amt}
                      className="py-3 rounded-md font-medium text-navy border border-slate-mist hover:bg-slate-mist"
                    >
                      MUR {amt}
                    </button>
                  ))}
                </div>
                <div className="flex gap-4">
                  <input
                    type="number"
                    defaultValue="450"
                    className="flex-grow px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal text-navy font-bold text-lg"
                  />
                  <div className="w-16"></div>
                </div>
              </div>

              <button
                className="w-full py-4 rounded-md font-bold text-navy text-lg"
                style={{ backgroundColor: "var(--color-teal)" }}
              >
                Pay {currentBill.amount}
              </button>

              <p className="text-navy-light text-xs text-center mt-4">
                By clicking Pay, you agree to our Terms of Service. All transactions are secure and encrypted.
              </p>
            </div>
          </div>
        </section>

        {/* Payment History */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Recent Payments</h2>
              <p className="text-navy-light max-w-2xz mx-auto">
                View your payment history and download invoices
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg overflow-hidden">
                <div className="grid grid-cols-5 gap-4 bg-slate-mist/20 px-4 py-3 border-b border-slate-mist">
                  <p className="font-medium text-navy text-sm">Date</p>
                  <p className="font-medium text-navy text-sm">Method</p>
                  <p className="font-medium text-navy text-sm text-right">Amount</p>
                  <p className="font-medium text-navy text-sm">Reference</p>
                  <p className="font-medium text-navy text-sm">Action</p>
                </div>
                {[
                  { date: "Dec 5, 2026", method: "Bank Transfer", amount: "MUR 450.00", ref: "INV-2026-12-001" },
                  { date: "Nov 5, 2026", method: "Credit Card", amount: "MUR 445.00", ref: "INV-2026-11-001" },
                  { date: "Oct 5, 2026", method: "Bank Transfer", amount: "MUR 450.00", ref: "INV-2026-10-001" },
                ].map((payment, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-5 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0"
                  >
                    <p className="text-navy text-sm">{payment.date}</p>
                    <p className="text-navy text-sm">{payment.method}</p>
                    <p className="text-navy font-medium text-sm text-right">{payment.amount}</p>
                    <p className="text-navy-light text-sm">{payment.ref}</p>
                    <Link href="/invoice" className="text-teal hover:underline text-sm">
                      Download
                    </Link>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Billing Alerts */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-teal/10 border-l-4 border-teal rounded-lg p-6">
                <h3 className="font-semibold text-navy mb-2 flex items-center gap-2">
                  <Calculator className="h-5 w-5" />
                  Billing Alert
                </h3>
                <p className="text-navy-light text-sm">
                  Your plan includes 15GB of data. You have used 12GB this cycle.
                  Consider topping up or upgrading your plan before reaching the limit.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}