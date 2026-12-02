import React from "react";
import Image from "next/image";
import { FUTURE_CATEGORIES } from "@/data/products";
import { Sparkles, ArrowRight, Lock } from "lucide-react";

export function FutureExpansionSection() {
  return (
    <section className="py-24 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block mb-3">
            Scalable Product Architecture
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            The Expanding BOMELI Range
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-600/80 text-sm sm:text-base leading-relaxed">
            While our flagship Glass Skin Foaming Face Wash is currently the single available confirmed product, BOMELI is expanding into full luxury skincare and haircare routines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {FUTURE_CATEGORIES.map((cat) => {
            const isAvailable = cat.status === "active";
            return (
              <div
                key={cat.id}
                className={`rounded-2xl p-6 border flex flex-col justify-between transition-all duration-300 ${
                  isAvailable
                    ? "bg-white border-champagne-500 shadow-lg ring-1 ring-champagne-500/30"
                    : "bg-ivory-50/70 border-sage-200/70 opacity-80"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                        isAvailable
                          ? "bg-forest-800 text-ivory-100"
                          : "bg-sage-200 text-forest-700"
                      }`}
                    >
                      {cat.count}
                    </span>
                    {!isAvailable && <Lock className="w-3.5 h-3.5 text-forest-400" />}
                    {isAvailable && <Sparkles className="w-3.5 h-3.5 text-champagne-600" />}
                  </div>

                  <h3 className="font-serif text-lg font-bold text-forest-900 mb-2">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-forest-600/80 leading-relaxed mb-6">
                    {cat.description}
                  </p>
                </div>

                {isAvailable ? (
                  <a
                    href="#product"
                    className="w-full py-2 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-lg text-xs font-semibold uppercase tracking-wider text-center flex items-center justify-center gap-1.5 transition"
                  >
                    <span>View Product</span>
                    <ArrowRight className="w-3 h-3 text-champagne-400" />
                  </a>
                ) : (
                  <span className="w-full py-2 bg-sage-200/50 text-forest-600/70 rounded-lg text-xs font-semibold uppercase tracking-wider text-center block">
                    Coming Soon
                  </span>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
