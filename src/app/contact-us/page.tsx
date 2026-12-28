import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
  title: "Contact Us - Sairflex Telecom",
  description: "Contact Sairflex Telecom for support, sales inquiries, or business solutions.",
};

export default function ContactPage() {
  return (
    <div className="flex flex-col min-h-[200vh]">
      <Header />
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-navy text-off-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-lg text-navy-light max-w-2xl mx-auto">
              Have questions or need assistance? We're here to help. Get in touch with our team.
            </p>
          </div>
        </section>

        {/* Contact Info */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Get In Touch</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Choose the best way to reach our support team
              </p>
            </div>

            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Phone className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Phone</h3>
                  <p className="text-navy-light mb-2">Customer Service</p>
                  <p className="text-navy font-bold">+230 123 4567</p>
                  <p className="text-navy-light text-sm mt-1">Toll free within Mauritius</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Email</h3>
                  <p className="text-navy-light mb-2">General Inquiries</p>
                  <p className="text-navy font-bold break-all">info@sairflex.tm</p>
                  <p className="text-navy-light text-sm mt-1">Response within 24 hours</p>
                </div>

                <div className="bg-navy-light border border-slate-mist rounded-lg p-6 text-center">
                  <div className="bg-teal/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <MapPin className="h-8 w-8 text-teal" />
                  </div>
                  <h3 className="font-semibold text-navy mb-2">Office</h3>
                  <p className="text-navy-light mb-2">Find Us</p>
                  <p className="text-navy font-bold">Port Louis, Mauritius</p>
                  <p className="text-navy-light text-sm mt-1">Business hours only</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Office Location */}
        <section className="py-16 bg-off-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Our Office</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Visit us during business hours for in-person support
              </p>
            </div>

            <div className="max-w-3xl mx-auto">
              <div className="bg-navy-light rounded-lg overflow-hidden shadow-sm">
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-navy mb-4">Sairflex Telecom Headquarters</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <div className="space-y-3">
                        <div className="flex items-start gap-3">
                          <MapPin className="h-5 w-5 text-teal mt-0.5" />
                          <div>
                            <p className="font-semibold text-navy">Address</p>
                            <p className="text-navy-light text-sm">
                              123 Industry Road<br />
                              Port Louis, Mauritius
                            </p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3">
                          <Clock className="h-5 w-5 text-teal mt-0.5" />
                          <div>
                            <p className="font-semibold text-navy">Hours</p>
                            <p className="text-navy-light text-sm">
                              Monday - Friday: 8:00 AM - 6:00 PM<br />
                              Saturday: 9:00 AM - 1:00 PM<br />
                              Sunday: Closed
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="bg-slate-mist/30 rounded-lg p-4 text-center">
                      <div className="text-4xl font-bold text-navy mb-2">🗺️</div>
                      <p className="text-navy-light text-sm mb-2">
                        Click on map for directions
                      </p>
                      <Link
                        href="https://maps.google.com"
                        className="inline-block px-4 py-2 rounded-md text-white font-medium"
                        style={{ backgroundColor: "var(--color-teal)" }}
                      >
                        Open in Maps
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Inquiry Form */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-navy mb-4">Send us a Message</h2>
              <p className="text-navy-light max-w-2xl mx-auto">
                Fill out the form below and we'll get back to you shortly
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <form className="bg-navy-light rounded-lg p-8 shadow-sm">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      className="w-full px-3 py-2 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-navy mb-1">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      className="w-full px-3 py-2 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    />
                  </div>
                </div>

                <div className="mb-4">
                  <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-3 py-2 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="subject" className="block text-sm font-medium text-navy mb-1">
                    Subject *
                  </label>
                  <select
                    id="subject"
                    className="w-full px-3 py-2 border border-slate-mist rounded-md focus:outline-none focus:ring-2 bg-white"
                  >
                    <option value="">Select a subject</option>
                    <option value="billing">Billing & Payments</option>
                    <option value="technical">Technical Support</option>
                    <option value="coverage">Coverage & Planning</option>
                    <option value="business">Business Solutions</option>
                    <option value="feedback">Feedback/Complaint</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label htmlFor="message" className="block text-sm font-medium text-navy mb-1">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-3 py-2 border border-slate-mist rounded-md focus:outline-none focus:ring-2 focus:ring-teal"
                    placeholder="How can we help you?"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-md font-semibold text-navy"
                  style={{ backgroundColor: "var(--color-teal)" }}
                >
                  Send Message
                </button>

                <p className="text-navy-light text-xs text-center mt-4">
                  * Required fields
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* Additional Info */}
        <section className="py-16 bg-teal/10">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center">
              <h3 className="text-xl font-semibold text-navy mb-4">Support Hours</h3>
              <p className="text-navy-light mb-6">
                Our customer support team is available 24/7, 365 days a year to assist you with any
                questions or issues.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-navy">24/7</p>
                  <p className="text-navy-light">Phone Support</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-navy">Live Chat</p>
                  <p className="text-navy-light">Available during business hours</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <p className="font-semibold text-navy">Email</p>
                  <p className="text-navy-light">Within 24 hours</p>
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