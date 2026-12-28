export interface DistrictCoverage {
  id: string;
  name: string;
  regionLabel: string;
  mobile4g: "Strong" | "Good" | "Expanding";
  mobile5g: "Available" | "Expanding" | "Planned";
  fiber: "Available" | "Partial" | "Planned";
  indicativeScore: number;
  areas: string[];
  notes: string;
}

/**
 * Illustrative district coverage dataset across Nauru's 14 districts for UI demonstration.
 * Replace with a live GIS / network inventory API response in production.
 */
export const districtCoverage: DistrictCoverage[] = [
  {
    id: "yaren",
    name: "Yaren",
    regionLabel: "Seat of Government & Airport Corridor",
    mobile4g: "Strong",
    mobile5g: "Available",
    fiber: "Available",
    indicativeScore: 96,
    areas: ["Yaren", "Government Offices", "Nauru International Airport"],
    notes: "Primary urban fiber access and commercial 4G/5G-ready cells.",
  },
  {
    id: "aiwo",
    name: "Aiwo",
    regionLabel: "Commercial & Port Hub",
    mobile4g: "Strong",
    mobile5g: "Available",
    fiber: "Available",
    indicativeScore: 95,
    areas: ["Aiwo", "Aiwo Boat Harbour", "Civic Centre"],
    notes: "Key commercial district with fiber connectivity and high-capacity wireless.",
  },
  {
    id: "boe",
    name: "Boe",
    regionLabel: "South-West Coast",
    mobile4g: "Strong",
    mobile5g: "Available",
    fiber: "Available",
    indicativeScore: 92,
    areas: ["Boe"],
    notes: "Dense coastal residential coverage with fiber and 4G/5G-ready cells.",
  },
  {
    id: "meneng",
    name: "Meneng",
    regionLabel: "South-East Coast",
    mobile4g: "Strong",
    mobile5g: "Expanding",
    fiber: "Available",
    indicativeScore: 90,
    areas: ["Meneng", "Meneng Point"],
    notes: "Coastal residential and hospitality corridors served by fiber and LTE.",
  },
  {
    id: "denigomodu",
    name: "Denigomodu",
    regionLabel: "West Coast",
    mobile4g: "Strong",
    mobile5g: "Expanding",
    fiber: "Available",
    indicativeScore: 89,
    areas: ["Denigomodu", "Location"],
    notes: "High-density residential hub connected via fiber and 4G LTE.",
  },
  {
    id: "buada",
    name: "Buada",
    regionLabel: "Central Lagoon",
    mobile4g: "Good",
    mobile5g: "Expanding",
    fiber: "Partial",
    indicativeScore: 84,
    areas: ["Buada", "Buada Lagoon"],
    notes: "Inland lagoon basin served by 4G LTE and staged fiber links.",
  },
  {
    id: "anibare",
    name: "Anibare",
    regionLabel: "Eastern Bay",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Partial",
    indicativeScore: 82,
    areas: ["Anibare", "Anibare Bay"],
    notes: "Fixed wireless supplements FTTH along the eastern coastline.",
  },
  {
    id: "nibok",
    name: "Nibok",
    regionLabel: "Western Coast",
    mobile4g: "Good",
    mobile5g: "Expanding",
    fiber: "Partial",
    indicativeScore: 83,
    areas: ["Nibok"],
    notes: "Dependable 4G LTE coverage with coastal fiber distribution.",
  },
  {
    id: "uaboe",
    name: "Uaboe",
    regionLabel: "North-West Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Partial",
    indicativeScore: 81,
    areas: ["Uaboe"],
    notes: "Reliable mobile data with fixed wireless broadband options.",
  },
  {
    id: "baiti",
    name: "Baiti",
    regionLabel: "North-West Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Partial",
    indicativeScore: 80,
    areas: ["Baiti"],
    notes: "4G LTE coverage across coastal residences and inland slopes.",
  },
  {
    id: "ewa",
    name: "Ewa",
    regionLabel: "Northern Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Planned",
    indicativeScore: 79,
    areas: ["Ewa"],
    notes: "4G LTE mobile coverage with planned fixed broadband expansion.",
  },
  {
    id: "anetan",
    name: "Anetan",
    regionLabel: "Northern Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Planned",
    indicativeScore: 78,
    areas: ["Anetan"],
    notes: "4G LTE coverage with staged fiber rollout planning.",
  },
  {
    id: "anabar",
    name: "Anabar",
    regionLabel: "North-East Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Planned",
    indicativeScore: 77,
    areas: ["Anabar"],
    notes: "Reliable 4G LTE footprint and fixed wireless bridge coverage.",
  },
  {
    id: "ijuw",
    name: "Ijuw",
    regionLabel: "Eastern Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Planned",
    indicativeScore: 76,
    areas: ["Ijuw"],
    notes: "4G LTE mobile coverage with staged broadband expansion.",
  },
];

export const networkLayers = [
  {
    name: "4G LTE Mobile",
    summary: "Island-wide coverage designed for dependable voice, messaging, and everyday data across Nauru.",
    status: "Core footprint",
    indicativeReach: 95,
  },
  {
    name: "5G-Ready Urban Cells",
    summary: "Staged rollout focused on Yaren, Aiwo, and high-demand coastal districts.",
    status: "Expanding",
    indicativeReach: 64,
  },
  {
    name: "FTTH Fiber Broadband",
    summary: "Symmetrical-ready fiber access delivering low latency for homes and SMEs.",
    status: "Active corridors",
    indicativeReach: 72,
  },
  {
    name: "Fixed Wireless Access",
    summary: "Alternative broadband path where underground fiber ducts are still planned.",
    status: "Bridge coverage",
    indicativeReach: 88,
  },
] as const;
