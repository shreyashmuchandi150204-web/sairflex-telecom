import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import GiftVoucherManager from "@/components/portal/GiftVoucherManager";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Gift & Voucher",
  description: "Redeem printed voucher PINs or gift WalletBank credit to another subscriber.",
};

export default function PortalGiftPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading Gift & Voucher..." />}>
      <PortalShell
        title="Gift & Voucher"
        description="Redeem a voucher PIN or send WalletBank credit from your logged-in subscriber account."
      >
        <GiftVoucherManager />
      </PortalShell>
    </Suspense>
  );
}
