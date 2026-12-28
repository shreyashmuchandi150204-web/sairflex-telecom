import Link from "next/link";
import DateDisplay from "./DateDisplay";

export default function PrivacyContent() {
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
        <h1 className="text-3xl font-bold text-navy mb-8">Privacy Policy</h1>

        <div className="bg-white rounded-lg p-8 shadow-sm">
          <p className="text-navy-light text-sm mb-6">
            Last updated: <DateDisplay />
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            1. Information We Collect
          </h2>
          <p className="text-navy-light mb-4">
            We collect information you provide directly to us, including:
            contact information, account details, payment information, and
            usage data necessary to provide our telecom services.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            2. How We Use Your Information
          </h2>
          <p className="text-navy-light mb-4">
            Your information is used to: provide and improve our services,
            process payments, communicate about your account, ensure security
            and prevent fraud, and comply with legal obligations.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            3. Data Protection
          </h2>
          <p className="text-navy-light mb-4">
            We implement industry-standard security measures to protect your
            information. Access is restricted to authorized personnel only.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            4. Your Rights
          </h2>
          <p className="text-navy-light mb-4">
            You have the right to access, correct, or delete your personal
            information. Contact our support team to exercise these rights.
          </p>

          <h2 className="text-xl font-semibold text-navy mb-4">
            5. Contact Us
          </h2>
          <p className="text-navy-light">
            Questions about privacy? Contact us at privacy@sairflex.tm or
            call +230 123 4567.
          </p>
        </div>

        <div className="mt-8">
          <Link
            href="/terms"
            className="text-teal hover:underline text-sm"
          >
            View Terms of Service
          </Link>
        </div>
      </main>
    </div>
  );
}