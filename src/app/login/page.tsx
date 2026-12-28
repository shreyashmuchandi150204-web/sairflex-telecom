import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, User, Lock, Mail, BarChart2, Users } from "lucide-react";

export const metadata = {
  title: "Customer Login - Sairflex Telecom",
  description: "Access your Sairflex Telecom account, check balances, manage plans, and pay bills.",
};

export default function LoginPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Customer Portal</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Sign in to access your account, check balances, pay bills, and manage services
            </p>
          </div>
        </section>

        {/* Login Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-8 shadow-sm">
                <h2 className="text-3xl font-bold text-navy mb-6 text-center">Sign In to Your Account</h2>

                <form className="space-y-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
                      Email Address or Mobile Number
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-navy-light" />
                      <input
                        type="text"
                        id="email"
                        placeholder="Enter your email or mobile number"
                        className="w-full pl-10 pr-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="password" className="block text-sm font-medium text-navy mb-2">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-navy-light" />
                      <input
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                        className="w-full pl-10 pr-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        className="border border-slate-mist rounded w-4 h-4"
                      />
                      <span className="text-navy-light text-sm">Remember me</span>
                    </label>
                    <Link href="/forgot-password" className="text-sm text-teal hover:underline">
                      Forgot Password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-md font-semibold text-navy"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    Sign In
                  </button>

                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-slate-mist"></div>
                    </div>
                    <div className="relative text-center text-navy-light text-sm">
                      Or sign in with
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <button className="w-full py-3 rounded-md border border-slate-mist text-navy hover:bg-slate-mist font-medium flex items-center justify-center gap-2">
                      <BarChart2 className="h-5 w-5" />
                      Google
                    </button>
                    <button className="w-full py-3 rounded-md border border-slate-mist text-navy hover:bg-slate-mist font-medium flex items-center justify-center gap-2">
                      <Users className="h-5 w-5" />
                      Facebook
                    </button>
                  </div>
                </form>

                <div className="mt-8 text-center">
                  <p className="text-navy-light text-sm">
                    Don't have an account?{" "}
                    <Link href="/register" className="text-teal hover:underline">
                      Register now
                    </Link>
                  </p>
                </div>
              </div>

              {/* Quick Apps */}
              <div className="mt-10 bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-navy mb-4">Quick Apps</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Link
                    href="/topup"
                    className="bg-teal/10 p-4 rounded-md text-center hover:bg-teal/20 transition-colors"
                  >
                    <Smartphone className="h-8 w-8 text-teal mx-auto mb-2" />
                    <p className="text-sm font-medium text-navy">Top-Up</p>
                  </Link>
                  <Link
                    href="/mobile"
                    className="bg-teal/10 p-4 rounded-md text-center hover:bg-teal/20 transition-colors"
                  >
                    <User className="h-8 w-8 text-teal mx-auto mb-2" />
                    <p className="text-sm font-medium text-navy">My Plans</p>
                  </Link>
                  <Link
                    href="/support"
                    className="bg-teal/10 p-4 rounded-md text-center hover:bg-teal/20 transition-colors"
                  >
                    <Lock className="h-8 w-8 text-teal mx-auto mb-2" />
                    <p className="text-sm font-medium text-navy">Help Center</p>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Benefits Highlights */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">What You Get</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Access to all your account features from anywhere
              </p>
            </div>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { title: "Check Balance", desc: "Instant view of your current balance and usage" },
                { title: "Pay Bills", desc: "Pay postpaid bills directly through the portal" },
                { title: "Manage Plans", desc: "Change plans and view available upgrades" },
              ].map((feature) => (
                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="font-semibold text-navy mb-2">{feature.title}</h3>
                  <p className="text-navy-light text-sm">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}