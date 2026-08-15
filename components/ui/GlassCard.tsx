import { cn } from "@/lib/utils";

/**
 * Lightweight glass card for the light theme — crisp, appetising surfaces
 * (no heavy SVG turbulence filter). Hover raises the border to gold.
 */
export function GlassCard({
  children,
  className,
  hover = true,
}: {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}) {
  return (
    <div
      className={cn(
        "rounded-brand border border-sand bg-[rgba(251,248,240,0.7)] p-6 shadow-[0_10px_30px_-20px_rgba(20,21,15,0.35)] backdrop-blur-[10px] transition-all duration-300",
        hover &&
          "hover:-translate-y-1 hover:border-gold hover:shadow-[0_20px_44px_-24px_rgba(18,64,47,0.45)]",
        className
      )}
    >
      {children}
    </div>
  );
}
