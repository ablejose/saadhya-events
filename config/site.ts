/**
 * Brand + contact config. Edit here — components read from this file.
 *
 * <REPLACE> markers below are the only values a new client must change before go-live:
 *   - phone / whatsapp  (WhatsApp digits: country code + number, no "+" or spaces)
 *   - Cloudinary asset URLs (heroVideo, heroPoster) once real media is uploaded.
 */

export const CLOUDINARY_CLOUD =
  process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD || "kmbdkpu1";
export const CLOUDINARY_FOLDER = "saadhya-events";

/** Build a Cloudinary delivery URL for an image public id in the SAADHYA folder. */
export const cld = (publicId: string, transform = "f_auto,q_auto") =>
  `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/image/upload/${transform}/${CLOUDINARY_FOLDER}/${publicId}`;

export const site = {
  name: "SAADHYA",
  tagline: "Celebrations, crafted.",
  malayalam: "സാധ്യ",
  city: "Kochi, Kerala",
  serviceAreas: [
    "Kochi",
    "Thrissur",
    "Kozhikode",
    "Malappuram",
    "Kannur",
    "Trivandrum",
  ],
  phone: "+91 90000 00000", // <REPLACE>
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919000000000", // <REPLACE> digits only, country code, no +
  email: "hello@saadhyaevents.in",
  instagram: "https://instagram.com/saadhyaevents",
  address: "MG Road, Kochi, Kerala 682011",
  mapEmbed: "https://www.google.com/maps?q=MG%20Road%2C%20Kochi%2C%20Kerala&output=embed",
  url: "https://saadhyaevents.in",
} as const;

/* ---------- Media ----------
 * Hero video lives on Cloudinary. Upload the real montage and update HERO_VIDEO.
 * Posters / section images below are visible PLACEHOLDERS — swap for real Cloudinary stills.
 */
export const HERO_VIDEO = `https://res.cloudinary.com/${CLOUDINARY_CLOUD}/video/upload/${CLOUDINARY_FOLDER}/hero.mp4`; // <REPLACE>
export const HERO_POSTER =
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=60"; // placeholder
export const CATERING_IMAGE =
  "https://images.unsplash.com/photo-1567337710282-00832b415979?auto=format&fit=crop&w=1200&q=60"; // placeholder
export const ABOUT_IMAGE_STORY =
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=60"; // placeholder
export const ABOUT_IMAGE_WHY =
  "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=60"; // placeholder

/* ---------- WhatsApp helpers ---------- */
export const DEFAULT_WA_MESSAGE =
  "Hi SAADHYA, I'd like to plan an event on [date] for [guests] guests.";

export const waLink = (text: string = DEFAULT_WA_MESSAGE) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const telLink = `tel:${site.phone.replace(/\s+/g, "")}`;
export const mailLink = `mailto:${site.email}`;

/* ---------- Nav ---------- */
export const navLinks = [
  { label: "Services", href: "/#services" },
  { label: "Experiences", href: "/#experiences" },
  { label: "Catering", href: "/#catering" },
  { label: "Process", href: "/#process" },
  { label: "About", href: "/#about" },
] as const;
