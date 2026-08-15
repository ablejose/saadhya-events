import Reveal from "@/components/Reveal";
import { Img } from "@/components/ui/Img";
import { ABOUT_IMAGE_STORY, ABOUT_IMAGE_WHY } from "@/config/site";

function Rule() {
  return <span className="my-5 block h-px w-16" style={{ background: "var(--gold)" }} />;
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="bg-ivory py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <h2 id="about-heading" className="sr-only">
          About SAADHYA
        </h2>

        {/* Panel 1 — text left, image right */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">Our story</p>
              <h3 className="display mt-4" style={{ whiteSpace: "pre-line", fontSize: "clamp(1.7rem, 3vw, 2.6rem)" }}>
                {"Rooted in Kerala,\nmade for your "}
                <span className="italic" style={{ color: "var(--gold)" }}>
                  moment.
                </span>
              </h3>
              <Rule />
              <p className="body-copy">
                For over 14 years we have staged celebrations across Kerala — from
                intimate muhurthams to 1,000-guest galas. Our own licensed kitchen,
                in-house décor studio and end-to-end teams mean one accountable
                partner from the first call to the last plate.
              </p>
              <p className="mt-4 font-sans text-sm font-medium text-emerald">
                14 years · in-house kitchen · end-to-end teams
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <figure className="overflow-hidden rounded-brand" style={{ aspectRatio: "4 / 3" }}>
              <Img src={ABOUT_IMAGE_STORY} alt="SAADHYA team staging a Kerala wedding" fallbackSeed="about-story" />
            </figure>
          </Reveal>
        </div>

        {/* Pull-quote */}
        <Reveal>
          <div className="mx-auto my-20 max-w-3xl text-center">
            <span className="mx-auto mb-6 block h-px w-24" style={{ background: "var(--gold)" }} />
            <p className="display text-2xl md:text-3xl">
              “A celebration is a memory you can taste.”
            </p>
            <span className="mx-auto mt-6 block h-px w-24" style={{ background: "var(--gold)" }} />
          </div>
        </Reveal>

        {/* Panel 2 — image left, text right (order swap on desktop) */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2">
          <Reveal className="lg:order-1">
            <figure className="overflow-hidden rounded-brand" style={{ aspectRatio: "4 / 3" }}>
              <Img src={ABOUT_IMAGE_WHY} alt="A live catering counter served by SAADHYA crew" fallbackSeed="about-why" />
            </figure>
          </Reveal>
          <Reveal delay={0.1} className="lg:order-2">
            <div>
              <p className="eyebrow">Why us</p>
              <h3 className="display mt-4" style={{ whiteSpace: "pre-line", fontSize: "clamp(1.7rem, 3vw, 2.6rem)" }}>
                {"One team, from first\ncall to last "}
                <span className="italic" style={{ color: "var(--gold)" }}>
                  plate.
                </span>
              </h3>
              <Rule />
              <p className="body-copy">
                Transparent, itemised pricing. A licensed, FSSAI-certified kitchen.
                Trained crews stationed across six districts. Whatever the scale, you
                get one calm point of contact and a team that has done this hundreds
                of times before.
              </p>
              <p className="mt-4 font-sans text-sm font-medium text-emerald">
                Transparent pricing · licensed kitchen · district-wide crews
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
