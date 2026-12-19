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
        className="festive-card relative z-10 w-full max-w-[430px] overflow-hidden rounded-[26px] border border-[#d7c49a] bg-[#fbf8ef] text-forest-900 shadow-[0_25px_90px_rgba(0,0,0,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="relative overflow-hidden bg-forest-900 px-6 pb-7 pt-7 text-ivory-100">
          <div className="absolute -right-10 -top-14 h-48 w-48 rounded-full border border-champagne-300/25" />
          <div className="absolute -bottom-20 -left-14 h-44 w-44 rounded-full border border-champagne-300/15" />
          <div className="winter-scene" aria-hidden="true">
            <div className="snow-hill" />
            <svg className="christmas-tree tree-back" viewBox="0 0 100 150" fill="none">
              <path d="M50 8 24 48h15L17 78h20L10 112h80L63 78h20L61 48h15L50 8Z" fill="#315C42" stroke="#D7C49A" strokeWidth="1.5"/>
              <path d="M50 112v24" stroke="#D7C49A" strokeWidth="7" strokeLinecap="round"/>
              <path d="m50 8 3 9-3 7-3-7 3-9Z" fill="#F4E7BD"/>
              <circle cx="36" cy="59" r="3" fill="#E9B86C"/><circle cx="64" cy="82" r="3" fill="#F4E7BD"/><circle cx="43" cy="98" r="3" fill="#E9B86C"/>
            </svg>
            <svg className="christmas-tree tree-front" viewBox="0 0 100 150" fill="none">
              <path d="M50 8 24 48h15L17 78h20L10 112h80L63 78h20L61 48h15L50 8Z" fill="#244A34" stroke="#D7C49A" strokeWidth="1.5"/>
              <path d="M50 112v24" stroke="#D7C49A" strokeWidth="7" strokeLinecap="round"/>
              <path d="m50 8 3 9-3 7-3-7 3-9Z" fill="#F4E7BD"/>
              <circle cx="34" cy="58" r="3.5" fill="#E9B86C"/><circle cx="66" cy="75" r="3.5" fill="#F4E7BD"/><circle cx="42" cy="96" r="3.5" fill="#E9B86C"/><circle cx="58" cy="105" r="3" fill="#F4E7BD"/>
            </svg>
            <span className="snowflake snow-one">✦</span><span className="snowflake snow-two">❄</span><span className="snowflake snow-three">✧</span><span className="snowflake snow-four">❄</span>
          </div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 z-20 rounded-full p-2 text-ivory-100/80 transition hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          <div className="relative z-10 mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-300/45 bg-champagne-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-200">
            <Sparkles className="h-3.5 w-3.5" /> Christmas · New Year Celebration
          </div>
          <p className="relative z-10 text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-300">A little sparkle. A lot more glow.</p>
          <h2 id="festive-offer-title" className="relative z-10 mt-2 max-w-[340px] font-serif text-[38px] leading-[1.04]">Celebrate the season. Double your glow.</h2>
          <p className="relative z-10 mt-3 max-w-[340px] text-sm leading-relaxed text-ivory-100/85">One for your daily ritual. One to gift someone special. Make this season glow with BOMELI.</p>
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
            Unwrap my festive offer <ArrowRight className="h-4 w-4" />
          </a>
          <button onClick={close} className="mt-3 w-full py-1 text-xs text-forest-600/75 transition hover:text-forest-900">Maybe later</button>
        </div>
      </section>
      <style jsx>{`
        .celebration-sky { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
        .winter-scene { position: absolute; z-index: 1; right: 10px; bottom: 0; width: 170px; height: 205px; opacity: .98; pointer-events: none; }
        .christmas-tree { position: absolute; bottom: 13px; filter: drop-shadow(0 5px 5px rgba(0,0,0,.2)); }
        .tree-back { width: 92px; height: 138px; right: 67px; opacity: .65; transform: scale(.82); transform-origin: bottom; }
        .tree-front { width: 112px; height: 166px; right: 0; }
        .snow-hill { position: absolute; bottom: -27px; right: -18px; width: 210px; height: 75px; border-radius: 50% 50% 0 0; background: linear-gradient(160deg, #f7f1df, #d8e4d8); box-shadow: 0 -5px 18px rgba(255,255,255,.12); }
        .snowflake { position: absolute; color: #f7f1df; text-shadow: 0 0 10px rgba(255,255,255,.8); animation: snow-drift 4s ease-in-out infinite; }
        .snow-one { right: 130px; top: 28px; font-size: 16px; }.snow-two { right: 20px; top: 8px; font-size: 19px; animation-delay: -1s; }.snow-three { right: 86px; top: 70px; font-size: 14px; animation-delay: -2s; }.snow-four { right: 155px; top: 100px; font-size: 12px; animation-delay: -3s; }
        .confetti-piece { position: absolute; top: -24px; border-radius: 2px; opacity: .95; animation-name: confetti-fall; animation-timing-function: linear; animation-iteration-count: infinite; }
        .firework { position: absolute; width: 8px; height: 8px; border-radius: 50%; opacity: 0; background: radial-gradient(circle, #fff8dc 0 2px, #e9b86c 3px, transparent 5px); animation: firework-burst 2.8s ease-out infinite; }
        .firework::before { content: ""; position: absolute; inset: -38px; border-radius: 50%; background: repeating-conic-gradient(from 0deg, #e9b86c 0deg 2deg, transparent 2deg 15deg); mask: radial-gradient(circle, transparent 0 9px, #000 10px 35px, transparent 36px); }
        .firework-one { left: 13%; top: 24%; animation-delay: .2s; }
        .firework-two { right: 15%; top: 19%; animation-delay: 1.1s; transform: scale(.75); }
        .firework-three { right: 20%; bottom: 17%; animation-delay: 1.9s; transform: scale(.55); }
        .festive-card { animation: card-arrive .65s cubic-bezier(.2,.8,.2,1) both; }
        @keyframes snow-drift { 0%,100% { transform: translate3d(0,0,0) rotate(0deg); opacity: .65; } 50% { transform: translate3d(8px,12px,0) rotate(35deg); opacity: 1; } }
        @keyframes confetti-fall { 0% { translate: 0 -8vh; rotate: 0deg; opacity: 0; } 10% { opacity: 1; } 100% { translate: 35px 112vh; rotate: 650deg; opacity: 0; } }
        @keyframes firework-burst { 0%, 10% { opacity: 0; scale: .25; } 20% { opacity: .9; scale: 1; } 55% { opacity: .65; scale: 1.25; } 100% { opacity: 0; scale: 1.65; } }
        @keyframes card-arrive { from { opacity: 0; transform: translateY(18px) scale(.96); } to { opacity: 1; transform: translateY(0) scale(1); } }
        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card { animation: none !important; } }
      `}</style>
    </div>
  );
}
