"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Reveal from "@/components/Reveal";
import { testimonials } from "@/config/testimonials";

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);

  const scrollTo = useCallback((i: number) => emblaApi?.scrollTo(i), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi || paused) return;
    const id = setInterval(() => emblaApi.scrollNext(), 5000);
    return () => clearInterval(id);
  }, [emblaApi, paused]);

  return (
    <section aria-labelledby="testimonials-heading" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <p className="eyebrow">Kind words</p>
          <h2 id="testimonials-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Trusted for the big days
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div
            className="relative mt-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {testimonials.map((t) => (
                  <div key={t.name} className="min-w-0 flex-[0_0_100%] px-2 md:flex-[0_0_70%]">
                    <figure className="mx-auto max-w-2xl rounded-brand border border-sand bg-ivory p-8 text-center md:p-12">
                      <Quote className="mx-auto text-gold" size={40} />
                      <blockquote className="mt-5 font-display text-xl leading-relaxed text-emerald md:text-2xl">
                        “{t.quote}”
                      </blockquote>
                      <figcaption className="mt-6">
                        <span className="block font-sans text-sm font-semibold text-ink">{t.name}</span>
                        <span className="block font-sans text-sm text-muted">{t.role}</span>
                      </figcaption>
                    </figure>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                aria-label="Previous testimonial"
                onClick={() => emblaApi?.scrollPrev()}
                className="grid h-10 w-10 place-items-center rounded-full border border-sand text-emerald hover:border-gold"
              >
                <ChevronLeft size={18} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to testimonial ${i + 1}`}
                    onClick={() => scrollTo(i)}
                    className="h-2 w-2 rounded-full transition-colors"
                    style={{ background: selected === i ? "var(--gold)" : "var(--sand)" }}
                  />
                ))}
              </div>
              <button
                aria-label="Next testimonial"
                onClick={() => emblaApi?.scrollNext()}
                className="grid h-10 w-10 place-items-center rounded-full border border-sand text-emerald hover:border-gold"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
