import type { Metadata, Viewport } from "next";
import { Anton, Archivo, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import "./globals.css";

const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-anton", display: "swap" });
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://bomeli.in"),
  title: { default: "BOMELI | Thoughtful Skincare Rituals", template: "%s | BOMELI" },
  description: "Discover BOMELI skincare and thoughtful everyday rituals, starting with the Glass Skin Foaming Face Wash.",
  keywords: ["BOMELI", "BOMELI skincare", "Glass Skin Foaming Face Wash", "skincare India"],
  openGraph: {
    title: "BOMELI | Thoughtful Skincare Rituals",
    description: "Explore thoughtful skincare rituals from BOMELI.",
    url: "https://bomeli.in",
    siteName: "BOMELI",
    images: [{ url: "/brand/product-bottle.png", width: 561, height: 701, alt: "BOMELI Glass Skin Foaming Face Wash" }],
    locale: "en_IN",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#10291B", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${anton.variable} ${archivo.variable} ${playfair.variable} ${jakarta.variable}`}>
      <body className="antialiased selection:bg-champagne-500 selection:text-forest-900">
        <StorefrontLayout>{children}</StorefrontLayout>
      </body>
    </html>
  );
}
