import { cn } from "@/lib/utils";

export function Tag({
  children,
  className,
  active = false,
}: {
  children: React.ReactNode;
  className?: string;
  active?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-4 py-2 font-sans text-sm transition-colors duration-300",
        active
          ? "border-emerald bg-emerald text-ivory"
          : "border-sand bg-cream text-charcoal",
        className
      )}
    >
      {children}
    </span>
  );
}
