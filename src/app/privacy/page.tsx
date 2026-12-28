import type { Metadata } from "next";
import PrivacyContent from "./components/Content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Read how SairFlex Telecom handles customer data, privacy rights, and security practices.",
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
