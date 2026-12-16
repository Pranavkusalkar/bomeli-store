"use client";

import { FormEvent, useState } from "react";
import { Star } from "lucide-react";

type SubmissionState = "idle" | "submitting" | "success" | "error";

export function ReviewSubmissionForm() {
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [website, setWebsite] = useState("");
  const [state, setState] = useState<SubmissionState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");

    if (rating < 1 || rating > 5) {
      setState("error");
      setMessage("Please select a star rating before submitting.");
      return;
    }

    setState("submitting");
    try {
      const response = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, city, rating, review, website }),
      });
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "We couldn't submit your review. Please try again.");
      }

      setState("success");
      setMessage("Thank you for sharing your experience. Your review has been received and will be published after our team reviews it.");
      setName("");
      setCity("");
      setRating(0);
      setReview("");
      setWebsite("");
    } catch (error) {
      setState("error");
      setMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <section id="share-review" aria-labelledby="share-review-title" className="bg-[#F7F3E8] px-5 py-16 sm:px-8 sm:py-20">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="max-w-md">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#A8874D]">Your voice matters</p>
          <h2 id="share-review-title" className="mt-4 font-serif text-4xl leading-tight text-[#173A2B] sm:text-5xl">
            Share your experience.
          </h2>
          <p className="mt-5 text-sm leading-7 text-[#526256] sm:text-base">
            Tried a BOMELI ritual? Tell us what you think. Your honest feedback helps us keep making everyday skincare more thoughtful.
          </p>
          <p className="mt-4 text-xs leading-6 text-[#7C8278]">
            Reviews are checked by our team before they appear on the website. Please share your genuine experience and avoid including sensitive personal information.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="rounded-3xl border border-[#E1DACA] bg-white p-6 shadow-[0_14px_40px_rgba(23,58,43,0.06)] sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="review-name" className="mb-2 block text-xs font-semibold tracking-wide text-[#26392E]">Your name</label>
              <input id="review-name" name="name" autoComplete="name" required minLength={2} maxLength={40} value={name} onChange={(event) => setName(event.target.value)} placeholder="Enter your name" className="w-full rounded-xl border border-[#D9D2C3] bg-[#FCFBF7] px-4 py-3 text-sm text-[#26392E] outline-none transition placeholder:text-[#9A9B91] focus:border-[#A8874D] focus:ring-2 focus:ring-[#A8874D]/15" />
            </div>
            <div>
              <label htmlFor="review-city" className="mb-2 block text-xs font-semibold tracking-wide text-[#26392E]">City <span className="font-normal text-[#8A8E83]">(optional)</span></label>
              <input id="review-city" name="city" autoComplete="address-level2" maxLength={40} value={city} onChange={(event) => setCity(event.target.value)} placeholder="e.g. Pune" className="w-full rounded-xl border border-[#D9D2C3] bg-[#FCFBF7] px-4 py-3 text-sm text-[#26392E] outline-none transition placeholder:text-[#9A9B91] focus:border-[#A8874D] focus:ring-2 focus:ring-[#A8874D]/15" />
            </div>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 text-xs font-semibold tracking-wide text-[#26392E]">Your rating</legend>
            <div className="flex items-center gap-2" role="group" aria-label="Choose a rating from one to five stars">
              {[1, 2, 3, 4, 5].map((value) => (
                <button key={value} type="button" onClick={() => setRating(value)} aria-label={`${value} out of 5 stars`} aria-pressed={rating === value} className="rounded-md p-1 text-[#B5AA91] transition hover:scale-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A8874D]">
                  <Star className={`h-8 w-8 ${value <= rating ? "fill-[#A8874D] text-[#A8874D]" : "fill-transparent"}`} />
                </button>
              ))}
              <span className="ml-2 text-xs text-[#7C8278]">{rating ? `${rating}/5` : "Select stars"}</span>
            </div>
          </fieldset>

          <div className="mt-6">
            <label htmlFor="review-text" className="mb-2 block text-xs font-semibold tracking-wide text-[#26392E]">Your review</label>
            <textarea id="review-text" name="review" required minLength={15} maxLength={1000} rows={5} value={review} onChange={(event) => setReview(event.target.value)} placeholder="Tell us about your experience with BOMELI..." className="w-full resize-y rounded-xl border border-[#D9D2C3] bg-[#FCFBF7] px-4 py-3 text-sm leading-6 text-[#26392E] outline-none transition placeholder:text-[#9A9B91] focus:border-[#A8874D] focus:ring-2 focus:ring-[#A8874D]/15" />
            <p className="mt-1 text-right text-[11px] text-[#8A8E83]">{review.length}/1000</p>
          </div>

          <div className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="review-website">Leave this field empty</label>
            <input id="review-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
          </div>

          <button type="submit" disabled={state === "submitting"} className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#173A2B] px-7 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F7F3E8] transition hover:bg-[#244A38] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A8874D] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto">
            {state === "submitting" ? "Submitting..." : "Submit your review"}
          </button>

          {message && (
            <p role="status" aria-live="polite" className={`mt-4 rounded-xl px-4 py-3 text-sm leading-6 ${state === "success" ? "bg-[#EDF4EC] text-[#24553B]" : "bg-[#FBF0EC] text-[#8C3428]"}`}>
              {message}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
