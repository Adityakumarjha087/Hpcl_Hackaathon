export type Port = {
  id: string;
  name: string;
  city: string;
  lat: number;
  lng: number;
  capacityMtpa: number;
  utilizationMtpa: number;
  landedCostUsdPerBbl: number;
  pipelines: string[];
  notes: string;
};

export type RouteComparison = {
  id: string;
  product: string;
  sourceRegion: string;
  ports: {
    name: string;
    freightUsdPerBbl: number;
    dutiesUsdPerBbl: number;
    avgUnitPriceUsdPerBbl: number;
  }[];
};

export type RefineryLink = {
  refinery: string;
  location: string;
  lat: number;
  lng: number;
  demandMtpa: number;
  preferredPorts: string[];
  rationale: string;
};

export const oilFlowStages = [
  {
    label: "Foreign Producers",
    description:
      "HPCL contracts crude grades (Arab Light, Basrah Medium, ESPO) based on refinery slate and sulfur tolerance.",
  },
  {
    label: "Marine Logistics",
    description:
      "Crude is loaded on VLCC/Suezmax vessels and routed via choke points (Strait of Hormuz, Malacca Straits).",
  },
  {
    label: "Strategic Ports",
    description:
      "Only a handful of Indian ports have crude jetties + single point mooring + HPCL-connected pipelines.",
  },
  {
    label: "Refineries & Consumers",
    description:
      "Pipelines/rail connect ports to Mumbai, Vizag, Bina, and Bathinda refineries before fuel is sent to depots/retail.",
  },
];

export const utilizationIllustration = {
  capacity: 20,
  actual: 8,
  implications: [
    "12/20 MTPA stays idle → maintenance & finance costs still accrue.",
    "HPCL misses the cheaper landed cost achievable by using the full pipeline.",
    "Better planning could divert incremental cargoes to balance the network.",
  ],
};

export const postArrivalQuestions = [
  "Which port should unload the incoming cargo?",
  "Is there a cheaper route for the exact crude grade?",
  "Which refinery should draw the parcel?",
  "Are we over-stressing one port while another remains idle?",
];

export const dashboardAnswers = [
  {
    question: "Which port to unload?",
    metrics: ["Port-wise import volume", "Handling capacity", "Landed cost"],
    insight:
      "Highlight Mumbai + Vizag when they show low congestion plus cheapest landed cost for the incoming grade.",
  },
  {
    question: "Which route is cheapest?",
    metrics: ["Freight", "Duties", "Average unit price"],
    insight:
      "Run like-for-like comparison for the cargo weight across all eligible ports and expose the lowest landed cost.",
  },
  {
    question: "Which refinery should receive it?",
    metrics: ["Port proximity", "Demand pull", "Pipeline availability"],
    insight:
      "Route barrels to the closest refinery with spare crude distillation unit (CDU) capacity to avoid rail trucking.",
  },
  {
    question: "Are we overusing one port?",
    metrics: ["Capacity vs usage", "Traffic heatmap"],
    insight:
      "Ports breaching 85% utilization glow red, while under-used terminals flash green for immediate diversion cues.",
  },
];

export const ports: Port[] = [
  {
    id: "mumbai",
    name: "Mumbai Offshore Terminal",
    city: "Mumbai, Maharashtra",
    lat: 18.9483,
    lng: 72.8469,
    capacityMtpa: 22,
    utilizationMtpa: 18.4,
    landedCostUsdPerBbl: 77.5,
    pipelines: ["Mumbai Refinery", "Bina Refinery"],
    notes: "Connected SPM + west coast pipeline makes it HPCL's default discharge point.",
  },
  {
    id: "vizag",
    name: "Visakhapatnam Port",
    city: "Visakhapatnam, Andhra Pradesh",
    lat: 17.7041,
    lng: 83.3013,
    capacityMtpa: 18,
    utilizationMtpa: 11.2,
    landedCostUsdPerBbl: 76.1,
    pipelines: ["Vizag Refinery"],
    notes: "Direct pipeline to HPCL Vizag CDU + proximity to east coast demand centers.",
  },
  {
    id: "mangalore",
    name: "New Mangalore Port",
    city: "Mangaluru, Karnataka",
    lat: 12.9416,
    lng: 74.835,
    capacityMtpa: 12,
    utilizationMtpa: 6.1,
    landedCostUsdPerBbl: 78.4,
    pipelines: ["Bina Refinery"],
    notes: "Spare capacity available; needs swap planning for coastal movement to HPCL assets.",
  },
  {
    id: "paradip",
    name: "Paradip Port",
    city: "Jagatsinghpur, Odisha",
    lat: 20.2634,
    lng: 86.6901,
    capacityMtpa: 15,
    utilizationMtpa: 4.8,
    landedCostUsdPerBbl: 75.2,
    pipelines: ["Vizag Refinery", "Bathinda (via rail)", "Biorefineries"],
    notes: "Under-used for HPCL; ideal candidate for crude swaps and backhaul movements.",
  },
  {
    id: "chennai",
    name: "Chennai Port",
    city: "Chennai, Tamil Nadu",
    lat: 13.0827,
    lng: 80.2707,
    capacityMtpa: 8,
    utilizationMtpa: 7,
    landedCostUsdPerBbl: 79.8,
    pipelines: ["CPCL - Manali"],
    notes: "Limited draft but strategic for south market product demand spikes.",
  },
];

export const routeComparisons: RouteComparison[] = [
  {
    id: "arab-light",
    product: "Arab Light",
    sourceRegion: "Ras Tanura",
    ports: [
      {
        name: "Mumbai",
        freightUsdPerBbl: 3.8,
        dutiesUsdPerBbl: 1.1,
        avgUnitPriceUsdPerBbl: 71.5,
      },
      {
        name: "Vizag",
        freightUsdPerBbl: 4.4,
        dutiesUsdPerBbl: 1.1,
        avgUnitPriceUsdPerBbl: 71.5,
      },
      {
        name: "Paradip",
        freightUsdPerBbl: 4.1,
        dutiesUsdPerBbl: 1.1,
        avgUnitPriceUsdPerBbl: 71.2,
      },
    ],
  },
  {
    id: "espo",
    product: "ESPO Blend",
    sourceRegion: "Kozmino",
    ports: [
      {
        name: "Vizag",
        freightUsdPerBbl: 5.1,
        dutiesUsdPerBbl: 0.9,
        avgUnitPriceUsdPerBbl: 74.6,
      },
      {
        name: "Paradip",
        freightUsdPerBbl: 5.6,
        dutiesUsdPerBbl: 0.9,
        avgUnitPriceUsdPerBbl: 74.1,
      },
      {
        name: "Mumbai",
        freightUsdPerBbl: 5.9,
        dutiesUsdPerBbl: 0.9,
        avgUnitPriceUsdPerBbl: 75.3,
      },
    ],
  },
];

export const refineryLinks: RefineryLink[] = [
  {
    refinery: "HPCL Mumbai Refinery",
    location: "Mahul, Maharashtra",
    lat: 19.0,
    lng: 72.89,
    demandMtpa: 10.5,
    preferredPorts: ["mumbai", "mangalore"],
    rationale:
      "Direct subsea pipelines from Mumbai port + swap window with Mangalore for CDU debottlenecking.",
  },
  {
    refinery: "HPCL Visakh Refinery",
    location: "Malkapuram, Andhra Pradesh",
    lat: 17.69,
    lng: 83.24,
    demandMtpa: 15.0,
    preferredPorts: ["vizag", "paradip"],
    rationale:
      "Shortest haul from Vizag jetty; Paradip can backstop during turnaround or cyclone disruptions.",
  },
  {
    refinery: "HPCL Mittal (Bathinda)",
    location: "Bathinda, Punjab",
    lat: 30.21,
    lng: 74.95,
    demandMtpa: 9.0,
    preferredPorts: ["paradip", "mumbai"],
    rationale:
      "Paradip rail rake offers lowest landed cost; Mumbai tie-in used when northern demand spikes.",
  },
];
