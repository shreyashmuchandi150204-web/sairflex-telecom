import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import RechargeWorkbench from "@/components/portal/RechargeWorkbench";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Recharge & Plans",
  description:
    "Purchase Mobility bundles with step-by-step CRM service order tracking, or pay for FWA plans via mobile money.",
};

export default function PortalRechargePage() {
  return (
    <Suspense fallback={<LoadingState label="Loading Recharge workbench..." />}>
      <PortalShell
        title="Recharge & Plans"
        description="Activate Mobility packs via CRM service orders or purchase FWA plans through your mobile-money wallet."
      >
        <RechargeWorkbench />
      </PortalShell>
    </Suspense>
  );
}
