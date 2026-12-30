import type { Metadata } from "next";
import ContactSection from "@/components/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | The Chinelo Mbadugha Foundation",
  description:
    "Get in touch with The Chinelo Mbadugha Foundation for general enquiries, outreach requests, support, or to join our mailing list.",
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#FBFBFE] flex flex-col">
      
      <ContactSection />
      
    </main>
  );
}
