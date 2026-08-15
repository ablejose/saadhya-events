import Hero from "@/sections/Hero";
import TrustBar from "@/sections/TrustBar";
import Services from "@/sections/Services";
import Experiences from "@/sections/Experiences";
import Catering from "@/sections/Catering";
import Process from "@/sections/Process";
import Stats from "@/sections/Stats";
import Testimonials from "@/sections/Testimonials";
import About from "@/sections/About";
import Faq from "@/sections/Faq";
import Enquiry from "@/sections/Enquiry";
import Footer from "@/sections/Footer";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustBar />
      <Services />
      <Experiences />
      <Catering />
      <Process />
      <Stats />
      <Testimonials />
      <About />
      <Faq />
      <Enquiry />
      <Footer />
    </main>
  );
}
