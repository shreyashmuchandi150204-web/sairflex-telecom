import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, User, Lock, Mail, MapPin, CheckCircle, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Register - Sairflex Telecom",
  description: "Create your Sairflex Telecom account and get started with mobile and internet services.",
};

export default function RegisterPage() {
  const planTypes = [
    { name: "Prepaid", icon: Smartphone, available: true, description: "Pay-as-you-go with no contracts" },
    { name: "Postpaid", icon: Smartphone, available: true, description: "Monthly billing with flexible plans" },
    { name: "Broadband", icon: MapPin, available: true, description: "High-speed home internet" },
    { name: "Business", icon: User, available: true, description: "Enterprise solutions for your business" },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Create Your Account</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Sign up with Sairflex Telecom and unlock access to all our mobile, internet, and business services
            </p>
          </div>
        </section>

        {/* Registration Form */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-8 shadow-sm">
                <h2 className="text-3xl font-bold text-navy mb-6 text-center">Sign Up</h2>

                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="firstName" className="block text-sm font-medium text-navy mb-2">
                        First Name
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        placeholder="John"
                        className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label htmlFor="lastName" className="block text-sm font-medium text-navy mb-2">
                        Last Name
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        placeholder="Doe"
                        className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="mobile" className="block text-sm font-medium text-navy mb-2">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <Smartphone className="absolute left-3 top-3 h-5 w-5 text-navy-light" />
                      <input
                        type="tel"
                        id="mobile"
                        placeholder="+230 123 45 678"
                        className="w-full pl-10 pr-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy mb-2">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-navy-light" />
                      <input
                        type="email"
                        id="email"
                        placeholder="john.doe@example.com"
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
                        placeholder="Create a strong password"
                        className="w-full pl-10 pr-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                    <p className="text-navy-light text-xs mt-1">
                      Password must be at least 8 characters with uppercase, lowercase, and number
                    </p>
                  </div>

                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-navy mb-2">
                      Select Service(s)
                    </label>
                    <div className="space-y-3">
                      {planTypes.map((plan, i) => (
                        <label key={i} className="flex items-start gap-3 p-4 bg-navy-light border border-slate-mist rounded-md">
                          <input
                            type="checkbox"
                            className="mt-1 border border-slate-mist rounded w-4 h-4"
            disabled={!plan.available}
                  />
                          <div>
                            <div className="flex items-center gap-2">
                              <plan.icon className="h-5 w-5 text-teal" />
                              <span className="font-medium text-navy">{plan.name}</span>
                              {!plan.available && (
                                <AlertCircle className="h-4 w-4 text-navy-light" />
                              )}
                            </div>
                            <p className="text-navy-light text-sm">{plan.description}</p>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pincode" className="block text-sm font-medium text-navy mb-2">
                      Pincode
                    </label>
                    <input
                      type="text"
                      id="pincode"
                      placeholder="Enter your pincode"
                      className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="terms"
                      className="border border-slate-mist rounded w-4 h-4"
                      defaultChecked
                    />
                    <label htmlFor="terms" className="text-sm text-navy">
                      I agree to the{" "}
                      <Link href="/terms" className="text-teal hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="/privacy" className="text-teal hover:underline">
                        Privacy Policy
                      </Link>
                    </label>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 rounded-md font-semibold text-navy"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    Create Account
                  </button>
                </form>

                <div className="mt-8 text-center">
                  <p className="text-navy-light text-sm">
                    Already have an account?{" "}
                    <Link href="/login" className="text-teal hover:underline">
                      Sign in here
                    </Link>
                  </p>
                </div>
              </div>

              {/* Benefits */}
              <div className="mt-10 bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-navy mb-4">Why Register?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-teal mt-0.5" />
                    <span>Check balance and usage</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-teal mt-0.5" />
                    <span>Pay bills online</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-teal mt-0.5" />
                    <span>Access exclusive offers</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service Overview */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Available Services</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Choose from our range of telecom services
              </p>
            </div>

            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Mobile Plans", desc: "Prepaid & Postpaid plans with data bundles" },
                { title: "Home Internet", desc: "Fiber and wireless broadband solutions" },
                { title: "Business Solutions", desc: "Dedicated bandwidth and enterprise services" },
                { title: "Device Sales", desc: "Latest smartphones and routers" },
                { title: "Top-Up", desc: "Online recharge for all services" },
                { title: "Support", desc: "24/7 customer assistance" },
                { title: "Coverage", desc: "Check network availability" },
                { title: "Self Care", desc: "Manage account anytime" },
              ].map((item, i) => (
                <div className="bg-navy-light border border-slate-mist rounded-lg p-4">
                  <h4 className="font-semibold text-navy mb-1">{item.title}</h4>
                  <p className="text-navy-light text-xs">{item.desc}</p>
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