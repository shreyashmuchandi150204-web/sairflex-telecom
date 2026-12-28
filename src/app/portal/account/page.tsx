import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Smartphone, CreditCard, MapPin, Save, AlertCircle, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Account - Sairflex Telecom",
  description: "Manage your Sairflex Telecom account details, mobile number, and preferences.",
};

export default function AccountPage() {
  const accountInfo = {
    mobile: "+230 123 45 678",
    status: "Active",
    plan: "Data Plus 15GB",
    balance: "MUR 1,250.00",
    expiry: "Dec 30, 2026",
    pincode: "75123",
  };

  const linkedAccounts = [
    { type: "M-Pesa", number: "1234 5678 9012", verified: true },
    { type: "Bank Account", name: "Mauritius Bank", last4: "1234", verified: true },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">My Account</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Manage your personal details, linked payment methods, and account settings
            </p>
          </div>
        </section>

        {/* Account Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Account Overview</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Key details and current status of your account
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Smartphone className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Balance</h3>
                  <p className="text-navy font-bold text-lg">MUR 1,250.00</p>
                  <p className="text-navy-light text-xs">Available</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Plan</h3>
                  <p className="text-navy font-bold text-sm">Data Plus 15GB</p>
                  <p className="text-navy-light text-xs">Renews Dec 30</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <AlertCircle className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Status</h3>
                  <p className="text-navy font-bold text-sm flex items-center justify-center gap-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    Active
                  </p>
                  <p className="text-navy-light text-xs">Fully verified</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Pincode</h3>
                  <p className="text-navy font-bold text-sm">75123</p>
                  <p className="text-navy-light text-xs">4 digits</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Personal Information */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Personal Information</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Update your contact details and preferences
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">First Name</label>
                      <input
                        type="text"
                        defaultValue="John"
                        className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy mb-2">Last Name</label>
                      <input
                        type="text"
                        defaultValue="Doe"
                        className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Mobile Number</label>
                    <input
                      type="tel"
                      defaultValue="+230 123 45 678"
                      className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 bg-slate-mist/20"
                      readOnly
                    />
                    <p className="text-navy-light text-xs mt-1">Mobile number cannot be changed</p>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue="john.doe@example.com"
                      className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Security Pincode</label>
                    <div className="relative">
                      <input
                        type="text"
                        defaultValue="75123"
                        className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                      />
                      <Link href="/change-pin" className="absolute right-3 top-3 text-navy-light text-sm">
                        Change
                      </Link>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 rounded-md font-semibold flex items-center justify-center gap-2 text-navy"
                    style={{ backgroundColor: "var(--color-teal)" }}
                  >
                    <Save className="h-5 w-5" />
                    Save Changes
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Linked Accounts */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Linked Accounts</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Manage payment methods and linked services
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <h3 className="font-semibold text-navy mb-4">Payment Methods</h3>

              <div className="space-y-4 mb-8">
                {linkedAccounts.map((account, i) => (
                  <div
                    key={i}
                    className="bg-navy-light border border-slate-mist rounded-lg p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-teal/10 w-10 h-10 rounded-full flex items-center justify-center">
                        <CreditCard className="h-5 w-5 text-teal" />
                      </div>
                      <div>
                        <p className="font-medium text-navy">{account.type}</p>
                        <p className="text-navy-light text-sm">
                          {account.type === "M-Pesa" ? account.number : `**** ${account.last4}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {account.verified && (
                        <span className="text-xs text-navy-light flex items-center gap-1">
                          <CheckCircle className="h-3 w-3 text-green-500" />
                          Verified
                        </span>
                      )}
                      <button className="text-teal hover:underline text-sm">Manage</button>
                    </div>
                  </div>
                ))}
              </div>

              <button className="w-full md:w-auto px-4 py-3 rounded-md font-medium text-navy border border-slate-mist hover:bg-slate-mist">
                Add Payment Method
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}