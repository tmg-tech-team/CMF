import type { Metadata } from "next";
import GetInvolved from "@/components/landing/GetInvolved";
import AboutHero from "@/components/about/AboutHero";
import AboutFounder from "@/components/about/AboutFounder";
import AboutValues from "@/components/about/AboutValues";

export const metadata: Metadata = {
  title: "About Us | The Chinelo Mbadugha Foundation",
  description:
    "Learn about The Chinelo Mbadugha Foundation and registered nurse Chinelo Mbadugha (RN, RPHN, BNSc) — bringing compassionate care, health awareness, and support to underserved communities.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen  bg-white flex flex-col">
     
      <AboutHero />
      <div className=" ">

      <AboutFounder />
      <AboutValues />
      <GetInvolved/>
      </div>
    
    </main>
  );
}
