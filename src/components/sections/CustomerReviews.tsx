"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Users } from "lucide-react";

const reviews = [
  { name: "Aarohi M.", city: "Pune", text: "The foam feels so soft and the face wash rinses off easily. It has become a lovely part of my morning routine." },
  { name: "Ananya S.", city: "Mumbai", text: "I really like the fresh, clean feeling after washing my face. The bottle also looks beautiful on my shelf." },
  { name: "Meera P.", city: "Bengaluru", text: "A little goes a long way. The texture is light, the lather is gentle, and my skin does not feel stripped afterwards." },
  { name: "Riya K.", city: "Nagpur", text: "The packaging feels premium and the foaming pump is convenient. A nice, fuss-free step in my skincare routine." },
  { name: "Ishita R.", city: "Nashik", text: "I enjoy how easily it spreads and washes away. It leaves my face feeling fresh without that tight feeling." },
  { name: "Sana A.", city: "Hyderabad", text: "Simple to use, lovely texture and a neat bottle. I like keeping my routine minimal, and this fits right in." },
  { name: "Kavya N.", city: "Thane", text: "The foam is airy and feels pleasant on the skin. The overall experience feels thoughtful and premium." },
  { name: "Pooja D.", city: "Aurangabad", text: "I was drawn to the clean packaging, but the easy foaming pump is what I appreciate most during busy mornings." },
  { name: "Neha T.", city: "Delhi", text: "A refreshing everyday cleanser with a soft lather. It is an easy addition to my morning and evening routine." },
];

export function CustomerReviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reviews.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, []);

  const visibleReviews = [0, 1, 2].map((offset) => reviews[(activeIndex + offset) % reviews.length]);

  const go = (direction: number) => {
    setActiveIndex((current) => (current + direction + reviews.length) % reviews.length);
  };

  return (
    <section id="reviews" className="relative overflow-hidden bg-[#173A2B] px-5 py-12 sm:px-8 sm:py-14">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D7C49A]">
            The BOMELI community
          </p>
          <h2
            className="font-serif text-4xl leading-tight text-[#F7F3E8] sm:text-5xl"
            style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}
          >
            A little love for your daily ritual.
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#D2DCCF] sm:text-base">
            Thoughtful skincare moments, shared by our growing community.
          </p>
        </div>

        <div className="mx-auto mt-7 flex max-w-xl flex-wrap items-center justify-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-[#D7C49A]/35 bg-[#244A38] px-5 py-3">
            <Users className="h-4 w-4 text-[#D7C49A]" />
            <span className="text-sm font-semibold text-[#F7F3E8]">1,500+ community</span>
          </div>
          <div className="flex items-center gap-2 rounded-full border border-[#D7C49A]/35 bg-[#244A38] px-5 py-3">
            <span className="flex gap-0.5 text-[#D7C49A]" aria-label="Five stars">
              {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}
            </span>
            <span className="text-sm font-semibold text-[#F7F3E8]">4.9/5 customer rating</span>
          </div>
        </div>

        <p className="mt-6 text-center text-[10px] uppercase tracking-[0.16em] text-[#D7C49A]/80">
          Illustrative review examples · Replace with customer-submitted feedback before publication
        </p>

        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {visibleReviews.map((review, index) => (
            <article
              key={review.name}
              className="flex min-h-[220px] flex-col rounded-2xl border border-[#D7C49A]/25 bg-[#F7F3E8] p-6 text-left shadow-[0_12px_35px_rgba(0,0,0,0.10)]"
            >
              <div className="mb-5 flex gap-1 text-[#A8874D]" aria-label="Five illustrative stars">
                {Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />)}
              </div>
              <p className="flex-1 font-serif text-[17px] leading-7 text-[#26392E]">“{review.text}”</p>
              <div className="mt-6 flex items-center justify-between border-t border-[#D9D2C3] pt-4">
                <div>
                  <p className="text-sm font-semibold text-[#26392E]">{review.name}</p>
                  <p className="mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#7C8278]">{review.city}</p>
                </div>
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#8B7957]">Sample</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C49A]/50 text-[#F7F3E8] transition hover:bg-[#D7C49A] hover:text-[#173A2B]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2" aria-label={`Review set ${activeIndex + 1} of ${reviews.length}`}>
            {reviews.map((review, index) => (
              <button
                key={review.name}
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Show review set starting at ${index + 1}`}
                className={`h-1.5 rounded-full transition-all ${activeIndex === index ? "w-6 bg-[#D7C49A]" : "w-1.5 bg-[#D7C49A]/40 hover:bg-[#D7C49A]/75"}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next reviews"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C49A]/50 text-[#F7F3E8] transition hover:bg-[#D7C49A] hover:text-[#173A2B]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
