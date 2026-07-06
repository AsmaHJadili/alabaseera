import Image from "next/image";
import Navbar  from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatStatsSection from "./components/statistics";
import Visit from "./components/visit";
import About from "./components/about";

export default function Home() {
  return (
   
    <main dir="rtl" className="min-h-screen bg-[#FDFBF7]">
      <Navbar />
      <HeroSection/>
      <Visit/>
      <About/>
      <StatStatsSection/>

      
      
      
    </main>
   
  );
}
