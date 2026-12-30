import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
export const metadata: Metadata = {
  title: "The Chinelo Mbadugha Foundation | Care. Empower. Transform Lives.",
  description:
    "The Chinelo Mbadugha Foundation brings compassionate healthcare, health education, and lasting support directly to vulnerable individuals, families, and underserved communities. Founded by registered nurse Chinelo Mbadugha.",
  keywords: [
    "Chinelo Mbadugha Foundation",
    "Healthcare Non-Profit",
    "Community Nursing Outreach",
    "Health Education",
    "Maternal and Child Wellbeing",
    "Vulnerable Families Support",
    "Compassionate Care",
  ],
  authors: [{ name: "The Chinelo Mbadugha Foundation" }],
  creator: "Chinelo Mbadugha",
  publisher: "The Chinelo Mbadugha Foundation",
  metadataBase: new URL("https://www.thechinelombadughafoundation.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Chinelo Mbadugha Foundation | Care. Empower. Transform Lives.",
    description:
      "Bringing compassionate care, health education and lasting support to individuals, families and communities.",
    url: "https://www.thechinelombadughafoundation.com",
    siteName: "The Chinelo Mbadugha Foundation",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Chinelo Mbadugha Foundation | Care. Empower. Transform Lives.",
    description:
      "Bringing compassionate care, health education and lasting support to individuals, families and communities.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full scroll-smooth antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Manrope:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-full flex flex-col font-sans bg-[#FBFBFE] text-slate-800 selection:bg-[#5258BA] selection:text-white">
       <Header />
        {children}
        <Footer/>
      </body>
    </html>
  );
}
