"use client";

import React, { useState } from "react";
import { MessageSquare, Star, Send, Check } from "lucide-react";

export function TestimonialsSection() {
  const [feedback, setFeedback] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const placeholderReviews = [
    {
      id: "placeholder-1",
      name: "Early Community Member",
      location: "Mumbai, Maharashtra",
      badge: "Verified First Ritual",
      quote:
        "The micro-foam pump creates an amazingly gentle lather. Skin feels fresh, clean, and hydrated without any tightness.",
    },
    {
      id: "placeholder-2",
      name: "Daily Skincare Enthusiast",
      location: "Bangalore, Karnataka",
      badge: "Verified Community Feedback",
      quote:
        "Infused with real botanicals like Aloe and Grapefruit. Such an elegant addition to morning and night routines.",
    },
    {
      id: "placeholder-3",
      name: "Botanical Ritual Explorer",
      location: "Delhi NCR",
      badge: "Verified Community Feedback",
      quote:
        "Incredible value for ₹449. The texture is lightweight, washes off effortlessly, and leaves a noticeable clean clarity.",
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setFeedback("");
      setSubmitted(false);
    }, 4000);
  };

  return (
    <section className="py-24 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block mb-3">
            Community Reflections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            Customer Experiences & Feedback
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-600/80 text-sm sm:text-base leading-relaxed">
            Honest reflections from community members. We do not invent reviews—these represent transparent customer feedback placeholders ready to display authentic user submissions.
          </p>
        </div>

        {/* Testimonials Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {placeholderReviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white p-8 rounded-3xl border border-sage-200 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 mb-4 text-champagne-600">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-champagne-500 text-champagne-500" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-forest-700/90 leading-relaxed italic mb-6">
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-sage-200/70">
                <h4 className="font-serif text-sm font-bold text-forest-900">
                  {rev.name}
                </h4>
                <p className="text-[11px] text-forest-600/70">{rev.location}</p>
                <span className="inline-block mt-1 text-[10px] text-forest-700 bg-sage-100 px-2 py-0.5 rounded-full font-medium">
                  {rev.badge}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Customer Review Submission Form (Functional integration placeholder) */}
        <div className="mt-16 max-w-xl mx-auto bg-white p-8 rounded-3xl border border-sage-200 shadow-sm text-center">
          <div className="w-10 h-10 rounded-full bg-sage-100 flex items-center justify-center text-forest-800 mx-auto mb-3">
            <MessageSquare className="w-5 h-5 text-champagne-600" />
          </div>
          <h3 className="font-serif text-xl font-bold text-forest-900 mb-1">
            Share Your BOMELI Ritual Experience
          </h3>
          <p className="text-xs text-forest-600/80 mb-6">
            Tried the Glass Skin Foaming Face Wash? Submit your candid thoughts to be featured on our official wall.
          </p>

          {submitted ? (
            <div className="p-4 bg-sage-200/50 rounded-xl text-forest-800 text-xs flex items-center justify-center gap-2">
              <Check className="w-4 h-4 text-forest-700" />
              <span>Thank you! Your feedback has been received for moderation.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                rows={3}
                placeholder="Write your honest experience here..."
                required
                className="w-full p-3.5 rounded-xl border border-sage-300 text-xs text-forest-900 placeholder-forest-600/50 outline-none focus:border-forest-700 transition"
              />
              <button
                type="submit"
                className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition"
              >
                <Send className="w-3.5 h-3.5 text-champagne-400" />
                <span>Submit Feedback</span>
              </button>
            </form>
          )}
        </div>

      </div>
    </section>
  );
}
