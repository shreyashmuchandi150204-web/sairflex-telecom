import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import AccountManager from "@/components/portal/AccountManager";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Account Details",
  description: "Inspect resolved CRM Customer ID, ABMF subscriber profile, IMSI, and SIM inventory details.",
};

export default function PortalAccountPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading account details..." />}>
      <PortalShell
        title="Account Details"
        description="Resolved CRM customer identity, ABMF subscriber profile, IMSI, and inventory SIM type."
      >
        <AccountManager />
      </PortalShell>
    </Suspense>
  );
}
