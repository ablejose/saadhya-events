import type { Metadata } from "next";
import { Fraunces, Manrope, Noto_Serif_Malayalam } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import SmoothScroll from "@/components/SmoothScroll";
import Header from "@/components/Header";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppFab from "@/components/WhatsAppFab";

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
});
const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});
const notoMalayalam = Noto_Serif_Malayalam({
  subsets: ["malayalam"],
  weight: ["400", "600", "700"],
  display: "swap",
  variable: "--font-noto-malayalam",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "SAADHYA — Event Management & Catering in Kerala",
    template: "%s · SAADHYA",
  },
  description:
    "SAADHYA plans weddings, corporate galas, temple festivals and private events across Kerala — with authentic Sadhya and multi-cuisine catering. Wedding planner Kerala, event management Kochi, Sadhya catering.",
  keywords: [
    "wedding planner Kerala",
    "event management Kochi",
    "Sadhya catering",
    "corporate events Kerala",
    "temple festival management",
    "Onam Sadhya catering",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: "SAADHYA Events & Catering",
    title: "SAADHYA — Event Management & Catering in Kerala",
    description:
      "Celebrations, crafted. Weddings, corporate galas, temple festivals and Sadhya catering across Kerala.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "SAADHYA Events & Catering" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAADHYA — Event Management & Catering in Kerala",
    description:
      "Celebrations, crafted. Weddings, corporate galas, temple festivals and Sadhya catering across Kerala.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: site.url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "Caterer"],
  name: "SAADHYA Events & Catering",
  image: `${site.url}/og.jpg`,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  priceRange: "₹₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "MG Road",
    addressLocality: "Kochi",
    addressRegion: "Kerala",
    postalCode: "682011",
    addressCountry: "IN",
  },
  areaServed: site.serviceAreas.map((a) => ({ "@type": "City", name: a })),
  sameAs: [site.instagram],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} ${notoMalayalam.variable}`}
    >
      <head>
        <link rel="preconnect" href="https://res.cloudinary.com" crossOrigin="" />
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SmoothScroll>
          <CustomCursor />
          <Header />
          {children}
          <WhatsAppFab />
        </SmoothScroll>
      </body>
    </html>
  );
}
