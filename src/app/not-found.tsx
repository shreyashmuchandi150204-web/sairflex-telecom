import SiteShell from "@/components/SiteShell";
import Container from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="py-20 sm:py-28">
        <Container size="narrow" className="text-center">
          <div className="rounded-3xl border border-slate-mist bg-white p-10 sm:p-14 shadow-[var(--shadow-card)]">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral-dark mb-3">
              Error 404
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-navy">
              Page not found
            </h1>
            <p className="mt-4 text-base text-slate-text max-w-md mx-auto leading-relaxed">
              The page you&apos;re looking for doesn&apos;t exist, may have moved, or
              uses an outdated address. Let&apos;s get you back on track.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <ButtonLink href="/" variant="primary" size="lg">
                Return Home
              </ButtonLink>
              <ButtonLink href="/support" variant="outline" size="lg">
                Visit Support Center
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
