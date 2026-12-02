import React from "react";
import Image from "next/image";
import { Sparkles, HeartHandshake, Compass } from "lucide-react";

export function BrandPhilosophy() {
  return (
    <section id="brand-philosophy" className="py-24 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block">
            Our Story & Values
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            Beauty Begins With Your Daily Ritual
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-700 text-sm sm:text-base leading-relaxed">
            At BOMELI SKIN & HAIR CARE, we believe radiant skin isn&apos;t achieved through complicated routines, but through quiet, intentional moments of care every morning and evening.
          </p>
        </div>

        {/* 3 Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-3xl border border-sage-200 shadow-sm space-y-4 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center text-forest-800">
              <Sparkles className="w-6 h-6 text-champagne-600" />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest-900">
              Botanical Integrity
            </h3>
            <p className="text-xs sm:text-sm text-forest-600/80 leading-relaxed">
              Every formula begins with nature&apos;s purest botanical extracts—Aloe, Grapefruit, Green Tea, and Cucumber—selected to replenish rather than strip.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-sage-200 shadow-sm space-y-4 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center text-forest-800">
              <Compass className="w-6 h-6 text-champagne-600" />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest-900">
              Honest Formulation
            </h3>
            <p className="text-xs sm:text-sm text-forest-600/80 leading-relaxed">
              We stand by transparent labelling. What you read on our bottle is exactly what nurtures your skin, with no inflated claims or undisclosed additives.
            </p>
          </div>

          <div className="bg-white p-8 rounded-3xl border border-sage-200 shadow-sm space-y-4 text-center flex flex-col items-center">
            <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center text-forest-800">
              <HeartHandshake className="w-6 h-6 text-champagne-600" />
            </div>
            <h3 className="font-serif text-xl font-bold text-forest-900">
              Everyday Luxury
            </h3>
            <p className="text-xs sm:text-sm text-forest-600/80 leading-relaxed">
              World-class skincare shouldn&apos;t be an occasional indulgence. At ₹349, we bring premium luxury within reach of every bathroom counter across India.
            </p>
          </div>

        </div>

        {/* Temporary Copy Note Placeholder */}
        <div className="mt-12 text-center">
          <p className="text-[11px] text-forest-600/60 italic">
            *Brand introductory copy is editable and will be updated as BOMELI releases its complete founder narrative.
          </p>
        </div>

      </div>
    </section>
  );
}
