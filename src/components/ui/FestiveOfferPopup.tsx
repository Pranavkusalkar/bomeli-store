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
        <div className="relative min-h-[290px] overflow-hidden bg-[radial-gradient(ellipse_at_80%_20%,#31533d_0%,#183624_42%,#10291b_78%)] px-6 pb-8 pt-7 text-ivory-100">
          <div className="winter-glow" aria-hidden="true">
            <div className="pine pine-back" />
            <div className="pine pine-front" />
            <div className="pine-star">✦</div>
            <span className="ornament ornament-one" />
            <span className="ornament ornament-two" />
            <span className="ornament ornament-three" />
            <span className="snow-drift snow-drift-one" />
            <span className="snow-drift snow-drift-two" />
          </div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 z-20 rounded-full p-2 text-ivory-100/80 transition hover:bg-white/10 hover:text-white">
            <X className="h-5 w-5" />
          </button>
          <div className="relative z-10 mb-5 inline-flex items-center gap-2 rounded-full border border-champagne-300/45 bg-champagne-300/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-champagne-200">
            <Sparkles className="h-3.5 w-3.5" /> Christmas · New Year Celebration
          </div>
          <p className="relative z-10 max-w-[250px] text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-300">A little sparkle. A lot more glow.</p>
          <h2 id="festive-offer-title" className="relative z-10 mt-2 max-w-[265px] font-serif text-[36px] leading-[1.04] tracking-[-0.025em]">Celebrate the season. Double your glow.</h2>
          <p className="relative z-10 mt-3 max-w-[255px] text-[13px] leading-relaxed text-ivory-100/80">One for your daily ritual. One to gift someone special. Make this season glow with BOMELI.</p>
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
        .winter-glow { position:absolute; z-index:1; right:0; bottom:0; width:190px; height:230px; pointer-events:none; opacity:.96; }
        .pine { position:absolute; right:16px; bottom:-16px; width:130px; height:205px; clip-path: polygon(50% 0,59% 18%,73% 18%,64% 31%,83% 31%,70% 46%,94% 46%,75% 62%,100% 62%,69% 82%,69% 100%,31% 100%,31% 82%,0 62%,25% 62%,6% 46%,30% 46%,17% 31%,36% 31%,27% 18%,41% 18%); background:linear-gradient(115deg,#42634b 0%,#244831 48%,#173724 100%); filter:drop-shadow(0 12px 16px rgba(0,0,0,.25)); }
        .pine-back { right:88px; bottom:-24px; width:96px; height:160px; opacity:.55; transform:rotate(-8deg); }
        .pine-front { right:4px; }
        .pine-star { position:absolute; right:62px; top:0; color:#f2dba6; font-size:22px; text-shadow:0 0 18px rgba(242,219,166,.8); }
        .ornament { position:absolute; z-index:2; width:9px; height:9px; border-radius:50%; background:radial-gradient(circle at 30% 25%,#fff2c9,#d6a95d 65%,#9d7138); box-shadow:0 0 12px rgba(226,190,121,.3); }
        .ornament-one { right:54px; top:100px; }.ornament-two { right:112px; top:143px; width:7px;height:7px; }.ornament-three { right:35px; top:172px; width:7px;height:7px; }
        .snow-drift { position:absolute; height:1px; width:175px; background:linear-gradient(90deg,transparent,rgba(245,242,225,.65),transparent); transform:rotate(-18deg); }
        .snow-drift-one { right:-22px; bottom:27px; }.snow-drift-two { right:20px; bottom:47px; width:110px; opacity:.45; }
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
        @media (max-width: 480px) { .winter-glow { right:-16px; transform:scale(.78); transform-origin:bottom right; opacity:.72; } .festive-card { max-width:390px; } }\n        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card { animation: none !important; } }
      `}</style>
    </div>
  );
}
