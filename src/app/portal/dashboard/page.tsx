import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, CreditCard, TrendingUp, Calendar, CheckCircle, AlertCircle, User } from "lucide-react";

export const metadata = {
  title: "Dashboard - Sairflex Telecom",
  description: "Welcome to your Sairflex Telecom customer portal dashboard.",
};

export default function DashboardPage() {
  const stats = [
    { label: "Current Balance", value: "MUR 1,250.00", change: "+350.00", positive: true },
    { label: "Data Used", value: "9.5 GB / 15 GB", change: "19%", positive: true },
    { label: "Next Bill", value: "MUR 450.00", change: "Due Dec 15", positive: true },
    { label: "Active Services", value: "3", change: "Mobile + Internet", positive: true },
  ];

  const upcomingRenewals = [
    { service: "Mobile Plan", amount: "MUR 350.00", date: "Dec 30, 2026", status: "Active" },
    { service: "Home Fiber", amount: "MUR 450.00", date: "Jan 5, 2027", status: "Renewing" },
  ];

  const recentActivity = [
    { date: "Dec 26", action: "Payment Received", detail: "MUR 450.00 paid via Bank Transfer" },
    { date: "Dec 25", action: "Data Bundle Added", detail: "5GB top-up applied to account" },
    { date: "Dec 24", action: "Login From New Device", detail: "Mobile app login" },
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

        {/* Stats Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">At a Glance</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Key metrics and account information at your fingertips
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                    <h3 className="text-navy-light text-xs font-medium mb-2">{stat.label}</h3>
                    <p className="font-bold text-navy text-2xl mb-2">{stat.value}</p>
                    <p className="text-navy-light text-xs flex items-center justify-center gap-1">
                      {stat.positive ? (
                        <TrendingUp className="h-3 w-3 text-green-500" />
                      ) : (
                        <AlertCircle className="h-3 w-3 text-coral" />
                      )}
                      {stat.change}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services & Plans */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Your Services</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Active services and upcoming renewals
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg overflow-hidden shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-4 bg-slate-mist/30 px-4 py-3 border-b border-slate-mist">
                  <p className="font-medium text-navy text-sm">Service</p>
                  <p className="font-medium text-navy text-sm">Plan</p>
                  <p className="font-medium text-navy text-sm">Next Billing</p>
                  <p className="font-medium text-navy text-sm">Status</p>
                </div>
                {upcomingRenewals.map((service, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0"
                  >
                    <div className="text-navy font-medium">{service.service}</div>
                    <div className="text-navy-light text-sm flex items-center gap-2">
                      {service.amount}
                      <Smartphone className="h-4 w-4" />
                    </div>
                    <div className="text-navy text-sm">{service.date}</div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-medium"
                      style={{
                        backgroundColor: service.status === "Active" ? "#BBF7D0" : "#FDE68A",
                        color: "#0F172A",
                      }}
                    >
                      {service.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Recent Activity</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Latest updates and transactions
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg overflow-hidden shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-mist/30 px-4 py-3 border-b border-slate-mist">
                  <p className="font-medium text-navy text-sm">Date</p>
                  <p className="font-medium text-navy text-sm">Activity</p>
                </div>
                {recentActivity.map((activity, i) => (
                  <div
                    key={i}
                    className="grid grid-cols-1 md:grid-cols-2 gap-4 px-4 py-3 border-b border-slate-mist last:border-b-0"
                  >
                    <p className="text-navy text-sm">{activity.date}</p>
                    <div>
                      <p className="font-medium text-navy text-sm">{activity.action}</p>
                      <p className="text-navy-light text-xs">{activity.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Quick Actions</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Common tasks you can do from here
              </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              <Link
                href="/portal/account"
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">My Account</h3>
                <p className="text-navy-light text-sm">Details, settings, and preferences</p>
              </Link>

              <Link
                href="/portal/billing"
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CreditCard className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">Billing</h3>
                <p className="text-navy-light text-sm">Pay bills and view history</p>
              </Link>

              <Link
                href="/topup"
                className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-md transition-shadow"
              >
                <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Smartphone className="h-8 w-8 text-teal" />
                </div>
                <h3 className="font-semibold text-navy mb-2">Top-Up</h3>
                <p className="text-navy-light text-sm">Recharge your balance</p>
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}