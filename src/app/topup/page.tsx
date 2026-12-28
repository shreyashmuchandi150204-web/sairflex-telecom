import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift, Lock, Zap } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { DemoNotice } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Online Top-Up & Recharge",
  description:
    "Access Mobility bundle activation, voucher redemption, and wallet credit gifting inside the SairFlex Customer Portal.",
};

export default function TopUpPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Recharge Services"
        title="Mobility Bundles, Vouchers & Gifting"
        description="Activate Mobility packs, redeem printed voucher PINs, or gift WalletBank credit through the authenticated Customer Portal."
        breadcrumbs={[{ label: "Top-Up" }]}
      />
      <section className="py-14 sm:py-20 bg-off-white">
        <Container size="narrow" className="space-y-6">
          <DemoNotice title="Direct Amount Top-Up Unavailable">
            The standalone wallet-credit Amount Top-up flow is intentionally
            disabled because no dedicated balance-credit API endpoint is
            implemented in the Teletok backend.
          </DemoNotice>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card className="p-6 flex flex-col">
              <div className="h-11 w-11 rounded-xl bg-teal-soft text-teal-dark flex items-center justify-center mb-4">
                <Zap className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-navy">Buy a Mobility Bundle</h2>
              <p className="text-sm text-slate-text mt-2 flex-1 leading-relaxed">
                Sign in to resolve your CRM Customer ID, IMSI, and SIM-filtered
                Mobility catalog with live service-order tracking.
              </p>
              <ButtonLink href="/portal/recharge" variant="primary" className="mt-5 w-full">
                Open Mobility Recharge
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Card>

            <Card className="p-6 flex flex-col">
              <div className="h-11 w-11 rounded-xl bg-navy text-teal-bright flex items-center justify-center mb-4">
                <Gift className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="text-lg font-bold text-navy">Redeem Voucher or Gift Credit</h2>
              <p className="text-sm text-slate-text mt-2 flex-1 leading-relaxed">
                Redeem a printed voucher PIN for yourself or another MSISDN, or
                send WalletBank credit to a recipient subscriber.
              </p>
              <ButtonLink href="/portal/gift" variant="secondary" className="mt-5 w-full">
                Open Gift &amp; Voucher
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </Card>
          </div>

          <Card variant="muted" className="p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-sm text-slate-text">
              <Lock className="h-4 w-4 text-teal-dark shrink-0" aria-hidden="true" />
              <span>Customer JWT authentication is required for all live recharge operations.</span>
            </div>
            <Link href="/login" className="text-sm font-semibold text-teal-dark hover:underline shrink-0">
              Sign In →
            </Link>
          </Card>
        </Container>
      </section>
    </SiteShell>
  );
}
