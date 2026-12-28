import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PortalShell from "@/components/portal/PortalShell";
import LiveDashboard from "@/components/portal/LiveDashboard";
import { ButtonLink } from "@/components/ui/Button";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Portal Dashboard",
  description:
    "View live Teletok subscriber balances, active packs, mobile-money wallet, and ABMF ledger activity.",
};

export default function PortalDashboardPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading portal dashboard..." />}>
      <PortalShell
        title="Dashboard"
        description="Live subscriber profile, active packs, mobile-money wallet balance, and recent ABMF ledger activity."
        actions={
          <>
            <ButtonLink href="/portal/recharge" variant="primary" size="sm">
              Buy Bundle / FWA
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <Link
              href="/portal/gift"
              className="inline-flex items-center px-3.5 py-2 text-xs font-semibold text-navy rounded-lg border border-slate-mist bg-white hover:bg-surface-muted transition-colors"
            >
              Gift &amp; Voucher
            </Link>
          </>
        }
      >
        <LiveDashboard />
      </PortalShell>
    </Suspense>
  );
}
