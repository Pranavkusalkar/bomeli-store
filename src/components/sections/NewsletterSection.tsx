"use client";

import React, { useState } from "react";
import { Mail, Check, ArrowRight, ShieldCheck } from "lucide-react";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setTimeout(() => {
      setEmail("");
      setSubscribed(false);
    }, 4000);
  };

  return (
    <section className="py-20 bg-forest-800 text-ivory-100 relative overflow-hidden">
      {/* Decorative leaf watermarks */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="w-12 h-12 rounded-full bg-forest-700 flex items-center justify-center text-champagne-400 mx-auto mb-4">
          <Mail className="w-6 h-6" />
        </div>

        <span className="text-xs uppercase tracking-widest text-champagne-400 font-semibold px-3 py-1 bg-forest-900 rounded-full inline-block mb-3 border border-forest-700">
          The BOMELI Circle
        </span>

        <h2 className="font-serif text-3xl sm:text-4xl text-ivory-100 tracking-tight mb-3">
          Join the Botanical Ritual
        </h2>

        <p className="text-xs sm:text-sm text-ivory-200/80 max-w-lg mx-auto mb-8 leading-relaxed">
          Be first to receive private launches of new skincare & haircare collections, exclusive botanical ritual notes, and seasonal releases.
        </p>

        {subscribed ? (
          <div className="max-w-md mx-auto p-4 bg-forest-900 border border-forest-700 rounded-2xl flex items-center justify-center gap-2 text-xs text-champagne-400">
            <Check className="w-4 h-4 text-champagne-400" />
            <span>Welcome to the BOMELI circle. We have recorded your interest.</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-2">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email address"
              required
              className="flex-1 px-4 py-3.5 rounded-xl bg-forest-900/80 border border-forest-700 text-ivory-100 placeholder-ivory-200/40 text-xs outline-none focus:border-champagne-500 transition"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-champagne-500 hover:bg-champagne-600 text-forest-900 rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition duration-200"
            >
              <span>Subscribe</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </form>
        )}

        <div className="mt-4 flex items-center justify-center gap-2 text-[11px] text-ivory-200/50">
          <ShieldCheck className="w-3.5 h-3.5 text-champagne-500" />
          <span>No spam, strictly quiet luxury. Unsubscribe at any time.</span>
        </div>

      </div>
    </section>
  );
}
