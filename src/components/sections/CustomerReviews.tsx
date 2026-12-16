"use client";

import { Star, Users } from "lucide-react";

export function CustomerReviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#173A2B] px-5 py-14 sm:px-8 sm:py-16 lg:py-18">
      <div className="mx-auto max-w-5xl text-center">
        <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D7C49A]">
          The BOMELI community
        </p>
        <h2
          className="font-serif text-4xl leading-tight text-[#F7F3E8] sm:text-5xl"
          style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
        >
          A daily ritual, loved by many.
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#D2DCCF] sm:text-base">
          Thank you for making BOMELI part of your skincare journey.
        </p>

        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D7C49A]/35 bg-[#244A38] px-6 py-7">
            <Users className="mb-3 h-5 w-5 text-[#D7C49A]" />
            <p className="text-4xl font-semibold tracking-tight text-[#F7F3E8]">1,500+</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3CF9F]">
              Skincare users
            </p>
          </div>

          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#D7C49A]/35 bg-[#244A38] px-6 py-7">
            <div className="mb-3 flex gap-1 text-[#D7C49A]" aria-label="Five stars">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star key={index} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-4xl font-semibold tracking-tight text-[#F7F3E8]">4.9/5</p>
            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#E3CF9F]">
              Customer rating
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
