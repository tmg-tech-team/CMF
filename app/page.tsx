
import { Hero } from "@/components/landing/Hero";
import About from "@/components/landing/about";

import Focus from "@/components/landing/Focus";
import ImpactGallery from "@/components/landing/impactGallery";
import GetInvolved from "@/components/landing/GetInvolved";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#FBFBFE] flex flex-col">
     
      <Hero />
      <About />
      
      <Focus />
      <ImpactGallery />
      <GetInvolved />
     
    </main>
  );
}
