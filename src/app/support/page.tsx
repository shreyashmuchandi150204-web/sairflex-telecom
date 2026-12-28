import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { HelpCircle, Phone, Mail, Clock, CheckCircle } from "lucide-react";

export const metadata = {
  title: "Support - Sairflex Telecom",
  description: "Customer help center, troubleshooting guides, FAQs, and contact options for Sairflex Telecom.",
};

interface FAQCategory {
  category: string;
  questions: string[];
  href: string;
}

const faqCategories: FAQCategory[] = [
  {
    category: "Mobile Services",
    questions: [
      "How do I activate my SIM card?",
      "How can I check my data balance?",
      "What are the network coverage areas?",
      "How do I recharge my credit?",
    ],
    href: "/support/mobile",
  },
  {
    category: "Broadband & Internet",
    questions: [
      "Why is my internet connection slow?",
      "How do I reset my router?",
      "Can I use my own router?",
      "What are the installation requirements?",
    ],
    href: "/support/broadband",
  },
  {
    category: "Billing & Payments",
    questions: [
      "How can I pay my bill?",
      "Can I change my payment method?",
      "What are the payment due dates?",
      "How do I dispute a charge?",
    ],
    href: "/support/billing",
  },
  {
    category: "Account Management",
    questions: [
      "How do I change my plan?",
      "How do I update my contact details?",
      "How do I cancel my service?",
      "What is the early termination fee?",
    ],
    href: "/support/account",
  },
];

export default function SupportPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Customer Support</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              We're here to help 24/7. Find answers, troubleshoot issues, or contact our team directly.
            </p>
          </div>
        </section>

        {/* Quick Help */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Quick Assistance</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Get instant help with our most common questions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
              <Link
                href="/topup"
                className="group bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <HelpCircle className="h-8 w-8 text-teal mx-auto mb-3" />
                <h3 className="font-semibold text-navy mb-2">Online Top-Up</h3>
                <p className="text-navy-light text-sm">Recharge your mobile credit instantly</p>
              </Link>

              <Link
                href="/coverage"
                className="group bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <CheckCircle className="h-8 w-8 text-teal mx-auto mb-3" />
                <h3 className="font-semibold text-navy mb-2">Coverage Checker</h3>
                <p className="text-navy-light text-sm">Check network availability in your area</p>
              </Link>

              <Link
                href="/contact"
                className="group bg-navy-light border border-slate-mist rounded-lg p-6 text-center hover:shadow-lg transition-shadow"
              >
                <Mail className="h-8 w-8 text-teal mx-auto mb-3" />
                <h3 className="font-semibold text-navy mb-2">Contact Us</h3>
                <p className="text-navy-light text-sm">Send us a message directly</p>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Contact Support</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Available 24/7, 7 days a week
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <div className="bg-white rounded-lg p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 border border-slate-mist rounded-lg">
                    <Phone className="h-6 w-6 text-teal mx-auto mb-2" />
                    <div className="font-semibold text-navy mb-1">Phone</div>
                    <div className="text-navy-light text-sm">+230 123 4567</div>
                  </div>
                  <div className="text-center p-4 border border-slate-mist rounded-lg">
                    <Mail className="h-6 w-6 text-teal mx-auto mb-2" />
                    <div className="font-semibold text-navy mb-1">Email</div>
                    <div className="text-navy-light text-sm">support@sairflex.tm</div>
                  </div>
                  <div className="text-center p-4 border border-slate-mist rounded-lg">
                    <Clock className="h-6 w-6 text-teal mx-auto mb-2" />
                    <div className="font-semibold text-navy mb-1">Hours</div>
                    <div className="text-navy-light text-sm">24/7 Support</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Categories */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Popular Topics</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Find answers to frequently asked questions by category
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="space-y-4">
                {faqCategories.map((item, index) => (
                  <div key={index} className="bg-navy-light border border-slate-mist rounded-lg p-4">
                    <h3 className="font-semibold text-navy mb-3">{item.category}</h3>
                    <ul className="space-y-2">
                      {item.questions.map((question, qIndex) => (
                        <li key={qIndex}>
                          <Link
                            href={item.href}
                            className="text-navy-light hover:text-navy transition-colors text-sm"
                          >
                            {question}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Live Chat CTA */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-navy mb-4">Still Need Help?</h2>
            <p className="text-navy-light max-w-2xl mx-auto mb-8">
              Our support team is ready to assist you with any specific issue.
            </p>
            <Link
              href="/contact"
              className="px-8 py-4 rounded-md font-semibold text-navy"
              style={{ backgroundColor: "var(--color-teal)" }}
            >
              Contact Support Team
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}