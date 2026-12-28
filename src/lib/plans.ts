export interface PlanItem {
  id: string;
  name: string;
  category: "Prepaid" | "Postpaid" | "Data Bundle" | "Broadband" | "Business";
  headlineValue: string;
  unitLabel: string;
  priceMur: number | null;
  billingCycle: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  badge?: string;
  hardware?: string;
  ctaLabel: string;
  ctaHref: string;
}

export const prepaidPlans: PlanItem[] = [
  {
    id: "prepaid-starter",
    name: "Starter",
    category: "Prepaid",
    headlineValue: "10 GB",
    unitLabel: "28 days",
    priceMur: 250,
    billingCycle: "per 28 days",
    description: "Essential everyday data and local calls with zero contract commitment.",
    features: [
      "10 GB 4G/5G-ready mobile data",
      "Local voice & SMS allowance",
      "Rollover option on timely renewal",
      "Manage balance via Self-Care Portal",
    ],
    ctaLabel: "Select Starter",
    ctaHref: "/topup?plan=prepaid-starter",
  },
  {
    id: "prepaid-value",
    name: "Value",
    category: "Prepaid",
    headlineValue: "25 GB",
    unitLabel: "28 days",
    priceMur: 450,
    billingCycle: "per 28 days",
    description: "Balanced high-speed data for streaming, video calls, and daily commuting.",
    features: [
      "25 GB 4G/5G-ready mobile data",
      "Generous local call minutes",
      "SMS bundle included",
      "Instant digital top-up ready",
    ],
    highlighted: true,
    badge: "Popular choice",
    ctaLabel: "Select Value",
    ctaHref: "/topup?plan=prepaid-value",
  },
  {
    id: "prepaid-power",
    name: "Power",
    category: "Prepaid",
    headlineValue: "60 GB",
    unitLabel: "28 days",
    priceMur: 850,
    billingCycle: "per 28 days",
    description: "High-capacity prepaid allowance tailored for heavy mobile users and remote work.",
    features: [
      "60 GB high-speed mobile data",
      "Unlimited local voice calls",
      "Hotspot & tethering enabled",
      "Priority digital support routing",
    ],
    ctaLabel: "Select Power",
    ctaHref: "/topup?plan=prepaid-power",
  },
];

export const postpaidPlans: PlanItem[] = [
  {
    id: "postpaid-essential",
    name: "Essential",
    category: "Postpaid",
    headlineValue: "40 GB",
    unitLabel: "monthly",
    priceMur: 650,
    billingCycle: "/ month",
    description: "Predictable monthly billing with built-in spend controls and alerts.",
    features: [
      "40 GB high-speed data allowance",
      "Unlimited local calls & SMS",
      "Real-time usage notifications",
      "Consolidated PDF invoice history",
    ],
    ctaLabel: "Choose Essential",
    ctaHref: "/contact-us?service=postpaid-essential",
  },
  {
    id: "postpaid-plus",
    name: "Flex Plus",
    category: "Postpaid",
    headlineValue: "100 GB",
    unitLabel: "monthly",
    priceMur: 1150,
    billingCycle: "/ month",
    description: "Our most flexible monthly plan with priority 5G-ready access and roaming packs.",
    features: [
      "100 GB 4G/5G-ready data",
      "Unlimited local calls & SMS",
      "Data-cap bill protection",
      "Optional travel roaming add-ons",
    ],
    highlighted: true,
    badge: "Recommended",
    ctaLabel: "Choose Flex Plus",
    ctaHref: "/contact-us?service=postpaid-plus",
  },
  {
    id: "postpaid-premier",
    name: "Premier",
    category: "Postpaid",
    headlineValue: "Unlimited*",
    unitLabel: "monthly",
    priceMur: 1850,
    billingCycle: "/ month",
    description: "Uninterrupted mobile productivity with priority routing and multi-SIM support.",
    features: [
      "Unlimited data (*fair usage policy applies)",
      "5G-ready priority network access",
      "Companion SIM option for tablets",
      "Dedicated account care queue",
    ],
    ctaLabel: "Choose Premier",
    ctaHref: "/contact-us?service=postpaid-premier",
  },
];

export const dataBundles: PlanItem[] = [
  {
    id: "bundle-daily",
    name: "Day Pass 2 GB",
    category: "Data Bundle",
    headlineValue: "2 GB",
    unitLabel: "24 hours",
    priceMur: 45,
    billingCycle: "one-off",
    description: "Quick burst of data for events, travel days, or backup tethering.",
    features: ["Valid for 24 hours", "No auto-renewal", "Works with any prepaid SIM"],
    ctaLabel: "Add Bundle",
    ctaHref: "/topup?bundle=bundle-daily",
  },
  {
    id: "bundle-weekly",
    name: "Week Pass 10 GB",
    category: "Data Bundle",
    headlineValue: "10 GB",
    unitLabel: "7 days",
    priceMur: 150,
    billingCycle: "one-off",
    description: "Extra headroom for a busy week of meetings, media, or downloads.",
    features: ["Valid for 7 days", "Stackable with base plans", "Usage alerts at 80%"],
    ctaLabel: "Add Bundle",
    ctaHref: "/topup?bundle=bundle-weekly",
  },
  {
    id: "bundle-monthly",
    name: "Boost 35 GB",
    category: "Data Bundle",
    headlineValue: "35 GB",
    unitLabel: "30 days",
    priceMur: 390,
    billingCycle: "one-off",
    description: "Substantial monthly data boost without changing your primary mobile plan.",
    features: ["Valid for 30 days", "Full 4G/5G-ready speed", "Instant activation once live"],
    ctaLabel: "Add Bundle",
    ctaHref: "/topup?bundle=bundle-monthly",
  },
];

export const broadbandPlans: PlanItem[] = [
  {
    id: "fiber-home-50",
    name: "Home Fiber 50",
    category: "Broadband",
    headlineValue: "50 Mbps",
    unitLabel: "download",
    priceMur: 1190,
    billingCycle: "/ month",
    hardware: "Dual-band Wi-Fi router",
    description: "Smooth browsing, HD streaming, and homework for apartments and small households.",
    features: [
      "Up to 50 Mbps down / 25 Mbps up",
      "Unlimited monthly data allowance",
      "Dual-band Wi-Fi router included",
      "Flexible month-to-month option",
    ],
    ctaLabel: "Check Availability",
    ctaHref: "/coverage?service=fiber",
  },
  {
    id: "fiber-home-200",
    name: "Home Fiber 200",
    category: "Broadband",
    headlineValue: "200 Mbps",
    unitLabel: "download",
    priceMur: 1790,
    billingCycle: "/ month",
    hardware: "Wi-Fi 6 router",
    description: "Low-latency bandwidth built for multi-device homes, 4K streaming, and remote work.",
    features: [
      "Up to 200 Mbps down / 100 Mbps up",
      "Unlimited monthly data allowance",
      "Next-gen Wi-Fi 6 router included",
      "Guided technician installation",
    ],
    highlighted: true,
    badge: "Best value",
    ctaLabel: "Check Availability",
    ctaHref: "/coverage?service=fiber",
  },
  {
    id: "fiber-home-500",
    name: "Home Fiber 500",
    category: "Broadband",
    headlineValue: "500 Mbps",
    unitLabel: "download",
    priceMur: 2590,
    billingCycle: "/ month",
    hardware: "Wi-Fi 6 mesh-ready gateway",
    description: "High-capacity fiber for creators, gaming setups, and busy connected families.",
    features: [
      "Up to 500 Mbps down / 250 Mbps up",
      "Unlimited monthly data allowance",
      "Mesh-ready Wi-Fi 6 gateway",
      "Optional static IPv4 add-on",
    ],
    ctaLabel: "Check Availability",
    ctaHref: "/coverage?service=fiber",
  },
  {
    id: "fiber-gig",
    name: "Home Gigabit",
    category: "Broadband",
    headlineValue: "1 Gbps",
    unitLabel: "download",
    priceMur: 3690,
    billingCycle: "/ month",
    hardware: "Wi-Fi 6E flagship gateway",
    description: "Peak fiber throughput for studios, heavy cloud backups, and future-ready homes.",
    features: [
      "Up to 1 Gbps down / 500 Mbps up",
      "Unlimited monthly data allowance",
      "Wi-Fi 6E gateway & setup included",
      "Priority home support scheduling",
    ],
    ctaLabel: "Check Availability",
    ctaHref: "/coverage?service=fiber",
  },
];

export const businessPackages: PlanItem[] = [
  {
    id: "biz-starter",
    name: "SME Starter",
    category: "Business",
    headlineValue: "100 Mbps",
    unitLabel: "symmetrical option",
    priceMur: 3900,
    billingCycle: "/ month",
    description: "Reliable fiber connectivity and cloud voice essentials for small offices and retail.",
    features: [
      "100 Mbps business fiber connection",
      "1 static IP address included",
      "Up to 10 cloud VoIP extensions",
      "Business-hours technical support",
    ],
    ctaLabel: "Request Proposal",
    ctaHref: "/contact-us?service=biz-starter",
  },
  {
    id: "biz-growth",
    name: "SME Growth",
    category: "Business",
    headlineValue: "300 Mbps",
    unitLabel: "priority SLA",
    priceMur: 8500,
    billingCycle: "/ month",
    description: "Dedicated bandwidth, failover planning, and managed security for growing teams.",
    features: [
      "300 Mbps dedicated fiber circuit",
      "Subnet of 5 static IP addresses",
      "Up to 30 unified comms extensions",
      "Managed firewall & optional LTE failover",
    ],
    highlighted: true,
    badge: "Most chosen",
    ctaLabel: "Request Proposal",
    ctaHref: "/contact-us?service=biz-growth",
  },
  {
    id: "biz-enterprise",
    name: "Enterprise Custom",
    category: "Business",
    headlineValue: "1 Gbps+",
    unitLabel: "tailored SLA",
    priceMur: null,
    billingCycle: "custom quote",
    description: "Multi-site MPLS, private interconnects, colocation, and bespoke SLA commitments.",
    features: [
      "Scalable 1 Gbps to 10 Gbps circuits",
      "Redundant dual-path routing design",
      "SIEM/DDoS protection integrations",
      "Named enterprise account engineer",
    ],
    ctaLabel: "Contact Sales",
    ctaHref: "/contact-us?service=biz-enterprise",
  },
];

export function formatMur(amount: number | null): string {
  if (amount === null) return "Custom";
  return `AUD ${amount.toLocaleString("en-AU")}`;
}
