import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/ui/FloatingWhatsApp";
import SmoothScroll from "@/components/animations/SmoothScroll";
import { SITE_CONFIG } from "@/lib/constants";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Mishkat International | Saudi-Based Hajj & Umrah DMC",
    template: "%s | Mishkat International",
  },
  description:
    "Mishkat International is a premier Saudi-based Destination Management Company (DMC) established in 2011 in Makkah, providing B2B Hajj and Umrah ground handling for travel agencies worldwide.",
  keywords: [
    "Hajj DMC Saudi Arabia",
    "Umrah DMC Makkah",
    "B2B Umrah Ground Handling",
    "Mishkat International",
    "Basma al Mustaqbal Transport",
    "NOMO Travel Solutions",
    "Makkah Hotel Inventory B2B",
    "Madinah Markaziyah Hotels",
    "Saudi Destination Management Company",
  ],
  authors: [{ name: "Mishkat International" }],
  creator: "Mishkat International",
  publisher: "Mishkat International",
  metadataBase: new URL("https://www.mishkatint.com"),
  openGraph: {
    title: "Mishkat International | Your Ground Partner in the Two Holy Cities",
    description:
      "Exclusive B2B Hajj and Umrah Destination Management Company headquartered in Makkah al-Mukarramah, Kingdom of Saudi Arabia. Est. 2011.",
    url: "https://www.mishkatint.com",
    siteName: "Mishkat International",
    images: [
      {
        url: "/images/mishkat-arch-emblem.png",
        width: 800,
        height: 800,
        alt: "Mishkat International Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/images/mishkat-arch-emblem.png",
    shortcut: "/images/mishkat-arch-emblem.png",
    apple: "/images/mishkat-arch-emblem.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="bg-cream text-navy selection:bg-gold selection:text-navy-950 font-sans min-h-screen flex flex-col justify-between">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
          <FloatingWhatsApp />
        </SmoothScroll>
      </body>
    </html>
  );
}

