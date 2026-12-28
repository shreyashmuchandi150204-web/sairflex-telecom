import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import PlansSection from "@/components/PlansSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Services />
        <PlansSection />
      </main>
      <Footer />
    </div>
  );
}