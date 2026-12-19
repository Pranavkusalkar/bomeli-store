"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";

export function FestiveOfferPopup() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (window.sessionStorage.getItem("bomeli-festive-popup-seen") === "1") return;
    const timer = window.setTimeout(() => {
      setVisible(true);
      window.sessionStorage.setItem("bomeli-festive-popup-seen", "1");
    }, 2600);
    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  const close = () => setVisible(false);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-forest-950/55 px-4 py-6 backdrop-blur-sm" onClick={close}>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="festive-offer-title"
        className="relative w-full max-w-[420px] overflow-hidden rounded-2xl border border-champagne-400/50 bg-[#fbf8ef] text-forest-900 shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full border border-champagne-500/30" />
        <div className="relative bg-forest-900 px-6 pb-7 pt-7 text-ivory-100">
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 rounded-full p-2 text-ivory-100/80 transition hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-300/40 bg-champagne-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-200">
            <Sparkles className="h-3.5 w-3.5" /> Christmas · New Year Special
          </div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-300">A little gift for your glow</p>
          <h2 id="festive-offer-title" className="mt-2 max-w-[320px] font-serif text-4xl leading-[1.08]">Your glow deserves a plus-one.</h2>
          <p className="mt-3 max-w-[330px] text-sm leading-relaxed text-ivory-100/80">Keep one. Gift one. Make every day a glow day with our festive two-bottle offer.</p>
        </div>
        <div className="px-6 pb-6 pt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-600">2 Glass Skin Foaming Face Wash</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-forest-900">₹699</span>
                <span className="text-sm text-forest-500 line-through">₹898</span>
              </div>
            </div>
            <span className="mb-1 rounded-full bg-[#e8efdf] px-3 py-1.5 text-xs font-bold text-forest-800">SAVE ₹199</span>
          </div>
          <a href="#product-details" onClick={close} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3.5 text-sm font-semibold tracking-wide text-ivory-100 shadow-md transition hover:bg-forest-800">
            Shop the festive offer <ArrowRight className="h-4 w-4" />
          </a>
          <button onClick={close} className="mt-3 w-full py-1 text-xs text-forest-600/75 transition hover:text-forest-900">Maybe later</button>
        </div>
      </section>
    </div>
  );
}
