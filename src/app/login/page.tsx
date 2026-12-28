import type { Metadata } from "next";
import { BarChart3, CreditCard, ShieldCheck, Smartphone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Customer Login",
  description:
    "Sign in to the SairFlex Telecom self-service customer portal or explore the interactive demo dashboard.",
};

export default function LoginPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Customer Portal"
        title="Manage every connection from one dashboard"
        description="Sign in to inspect balances, monitor data consumption, review invoices, and adjust account preferences."
        breadcrumbs={[{ label: "Login" }]}
      />

      <section className="py-14 sm:py-20 bg-off-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <LoginForm />
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-lg font-semibold text-navy">
                Inside the Self-Care Portal
              </h2>
              {[
                {
                  icon: BarChart3,
                  title: "Usage Summaries",
                  text: "Track mobile data, voice minutes, and SMS consumption across billing cycles.",
                },
                {
                  icon: CreditCard,
                  title: "Invoices & Billing",
                  text: "Preview itemized statements, download summaries, and manage payment channels.",
                },
                {
                  icon: Smartphone,
                  title: "Plan Management",
                  text: "Review active mobile and home fiber subscriptions alongside upcoming renewals.",
                },
                {
                  icon: ShieldCheck,
                  title: "Security & Alerts",
                  text: "Configure usage thresholds, notification preferences, and PIN/2FA options.",
                },
              ].map((item) => (
                <Card key={item.title} className="p-5 flex items-start gap-4">
                  <div className="h-10 w-10 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-navy">{item.title}</h3>
                    <p className="text-xs text-slate-text mt-1 leading-relaxed">
                      {item.text}
                    </p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </SiteShell>
  );
}
