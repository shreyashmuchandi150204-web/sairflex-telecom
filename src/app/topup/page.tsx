import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import TopUpWorkbench from "@/components/topup/TopUpWorkbench";

export const metadata: Metadata = {
  title: "Online Top-Up",
  description:
    "Select prepaid airtime amounts or one-off data bundles with clear MUR summaries using SairFlex Telecom's online top-up interface.",
};

export default function TopUpPage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Prepaid Recharge"
        title="Online Top-Up & Data Bundles"
        description="Pick a preset credit amount, enter a custom MUR value, or choose a one-off data pass in a clean self-service checkout layout."
        breadcrumbs={[{ label: "Top-Up" }]}
      />
      <section className="py-14 sm:py-20 bg-off-white">
        <Container>
          <TopUpWorkbench />
        </Container>
      </section>
    </SiteShell>
  );
}
