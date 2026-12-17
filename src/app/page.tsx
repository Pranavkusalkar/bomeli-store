"use client";

import React, { Suspense } from "react";
import Image from "next/image";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { PaymentResultModal } from "@/components/checkout/PaymentResultModal";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { FutureExpansionSection } from "@/components/sections/FutureExpansionSection";
import { WhatsAppFAB } from "@/components/ui/WhatsAppFAB";

export default function HomePage() {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-ivory-100 selection:bg-champagne-500 selection:text-forest-900">
        <Navbar />

        {/* Full-width BOMELI campaign artwork — use the complete supplied image, not a bottle cutout. */}
        <section
          id="hero"
          aria-label="BOMELI Glass Skin Foaming Face Wash campaign"
          className="relative w-full overflow-hidden bg-forest-900"
        >
          <Image
            src="/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%202.png"
            alt="BOMELI Glass Skin Foaming Face Wash with aloe vera, grapefruit, cucumber and botanical ingredients"
            width={1950}
            height={750}
            priority
            sizes="100vw"
            className="block h-auto w-full"
          />
        </section>

        <ProductShowcase />
        <IngredientsSection />
        <HowToUseSection />
        <BrandPhilosophy />
        <CustomerReviews />
        <FutureExpansionSection />
        <Footer />
        <CartDrawer />
        <Suspense fallback={null}>
          <PaymentResultModal />
        </Suspense>
        <WhatsAppFAB />
      </div>
    </CartProvider>
  );
}
