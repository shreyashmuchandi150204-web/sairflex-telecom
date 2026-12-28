import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, CreditCard, Settings, FileText, BarChart3, Calendar, Download, User } from "lucide-react";

export const metadata = {
  title: "Customer Portal - Sairflex Telecom",
  description: "Manage your Sairflex Telecom account, pay bills, usage history, and account settings.",
};

export default function PortalPage() {
  const quickActions = [
    { title: "Check Balance", value: "Balance: MUR 1,250.00", icon: Smartphone, href: "/portal/account" },
    { title: "Pay Bill", value: "Pending: MUR 450.00", icon: CreditCard, href: "/portal/billing" },
    { title: "Usage", value: "9.5 GB / 15 GB", icon: BarChart3, href: "/portal/account" },
    { title: "Settings", value: "Account Preferences", icon: Settings, href: "/portal/settings" },
  ];

  const recentUsage = [
    { date: "Dec 26", description: "Data Usage", value: "500 MB", charge: "MUR 0.00" },
    { date: "Dec 25", description: "Voice Calls", value: "12 min", charge: "MUR 12.50" },
    { date: "Dec 24", description: "Premium SMS", value: "2 msgs", charge: "MUR 5.00" },
  ];

  const billingHistory = [
    { month: "Dec 2026", amount: "MUR 450.00", status: "Paid", date: "Dec 5" },
    { month: "Nov 2026", amount: "MUR 445.00", status: "Paid", date: "Nov 5" },
    { month: "Oct 2026", amount: "MUR 450.00", status: "Paid", date: "Oct 5" },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to Your Portal</h1>
                <p className="text-lg text-navy-light mb-6">
                  Manage your account, check usage, pay bills, and access all your telecom services
                </p>
                <div className="flex gap-4">
                  <Link
                    href="/portal/account"
                    className="px-6 py-3 rounded-md font-semibold text-navy"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    Go to Account
                  </Link>
                  <Link
                    href="/portal/billing"
                    className="px-6 py-3 rounded-md font-semibold text-teal"
                    style={{ border: "2px solid var(--color-teal)" }}
                  >
                    Pay Bill
                  </Link>
                </div>
              </div>
              <div className="hidden lg:block">
                <div className="bg-off-white rounded-lg p-6 shadow-sm">
                  <div className="text-center space-y-3">
                    <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto">
                      <User className="h-8 w-8 text-teal" />
                    </div>
                    <p className="font-semibold text-navy">John Doe</p>
                    <p className="text-navy-light text-sm">Prepaid | Mobile: 55512345</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Quick Actions</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Access your most used features in one click
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {quickActions.map((action, i) => (
                  <Link
                    key={i}
                    href={action.href}
                    className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
                  >
                    <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <action.icon className="h-8 w-8 text-teal" />
                    </div>
                    <h3 className="font-semibold text-navy mb-2">{action.title}</h3>
                    <p className="text-navy-light text-sm">{action.value}</p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Usage */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Recent Usage</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Track your recent activity and usage
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg overflow-hidden">
                <div className="grid grid-cols-4 gap-4 bg-slate-mist/20 px-4 py-3 border-b border-slate-mist">
                  <p className="font-medium text-navy text-sm">Date</p>
                  <p className="font-medium text-navy text-sm">Description</p>
                  <p className="font-medium text-navy text-sm">Value</p>
                  <p className="font-medium text-navy text-sm">Charge</p>
                </div>
                {recentUsage.map((item, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-4 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0"
                  >
                    <p className="text-navy-light text-sm">{item.date}</p>
                    <p className="text-navy text-sm">{item.description}</p>
                    <p className="text-navy text-sm">{item.value}</p>
                    <p className="text-navy font-medium text-sm">{item.charge}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Billing History */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Billing History</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                View and download past invoices
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg overflow-hidden">
                <div className="grid grid-cols-4 gap-4 bg-slate-mist/20 px-4 py-3 border-b border-slate-mist">
                  <p className="font-medium text-navy text-sm">Month</p>
                  <p className="font-medium text-navy text-sm">Amount</p>
                  <p className="font-medium text-navy text-sm">Status</p>
                  <p className="font-medium text-navy text-sm">Action</p>
                </div>
                {billingHistory.map((bill, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-4 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0 items-center"
                  >
                    <p className="text-navy text-sm">{bill.month}</p>
                    <p className="text-navy font-semibold text-sm">{bill.amount}</p>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium text-navy-light"
                      style={{
                        backgroundColor: bill.status === "Paid" ? "#BBF7D0" : "#FECACA",
                      }}
                    >
                      {bill.status}
                    </span>
                    <div className="flex gap-2">
                      <Link
                        href={`/invoice/${bill.month}`}
                        className="text-teal hover:underline text-sm"
                      >
                        View
                      </Link>
                      <button className="text-navy-light hover:text-navy text-sm">
                        <Download className="h-4 w-4 inline" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}