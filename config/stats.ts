export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 850, suffix: "+", label: "Events delivered" },
  { value: 14, suffix: " yrs", label: "In business" },
  { value: 6, suffix: "", label: "Districts served" },
  { value: 100, suffix: "%", label: "On-time setups" },
];
