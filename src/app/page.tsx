import React from "react";
import Image from "next/image";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { FutureExpansionSection } from "@/components/sections/FutureExpansionSection";
import { Star, ArrowRight, ShieldCheck, Truck } from "lucide-react";

export default function HomePage() {
  const heroQuestions = [
    { text: "Ready for a Fresh Start?", link: "#product" },
    { text: "Discover Your Daily Ritual.", link: "#product" },
    { text: "A Better Cleansing Experience.", link: "#product" },
  ];

  return (
    <>
      <section id="hero" className="relative overflow-hidden bg-forest-900 text-ivory-100">
        <div className="pointer-events-none absolute -right-28 top-0 h-[34rem] w-[34rem] rounded-full bg-forest-700/60 blur-3xl" />
        <div className="mx-auto grid min-h-[570px] max-w-7xl items-center gap-3 px-4 py-9 sm:px-6 md:grid-cols-[1.05fr_0.95fr] md:gap-10 md:py-12 lg:px-8">
          <div className="relative z-10 order-2 max-w-2xl md:order-1">
            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-champagne-400 sm:text-xs">Thoughtful skincare, every day</p>
            <h1 className="mt-4 max-w-xl font-serif text-[2.55rem] leading-[1.08] tracking-tight text-ivory-100 sm:text-5xl lg:text-6xl">Make your daily cleanse a little more beautiful.</h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-ivory-200/75 sm:text-base">Meet the BOMELI Glass Skin Foaming Face Wash — a gentle-feeling daily cleanser enriched with six selected ingredients.</p>
            <a href="/reviews" className="mt-5 inline-flex items-center gap-2 rounded-full border border-champagne-500/30 bg-forest-800/80 px-3.5 py-2 text-xs font-medium text-ivory-100 transition hover:border-champagne-400">
              <span className="flex gap-0.5 text-champagne-400">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3 w-3 fill-current" />)}</span>
              <strong className="text-champagne-300">4.9/5</strong><span className="text-ivory-200/70">Customer rating · Read reviews</span>
            </a>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="/products/bomeli-glass-skin-foaming-face-wash" className="inline-flex items-center justify-center gap-2 rounded-full bg-champagne-500 px-7 py-3.5 text-xs font-bold uppercase tracking-widest text-forest-900 shadow-xl transition hover:bg-champagne-400">Shop face wash <ArrowRight className="h-4 w-4" /></a>
              <a href="#ingredients" className="inline-flex items-center justify-center rounded-full border border-champagne-500/50 px-6 py-3.5 text-xs font-semibold uppercase tracking-widest text-ivory-100 transition hover:bg-forest-800">Explore ingredients</a>
            </div>
            <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-wider text-ivory-200/65">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-champagne-400" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-champagne-400" /> Delivery options at checkout</span>
            </div>
          </div>
          <div className="relative order-1 mx-auto flex h-[220px] w-full max-w-md items-center justify-center md:order-2 md:h-[500px]">
            <div className="absolute inset-8 rounded-full bg-champagne-400/10 blur-3xl" />
            <Image src="/brand/bomeli-real-bottle-clean.png" alt="BOMELI Glass Skin Foaming Face Wash, 100 ml" width={640} height={820} priority className="relative z-10 h-full w-full object-contain drop-shadow-[0_28px_45px_rgba(0,0,0,0.32)]" sizes="(max-width: 768px) 80vw, 42vw" />
            <div className="absolute bottom-2 right-2 z-20 rounded-2xl border border-champagne-400/30 bg-forest-800/90 px-4 py-3 text-right shadow-xl md:bottom-8 md:right-0">
              <p className="text-[9px] uppercase tracking-[0.2em] text-champagne-300">100 ml</p>
              <p className="mt-1 font-serif text-2xl text-ivory-100">₹449</p>
              <p className="text-[10px] text-ivory-200/60">MRP ₹549</p>
            </div>
          </div>
        </div>
      </section>
      <ProductShowcase />
      <IngredientsSection />
      <HowToUseSection />
      <BrandPhilosophy />
      {/* Existing testimonial and rating experience intentionally retained. */}
      <CustomerReviews />
      <FutureExpansionSection />
    </>
  );
}
