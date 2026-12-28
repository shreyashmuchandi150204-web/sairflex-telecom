import type { Metadata } from "next";
import PortalShell from "@/components/portal/PortalShell";
import BillingManager from "@/components/portal/BillingManager";

export const metadata: Metadata = {
  title: "Billing & Invoices",
  description: "Preview sample itemized statements, invoice history, and downloadable text summaries.",
};

export default function PortalBillingPage() {
  return (
    <PortalShell
      title="Billing & Invoices"
      description="Inspect sample monthly charges, view past statement records, and download plain-text previews."
    >
      <BillingManager />
    </PortalShell>
  );
}
