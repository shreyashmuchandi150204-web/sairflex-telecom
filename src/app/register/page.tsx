import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import RegisterForm from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account",
  description:
    "Register for SairFlex Telecom mobile, fiber broadband, or business connectivity services.",
};

export default function RegisterPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Onboarding"
        title="Get started with SairFlex Telecom"
        description="Register your interest for mobile packs, home fiber broadband, or enterprise connectivity."
        breadcrumbs={[{ label: "Register" }]}
      />
      <section className="py-14 sm:py-20 bg-off-white">
        <Container size="narrow">
          <RegisterForm />
        </Container>
      </section>
    </SiteShell>
  );
}
