import type { Metadata } from "next";
import About from "@/sections/About";
import Stats from "@/sections/Stats";
import Testimonials from "@/sections/Testimonials";
import Footer from "@/sections/Footer";

export const metadata: Metadata = {
  title: "About",
  description:
    "SAADHYA is a Kerala event house with 14 years of experience, an in-house licensed kitchen and end-to-end teams for weddings, corporate and cultural celebrations.",
};

export default function AboutPage() {
  return (
    <main>
      <div className="pt-24 md:pt-28" />
      <About />
      <Stats />
      <Testimonials />
      <Footer />
    </main>
  );
}
