import FeturedCourse from "@/components/FeturedCourse";
import Footer from "@/components/Fouter";
import HeroSction from "@/components/HeroSction";
import Instractor from "@/components/Instractor";
import TasimorlCards from "@/components/TasimorlCards";
import Webinare from "@/components/Webinare";
import WhyChoseUs from "@/components/WhyChoseUs";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen bg-black/96 antialiased bg-grid-white/[0.02]">
      <HeroSction/>
      <FeturedCourse/>
      <WhyChoseUs/>
      <TasimorlCards/>
      <Webinare/>
      <Instractor/>
      <Footer/>
    </main>
  );
}
