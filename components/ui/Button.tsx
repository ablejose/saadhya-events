import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "whatsapp" | "ghost";

const base =
  "inline-flex items-center justify-center gap-2 font-sans text-sm font-medium transition-all duration-300 select-none";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full bg-emerald text-ivory px-7 py-3.5 hover:bg-emerald-2 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-12px_rgba(18,64,47,0.6)]",
  outline:
    "rounded-full border border-gold text-emerald px-7 py-3.5 hover:bg-[var(--gold-soft)] hover:-translate-y-0.5",
  whatsapp:
    "rounded-full bg-[#25D366] text-white px-6 py-3.5 hover:brightness-105 hover:-translate-y-0.5 hover:shadow-lg",
  ghost:
    "text-emerald link-underline px-0 py-1",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type AsLink = CommonProps & {
  href: string;
  external?: boolean;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "className">;

type AsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className"> & {
    href?: undefined;
  };

export function Button(props: AsLink | AsButton) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, variants[variant], className);

  if ("href" in props && props.href) {
    const { href, external, variant: _v, className: _c, children: _ch, ...rest } = props as AsLink;
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          className={classes}
          data-cursor
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} data-cursor {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, ...rest } = props as AsButton;
  return (
    <button className={classes} data-cursor {...rest}>
      {children}
    </button>
  );
}
