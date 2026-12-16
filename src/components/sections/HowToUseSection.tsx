import React from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles } from "lucide-react";

export function HowToUseSection() {
  return (
    <section id="how-to-use" className="relative bg-[#F8F5ED] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#DCE5CC] bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#315B3B]"><Sparkles className="h-3.5 w-3.5" /> Daily ritual guide</span>
          <h2 className="font-sans text-3xl font-extrabold uppercase tracking-tight text-[#153D28] sm:text-4xl lg:text-5xl">A simple daily ritual</h2>
          <div className="mx-auto mb-4 mt-4 h-0.5 w-16 bg-[#8EA96A]" />
          <p className="text-sm leading-relaxed text-[#5E705F] sm:text-base">Three simple steps to make cleansing part of your morning and evening routine.</p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 sm:gap-6">
          {BOMELI_PRODUCT.howToUse.map((item) => (
            <article key={item.step} className="relative space-y-3 overflow-hidden rounded-3xl border border-[#DCE5CC] bg-white p-6 shadow-[0_12px_34px_rgba(35,71,43,0.05)] transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(35,71,43,0.10)] sm:p-7">
              <div className="flex items-center justify-between">
                <span className="font-serif text-3xl font-semibold text-[#527451]">{item.step}</span>
                <Sparkles className="h-4 w-4 text-[#9AB477]" />
              </div>
              <div className="relative mb-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#E9F0D8]">
                <Image src={`/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20REGIMEN%20CAROUSEL%20${Number(item.step)}.png`} alt={`BOMELI face wash ritual step ${item.step}`} fill className="object-cover" />
              </div>
              <h3 className="font-serif text-xl font-semibold text-[#153D28]">{item.title}</h3>
              <p className="text-xs leading-relaxed text-[#5E705F] sm:text-sm">{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
