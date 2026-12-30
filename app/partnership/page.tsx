import type { Metadata } from "next";
import PartnershipSection from "@/components/partnership/PartnershipSection";

export const metadata: Metadata = {
  title: "Partnership | The Chinelo Mbadugha Foundation",
  description:
    "Partner with The Chinelo Mbadugha Foundation to sponsor community health outreaches, donate medical supplies, or collaborate on clinical referrals.",
};

export default function PartnershipPage() {
  return (
    <main className="min-h-screen bg-[#FBFBFE] flex flex-col">
      
      <PartnershipSection />
      
    </main>
  );
}
