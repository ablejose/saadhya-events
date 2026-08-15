export interface Service {
  id: string;
  title: string;
  malayalam?: string;
  blurb: string;
  bullets: string[];
  icon: string; // lucide-react icon name
}

export const services: Service[] = [
  {
    id: "weddings",
    title: "Weddings",
    malayalam: "വിവാഹം",
    blurb:
      "Hindu, Christian and Muslim ceremonies staged end-to-end — muhurtham to reception.",
    bullets: [
      "Mandapam & stage design",
      "Floral & lighting",
      "Sadhya / multi-cuisine catering",
      "Guest & logistics management",
    ],
    icon: "Heart",
  },
  {
    id: "corporate",
    title: "Corporate & Galas",
    blurb:
      "Product launches, annual days, conferences and award nights with AV production.",
    bullets: [
      "Venue & AV production",
      "Branding & stage",
      "Hospitality desks",
      "Live & plated catering",
    ],
    icon: "Building2",
  },
  {
    id: "cultural",
    title: "Cultural & Temple",
    malayalam: "ഉത്സവം",
    blurb:
      "Temple festivals, Onam celebrations and cultural evenings with traditional grandeur.",
    bullets: [
      "Nilavilakku & traditional decor",
      "Chenda melam / kalaparipadi coordination",
      "Onam Sadhya at scale",
      "Crowd & safety management",
    ],
    icon: "Flame",
  },
  {
    id: "private",
    title: "Private & Social",
    blurb:
      "Birthdays, anniversaries, house-warmings and intimate gatherings.",
    bullets: [
      "Theme design",
      "Compact catering",
      "Photo & décor corners",
      "Same-week planning",
    ],
    icon: "PartyPopper",
  },
  {
    id: "catering",
    title: "Catering & Sadhya",
    malayalam: "സദ്യ",
    blurb:
      "From authentic banana-leaf Sadhya to multi-cuisine live counters.",
    bullets: [
      "Traditional Kerala Sadhya",
      "Live counters & grills",
      "Bakery & dessert bars",
      "Service staff & cutlery",
    ],
    icon: "UtensilsCrossed",
  },
];

export const getService = (slug: string) => services.find((s) => s.id === slug);
