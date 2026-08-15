"use client";

import { useEffect, useRef } from "react";
import Reveal from "@/components/Reveal";
import { process } from "@/config/process";

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = lineRef.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      node.style.transform = "scaleX(1)";
      return;
    }

    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.fromTo(
          node,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: "#process", start: "top 70%", end: "bottom 70%", scrub: true },
          }
        );
      });
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="process" aria-labelledby="process-heading" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <p className="eyebrow">How we work</p>
          <h2 id="process-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Four steps, zero stress
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* Connector line (desktop) */}
          <div className="absolute left-0 right-0 top-6 hidden h-px md:block">
            <div
              ref={lineRef}
              className="h-full w-full origin-left"
              style={{ background: "var(--gold)" }}
            />
          </div>

          <ol className="grid grid-cols-1 gap-10 md:grid-cols-4 md:gap-6">
            {process.map((p, i) => (
              <Reveal key={p.step} delay={i * 0.1} as="li">
                <div className="relative">
                  <div className="mb-5 grid h-12 w-12 place-items-center rounded-full border border-gold bg-ivory font-display text-lg text-emerald">
                    {p.step}
                  </div>
                  <h3 className="font-display text-xl text-emerald">{p.title}</h3>
                  <p className="body-copy mt-2">{p.desc}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
