import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles } from "lucide-react";

export function HowToUseSection() {
  return (
    <section id="how-to-use" className="pt-8 pb-14 sm:pt-10 sm:pb-16 bg-forest-900 text-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-9">
          <span className="text-xs uppercase tracking-widest text-champagne-400 font-semibold px-3 py-1 bg-forest-800 rounded-full inline-block mb-3 border border-forest-700">
            Daily Ritual Guide
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory-100 tracking-tight">
            How to Use BOMELI Foaming Wash
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-ivory-200/70 text-sm sm:text-base leading-relaxed">
            Use as the cleansing step in your routine. Follow the directions on the product label, and avoid direct contact with the eyes.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 sm:gap-5">
          {BOMELI_PRODUCT.howToUse.map((item) => (
            <div
              key={item.step}
              className="bomeli-step-card bg-forest-800/60 border border-forest-700 rounded-3xl p-5 sm:p-6 relative space-y-3 hover:border-champagne-500/40 transition"
            >
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-bold text-champagne-400">
                  {item.step}
                </span>
                <Sparkles className="w-4 h-4 text-forest-400" />
              </div>
              <div className="relative w-full aspect-[2.44/1] rounded-2xl overflow-hidden mb-4">
                <Image
                  src={item.step === "01"
                    ? "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%201.png"
                    : `/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%20${Number(item.step)}%20(2).png`}
                  alt={`BOMELI face wash ritual step ${item.step}`}
                  fill
                  sizes="(max-width: 768px) 90vw, 33vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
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

      </div>
    </section>
  );
}
