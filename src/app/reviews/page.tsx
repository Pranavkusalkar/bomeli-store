import type { Metadata } from "next";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
export const metadata: Metadata = { title: "Customer Reviews | BOMELI", description: "Read customer experiences and feedback about BOMELI skincare." };
export default function ReviewsPage() { return <><section className="bg-forest-900 px-4 py-14 text-center text-ivory-100 sm:py-20"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-champagne-400">Community reflections</p><h1 className="mt-4 font-serif text-4xl sm:text-5xl">The BOMELI experience</h1><p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-ivory-200/70">Discover the stories and feedback shared by our community.</p></section><CustomerReviews /></>; }
