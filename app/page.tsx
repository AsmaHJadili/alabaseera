import Image from "next/image";
import HeroSection from "./heroSection/page";
import About from "./about/page";
import Statistics from "./statistics/page";
import Footer from "./footer/page";

export default function Home() {
  return (
    <div dir="rtl" className="min-h-screen bg-[#FDFBF7]">
      <HeroSection />
      <About />
      <Statistics />
      <Footer />
    </div>
  );
}
