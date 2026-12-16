import Image from "next/image";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { FutureExpansionSection } from "@/components/sections/FutureExpansionSection";
import { Star, ArrowRight, ShieldCheck, Truck } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <section id="hero" className="relative isolate overflow-hidden bg-[#E8EDF4] text-[#14233D]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-white/90 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#D5DFEA]/80 blur-3xl" />
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-5 px-5 py-12 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:py-16 lg:px-10">
          <div className="relative z-10 order-2 max-w-2xl md:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#C8D3E1] bg-white/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#53647D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#14233D]" /> Thoughtful skincare, every day
            </p>
            <h1 className="mt-6 max-w-xl font-serif text-[2.7rem] leading-[1.08] tracking-tight text-[#14233D] sm:text-5xl lg:text-[4.25rem]">
              A softer start to your skincare ritual.
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-[#53647D] sm:text-base">
              Meet the BOMELI Glass Skin Foaming Face Wash — a fresh, easy-to-use daily cleanse, enriched with six selected ingredients.
            </p>

            <a href="/reviews" className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#D5DFEA] bg-white/85 px-4 py-2.5 text-xs text-[#14233D] shadow-sm transition hover:border-[#9EACC0]">
              <span className="flex gap-0.5 text-[#B39462]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</span>
              <strong className="font-semibold">4.9/5</strong><span className="text-[#687B95]">Customer rating</span><span className="text-[#14233D]">· Read reviews</span>
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="/products/bomeli-glass-skin-foaming-face-wash" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#14233D] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_30px_rgba(20,35,61,0.20)] transition hover:bg-[#243B5E]">
                Shop face wash <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#ingredients" className="inline-flex items-center justify-center rounded-full border border-[#AEBBCD] bg-white/55 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#14233D] transition hover:bg-white">
                Explore ingredients
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#687B95]">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#53647D]" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-[#53647D]" /> Delivery options at checkout</span>
            </div>
          </div>

          <div className="relative order-1 mx-auto flex h-[270px] w-full max-w-md items-center justify-center md:order-2 md:h-[520px]">
            <div className="absolute inset-5 rounded-full border border-white/80" />
            <div className="absolute inset-12 rounded-full bg-white/80 shadow-[0_25px_90px_rgba(20,35,61,0.08)]" />
            <Image src="/brand/bomeli-real-bottle-clean.png" alt="BOMELI Glass Skin Foaming Face Wash, 100 ml" width={640} height={820} priority className="relative z-10 h-full w-full object-contain drop-shadow-[0_28px_38px_rgba(20,35,61,0.20)]" sizes="(max-width: 768px) 80vw, 42vw" />
            <div className="absolute bottom-1 right-0 z-20 rounded-2xl border border-white bg-white/95 px-5 py-4 text-right shadow-[0_14px_40px_rgba(20,35,61,0.12)] md:bottom-8 md:right-[-8px]">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#687B95]">100 ml · Daily cleanser</p>
              <p className="mt-1 font-serif text-3xl text-[#14233D]">₹449</p>
              <p className="text-[10px] text-[#8795A8]">MRP ₹549</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-[#D5DFEA] bg-white/55">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-5 py-4 text-center text-[9px] font-semibold uppercase tracking-[0.18em] text-[#53647D] sm:grid-cols-3 sm:px-8">
            <span>Thoughtful daily cleansing</span><span>Six selected ingredients</span><span>Made for everyday rituals</span>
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
