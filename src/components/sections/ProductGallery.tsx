import React from "react";
import Image from "next/image";
import { Instagram, ArrowUpRight } from "lucide-react";

export function ProductGallery() {
  return (
    <section className="py-20 bg-ivory-50 border-t border-b border-sage-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block mb-3">
              Visual Aesthetics
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest-900">
              The BOMELI Botanical Aesthetic
            </h2>
          </div>
          <a
            href="https://www.instagram.com/Bomeli_Skincare/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-forest-800 hover:text-champagne-700 transition"
          >
            <Instagram className="w-4 h-4 text-forest-700" />
            <span>@Bomeli_Skincare on Instagram</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Card 1: Official Product Still */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-md border border-sage-200 group">
            <Image
              src="/brand/product-bottle.png"
              alt="BOMELI Glass Skin Foaming Face Wash Studio Shot"
              fill
              className="object-contain p-6 transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-5">
              <span className="text-xs text-ivory-100 font-serif">Original Bottle & Foamer Pump</span>
            </div>
          </div>

          {/* Card 2: Botanical Ingredients Art */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br from-forest-800 to-forest-900 shadow-md border border-forest-700 p-6 flex flex-col justify-between text-ivory-100">
            <span className="text-[10px] font-mono uppercase tracking-widest text-champagne-400">Botanical Palette</span>
            <div>
              <h4 className="font-serif text-xl font-bold mb-2">Aloe & Grapefruit</h4>
              <p className="text-xs text-ivory-200/70 leading-relaxed">
                Cooling cucumber slices, vibrant pink grapefruit, and soothing aloe leaves printed on each bottle.
              </p>
            </div>
            <div className="flex gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10291B] border border-champagne-500/50" />
              <span className="w-3 h-3 rounded-full bg-[#24442E]" />
              <span className="w-3 h-3 rounded-full bg-[#D7C49A]" />
              <span className="w-3 h-3 rounded-full bg-[#DCE5D3]" />
            </div>
          </div>

          {/* Card 3: Real Packaging Crop Detail */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-white shadow-md border border-sage-200 group">
            <Image
              src="/brand/product-bottle.png"
              alt="BOMELI Detail Packaging"
              fill
              className="object-contain p-2 scale-125 transition duration-500 group-hover:scale-135"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-900/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition duration-300 flex items-end p-5">
              <span className="text-xs text-ivory-100 font-serif">Enriched with 6 Active Botanical Extracts</span>
            </div>
          </div>

          {/* Card 4: Ritual Inspiration */}
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-b from-sage-100 to-ivory-100 shadow-md border border-sage-200 p-6 flex flex-col justify-between text-forest-900">
            <span className="text-[10px] font-mono uppercase tracking-widest text-forest-600">Daily Ritual</span>
            <div>
              <h4 className="font-serif text-xl font-bold mb-2">Morning & Night</h4>
              <p className="text-xs text-forest-700/80 leading-relaxed">
                Crafted for effortless skin renewal twice daily. 100 ml gives approximately 60–80 cleansing rituals.
              </p>
            </div>
            <a
              href="/shop#product-details"
              className="text-xs uppercase tracking-wider font-semibold text-forest-800 hover:text-champagne-700 flex items-center gap-1"
            >
              Discover the Face Wash <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
