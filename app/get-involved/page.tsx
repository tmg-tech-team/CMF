import type { Metadata } from "next";
import GetInvolvedSection from "@/components/get-involved/GetInvolvedSection";

export const metadata: Metadata = {
  title: "Get Involved | The Chinelo Mbadugha Foundation",
  description:
    "Give, pledge support, or volunteer as a clinical or community helper with The Chinelo Mbadugha Foundation.",
};

export default function GetInvolvedPage() {
  return (
    <main className="min-h-screen bg-[#FBFBFE] flex flex-col">
      
      <GetInvolvedSection />
     
    </main>
  );
}
