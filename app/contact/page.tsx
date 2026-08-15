import type { Metadata } from "next";
import Enquiry from "@/sections/Enquiry";
import Footer from "@/sections/Footer";

export const metadata: Metadata = {
  title: "Contact & Enquiry",
  description:
    "Plan your celebration with SAADHYA. Enquire via WhatsApp or the form — weddings, corporate, cultural events and Sadhya catering across Kerala.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="pt-24 md:pt-28" />
      <Enquiry />
      <Footer />
    </main>
  );
}
