"use client";

import React from "react";
import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { PendulumHero } from "@/components/pendulum/PendulumHero";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { FutureExpansionSection } from "@/components/sections/FutureExpansionSection";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  const heroQuestions = [
    { text: "Ready for a Fresh Start?", link: "#product" },
    { text: "Discover Your Daily Ritual.", link: "#product" },
    { text: "A Better Cleansing Experience.", link: "#product" },
  ];

  return (
    <StorefrontLayout>
      <div id="hero" className="relative">
        <PendulumHero
          questions={heroQuestions}
          answer="WE GOT YOU."
          answerLink="#product"
          speed={1.0}
          tileScale={1.0}
          letters="B"
          logo="/brand/bomeli-tile-logo.png"
          wipe={false}
          font="var(--font-anton)"
          tracking="0.01em"
          colors={{ bg: "#10291B", ink: "#D7C49A", paper: "#FFFFFF", tile: "#D7C49A", bg2: "#10291B" }}
        >
          <div className="flex flex-col items-center gap-3">
            <span className="text-center text-xs font-semibold uppercase tracking-widest text-champagne-500">BOMELI Glass Skin Foaming Face Wash · 100 ml · ₹449</span>
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:gap-4">
              <a href="#product" className="flex items-center gap-2 rounded-full bg-champagne-500 px-8 py-3.5 text-xs font-bold uppercase tracking-widest text-forest-900 shadow-xl transition hover:bg-champagne-400"><Sparkles className="h-3.5 w-3.5" /><span>Discover the face wash</span></a>
              <a href="/shop" className="rounded-full border border-champagne-500/50 px-7 py-3.5 text-xs font-medium uppercase tracking-widest text-ivory-100 transition hover:bg-forest-800">Explore the collection</a>
            </div>
          </div>
        </PendulumHero>
      </div>
      <ProductShowcase />
      <IngredientsSection />
      <HowToUseSection />
      <BrandPhilosophy />
      {/* Existing testimonial and rating experience intentionally retained. */}
      <CustomerReviews />
      <FutureExpansionSection />
    </StorefrontLayout>
  );
}
