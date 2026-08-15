import { cn } from "@/lib/utils";

/**
 * Infinite CSS marquee. The items are duplicated so the -50% translate loops seamlessly.
 * Animation is disabled under prefers-reduced-motion (see globals.css).
 */
export function Marquee({
  items,
  className,
}: {
  items: string[];
  className?: string;
}) {
  const row = (
    <ul className="flex shrink-0 items-center gap-10 pr-10" aria-hidden>
      {items.map((item, i) => (
        <li key={i} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-sans text-sm tracking-wide text-cream/80">{item}</span>
          <span className="text-gold">◆</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className={cn("group flex w-full overflow-hidden", className)}>
      <div className="flex animate-marquee">
        {row}
        {row}
      </div>
    </div>
  );
}
