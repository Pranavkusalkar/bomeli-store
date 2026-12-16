import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles } from "lucide-react";

export function IngredientsSection() {
  return (
    <section id="ingredients" className="py-16 sm:py-20 bg-[#E8EDF4] text-[#14233D] relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/80 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs uppercase tracking-widest text-[#53647D] font-semibold px-3 py-1 bg-white rounded-full inline-block mb-3 border border-[#D5DFEA]">
            Official Formulation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#14233D] tracking-tight">
            Enriched With 6 Active Botanicals
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-[#53647D] text-sm sm:text-base leading-relaxed">
            True to the bottle label. Each ingredient is intentionally chosen to cleanse gently, promote skin clarity, and nourish every day.
          </p>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {BOMELI_PRODUCT.ingredients.map((ing, idx) => (
            <div
              key={ing.name}
              className="bg-forest-800/60 backdrop-blur-sm border border-[#D5DFEA]/70 rounded-2xl p-6 sm:p-7 hover:border-[#AEBBCD] transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-[#53647D] font-semibold px-2 py-0.5 bg-[#E8EDF4] rounded-md border border-[#D5DFEA]">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-[#53647D] bg-[#E8EDF4] px-2 py-0.5 rounded-full">
                    {ing.highlight}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#14233D] mb-1 group-hover:text-[#243B5E] transition">
                  {ing.name}
                </h3>
                <p className="text-xs text-[#687B95] font-mono mb-3">
                  {ing.botanical}
                </p>

                <p className="text-xs sm:text-sm text-[#53647D] leading-relaxed">
                  {ing.description}
                </p>
              </div>

            </div>
          ))}
        </div>

        <div className="mt-8 sm:mt-10 max-w-4xl mx-auto">
          <Image src="/brand/website/website/bomeli%20face%20wash%20infographics%203.png" alt="BOMELI face wash ingredient infographic" width={1600} height={1200} className="w-full h-auto rounded-2xl" />
        </div>

      </div>
    </section>
  );
}
