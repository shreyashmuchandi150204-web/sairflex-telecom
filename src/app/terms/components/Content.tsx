import Link from "next/link";
import DateDisplay from "./DateDisplay";

export default function TermsContent() {
  return (
    <div className="min-h-[200vh] bg-off-white">
      <header className="bg-navy text-off-white py-4">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-2xl font-bold text-white">
            <span className="text-teal">Sairflex</span>
            <span className="text-navy-light ml-1">Telecom</span>
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-12 max-w-4xl">
        <h1 className="text-3xl font-bold text-navy mb-8">Terms of Service</h1>

        <div className="bg-white rounded-lg p-8 shadow-sm">
          <p className="text-navy-light text-sm mb-6">
            Last updated: <DateDisplay />
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            1. Acceptance of Terms
          </h2>
          <p className="text-navy-light mb-4">
            By using Sairflex Telecom services, you agree to these Terms of
            Service. If you do not agree, do not use our services.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            2. Account Registration
          </h2>
          <p className="text-navy-light mb-4">
            You must be at least 18 years old to register for an account. You
            are responsible for maintaining the confidentiality of your
            account credentials.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            3. Payment Terms
          </h2>
          <p className="text-navy-light mb-4">
            All fees are payable in advance. We accept credit cards, debit
            cards, and mobile money payments. Late payments may result in
            service suspension.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            4. Service Availability
          </h2>
          <p className="text-navy-light mb-4">
            We strive for 99.9% uptime but cannot guarantee uninterrupted
            service. Maintenance may be performed with reasonable notice.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            5. Limitation of Liability
          </h2>
          <p className="text-navy-light mb-4">
            To the maximum extent permitted by law, we shall not be liable for
            any indirect, incidental, special, or consequential damages.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            6. Termination
          </h2>
          <p className="text-navy-light mb-4">
            We may suspend or terminate your account for breach of these terms
            or fraudulently acquired usage.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            7. Governing Law
          </h2>
          <p className="text-navy-light">
            These terms are governed by the laws of Mauritius. Disputes will
            be resolved in the courts of Port Louis.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/privacy"
            className="text-teal hover:underline text-sm"
          >
            View Privacy Policy
          </Link>
        </div>
      </main>
    </div>
  );
}