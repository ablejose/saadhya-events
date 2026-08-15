export interface ProcessStep {
  step: string;
  title: string;
  desc: string;
}

export const process: ProcessStep[] = [
  {
    step: "01",
    title: "Enquiry",
    desc: "Tell us the date, guest count and vision — WhatsApp or form.",
  },
  {
    step: "02",
    title: "Design & quote",
    desc: "We propose theme, menu and a transparent package.",
  },
  {
    step: "03",
    title: "Planning",
    desc: "Vendors, timeline, tastings and rehearsals locked in.",
  },
  {
    step: "04",
    title: "The day",
    desc: "A dedicated crew runs everything. You celebrate.",
  },
];
