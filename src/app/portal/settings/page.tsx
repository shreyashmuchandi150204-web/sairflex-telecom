import type { Metadata } from "next";
import PortalShell from "@/components/portal/PortalShell";
import SettingsManager from "@/components/portal/SettingsManager";

export const metadata: Metadata = {
  title: "Portal Settings",
  description: "Configure notification alerts, placeholder security settings, and regional preferences.",
};

export default function PortalSettingsPage() {
  return (
    <PortalShell
      title="Settings"
      description="Customize alert channels, security placeholders, and language preferences."
    >
      <SettingsManager />
    </PortalShell>
  );
}
