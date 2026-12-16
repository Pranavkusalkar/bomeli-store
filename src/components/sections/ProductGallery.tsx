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

        {/* High-resolution photography from the BOMELI product image collection */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
          {[
            {
              src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%202.png",
              alt: "BOMELI Glass Skin Foaming Face Wash with aloe vera, grapefruit and fresh botanicals",
              title: "Botanical goodness"
            },
            {
              src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%203.png",
              alt: "BOMELI face wash ingredient composition featuring aloe vera, grapefruit and cucumber",
              title: "A closer look at what's inside"
            },
            {
              src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%201.png",
              alt: "BOMELI daily face wash ritual, first step",
              title: "Begin with a fresh face"
            },
            {
              src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%204%20(2).png",
              alt: "BOMELI daily face wash ritual, final rinse and pat dry step",
              title: "Finish with a gentle rinse"
            }
          ].map((visual) => (
            <figure key={visual.src} className="overflow-hidden rounded-2xl border border-sage-200 bg-white shadow-sm">
              <div className="relative aspect-[2.44/1] bg-ivory-100">
                <Image
                  src={visual.src}
                  alt={visual.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-700 hover:scale-[1.025]"
                />
              </div>
              <figcaption className="px-4 py-3 font-serif text-base text-forest-900 sm:px-5">
                {visual.title}
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
