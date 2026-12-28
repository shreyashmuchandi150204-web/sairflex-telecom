import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[200vh] bg-navy text-off-white flex flex-col">
      <header className="bg-navy-light text-navy py-4">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-2xl font-bold text-navy">
            <span className="text-teal">Sairflex</span>
            <span className="text-navy-light ml-1">Telecom</span>
          </Link>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 flex flex-col items-center justify-center text-center py-12">
        <div className="bg-off-white rounded-lg p-12 shadow-sm max-w-lg">
          <h1 className="text-6xl font-bold text-navy mb-4">404</h1>
          <h2 className="text-2xl font-semibold text-navy mb-6">
            Page Not Found
          </h2>
          <p className="text-navy-light mb-8">
            Oops! The page you're looking for doesn't exist or has moved.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="px-6 py-3 rounded-md font-semibold text-white text-center"
              style={{ backgroundColor: "var(--color-teal)" }}
            >
              Go Home
            </Link>
            <Link
              href="/support"
              className="px-6 py-3 rounded-md font-semibold text-navy border-2 border-navy hover:bg-navy-light transition-colors"
            >
              Get Help
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}