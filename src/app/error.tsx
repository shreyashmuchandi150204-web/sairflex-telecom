"use client";

import SiteShell from "@/components/SiteShell";
import Container from "@/components/ui/Container";
import { ErrorState } from "@/components/ui/StateViews";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <SiteShell>
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <ErrorState
            title="Unable to display this page"
            description={
              error.message ||
              "An unexpected rendering error occurred. Please try again or return to the homepage."
            }
            onRetry={reset}
          />
        </Container>
      </section>
    </SiteShell>
  );
}
