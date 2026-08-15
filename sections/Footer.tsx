import Link from "next/link";
import { Instagram } from "lucide-react";
import { site, navLinks } from "@/config/site";

const companyLinks = [
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy", href: "/#" },
  { label: "Terms", href: "/#" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-emerald text-ivory">
      <div className="mx-auto max-w-shell px-6 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-2xl">{site.name}</span>
              <span className="text-gold">·</span>
              <span className="mal text-sm text-ivory/70">{site.malayalam}</span>
            </div>
            <p className="mt-3 font-sans text-sm text-ivory/70">{site.tagline}</p>
            <p className="body-copy mt-4 max-w-xs text-ivory/60">
              Premium event management &amp; catering across Kerala — weddings,
              corporate, cultural and private celebrations.
            </p>
          </div>

          {/* Services */}
          <div>
            <p className="eyebrow text-gold">Services</p>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline font-sans text-sm text-ivory/80 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company + Legal */}
          <div>
            <p className="eyebrow text-gold">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="link-underline font-sans text-sm text-ivory/80 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="eyebrow mt-6 text-gold">Legal</p>
            <ul className="mt-4 space-y-2.5">
              {legalLinks.map((l, i) => (
                <li key={i}>
                  <Link href={l.href} className="link-underline font-sans text-sm text-ivory/80 hover:text-ivory">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + map */}
          <div>
            <p className="eyebrow text-gold">Get in touch</p>
            <ul className="mt-4 space-y-2 font-sans text-sm text-ivory/80">
              <li>
                <a href={`tel:${site.phone.replace(/\s+/g, "")}`} className="link-underline">{site.phone}</a>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className="link-underline">{site.email}</a>
              </li>
              <li className="text-ivory/60">{site.address}</li>
              <li>
                <a
                  href={site.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex items-center gap-2 link-underline"
                >
                  <Instagram size={16} /> @saadhyaevents
                </a>
              </li>
            </ul>
            <div className="mt-4 overflow-hidden rounded-brand border border-ivory/15">
              <iframe
                title="SAADHYA location map"
                src={site.mapEmbed}
                width="100%"
                height="140"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block" }}
              />
            </div>
          </div>
        </div>

        <div className="mt-14 h-px w-full" style={{ background: "rgba(199,162,84,0.35)" }} />

        <div className="mt-6 flex flex-col items-center justify-between gap-2 text-center font-sans text-xs text-ivory/60 md:flex-row md:text-left">
          <p>© {year} SAADHYA Events &amp; Catering · Kerala</p>
          <p>Crafted with care.</p>
        </div>
      </div>
    </footer>
  );
}
