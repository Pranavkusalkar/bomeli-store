"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";

const sampleReviews = [
  { name: "Aanya S.", city: "Pune", text: "The foam feels gentle and leaves my skin feeling fresh after every wash.", tag: "Sample review" },
  { name: "Riya M.", city: "Mumbai", text: "I love how easily it fits into my morning skincare routine. The finish feels clean, not tight.", tag: "Sample review" },
  { name: "Meera K.", city: "Bengaluru", text: "A lovely everyday cleanser. The texture is light and a little goes a long way.", tag: "Sample review" },
  { name: "Ananya P.", city: "Nagpur", text: "The bottle looks beautiful on my shelf and the face wash feels comfortable to use.", tag: "Sample review" },
  { name: "Sana R.", city: "Nashik", text: "A soft foaming texture and a refreshing cleanse. It has become part of my evening routine.", tag: "Sample review" },
  { name: "Isha D.", city: "Hyderabad", text: "I enjoy the gentle feel of this cleanser. My skin feels fresh after rinsing.", tag: "Sample review" },
  { name: "Kavya N.", city: "Thane", text: "Simple, pleasant and easy to use every day. I like the lightweight foam.", tag: "Sample review" },
  { name: "Neha V.", city: "Kolhapur", text: "A refreshing step in my routine. The formula feels gentle on my skin.", tag: "Sample review" },
  { name: "Diya A.", city: "Bengaluru", text: "The cleansing experience feels lovely, especially after a long day.", tag: "Sample review" },
];

const PAGE_SIZE = 3;

export function CustomerReviews() {
  const [page, setPage] = useState(0);
  const pageCount = Math.ceil(sampleReviews.length / PAGE_SIZE);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPage((current) => (current + 1) % pageCount);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [pageCount]);

  const visibleReviews = sampleReviews.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const previous = () => setPage((current) => (current - 1 + pageCount) % pageCount);
  const next = () => setPage((current) => (current + 1) % pageCount);

  return (
    <section id="reviews" className="relative overflow-hidden bg-[#173A2B] px-5 py-16 sm:px-8 sm:py-18 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D7C49A]">The BOMELI experience</p>
          <h2 className="font-serif text-4xl leading-tight text-[#F7F3E8] sm:text-5xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
            A little love for your daily ritual.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#D2DCCF] sm:text-base">
            Thoughtful skincare moments, shared by a growing community.
          </p>
        </div>

        <div className="mb-6 flex flex-col items-center justify-center gap-2 text-center">
          <div className="flex items-center gap-2 text-[#D7C49A]" aria-label="Customer rating 4.9 out of 5">
            <span className="text-3xl font-semibold tracking-tight text-[#F7F3E8]">4.9/5</span>
            <span className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-4 w-4 fill-current" />)}
            </span>
          </div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#D7C49A]">Customer rating</span>
        </div>

        <div className="mb-5 flex flex-col items-center justify-center gap-2 rounded-xl border border-[#D7C49A]/35 bg-[#244A38] px-4 py-3 text-center">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#E3CF9F]">Website design preview</span>
          <p className="text-xs leading-5 text-[#E3E9DF]">These are fictional sample reviews and placeholder names/cities to demonstrate the layout. Replace them with genuine customer feedback before publishing.</p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {visibleReviews.map((review, index) => (
            <article key={page * PAGE_SIZE + index} className="flex min-h-[265px] flex-col rounded-2xl border border-[#E6DDC8] bg-[#F7F4EB] p-7 shadow-[0_12px_35px_rgba(16,41,27,0.04)] transition duration-500">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex gap-1 text-[#A88745]" aria-label="Sample five-star illustration">
                  {Array.from({ length: 5 }).map((_, starIndex) => <Star key={starIndex} className="h-3.5 w-3.5 fill-current" />)}
                </div>
                <Quote className="h-5 w-5 text-[#B49A62]" />
              </div>
              <p className="flex-1 text-[15px] leading-7 text-[#304638]">“{review.text}”</p>
              <div className="mt-7 flex items-center justify-between border-t border-[#E2DCCB] pt-5">
                <div>
                  <p className="text-sm font-semibold tracking-wide text-[#173A2B]">{review.name}</p>
                  <p className="mt-1 text-xs text-[#7D8174]">{review.city}</p>
                </div>
                <span className="rounded-full bg-[#EAE2D0] px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#75613B]">{review.tag}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-5">
          <button type="button" onClick={previous} aria-label="Previous reviews" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C49A]/70 text-[#F5EBD3] transition hover:bg-[#D7C49A] hover:text-[#173A2B]">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <div className="flex items-center gap-2" aria-label={`Review page ${page + 1} of ${pageCount}`}>
            {Array.from({ length: pageCount }).map((_, index) => (
              <button key={index} type="button" onClick={() => setPage(index)} aria-label={`Show review group ${index + 1}`} aria-current={page === index ? "true" : undefined} className={`h-1.5 rounded-full transition-all ${page === index ? "w-7 bg-[#D7C49A]" : "w-1.5 bg-[#789080]"}`} />
            ))}
          </div>
          <button type="button" onClick={next} aria-label="Next reviews" className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D7C49A]/70 text-[#F5EBD3] transition hover:bg-[#D7C49A] hover:text-[#173A2B]">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
