import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Brands from "@/components/sections/Brands";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowItWorks";
import Marquee from "@/components/sections/Marquee";
import Services from "@/components/sections/Services";
import Testimonials from "@/components/sections/Testimonials";
import "./globals.css";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Brands />
        <About />
        <Services />
        <Marquee />
        <HowItWorks />
        <Testimonials />
      </main>
    </>
  );
}
