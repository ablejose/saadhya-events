export interface Package {
  id: string;
  name: string;
  from: string;
  for: string;
  includes: string[];
  highlight?: boolean;
}

export const packages: Package[] = [
  {
    id: "essential",
    name: "Essential",
    from: "₹1,50,000",
    for: "Intimate weddings & private events (up to 200 guests)",
    includes: [
      "Planning & coordination",
      "Core décor & stage",
      "Sadhya or set menu",
      "On-day event manager",
    ],
  },
  {
    id: "signature",
    name: "Signature",
    highlight: true,
    from: "₹4,50,000",
    for: "Full weddings & corporate events (200–600 guests)",
    includes: [
      "End-to-end design",
      "Premium floral + lighting",
      "Multi-cuisine + live counters",
      "Full crew & logistics",
      "Photography coordination",
    ],
  },
  {
    id: "grand",
    name: "Grand",
    from: "On request",
    for: "Destination & large-scale celebrations (600+)",
    includes: [
      "Destination & venue sourcing",
      "Bespoke set design",
      "Celebrity / artist coordination",
      "Complete guest hospitality",
      "Dedicated production team",
    ],
  },
];
