import { Marquee } from "@/components/Marquee";

const trustItems = [
  "850+ events delivered",
  "14 years in business",
  "Kerala-wide crews",
  "FSSAI-certified kitchen",
  "6 districts served",
  "Sadhya at scale",
];

export default function TrustBar() {
  return (
    <section aria-label="Why clients trust SAADHYA" className="border-y border-ink/10 bg-emerald py-4">
      <Marquee items={trustItems} />
    </section>
  );
}
