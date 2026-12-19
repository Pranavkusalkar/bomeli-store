import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Playfair_Display, Plus_Jakarta_Sans, Noto_Serif_Devanagari } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "@/components/analytics/MetaPixel";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const rupee = Noto_Serif_Devanagari({
  subsets: ["devanagari"],
  weight: "400",
  variable: "--font-rupee",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://bomeli.in"),
  title: "BOMELI SKIN & HAIR CARE — Botanical Luxury Skincare",
  description:
    "Discover BOMELI Glass Skin Foaming Face Wash (100ml / ₹449). Enriched with Aloe Vera, Grapefruit, Green Tea, Cucumber, Kojic Acid, and Niacinamide for effortless daily radiance.",
  keywords: [
    "BOMELI",
    "BOMELI Skin & Hair Care",
    "Glass Skin Foaming Face Wash",
    "Botanical Skincare India",
    "Luxury Face Wash ₹449",
    "Aloe Vera Grapefruit Face Wash",
  ],
  openGraph: {
    title: "BOMELI SKIN & HAIR CARE — Glass Skin Foaming Face Wash",
    description:
      "A more thoughtful daily ritual. 100ml botanical micro-foaming face wash enriched with 6 active skin-nourishing extracts.",
    url: "https://bomeli.in",
    siteName: "BOMELI SKIN & HAIR CARE",
    images: [
      {
        url: "/brand/product-bottle.png",
        width: 561,
        height: 701,
        alt: "BOMELI Glass Skin Foaming Face Wash",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#10291B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${playfair.variable} ${jakarta.variable} ${rupee.variable}`}>
      <body className="antialiased selection:bg-champagne-500 selection:text-forest-900">
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
