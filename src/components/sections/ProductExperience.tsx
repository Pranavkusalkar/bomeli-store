import React from "react";
import Image from "next/image";
import { Droplet, Sparkles, Wind, Flower2 } from "lucide-react";

export function ProductExperience() {
  const experiences = [
    {
      icon: <Wind className="w-5 h-5 text-champagne-600" />,
      title: "Effortless Micro-Foam Pump",
      desc: "Instant cloud-like lather at a single gentle press. No rubbing or vigorous agitation required.",
    },
    {
      icon: <Droplet className="w-5 h-5 text-champagne-600" />,
      title: "Hydration Preserved",
      desc: "Purifies surface dirt, excess oils, and urban impurities while keeping the skin barrier calm and hydrated.",
    },
    {
      icon: <Flower2 className="w-5 h-5 text-champagne-600" />,
      title: "Subtle Botanical Freshness",
      desc: "Delicate notes inspired by crisp grapefruit and soothing aloe vera leave you revitalised.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-champagne-600" />,
      title: "Luminous Glass Skin Finish",
      desc: "Prepares skin smoothly to absorb serums and moisturizers, revealing clean, natural glow.",
    },
  ];

  return (
    <section id="experience" className="py-24 bg-sage-100/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Visual presentation */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-white p-8 border border-sage-200">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-ivory-100">
                <Image
                  src="/brand/product-bottle.png"
                  alt="BOMELI Bottle Experience"
                  fill
                  className="object-contain p-4"
                />
              </div>

              {/* Botanical badge overlay */}
              <div className="mt-4 p-4 rounded-xl bg-ivory-50 border border-sage-200 text-center">
                <h4 className="font-serif text-forest-900 font-semibold text-sm">
                  Precision Ergonomic Foaming Cap
                </h4>
                <p className="text-xs text-forest-600/80 mt-1">
                  Engineered with an ultra-fine mesh valve that aerates the botanical cleanser into a velvety foam.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Experience Points */}
          <div className="lg:col-span-7 order-1 lg:order-2 space-y-8">
            <div className="space-y-3">
              <span className="text-xs uppercase tracking-widest text-forest-700 font-semibold px-3 py-1 bg-sage-200 rounded-full inline-block">
                The Sensory Journey
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900">
                A More Thoughtful Daily Ritual
              </h2>
              <p className="text-forest-700 text-sm sm:text-base leading-relaxed">
                Cleansing is not just a chore—it is the foundational step of your skincare journey. BOMELI transforms everyday washing into a restorative spa-like experience.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              {experiences.map((exp) => (
                <div
                  key={exp.title}
                  className="p-5 bg-white/80 rounded-2xl border border-sage-200 shadow-sm space-y-2 hover:shadow-md transition"
                >
                  <div className="w-10 h-10 rounded-xl bg-sage-100 flex items-center justify-center">
                    {exp.icon}
                  </div>
                  <h3 className="font-serif text-base font-semibold text-forest-900">
                    {exp.title}
                  </h3>
                  <p className="text-xs text-forest-600/85 leading-relaxed">
                    {exp.desc}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick ritual reminder */}
            <div className="p-4 rounded-2xl bg-forest-800 text-ivory-100 flex items-center justify-between gap-4">
              <div>
                <p className="text-xs font-serif font-bold text-champagne-400">Suitable For All Skin Types</p>
                <p className="text-[11px] text-ivory-200/80">pH balanced formula designed for both women & men</p>
              </div>
              <a
                href="/shop#product-details"
                className="px-4 py-2 bg-champagne-500 hover:bg-champagne-600 text-forest-900 text-xs font-semibold rounded-lg uppercase tracking-wider transition whitespace-nowrap"
              >
                Order — ₹449
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
