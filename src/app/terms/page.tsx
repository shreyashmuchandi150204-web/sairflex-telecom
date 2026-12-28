import type { Metadata } from "next";
import TermsContent from "./components/Content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Review draft Terms of Service governing SairFlex Telecom connectivity and portal usage.",
};

export default function TermsPage() {
  return <TermsContent />;
}
