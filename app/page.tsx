import Image from "next/image";
import Navbar  from "./components/navbar/Navbar";
import HeroSection from "./components/heroSection/HeroSection";
import StatStatsSection from "./components/Statistics/statistics";
import Visit from "./components/visits/visit";
import About from "./components/about/about";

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
