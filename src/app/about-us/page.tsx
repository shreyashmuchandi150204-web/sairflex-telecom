import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "About Us - Sairflex Telecom",
  description: "Learn about Sairflex Telecom - our mission, vision, and history as a leading telecommunications provider in Mauritius.",
};

export default function AboutPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Sairflex Telecom</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Connecting businesses and communities with reliable, high-speed telecommunications solutions
            </p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl font-bold text-navy mb-4">Our Mission</h2>
                <p className="text-navy-light mb-6">
                  To provide fast, reliable, and affordable telecommunications services that enable our
                  customers to stay connected and thrive in the digital age.
                </p>
                <p className="text-navy-light">
                  We are committed to delivering exceptional service and innovation across all our
                  offerings, from mobile connectivity to broadband solutions.
                </p>
              </div>
              <div className="bg-off-white rounded-lg p-8 shadow-sm">
                <h3 className="text-xl font-semibold text-navy mb-4">Our Vision</h3>
                <p className="text-navy-light">
                  To be Mauritius&#39; leading telecommunications provider, recognized for innovation,
                  reliability, and outstanding customer service.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Company History */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-navy text-center mb-12">Our Journey</h2>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-12">
                <div>
                  <h3 className="text-xl font-semibold text-navy mb-2">2024 - Founding</h3>
                  <p className="text-navy-light">
                    Sairflex Telecom was founded with a vision to revolutionize telecommunications in
                    Mauritius through innovative solutions and exceptional customer service.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy mb-2">2025 - Network Expansion</h3>
                  <p className="text-navy-light">
                    We expanded our 4G network coverage across major urban centers, establishing we
                    are a reliable choice for businesses and individuals alike.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-navy mb-2">2026 - 5G Ready</h3>
                  <p className="text-navy-light">
                    Today, Sairflex Telecom is preparing for the 5G era, with infrastructure and
                    plans ready to support the next generation of connectivity.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Our Values</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                The principles that guide our service and decision-making every day
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Integrity", desc: "We operate with transparency and honesty in all our dealings" },
                { title: "Innovation", desc: "We continuously invest in technology to serve our customers better" },
                { title: "Reliability", desc: "We deliver consistent, high-quality service you can count on" },
                { title: "Customer Focus", desc: "Our customers are at the heart of everything we do" },
              ].map((value) => (
                <div key={value.title} className="bg-off-white rounded-lg p-6 shadow-sm">
                  <h4 className="text-lg font-semibold text-navy mb-2">{value.title}</h4>
                  <p className="text-navy-light text-sm">{value.desc}</p>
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