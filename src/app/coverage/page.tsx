import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { MapPin, Signal, CheckCircle, AlertCircle } from "lucide-react";

export const metadata = {
  title: "Coverage - Sairflex Telecom",
  description: "Check network coverage areas and service availability across Mauritius.",
};

export default function CoveragePage() {
  const regions = [
    { name: "Port Louis", coverage: 98, areas: ["Chamarel", "Grand Place", "Palmyra", "Gustave"] },
    { name: "Grand Port", coverage: 95, areas: ["Mahébourg", "La Prele", "Bél Longue"] },
    { name: "Moscow", coverage: 92, areas: ["Vieux Moulin", "Terre Rouge", "Rochester"] },
    { name: "Black River", coverage: 89, areas: ["Le Morne", "Pamplemousses", "Chamouny"] },
    { name: "Flacq", coverage: 85, areas: ["Rose-Gerber", "Coromandel", "Harel"] },
    { name: "Beaufort", coverage: 87, areas: ["Montagne Blanche", "La Harve"] },
  ];

  const coverageLevels = [
    { level: "Excellent Coverage", color: "bg-green-500", icon: CheckCircle, coverage: "90%+ coverage" },
    { level: "Good Coverage", color: "bg-yellow-500", icon: Signal, coverage: "70-89% coverage" },
    { level: "Fair Coverage", color: "bg-amber-500", icon: AlertCircle, coverage: "50-69% coverage" },
    { level: "Limited Coverage", color: "bg-coral", icon: AlertCircle, coverage: "< 50% coverage" },
  ];

  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Network Coverage</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Explore our extensive 4G/5G network coverage across all regions of Mauritius
            </p>
          </div>
        </section>

        {/* Coverage Overview */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Coverage Overview</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Our advanced 4G and expanding 5G network reaches across the island, providing reliable connectivity
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
              {coverageLevels.map((item, i) => (
                <div key={i} className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <item.icon className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">{item.level}</h3>
                  <p className="text-navy-light text-sm">{item.coverage}</p>
                </div>
              ))}
            </div>

            {/* Coverage Map Placeholder */}
            <div className="bg-navy-light rounded-lg overflow-hidden shadow-sm">
              <div className="aspect-video bg-slate-mist relative">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-6">
                    <MapPin className="h-16 w-16 text-teal mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-navy mb-2">Interactive Coverage Map</h3>
                    <p className="text-navy-light mb-4">
                      Click on the map to check coverage in your area
                    </p>
                    <button
                      className="px-6 py-3 rounded-md font-semibold text-navy"
                      style={{ backgroundColor: "var(--color-teal)" }}
                    >
                      View Full Map
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Regional Coverage */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Regional Coverage</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Detailed coverage information by region
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              {regions.map((region) => (
                <div key={region.name} className="bg-navy-light border border-slate-mist rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-semibold text-navy flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-teal" />
                      {region.name}
                    </h3>
                    <span className="px-3 py-1 rounded-full text-sm font-medium text-navy" style={{ backgroundColor: region.coverage >= 90 ? "#BBF7D0" : region.coverage >= 80 ? "#FDE68A" : region.coverage >= 70 ? "#FCD34D" : "#FECACA" }}>
                      {region.coverage}% Coverage
                    </span>
                  </div>
                  <div className="text-navy-light">
                    <p className="font-medium mb-2">Key Areas:</p>
                    <div className="flex flex-wrap gap-2">
                      {region.areas.map((area) => (
                        <span key={area} className="px-3 py-1 rounded-full text-sm bg-slate-mist text-navy-light">
                          {area}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Coverage Types */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Our Network Services</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Comprehensive coverage for all your telecommunication needs
              </p>
            </div>

            <div className="max-w-5xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">4G Mobile</h3>
                  <p className="text-navy-light text-sm mb-4">
                    Fast 4G LTE network coverage across all populated areas with speeds up to 50Mbps
                  </p>
                  <div className="bg-slate-mist/20 rounded-full h-2 mb-4"></div>
                  <p className="text-sm text-navy-light">98% coverage</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">5G Mobile</h3>
                  <p className="text-navy-light text-sm mb-4">
                    Ultra-fast 5G network for high-bandwidth applications with speeds up to 500Mbps
                  </p>
                  <div className="bg-teal/30 rounded-full h-2 mb-4" style={{ width: "75%" }}></div>
                  <p className="text-sm text-navy-light">75% coverage</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">Fiber Broadband</h3>
                  <p className="text-navy-light text-sm mb-4">
                    High-speed fiber optic connection at home or business premises
                  </p>
                  <div className="bg-teal/30 rounded-full h-2 mb-4" style={{ width: "85%" }}></div>
                  <p className="text-sm text-navy-light">85% coverage</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">Fixed Wireless</h3>
                  <p className="text-navy-light text-sm mb-4">
                    Wireless broadband solution for areas without fiber infrastructure
                  </p>
                  <div className="bg-slate-mist/20 rounded-full h-2 mb-4"></div>
                  <p className="text-sm text-navy-light">92% coverage</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">VoLTE Services</h3>
                  <p className="text-navy-light text-sm mb-4">
                    HD voice calls over 4G/5G networks for crystal-clear communication
                  </p>
                  <div className="bg-slate-mist/20 rounded-full h-2 mb-4"></div>
                  <p className="text-sm text-navy-light">95% coverage</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6">
                  <h3 className="text-lg font-semibold text-navy mb-3">Enterprise Solutions</h3>
                  <p className="text-navy-light text-sm mb-4">
                    Dedicated bandwidth and private network solutions for businesses
                  </p>
                  <div className="bg-slate-mist/20 rounded-full h-2 mb-4"></div>
                  <p className="text-sm text-navy-light">Available in major regions</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Coverage Checker */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-2xl font-bold text-navy mb-4">Check Your Coverage</h3>
              <p className="text-navy-light mb-6">
                Enter your location to see what services are available in your area
              </p>
              <form className="bg-navy-light rounded-lg p-6 shadow-sm">
                <div className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Enter your area or postcode"
                      className="w-full px-4 py-3 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <button
                      type="submit"
                      className="w-full py-3 rounded-md font-semibold text-navy"
                      style={{ backgroundColor: "var(--color-teal)" }}
                    >
                      Check Coverage
                    </button>
                    <Link
                      href="/support"
                      className="w-full inline-flex items-center justify-center py-3 rounded-md font-semibold text-teal"
                      style={{ border: "2px solid var(--color-teal)" }}
                    >
                      Contact Support
                    </Link>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}