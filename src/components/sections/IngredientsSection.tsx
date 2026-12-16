import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles } from "lucide-react";

export function IngredientsSection() {
  return (
    <section id="ingredients" className="relative overflow-hidden bg-[#E9F0D8] py-16 sm:py-20">
      <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-white/60 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-96 w-96 rounded-full bg-[#C6D89D]/50 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#C8D6AC] bg-white/80 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#315B3B]"><Sparkles className="h-3.5 w-3.5" /> Official formulation</span>
          <h2 className="font-sans text-3xl font-extrabold uppercase tracking-tight text-[#153D28] sm:text-4xl lg:text-5xl">Enriched with 6 selected ingredients</h2>
          <div className="mx-auto mb-4 mt-4 h-0.5 w-16 bg-[#8EA96A]" />
          <p className="text-sm leading-relaxed text-[#5E705F] sm:text-base">A closer look at the ingredients featured on the BOMELI Glass Skin Foaming Face Wash label.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 sm:gap-5">
          {BOMELI_PRODUCT.ingredients.map((ing, idx) => (
            <article key={ing.name} className="group flex flex-col justify-between rounded-2xl border border-[#D7E1C6] bg-[#FCFAF5] p-6 shadow-[0_10px_28px_rgba(35,71,43,0.045)] transition duration-300 hover:-translate-y-1 hover:border-[#AFC48D] hover:shadow-[0_16px_36px_rgba(35,71,43,0.09)] sm:p-7">
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-md bg-[#E9F0D8] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#315B3B]">0{idx + 1}</span>
                  <span className="rounded-full bg-[#F0F4E7] px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wider text-[#607A50]">{ing.highlight}</span>
                </div>
                <h3 className="mb-1 font-serif text-xl text-[#153D28] sm:text-2xl">{ing.name}</h3>
                <p className="mb-3 font-mono text-[11px] text-[#82936C]">{ing.botanical}</p>
                <p className="text-xs leading-relaxed text-[#5E705F] sm:text-sm">{ing.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-4xl sm:mt-10">
          <Image src="/brand/website/website/bomeli%20face%20wash%20infographics%203.png" alt="BOMELI face wash ingredient infographic" width={1600} height={1200} className="h-auto w-full rounded-2xl border border-white/70 shadow-sm" />
        </div>
      </div>
    </section>
  );
}
