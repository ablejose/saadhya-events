import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Check } from "lucide-react";
import { services, getService } from "@/config/services";
import { packages } from "@/config/packages";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/Reveal";
import Footer from "@/sections/Footer";
import { waLink } from "@/config/site";

type Params = { params: { slug: string } };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.id }));
}

export function generateMetadata({ params }: Params): Metadata {
  const s = getService(params.slug);
  if (!s) return { title: "Service not found" };
  return {
    title: `${s.title} in Kerala`,
    description: s.blurb,
  };
}

export default function ServicePage({ params }: Params) {
  const service = getService(params.slug);
  if (!service) notFound();

  return (
    <main>
      {/* Header band */}
      <section className="bg-emerald px-6 pb-16 pt-32 text-ivory md:pt-40">
        <div className="mx-auto max-w-shell">
          <Link href="/#services" className="link-underline inline-flex items-center gap-1.5 font-sans text-sm text-ivory/70">
            <ArrowLeft size={15} /> All services
          </Link>
          <h1 className="display-xl mt-6 text-ivory" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            {service.title}
            {service.malayalam && <span className="mal ml-3 text-2xl text-gold">{service.malayalam}</span>}
          </h1>
          <p className="body-copy mt-4 max-w-2xl text-ivory/80">{service.blurb}</p>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-shell px-6">
          <Reveal>
            <p className="eyebrow">What’s included</p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {service.bullets.map((b) => (
                <div key={b} className="flex items-start gap-3 rounded-brand border border-sand bg-cream p-4">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[var(--gold-soft)] text-gold">
                    <Check size={14} />
                  </span>
                  <span className="font-sans text-sm text-charcoal">{b}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Packages cross-sell */}
          <Reveal delay={0.1}>
            <div className="mt-16">
              <p className="eyebrow">Popular packages</p>
              <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
                {packages.map((p) => (
                  <div
                    key={p.id}
                    className={`rounded-brand border p-6 ${p.highlight ? "border-gold bg-cream" : "border-sand bg-cream"}`}
                  >
                    {p.highlight && <span className="eyebrow text-terracotta">Most chosen</span>}
                    <h3 className="mt-1 font-display text-2xl text-emerald">{p.name}</h3>
                    <p className="mt-1 font-sans text-lg text-gold">{p.from}</p>
                    <p className="body-copy mt-2">{p.for}</p>
                    <ul className="mt-4 space-y-2">
                      {p.includes.map((inc) => (
                        <li key={inc} className="flex items-start gap-2 font-sans text-sm text-charcoal">
                          <span className="mt-1 text-gold">◆</span>
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* CTA */}
          <div className="mt-16 flex flex-col items-center gap-4 rounded-brand bg-emerald px-6 py-12 text-center">
            <h2 className="display text-ivory" style={{ fontSize: "clamp(1.6rem, 3vw, 2.4rem)" }}>
              Ready to plan your {service.title.toLowerCase()}?
            </h2>
            <div className="flex flex-wrap justify-center gap-3">
              <Button href="/#enquiry" variant="primary" className="bg-gold text-ink hover:bg-gold">
                Plan your event
              </Button>
              <Button href={waLink()} variant="whatsapp" external>
                Chat on WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
