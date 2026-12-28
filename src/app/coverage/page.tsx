import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import PageHero from "@/components/ui/PageHero";
import Container from "@/components/ui/Container";
import CoverageExplorer from "@/components/coverage/CoverageExplorer";

export const metadata: Metadata = {
  title: "Network Coverage",
  description:
    "Explore indicative 4G LTE, 5G-ready mobile, and fiber broadband availability across all nine districts of Mauritius.",
};

export default function CoveragePage() {
  return (
    <SiteShell>
      <PageHero
        eyebrow="Coverage Explorer"
        title="Check connectivity across Mauritius"
        description="Search any district or town to inspect indicative 4G LTE, 5G-ready, and FTTH fiber readiness before selecting a plan."
        breadcrumbs={[{ label: "Coverage" }]}
      />
      <section className="py-14 sm:py-20 bg-off-white">
        <Container>
          <CoverageExplorer />
        </Container>
      </section>
    </SiteShell>
  );
}
