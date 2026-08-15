import Link from "next/link";
import { Heart, Building2, Flame, PartyPopper, UtensilsCrossed, ArrowRight, type LucideIcon } from "lucide-react";
import Reveal from "@/components/Reveal";
import { GlassCard } from "@/components/ui/GlassCard";
import { services } from "@/config/services";

const icons: Record<string, LucideIcon> = {
  Heart,
  Building2,
  Flame,
  PartyPopper,
  UtensilsCrossed,
};

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-heading" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <p className="eyebrow">What we do</p>
          <h2 id="services-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Full-service, end to end
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon] ?? Heart;
            return (
              <Reveal key={s.id} delay={i * 0.1}>
                <GlassCard className="flex h-full flex-col">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-full bg-[var(--gold-soft)] text-gold">
                    <Icon size={22} />
                  </div>
                  <h3 className="font-display text-2xl text-emerald">
                    {s.title}
                    {s.malayalam && <span className="mal ml-2 text-base text-gold">{s.malayalam}</span>}
                  </h3>
                  <p className="body-copy mt-3">{s.blurb}</p>
                  <ul className="mt-5 space-y-2">
                    {s.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2 font-sans text-sm text-charcoal">
                        <span className="mt-1 text-gold">◆</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/services/${s.id}`}
                    className="link-underline mt-6 inline-flex items-center gap-1.5 font-sans text-sm font-medium text-emerald"
                  >
                    Explore <ArrowRight size={15} />
                  </Link>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
