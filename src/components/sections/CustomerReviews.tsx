export function CustomerReviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-[#173A2B] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#D7C49A]">Customer feedback</p>
        <h2 className="font-serif text-4xl leading-tight text-[#F7F3E8] sm:text-5xl" style={{ fontFamily: "var(--font-playfair), Georgia, serif" }}>
          Your experience matters.
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#D2DCCF] sm:text-base">
          We want every review to reflect a real customer’s experience. Have tried BOMELI? Share an honest note about the product, its texture and how it fits into your routine.
        </p>
        <a href="/reviews#share-review" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-full bg-[#D7C49A] px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#173A2B] transition hover:bg-[#e5d6b5]">
          Share your experience
        </a>
      </div>
    </section>
  );
}
