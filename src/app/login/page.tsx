import type { Metadata } from "next";
import { Suspense } from "react";
import { BarChart3, CreditCard, ShieldCheck, Smartphone } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import LoginForm from "@/components/auth/LoginForm";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Customer Login",
  description:
    "Sign in to the SairFlex Telecom self-service customer portal using OTP or MPIN.",
};

export default function LoginPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Customer Portal"
        title="Manage every connection from one dashboard"
        description="Sign in with your MSISDN (OTP or MPIN) to manage Mobility bundles, FWA plans, vouchers, wallet gifting, and transaction ledgers."
        breadcrumbs={[{ label: "Login" }]}
      />

      <section className="py-14 sm:py-20 bg-off-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <Suspense fallback={<LoadingState label="Loading sign-in form..." />}>
                <LoginForm />
              </Suspense>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-lg font-semibold text-navy">
                Inside the Self-Care Portal
              </h2>
              {[
                {
                  icon: BarChart3,
                  title: "Subscriber Balances & Packs",
                  text: "Inspect active Mobility packs, allowance buckets, and mobile-money wallet balances.",
                },
                {
                  icon: Smartphone,
                  title: "Mobility & FWA Plans",
                  text: "Activate SIM-compatible Mobility bundles with live order tracking or pay for FWA plans.",
                },
                {
                  icon: CreditCard,
                  title: "Ledgers & Payment History",
                  text: "View separated ABMF subscriber ledger entries and mobile-money transactions.",
                },
                {
                  icon: ShieldCheck,
                  title: "Wallet Security PIN",
                  text: "Enroll or update your 4–6 digit mobile-money transaction PIN safely.",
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
