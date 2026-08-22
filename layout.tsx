import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { CONFIG } from "@/lib/config";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import StickyOrderBar from "@/components/StickyOrderBar";
import { EditModeProvider } from "@/components/EditModeProvider";
import JsonLd from "@/components/JsonLd";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(CONFIG.siteUrl),
  title: {
    default: "Cakespath — Weekend Tiramisu & Tres Leches in Davangere",
    template: "%s — Cakespath",
  },
  description:
    "Small-batch Tiramisu and milk-soaked Tres Leches, freshly prepared every weekend in Davangere, Karnataka. Order on WhatsApp.",
  openGraph: {
    title: "Cakespath — Weekend Desserts in Davangere",
    description:
      "Small-batch Tiramisu and milk-soaked Tres Leches, freshly prepared every weekend in Davangere.",
    url: CONFIG.siteUrl,
    siteName: "Cakespath",
    locale: "en_IN",
    type: "website",
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${fraunces.variable} ${inter.variable} font-sans bg-cream text-coffee`}>
        <JsonLd />
        <EditModeProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <StickyOrderBar />
        </EditModeProvider>
      </body>
    </html>
  );
}
