"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { HERO_VIDEO, HERO_POSTER } from "@/config/site";

// Hero timing constants (see build doc §8)
const HERO_SCALE_TO = 1.08;
const HERO_DRIFT_Y = 60;

export default function Hero() {
  const mediaRef = useRef<HTMLDivElement>(null);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setReduce(r);
    if (r) return;

    let ctx: any;
    (async () => {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);
      ctx = gsap.context(() => {
        gsap.to(mediaRef.current, {
          scale: HERO_SCALE_TO,
          y: HERO_DRIFT_Y,
          ease: "none",
          scrollTrigger: {
            trigger: "#hero",
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    })();
    return () => ctx?.revert();
  }, []);

  return (
    <section id="hero" className="relative h-[100svh] w-full overflow-hidden bg-ink">
      {/* Media */}
      <div
        ref={mediaRef}
        className="absolute inset-0"
        style={{
          willChange: "transform",
          transform: "translateZ(0)",
          backfaceVisibility: "hidden",
        }}
      >
        {reduce ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={HERO_POSTER}
            alt="A Kerala celebration at dusk"
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            className="h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
            crossOrigin="anonymous"
            poster={HERO_POSTER}
          >
            <source src={HERO_VIDEO} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Overlay: centered radial + bottom linear (no side bars) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, rgba(20,21,15,0.15) 0%, rgba(20,21,15,0.55) 60%, rgba(20,21,15,0.78) 100%), linear-gradient(to top, rgba(20,21,15,0.85) 0%, rgba(20,21,15,0) 45%)",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto flex h-full max-w-shell flex-col items-center justify-center px-6 text-center">
        <p className="eyebrow">കേരളം · Events &amp; Catering</p>
        <p className="mal mt-3 text-base text-ivory/80">ഓരോ ആഘോഷവും ഒരു കഥ.</p>

        <h1 className="display-xl mt-5 text-ivory" style={{ fontSize: "clamp(2.6rem, 6vw, 5.5rem)" }}>
          Every celebration,
          <br />
          <span className="italic" style={{ color: "var(--gold)" }}>
            staged like a story.
          </span>
        </h1>

        <p className="body-copy mx-auto mt-6 max-w-xl text-ivory/85">
          Weddings, corporate galas, temple festivals and Sadhya catering —
          planned, designed and served across Kerala.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/#enquiry" variant="primary">
            Plan your event
          </Button>
          <Button href="/#experiences" variant="outline" className="border-ivory/60 text-ivory hover:bg-ivory/10">
            See our work
          </Button>
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2">
        <span
          className="block h-10 w-px origin-bottom"
          style={{ background: "var(--gold)", animation: "scroll-hint 2.2s ease-in-out infinite" }}
        />
        <span className="eyebrow text-ivory/60">Scroll</span>
      </div>
    </section>
  );
}
