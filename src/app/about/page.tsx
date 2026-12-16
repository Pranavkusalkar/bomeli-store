import type { Metadata } from "next";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { ContactSection } from "@/components/sections/ContactSection";
export const metadata: Metadata = { title: "Our Story | BOMELI", description: "Discover the BOMELI approach to thoughtful, everyday skincare rituals." };
export default function AboutPage() {
  return <><section className="bg-forest-900 px-4 py-16 text-center text-ivory-100 sm:py-24"><p className="text-xs font-semibold uppercase tracking-[0.25em] text-champagne-400">The BOMELI story</p><h1 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-6xl">A considered approach to everyday skincare.</h1><p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-ivory-200/75 sm:text-base">We believe skincare can be a simple, thoughtful ritual—grounded in care, clear information and moments that feel good to return to.</p></section><BrandPhilosophy /><section className="bg-ivory-100 px-4 pb-16 text-center"><a href="/shop" className="inline-flex rounded-full bg-forest-800 px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-white transition hover:bg-forest-700">Explore the collection</a></section></>;
}
