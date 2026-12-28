import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import BillingManager from "@/components/portal/BillingManager";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Billing & Invoices",
  description: "Preview sample itemized statements, invoice history, and downloadable text summaries.",
};

export default function PortalBillingPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading billing..." />}>
      <PortalShell
        title="Billing & Invoices"
        description="Inspect sample monthly statements or switch to Transactions for live mobile-money and ABMF ledgers."
      >
        <BillingManager />
      </PortalShell>
    </Suspense>
  );
}
