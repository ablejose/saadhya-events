"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import Reveal from "@/components/Reveal";
import { faq } from "@/config/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-cream py-24 md:py-32">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-6">
        <Reveal>
          <p className="eyebrow">Good to know</p>
          <h2 id="faq-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Frequently asked
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 divide-y divide-sand border-y border-sand">
            {faq.map((f, i) => {
              const isOpen = open === i;
              return (
                <div key={f.q}>
                  <button
                    className="flex w-full items-center justify-between gap-4 py-5 text-left"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                  >
                    <span className="font-display text-lg text-emerald">{f.q}</span>
                    <span className="shrink-0 text-gold">{isOpen ? <Minus size={20} /> : <Plus size={20} />}</span>
                  </button>
                  <div
                    className="grid transition-all duration-300"
                    style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="body-copy pb-5">{f.a}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
