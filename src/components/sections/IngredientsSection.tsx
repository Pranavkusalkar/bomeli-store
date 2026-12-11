import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles, ShieldCheck } from "lucide-react";

export function IngredientsSection() {
  return (
    <section id="ingredients" className="py-24 bg-forest-900 text-ivory-100 relative overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-forest-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-400 font-semibold px-3 py-1 bg-forest-800 rounded-full inline-block mb-3 border border-forest-700">
            Official Formulation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory-100 tracking-tight">
            Enriched With 6 Active Botanicals
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-ivory-200/70 text-sm sm:text-base leading-relaxed">
            True to the bottle label. Each ingredient is intentionally chosen to cleanse gently, promote skin clarity, and nourish every day.
          </p>
        </div>

        {/* Ingredients Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BOMELI_PRODUCT.ingredients.map((ing, idx) => (
            <div
              key={ing.name}
              className="bg-forest-800/60 backdrop-blur-sm border border-forest-700/70 rounded-2xl p-6 sm:p-7 hover:border-champagne-500/50 transition duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-mono text-champagne-400 font-semibold px-2 py-0.5 bg-forest-900/80 rounded-md border border-forest-700">
                    0{idx + 1}
                  </span>
                  <span className="text-[10px] uppercase tracking-wider text-forest-300 bg-forest-700/50 px-2 py-0.5 rounded-full">
                    {ing.highlight}
                  </span>
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-ivory-100 mb-1 group-hover:text-champagne-300 transition">
                  {ing.name}
                </h3>
                <p className="text-xs text-champagne-500/80 font-mono mb-3">
                  {ing.botanical}
                </p>

                <p className="text-xs sm:text-sm text-ivory-200/70 leading-relaxed">
                  {ing.description}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-forest-700/50 flex items-center gap-2 text-[11px] text-ivory-200/50">
                <Sparkles className="w-3.5 h-3.5 text-champagne-400 flex-shrink-0" />
                <span>Printed directly on BOMELI packaging</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
          <Image src="/brand/website/website/bomeli%20face%20wash%20infographics%203.png" alt="BOMELI face wash ingredient infographic" width={1600} height={1200} className="w-full h-auto rounded-2xl" />
        </div>

        {/* Clean Beauty Note */}
        <div className="mt-14 max-w-xl mx-auto bg-forest-800/80 border border-forest-700 rounded-2xl p-4 text-center flex items-center justify-center gap-3 text-xs text-ivory-200/80">
          <ShieldCheck className="w-4 h-4 text-champagne-400 flex-shrink-0" />
          <span>Formulated without harsh parabens or heavy sulfates. Gentle for daily morning and evening use.</span>
        </div>

      </div>
    </section>
  );
}
