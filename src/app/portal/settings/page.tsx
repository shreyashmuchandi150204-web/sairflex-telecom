import type { Metadata } from "next";
import { Suspense } from "react";
import PortalShell from "@/components/portal/PortalShell";
import SettingsManager from "@/components/portal/SettingsManager";
import { LoadingState } from "@/components/ui/StateViews";

export const metadata: Metadata = {
  title: "Portal Settings",
  description: "Enroll or update your wallet transaction PIN and manage session display preferences.",
};

export default function PortalSettingsPage() {
  return (
    <Suspense fallback={<LoadingState label="Loading settings..." />}>
      <PortalShell
        title="Settings"
        description="Manage your mobile-money wallet transaction PIN and display preferences."
      >
        <SettingsManager />
      </PortalShell>
    </Suspense>
  );
}
