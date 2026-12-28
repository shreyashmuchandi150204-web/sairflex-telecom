import SiteShell from "@/components/SiteShell";
import Container from "@/components/ui/Container";
import { LoadingState } from "@/components/ui/StateViews";

export default function Loading() {
  return (
    <SiteShell>
      <section className="py-16 sm:py-24">
        <Container size="narrow">
          <LoadingState label="Loading SairFlex Telecom..." />
        </Container>
      </section>
    </SiteShell>
  );
}
