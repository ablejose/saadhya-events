"use client";

import { useMemo, useState } from "react";
import Reveal from "@/components/Reveal";
import { Img } from "@/components/ui/Img";
import Lightbox from "@/components/Lightbox";
import { gallery, galleryCategories, type GalleryCategory } from "@/config/gallery";
import { cn } from "@/lib/utils";

export default function Experiences() {
  const [filter, setFilter] = useState<"all" | GalleryCategory>("all");
  const [active, setActive] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "all" ? gallery : gallery.filter((g) => g.cat === filter)),
    [filter]
  );

  return (
    <section id="experiences" aria-labelledby="experiences-heading" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-shell px-6">
        <Reveal>
          <p className="eyebrow">Our work</p>
          <h2 id="experiences-heading" className="display mt-4" style={{ fontSize: "clamp(1.9rem, 3.4vw, 3.2rem)" }}>
            Signature experiences
          </h2>
        </Reveal>

        {/* Category chips */}
        <Reveal delay={0.1}>
          <div className="mt-8 flex flex-wrap gap-2.5">
            {galleryCategories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-sans text-sm transition-colors",
                  filter === c.id
                    ? "border-emerald bg-emerald text-ivory"
                    : "border-sand bg-ivory text-charcoal hover:border-gold"
                )}
              >
                {c.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Masonry */}
        <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3 [&>*]:mb-4">
          {items.map((item, i) => {
            const idx = gallery.indexOf(item);
            return (
              <button
                key={`${item.src}-${i}`}
                onClick={() => setActive(idx)}
                className="group relative block w-full overflow-hidden rounded-brand"
                aria-label={`Open image: ${item.alt}`}
                style={{ aspectRatio: item.wide ? "16 / 10" : "3 / 4" }}
              >
                <Img
                  src={item.src}
                  alt={item.alt}
                  fallbackSeed={item.src}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.06]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                <span className="pointer-events-none absolute inset-x-0 bottom-0 p-4 text-left font-sans text-sm text-ivory opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  {item.alt}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <Lightbox items={gallery} index={active} onClose={() => setActive(null)} onNav={setActive} />
    </section>
  );
}
