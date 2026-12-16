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
      <section id="hero" className="relative isolate overflow-hidden bg-[#F8F5ED] text-[#153D28]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-[34rem] w-[34rem] rounded-full bg-[#E9F0D8] blur-3xl" />
        <div className="pointer-events-none absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#E2EACF]/70 blur-3xl" />
        <div className="relative mx-auto grid min-h-[620px] max-w-7xl items-center gap-6 px-5 py-12 sm:px-8 md:grid-cols-[1.05fr_0.95fr] md:gap-12 md:py-16 lg:px-10">
          <div className="relative z-10 order-2 max-w-2xl md:order-1">
            <p className="inline-flex items-center gap-2 rounded-full border border-[#DCE5CC] bg-white/80 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.24em] text-[#315B3B]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#6F914B]" /> BOMELI Skin & Hair Care
            </p>
            <h1 className="mt-6 max-w-xl font-sans text-[2.7rem] font-extrabold uppercase leading-[1.04] tracking-[-0.035em] text-[#153D28] sm:text-5xl lg:text-[4.2rem]">
              A fresh start for your skin.
            </h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-[#5E705F] sm:text-base">
              Meet your new everyday cleansing ritual. A refreshing foaming face wash enriched with six selected ingredients.
            </p>

            <a href="/reviews" className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#DCE5CC] bg-white/90 px-4 py-2.5 text-xs text-[#153D28] shadow-sm transition hover:border-[#9FB57B]">
              <span className="flex gap-0.5 text-[#B39462]">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</span>
              <strong className="font-semibold">4.9/5</strong><span className="text-[#6E806D]">Customer rating</span><span className="text-[#153D28]">· Read reviews</span>
            </a>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href="/products/bomeli-glass-skin-foaming-face-wash" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#153D28] px-7 py-4 text-[10px] font-bold uppercase tracking-[0.18em] text-white shadow-[0_12px_30px_rgba(21,61,40,0.18)] transition hover:bg-[#1D4A30]">
                Shop face wash <ArrowRight className="h-4 w-4" />
              </a>
              <a href="#ingredients" className="inline-flex items-center justify-center rounded-full border border-[#AFC194] bg-white/60 px-6 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#153D28] transition hover:bg-white">
                Explore ingredients
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E806D]">
              <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-[#527451]" /> Secure checkout</span>
              <span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-[#527451]" /> Delivery options at checkout</span>
            </div>
          </div>

          <div className="relative order-1 mx-auto flex h-[290px] w-full max-w-md items-center justify-center md:order-2 md:h-[520px]">
            <div className="absolute inset-5 rounded-full border border-white/80" />
            <div className="absolute inset-12 rounded-full bg-[#E2EACF] shadow-[0_25px_90px_rgba(21,61,40,0.08)]" />
            <div className="absolute right-5 top-12 h-6 w-6 rounded-full bg-[#E98563]/80 blur-[1px]" />
            <Image src="/brand/bomeli-real-bottle-clean.png" alt="BOMELI Glass Skin Foaming Face Wash, 100 ml" width={640} height={820} priority className="relative z-10 h-full w-full object-contain drop-shadow-[0_28px_38px_rgba(21,61,40,0.16)]" sizes="(max-width: 768px) 80vw, 42vw" />
            <div className="absolute bottom-1 right-0 z-20 rounded-2xl border border-white bg-[#FCFAF5]/95 px-5 py-4 text-right shadow-[0_14px_40px_rgba(21,61,40,0.12)] md:bottom-8 md:right-[-8px]">
              <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-[#6E806D]">100 ml · Daily cleanser</p>
              <p className="mt-1 font-serif text-3xl text-[#153D28]">₹449</p>
              <p className="text-[10px] text-[#87917F]">MRP ₹549</p>
            </div>
          </div>
        </div>
        <div className="relative border-t border-[#E2EACF] bg-white/55">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 px-5 py-4 text-center text-[9px] font-semibold uppercase tracking-[0.18em] text-[#527451] sm:grid-cols-3 sm:px-8">
            <span>Refreshing foaming cleanse</span><span>Six selected ingredients</span><span>Made for everyday rituals</span>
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
