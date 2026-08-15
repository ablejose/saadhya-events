export type GalleryCategory = "weddings" | "corporate" | "cultural" | "catering";

export interface GalleryItem {
  src: string;
  cat: GalleryCategory;
  alt: string;
  wide?: boolean; // wide = landscape tile in the masonry
}

/**
 * PLACEHOLDER IMAGERY.
 * These Unsplash URLs are stand-ins so the gallery renders out of the box.
 * Replace each `src` with a real Cloudinary asset, e.g.
 *   cld("gallery/wedding-mandapam-1")  // from config/site.ts
 * Keep a mix of tall and wide tiles for the masonry layout.
 */
const u = (id: string, w = 900, h = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=60`;

export const gallery: GalleryItem[] = [
  { src: u("1519741497674-611481863552"), cat: "weddings", alt: "Mandapam under warm string lights" },
  { src: u("1511285560929-80b456fea0bc", 1400, 900), cat: "weddings", alt: "Wedding reception hall dressed in florals", wide: true },
  { src: u("1465495976277-4387d4b0b4c6"), cat: "weddings", alt: "Bridal florals and gold detailing" },
  { src: u("1478146896981-b80fe463b330", 1400, 900), cat: "weddings", alt: "Ceremony stage with layered lighting", wide: true },
  { src: u("1540575467063-178a50c2df87", 1400, 900), cat: "corporate", alt: "Corporate gala main stage and AV", wide: true },
  { src: u("1505373877841-8d25f7d46678"), cat: "corporate", alt: "Conference audience at an annual day" },
  { src: u("1511578314322-379afb476865"), cat: "corporate", alt: "Award night stage with brand lighting" },
  { src: u("1604608672516-f1b9b1d37076"), cat: "cultural", alt: "Temple festival lit with traditional lamps" },
  { src: u("1533101585792-27f81a383eb1", 1400, 900), cat: "cultural", alt: "Nilavilakku lamps at a cultural evening", wide: true },
  { src: u("1583225214464-9296029427aa"), cat: "cultural", alt: "Onam floral arrangement and pookalam" },
  { src: u("1567337710282-00832b415979"), cat: "catering", alt: "Traditional Kerala Sadhya served on banana leaf" },
  { src: u("1555244162-803834f70033", 1400, 900), cat: "catering", alt: "Multi-cuisine live counter spread", wide: true },
  { src: u("1504674900247-0877df9cc836"), cat: "catering", alt: "Chef plating at a live grill counter" },
  { src: u("1414235077428-338989a2e8c0", 1400, 900), cat: "catering", alt: "Guests served at a banquet dinner", wide: true },
  { src: u("1519225421980-715cb0215aed"), cat: "weddings", alt: "Evening backwater venue with festoon lights" },
  { src: u("1530103862676-de8c9debad1d"), cat: "corporate", alt: "Hospitality desk welcoming guests" },
];

export const galleryCategories: { id: "all" | GalleryCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "weddings", label: "Weddings" },
  { id: "corporate", label: "Corporate" },
  { id: "cultural", label: "Cultural" },
  { id: "catering", label: "Catering" },
];
