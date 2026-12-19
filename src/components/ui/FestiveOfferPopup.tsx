"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";

const confetti = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 37 + 11) % 100}%`,
  delay: `${(i % 11) * -0.43}s`,
  duration: `${4.2 + (i % 6) * 0.55}s`,
  rotate: `${(i * 47) % 180}deg`,
  width: i % 4 === 0 ? "5px" : "7px",
  height: i % 3 === 0 ? "12px" : "8px",
  color: ["#D7C49A", "#F4E7BD", "#B7C99B", "#E9B86C", "#F7F1DF"][i % 5],
}));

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
    <div className="festive-overlay fixed inset-0 z-[70] flex items-center justify-center overflow-hidden bg-[#07170f]/75 px-4 py-6 backdrop-blur-sm" onClick={close}>
      <div className="celebration-sky" aria-hidden="true">
        <div className="firework firework-one" />
        <div className="firework firework-two" />
        <div className="firework firework-three" />
        {confetti.map((piece, i) => (
          <span
            key={i}
            className="confetti-piece"
            style={{
              left: piece.left,
              animationDelay: piece.delay,
              animationDuration: piece.duration,
              transform: `rotate(${piece.rotate})`,
              width: piece.width,
              height: piece.height,
              backgroundColor: piece.color,
            }}
          />
        ))}
      </div>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="festive-offer-title"
        className="festive-card relative z-10 w-full max-w-[620px] overflow-hidden rounded-[24px] border border-[#d7c49a] bg-[#fbf8ef] text-forest-900 shadow-[0_25px_90px_rgba(0,0,0,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="christmas-hero relative flex h-[280px] items-center overflow-hidden bg-[#10291f] px-7 text-[#f8f4e9] sm:h-[320px] sm:px-12">
          <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_82%_22%,rgba(213,184,123,.22),transparent_34%),radial-gradient(ellipse_at_12%_100%,rgba(99,125,91,.3),transparent_42%),linear-gradient(125deg,#10291f_0%,#183c2d_58%,#0c211a_100%)]" />
          <div aria-hidden="true" className="absolute -right-16 -top-24 h-[360px] w-[360px] rounded-full border border-[#d8c394]/20 sm:-right-10 sm:h-[430px] sm:w-[430px]" />
          <div aria-hidden="true" className="absolute -right-5 -top-12 h-[270px] w-[270px] rounded-full border border-[#d8c394]/15 sm:h-[330px] sm:w-[330px]" />
          <div aria-hidden="true" className="absolute right-[13%] top-[18%] h-2 w-2 rounded-full bg-[#e7d4a6] shadow-[0_0_22px_7px_rgba(231,212,166,.28)]" />
          <div aria-hidden="true" className="absolute right-[27%] bottom-[22%] h-1.5 w-1.5 rounded-full bg-[#e7d4a6]/80 shadow-[0_0_18px_5px_rgba(231,212,166,.2)]" />
          <div aria-hidden="true" className="absolute right-[9%] bottom-[35%] h-1 w-1 rounded-full bg-white/80" />
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 z-20 rounded-full border border-white/20 bg-white/10 p-2 text-white/90 transition hover:bg-white/20">
            <X className="h-5 w-5" />
          </button>
          <div className="relative z-10 max-w-[460px]">
            <div className="inline-flex items-center gap-2 border-b border-[#d8c394]/50 pb-2 text-[9px] font-semibold uppercase tracking-[0.28em] text-[#e5d2a6] sm:text-[10px]">
              <Sparkles className="h-3 w-3" /> The BOMELI festive edit
            </div>
            <h2 id="festive-offer-title" className="mt-5 font-serif text-[42px] leading-[.98] tracking-[-0.035em] text-[#fbf7ed] sm:text-[58px]">
              A season<br /><span className="italic text-[#e5d2a6]">of giving.</span>
            </h2>
            <p className="mt-4 max-w-[310px] text-xs leading-6 text-[#f5f0e4]/75 sm:text-sm">
              Share a little glow. Keep one for your daily ritual and gift the other to someone special.
            </p>
            <p className="mt-5 text-[9px] font-medium uppercase tracking-[0.24em] text-[#e5d2a6]/90">A thoughtful gift from BOMELI</p>
          </div>
          <div aria-hidden="true" className="pointer-events-none absolute bottom-0 right-[7%] h-[3px] w-[34%] bg-gradient-to-r from-transparent via-[#d8c394]/50 to-transparent" />
        </div>
        <div className="px-6 pb-6 pt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-600">2 Glass Skin Foaming Face Wash · 100 ml each</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-forest-900">₹699</span>
                <span className="text-sm text-forest-500 line-through">₹898</span>
              </div>
            </div>
            <span className="mb-1 rounded-full bg-[#e8efdf] px-3 py-1.5 text-xs font-bold text-forest-800">SAVE ₹199</span>
          </div>
          <a href="#product-details" onClick={close} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3.5 text-sm font-semibold tracking-wide text-ivory-100 shadow-md transition hover:bg-forest-800">
            Claim my Christmas offer <ArrowRight className="h-4 w-4" />
          </a>
          <button onClick={close} className="mt-3 w-full py-1 text-xs text-forest-600/75 transition hover:text-forest-900">Maybe later</button>
        </div>
      </section>
      <style jsx>{`
        .celebration-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .snowfall-layer { position:absolute; inset:0; z-index:2; overflow:hidden; pointer-events:none; }
        .snowfall-layer span { position:absolute; top:-12px; width:4px; height:4px; border-radius:50%; background:#fff; opacity:.85; box-shadow:0 0 5px rgba(255,255,255,.7); animation:snowfall linear infinite; }
        @keyframes snowfall { from { transform:translate3d(0,-12px,0); opacity:0; } 12% { opacity:.9; } to { transform:translate3d(22px,360px,0); opacity:.15; } }
        .confetti-piece { position: absolute; top: -24px; border-radius: 2px; opacity: .95; animation-name: confetti-fall; animation-timing-function: linear; animation-iteration-count: infinite; }
        .firework { position: absolute; width: 5px; height: 5px; border-radius: 50%; opacity: 0; background: radial-gradient(circle, #fff8dc 0 1px, #e9b86c 2px, transparent 4px); animation: firework-burst 3.8s ease-out infinite; }
        .firework::before { content: ""; position: absolute; inset: -24px; border-radius: 50%; background: repeating-conic-gradient(from 0deg, rgba(233,184,108,.75) 0deg 1deg, transparent 1deg 22deg); mask: radial-gradient(circle, transparent 0 6px, #000 7px 21px, transparent 22px); }
        .firework-one { left: 13%; top: 24%; animation-delay: .2s; }
        .firework-two { right: 15%; top: 19%; animation-delay: 1.1s; transform: scale(.75); }
        .firework-three { right: 20%; bottom: 17%; animation-delay: 1.9s; transform: scale(.55); }
        .festive-card { animation: card-arrive .65s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes snow-drift { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); opacity: .65; } 50% { transform: translate3d(8px,12px,0) rotate(35deg); opacity: 1; } }
        @keyframes confetti-fall { 0% { translate: 0 -8vh; rotate: 0deg; opacity: 0; } 10% { opacity: 1; } 100% { translate: 35px 112vh; rotate: 650deg; opacity: 0; } }
        @keyframes firework-burst { 0%, 10% { opacity: 0; scale: .25; } 20% { opacity: .9; scale: 1; } 55% { opacity: .65; scale: 1.25; } 100% { opacity: 0; scale: 1.65; } }
        @keyframes card-arrive { from { opacity: 0; transform: translateY(18px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @media (max-width: 480px) { .christmas-hero { height:300px; } .christmas-hero svg { object-position:58% center; } .festive-card { max-width:390px; } }\n        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card, .snowfall-layer span { animation: none !important; } }
      `}</style>
    </div>
  );
}
