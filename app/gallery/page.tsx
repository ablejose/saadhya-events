import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import Experiences from "@/sections/Experiences";
import Footer from "@/sections/Footer";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A gallery of SAADHYA weddings, corporate galas, temple festivals and Sadhya catering across Kerala.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className="bg-emerald px-6 pb-10 pt-32 text-ivory md:pt-40">
        <div className="mx-auto max-w-shell">
          <Link href="/" className="link-underline inline-flex items-center gap-1.5 font-sans text-sm text-ivory/70">
            <ArrowLeft size={15} /> Home
          </Link>
          <h1 className="display-xl mt-6 text-ivory" style={{ fontSize: "clamp(2.2rem, 5vw, 4rem)" }}>
            The gallery
          </h1>
          <p className="body-copy mt-4 max-w-2xl text-ivory/80">
            Real celebrations we have designed, staged and served across Kerala.
          </p>
        </div>
      </section>

      <Experiences />
      <Footer />
    </main>
  );
}
