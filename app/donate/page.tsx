import type { Metadata } from "next";
import DonateSection from "@/components/donate/DonateSection";

export const metadata: Metadata = {
  title: "Donate | The Chinelo Mbadugha Foundation",
  description:
    "Support The Chinelo Mbadugha Foundation with a secure online donation to fund community health outreaches, maternal care, and family relief.",
};

export default function DonatePage() {
  return (
    <main className="min-h-screen bg-[#FBFBFE] flex flex-col">
      <DonateSection />
    </main>
  );
}
