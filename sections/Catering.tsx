import Reveal from "@/components/Reveal";
import { Img } from "@/components/ui/Img";
import { menu } from "@/config/menu";
import { CATERING_IMAGE } from "@/config/site";

export default function Catering() {
  return (
    <section id="catering" aria-labelledby="catering-heading" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <p className="eyebrow">On the menu</p>
          <h2 id="catering-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Catering &amp; Sadhya <span className="mal text-gold">സദ്യ</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left: banana-leaf Sadhya card */}
          <Reveal>
            <div
              className="h-full rounded-brand border border-emerald/15 p-7"
              style={{ background: "linear-gradient(160deg, rgba(28,90,66,0.10), rgba(199,162,84,0.06))" }}
            >
              <h3 className="font-display text-2xl text-emerald">
                {menu.sadhya.title} <span className="mal text-gold">{menu.sadhya.malayalam}</span>
              </h3>
              <p className="body-copy mt-2">{menu.sadhya.note}</p>
              <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-2.5">
                {menu.sadhya.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 font-sans text-sm text-charcoal">
                    <span className="mt-1 text-gold">◆</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* Right: image + live counters + cuisines */}
          <Reveal delay={0.1}>
            <div className="flex h-full flex-col gap-6">
              <figure className="relative overflow-hidden rounded-brand" style={{ aspectRatio: "16 / 10" }}>
                <Img src={CATERING_IMAGE} alt="Traditional Kerala Sadhya served on a banana leaf" fallbackSeed="sadhya-feast" />
                <figcaption className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-ink/80 to-transparent p-4 font-sans text-sm text-gold">
                  Served hot, on time, at any scale.
                </figcaption>
              </figure>

              <div>
                <p className="eyebrow text-emerald/70">Live counters</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {menu.liveCounters.map((c) => (
                    <span key={c} className="rounded-full border border-sand bg-cream px-3.5 py-1.5 font-sans text-sm text-charcoal">
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <p className="eyebrow text-emerald/70">Cuisines</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {menu.cuisines.map((c) => (
                    <span key={c} className="rounded-full bg-[var(--gold-soft)] px-3.5 py-1.5 font-sans text-sm text-emerald">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
