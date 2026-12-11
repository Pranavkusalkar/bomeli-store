import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles } from "lucide-react";

export function HowToUseSection() {
  return (
    <section id="how-to-use" className="py-24 bg-forest-900 text-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-400 font-semibold px-3 py-1 bg-forest-800 rounded-full inline-block mb-3 border border-forest-700">
            Daily Ritual Guide
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory-100 tracking-tight">
            How to Use BOMELI Foaming Wash
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-ivory-200/70 text-sm sm:text-base leading-relaxed">
            Follow this simple three-step morning and evening ritual to unlock clean, soft, radiant glass skin.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BOMELI_PRODUCT.howToUse.map((item) => (
            <div
              key={item.step}
              className="bg-forest-800/60 border border-forest-700 rounded-3xl p-8 relative space-y-4 hover:border-champagne-500/40 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-bold text-champagne-400">
                  {item.step}
                </span>
                <Sparkles className="w-4 h-4 text-forest-400" />
              </div>
              <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden mb-4">
                <Image src={`/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%20${Number(item.step)}.png`} alt={`BOMELI face wash ritual step ${item.step}`} fill className="object-cover" />
              </div>
              <h3 className="font-serif text-xl font-bold text-ivory-100">
                {item.title}
              </h3>
              <p className="text-xs sm:text-sm text-ivory-200/75 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xs text-ivory-200/60">
            *Instructions can be customized to mirror updated packaging directions upon subsequent releases.
          </p>
        </div>

      </div>
    </section>
  );
}
