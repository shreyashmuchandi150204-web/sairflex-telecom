import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Bell, Languages, Shield, Smartphone as Phone, Save, Moon, Sun } from "lucide-react";

export const metadata = {
  title: "Settings - Sairflex Telecom",
  description: "Manage your Sairflex Telecom account preferences and settings.",
};

export default function SettingsPage() {
  const notificationSettings = [
    { name: "Push Notifications", enabled: true, description: "Receive notifications on your device" },
    { name: "SMS Alerts", enabled: true, description: "Get text messages for important updates" },
    { name: "Email Notifications", enabled: false, description: "Receive email updates" },
    { name: "Promotional Offers", enabled: false, description: "Be the first to know about deals" },
  ];

  const languageOptions = [
    { code: "en", name: "English" },
    { code: "fr", name: "Français" },
    { code: "ta", name: "தமிழ்" },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Account Settings</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Customize your account preferences and notification settings
            </p>
          </div>
        </section>

        {/* Settings Navigation */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                {/* Sidebar */}
                <div className="lg:col-span-1">
                  <nav className="bg-navy-light border border-slate-mist rounded-lg p-4">
                    <ul className="space-y-2">
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy font-medium">
                          General Settings
                        </a>
                      </li>
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy">
                          Notifications
                        </a>
                      </li>
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy">
                          Security
                        </a>
                      </li>
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy">
                          Language
                        </a>
                      </li>
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy">
                          Privacy
                        </a>
                      </li>
                      <li>
                        <a href="/portal/settings" className="flex items-center gap-3 px-3 py-2 rounded-md text-navy">
                          Appearance
                        </a>
                      </li>
                    </ul>
                  </nav>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3">
                  <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                    <h2 className="text-2xl font-bold text-navy mb-6">General Settings</h2>

                    <form className="space-y-6">
                      {/* Security */}
                      <div>
                        <h3 className="font-semibold text-navy mb-4">Security</h3>
                        <div className="space-y-4">
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-navy mb-2">Security Pincode</label>
                              <input
                                type="text"
                                defaultValue="75123"
                                className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-navy mb-2">Two-Factor Auth</label>
                              <div className="flex items-center gap-2">
                                <input type="checkbox" defaultChecked className="w-5 h-5 text-teal" />
                                <span className="text-navy-light text-sm">Enable 2FA</span>
                              </div>
                            </div>
                          </div>
                          <Link href="/change-pin" className="text-sm text-teal hover:underline">
                            Change Pincode
                          </Link>
                        </div>
                      </div>

                      {/* App Preferences */}
                      <div>
                        <h3 className="font-semibold text-navy mb-4">App Preferences</h3>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between p-4 bg-slate-mist/20 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Moon className="h-5 w-5 text-navy" />
                              <span className="font-medium text-navy">Dark Mode</span>
                            </div>
                            <div className="relative inline-block w-12 h-6">
                              <input
                                type="checkbox"
                                defaultChecked
                                className="sr-only"
                              />
                              <div className="inline-block w-12 h-6 bg-navy-light border border-slate-mist rounded-full toggle"></div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between p-4 bg-slate-mist/20 rounded-lg">
                            <div className="flex items-center gap-3">
                              <Phone className="h-5 w-5 text-navy" />
                              <span className="font-medium text-navy">Data Saver</span>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input type="checkbox" className="sr-only" />
                              <div className="w-12 h-6 bg-navy-light border border-slate-mist rounded-full inline-block relative"></div>
                            </label>
                          </div>
                        </div>
                      </div>

                      {/* Save Button */}
                      <button
                        type="submit"
                        className="w-full md:w-auto px-6 py-3 rounded-md font-semibold flex items-center justify-center gap-2 text-navy"
                        style={{ backgroundColor: "var(--color-teal)" }}
                      >
                        <Save className="h-5 w-5" />
                        Save All Settings
                      </button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Notification Settings */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Notification Preferences</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Choose how you want to be notified about important updates
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <div className="space-y-4">
                  {notificationSettings.map((setting, i) => (
                    <label key={i} className="flex items-center justify-between p-4 border border-slate-mist rounded-lg">
                      <div>
                        <span className="font-medium text-navy">{setting.name}</span>
                        <p className="text-navy-light text-sm">{setting.description}</p>
                      </div>
                      <div className="relative inline-block w-10 h-6">
                        <input
                          type="checkbox"
                          defaultChecked={setting.enabled}
                          className="sr-only"
                        />
                        <div className="inline-block w-10 h-6 bg-navy-light border border-slate-mist rounded-full relative">
                          <div className="absolute inset-1 bg-teal rounded-full transition-colors"
                            style={{ backgroundColor: setting.enabled ? "var(--color-teal)" : "transparent" }}
                          ></div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Language Settings */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light border border-slate-mist rounded-lg p-6 shadow-sm">
                <h3 className="font-semibold text-navy mb-4 flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  Language & Region
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Preferred Language</label>
                    <select className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 bg-white">
                      {languageOptions.map((lang) => (
                        <option key={lang.code} value={lang.code}>
                          {lang.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Time Zone</label>
                    <select className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 bg-white">
                      <option>Mauritius (UTC+4)</option>
                      <option>UTC</option>
                      <option>EST</option>
                      <option>PST</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy mb-2">Date Format</label>
                    <select className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 bg-white">
                      <option>DD/MM/YYYY</option>
                      <option>MM/DD/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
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