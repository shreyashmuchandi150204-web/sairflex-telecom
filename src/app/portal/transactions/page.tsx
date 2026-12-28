import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import TransactionsManager from "@/components/portal/TransactionsManager";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Transactions & Ledger",
  description: "Inspect ABMF subscriber ledger movements and mobile-money transaction history.",
};

export default function PortalTransactionsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading transactions..." />}>
      <PortalShell
        title="Transactions & Ledger"
        description="View your ABMF mobility subscriber ledger separately from your mobile-money wallet transaction history."
      >
        <TransactionsManager />
      </PortalShell>
    </Suspense>
  );
}
