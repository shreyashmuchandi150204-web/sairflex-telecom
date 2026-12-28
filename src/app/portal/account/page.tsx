import type { Metadata } from "next";
import PortalShell from "@/components/portal/PortalShell";
import AccountManager from "@/components/portal/AccountManager";

export const metadata: Metadata = {
  title: "Account Details",
  description: "Review and validate sample SairFlex Telecom customer profile information and payment channels.",
};

export default function PortalAccountPage() {
  return (
    <PortalShell
      title="Account Details"
      description="Inspect profile fields, service district, and placeholder payment channels."
    >
      <AccountManager />
    </PortalShell>
  );
}
