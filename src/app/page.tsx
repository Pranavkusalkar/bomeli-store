"use client";

import React, { Suspense } from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { PaymentResultModal } from "@/components/checkout/PaymentResultModal";
import { PendulumHero } from "@/components/pendulum/PendulumHero";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { FutureExpansionSection } from "@/components/sections/FutureExpansionSection";
import { WhatsAppFAB } from "@/components/ui/WhatsAppFAB";
import { FestiveOfferPopup } from "@/components/ui/FestiveOfferPopup";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  const heroQuestions = [
    { text: "Ready for a Fresh Start?", link: "#product-details" },
    { text: "Discover Your Daily Ritual.", link: "#product-details" },
    { text: "A Better Cleansing Experience.", link: "#product-details" },
  ];

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-ivory-100 selection:bg-champagne-500 selection:text-forest-900">
        
        {/* First-visit Christmas & New Year offer popup */}
        <FestiveOfferPopup />

        {/* Navigation Bar */}
        <Navbar />

        {/* Signature 3D Swinging Tile Pendulum Hero — Exact Pendulum Engine with BOMELI Luxury Botanical Palette */}
        <div id="hero" className="relative">
          <PendulumHero
            questions={heroQuestions}
            answer="WE GOT YOU."
            answerLink="#product-details"
            speed={1.0}
            tileScale={1.0}
            letters="B"
            logo="/brand/bomeli-tile-logo.png"
            wipe={false}
            font="var(--font-anton)"
            tracking="0.01em"
            colors={{
              bg: "#10291B",       // Deep Forest green
              ink: "#D7C49A",      // Luminous Champagne Gold for the question text (crystal clear contrast on green!)
              paper: "#FFFFFF",    // Pure White for the answer text (bold & radiant)
              tile: "#D7C49A",     // Champagne gold luxury beveled tile
              bg2: "#10291B",
            }}
          >
            {/* Hero Footer Controls overlay */}
            <div className="flex flex-col items-center gap-3">
              <span className="text-xs uppercase tracking-widest text-champagne-500 font-semibold font-sans">
                BOMELI Glass Skin Foaming Face Wash · 100 ml · ₹449
              </span>
              
              <div className="flex items-center gap-4">
                <a
                  href="#product-details"
                  className="px-8 py-3.5 rounded-full bg-champagne-500 hover:bg-champagne-400 text-forest-900 font-bold text-xs uppercase tracking-widest transition duration-300 shadow-xl flex items-center gap-2"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Discover The Face Wash</span>
                </a>

                <a
                  href="#ingredients"
                  className="px-7 py-3.5 rounded-full border border-champagne-500/50 hover:bg-forest-800 text-ivory-100 font-medium text-xs uppercase tracking-widest transition duration-300"
                >
                  Explore Ingredients
                </a>
              </div>
            </div>
          </PendulumHero>
        </div>

        {/* Section C: Featured Product & Official Formulation Showcase (₹449) */}
        <ProductShowcase />

        {/* Section D: 6 Active Botanical Extracts */}
        <IngredientsSection />

        {/* Section E: How to Use — 3-Step Morning & Night Cleansing Ritual */}
        <HowToUseSection />

        {/* Section F: BOMELI Brand Philosophy & Values */}
        <BrandPhilosophy />

        {/* Customer Reviews — rotating design preview with clearly labelled sample content */}
        <CustomerReviews />

        {/* Section G: Expanding Range (Future-Ready Scalable Architecture) */}
        <FutureExpansionSection />

        {/* Footer */}
        <Footer />

        {/* Interactive Cart Drawer */}
        <CartDrawer />

        {/* PayU Payment Return Confirmation / Failure Modal */}
        <Suspense fallback={null}>
          <PaymentResultModal />
        </Suspense>

        {/* WhatsApp Floating Action Button */}
        <WhatsAppFAB />

      </div>
    </CartProvider>
  );
}
