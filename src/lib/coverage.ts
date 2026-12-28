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
 * Illustrative district coverage dataset for UI demonstration.
 * Replace with a live GIS / network inventory API response in production.
 */
export const districtCoverage: DistrictCoverage[] = [
  {
    id: "port-louis",
    name: "Port Louis",
    regionLabel: "Capital & Commercial Hub",
    mobile4g: "Strong",
    mobile5g: "Available",
    fiber: "Available",
    indicativeScore: 96,
    areas: ["Caudan Waterfront", "Port Louis Centre", "Bell Village", "Pailles", "Sainte Croix"],
    notes: "Primary urban fiber rings and commercial 5G-ready cells.",
  },
  {
    id: "plaines-wilhems",
    name: "Plaines Wilhems",
    regionLabel: "Central Plateau Corridor",
    mobile4g: "Strong",
    mobile5g: "Available",
    fiber: "Available",
    indicativeScore: 94,
    areas: ["Ebène Cybercity", "Quatre Bornes", "Rose Hill", "Curepipe", "Vacoas-Phoenix"],
    notes: "Broad FTTH availability across residential estates and business parks.",
  },
  {
    id: "moka",
    name: "Moka",
    regionLabel: "Central Highlands",
    mobile4g: "Strong",
    mobile5g: "Expanding",
    fiber: "Available",
    indicativeScore: 90,
    areas: ["Moka Smart City", "Saint Pierre", "Bagatelle", "Quartier Militaire", "Dagotière"],
    notes: "Strong campus and residential fiber buildout with expanding 5G.",
  },
  {
    id: "pamplemousses",
    name: "Pamplemousses",
    regionLabel: "Northern Coast & Plains",
    mobile4g: "Strong",
    mobile5g: "Expanding",
    fiber: "Available",
    indicativeScore: 88,
    areas: ["Terre Rouge", "Pamplemousses", "Triolet", "Pointe aux Piments", "Balaclava"],
    notes: "High-density corridors connected via fiber with LTE fallback elsewhere.",
  },
  {
    id: "riviere-du-rempart",
    name: "Rivière du Rempart",
    regionLabel: "North-East Coast",
    mobile4g: "Strong",
    mobile5g: "Expanding",
    fiber: "Partial",
    indicativeScore: 85,
    areas: ["Grand Baie", "Pereybère", "Goodlands", "Rivière du Rempart", "Cap Malheureux"],
    notes: "Hospitality and town centers prioritized for fiber and wireless capacity.",
  },
  {
    id: "flacq",
    name: "Flacq",
    regionLabel: "Eastern Region",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Partial",
    indicativeScore: 80,
    areas: ["Centre de Flacq", "Belle Mare", "Trou d'Eau Douce", "Bel Air", "Brisée Verdière"],
    notes: "Fixed wireless supplements FTTH outside central town hubs.",
  },
  {
    id: "grand-port",
    name: "Grand Port",
    regionLabel: "South-East & Airport Corridor",
    mobile4g: "Good",
    mobile5g: "Expanding",
    fiber: "Partial",
    indicativeScore: 82,
    areas: ["Mahébourg", "Plaine Magnien", "Rose Belle", "New Grove", "Blue Bay"],
    notes: "Strong LTE coverage near the airport corridor and coastal towns.",
  },
  {
    id: "black-river",
    name: "Black River (Rivière Noire)",
    regionLabel: "Western Coast",
    mobile4g: "Good",
    mobile5g: "Expanding",
    fiber: "Partial",
    indicativeScore: 84,
    areas: ["Flic en Flac", "Tamarin", "Black River", "Bambous", "Le Morne"],
    notes: "Coastal towns served by fiber nodes; fixed wireless covers hillside plots.",
  },
  {
    id: "savanne",
    name: "Savanne",
    regionLabel: "Southern Coast",
    mobile4g: "Good",
    mobile5g: "Planned",
    fiber: "Planned",
    indicativeScore: 76,
    areas: ["Souillac", "Rivière des Anguilles", "Chemin Grenier", "Bel Ombre", "Surinam"],
    notes: "Reliable 4G LTE footprint with staged fiber expansion planning.",
  },
];

export const networkLayers = [
  {
    name: "4G LTE Mobile",
    summary: "Wide island-ready coverage designed for dependable voice, messaging, and everyday data.",
    status: "Core footprint",
    indicativeReach: 95,
  },
  {
    name: "5G-Ready Urban Cells",
    summary: "Staged rollout focused on Port Louis, Ebène, and high-demand coastal town centers.",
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
