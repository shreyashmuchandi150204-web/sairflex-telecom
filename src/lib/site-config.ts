export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export const siteConfig = {
  name: "SairFlex Telecom",
  shortName: "SairFlex",
  tagline: "Modern mobile, fiber broadband, and business connectivity built for Nauru.",
  description:
    "Explore flexible prepaid and postpaid mobile plans, high-speed fiber broadband, enterprise connectivity, and self-service account tools from SairFlex Telecom.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://sairflex.example",
  currency: "AUD",
  currencySymbol: "AUD",
  timezone: "Pacific/Nauru (UTC+12)",
  contact: {
    phone: "+674 555 0100",
    email: "info@sairflex.example",
    supportEmail: "support@sairflex.example",
    privacyEmail: "privacy@sairflex.example",
    addressLine1: "Yaren District (Office address TBC)",
    addressLine2: "Republic of Nauru",
    hours: "Mon – Fri: 08:00 – 17:00 (UTC+12)",
    supportHours: "24/7 digital support intake (demo environment)",
  },
  primaryNav: [
    { label: "Mobile", href: "/mobile" },
    { label: "Broadband", href: "/broadband" },
    { label: "Business", href: "/business" },
    { label: "Coverage", href: "/coverage" },
    { label: "Support", href: "/support" },
    { label: "About", href: "/about-us" },
  ] satisfies NavItem[],
  footerNav: {
    services: [
      { label: "Mobile Plans", href: "/mobile" },
      { label: "Fiber Broadband", href: "/broadband" },
      { label: "Business Solutions", href: "/business" },
      { label: "Online Top-Up", href: "/topup" },
      { label: "Coverage Checker", href: "/coverage" },
    ] satisfies NavItem[],
    company: [
      { label: "About Us", href: "/about-us" },
      { label: "Contact Us", href: "/contact-us" },
      { label: "Support & FAQs", href: "/support" },
      { label: "Customer Portal", href: "/portal" },
    ] satisfies NavItem[],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
    ] satisfies NavItem[],
  },
  portalNav: [
    { label: "Overview", href: "/portal" },
    { label: "Dashboard", href: "/portal/dashboard" },
    { label: "Account Details", href: "/portal/account" },
    { label: "Billing & Invoices", href: "/portal/billing" },
    { label: "Settings", href: "/portal/settings" },
  ] satisfies NavItem[],
} as const;
