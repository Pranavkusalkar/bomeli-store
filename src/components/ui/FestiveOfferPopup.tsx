"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Sparkles, X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { BOMELI_PRODUCT } from "@/data/products";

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
  const { cart, addToCart, updateQuantity } = useCart();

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
  const claimFestiveDuo = () => {
    const existing = cart.find((item) => item.product.id === BOMELI_PRODUCT.id);
    if (existing) updateQuantity(BOMELI_PRODUCT.id, 2);
    else addToCart(BOMELI_PRODUCT, 2);
    close();
  };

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
      <div className="screen-snowfall" aria-hidden="true">
        {Array.from({ length: 125 }, (_, i) => (
          <span key={i} style={{
            left: `${(i * 47 + 13) % 100}%`,
            animationDelay: `${-((i * 7) % 19)}s`,
            animationDuration: `${5 + (i % 7) * 1.2}s`,
            width: `${i % 7 === 0 ? 8 : i % 3 === 0 ? 5 : 3}px`,
            height: `${i % 7 === 0 ? 8 : i % 3 === 0 ? 5 : 3}px`,
            opacity: `${0.78 + (i % 4) * 0.055}`,
          }} />
        ))}
      </div>
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="festive-offer-title"
        className="festive-card relative z-10 w-full max-w-[620px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[24px] border border-[#d7c49a] bg-[#fbf8ef] text-forest-900 shadow-[0_25px_90px_rgba(0,0,0,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="christmas-hero relative h-[270px] overflow-hidden bg-[#071b43] text-white sm:h-[300px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#06142f"/><stop offset=".58" stopColor="#102e58"/><stop offset="1" stopColor="#244c70"/></linearGradient>
              <linearGradient id="snow-ground" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset=".55" stopColor="#eaf4fa"/><stop offset="1" stopColor="#b9d1e2"/></linearGradient>
              <linearGradient id="tree-green" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#3b9a70"/><stop offset=".55" stopColor="#126047"/><stop offset="1" stopColor="#07372f"/></linearGradient>
              <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#fff0c8"/><stop offset=".5" stopColor="#bd914f"/><stop offset="1" stopColor="#f8e2ae"/></linearGradient>
              <filter id="scene-shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#020b19" floodOpacity=".5"/></filter>
            </defs>
            <rect width="900" height="440" fill="url(#night-sky)"/>
            <g fill="#f6f2df" opacity=".95"><circle cx="75" cy="46" r="2"/><circle cx="160" cy="90" r="2.5"/><circle cx="260" cy="37" r="1.8"/><circle cx="350" cy="62" r="2"/><circle cx="565" cy="46" r="2"/><circle cx="690" cy="92" r="2.2"/><circle cx="810" cy="45" r="2"/><circle cx="855" cy="135" r="1.6"/><circle cx="120" cy="160" r="1.5"/><circle cx="770" cy="175" r="1.8"/></g>
            <g fill="none" stroke="#f2d28f" strokeWidth="2" opacity=".8"><path d="M105 130q0-35 30-35t30 35M760 135q0-32 28-32t28 32"/><path d="M135 86v-9m-5 5h10M788 82v-9m-5 5h10"/></g>
            <g stroke="#f2d28f" strokeWidth="2" opacity=".8"><path d="M85 180v-32m-16 16h32m-27-11 22 22m0-22-22 22"/><path d="M812 205v-36m-18 18h36m-30-13 24 26m0-26-24 26"/></g>
            <path d="M0 245 92 170l85 53 105-108 112 126 92-87 105 82 104-112 104 96 101-63v150H0Z" fill="#284d75"/>
            <path d="m92 170 85 53-36-12-18 10-23-17-20 10-20-10ZM282 115l112 126-42-23-21 10-28-22-25 12-26-22ZM599 236l104-112 104 96-39-16-22 9-28-18-25 12-24-17Z" fill="#eaf4fa"/>
            <path d="M0 280q130-58 255-6t250-4q130-59 250-4t145-2v176H0Z" fill="#102c4b"/>
            <g filter="url(#scene-shadow)">
              <path d="M330 0v65M570 0v65" stroke="url(#gold)" strokeWidth="4"/>
              <rect x="275" y="62" width="350" height="132" rx="10" fill="#092544" stroke="url(#gold)" strokeWidth="5"/>
              <rect x="287" y="74" width="326" height="108" rx="6" fill="none" stroke="#e7d4ad" strokeOpacity=".6" strokeWidth="1.5"/>
              <text x="450" y="124" textAnchor="middle" fontFamily="Georgia,serif" fontSize="38" fontStyle="italic" fill="#fff9ed">Merry Christmas</text>
              <text x="450" y="155" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" letterSpacing="3" fill="#f5d99e">&amp; HAPPY NEW YEAR</text>
              <path d="M390 169h120" stroke="#c99e5d" strokeWidth="1.5"/>
            </g>
            <g transform="translate(65 206) scale(1.05)">
              <path d="M45 0 4 78h25L-4 139h98L60 78h26Z" fill="url(#tree-green)"/><path d="M45 0 27 35h17L12 78h22L5 119M45 0l18 35H46l32 43H55l31 41" fill="none" stroke="#78b69a" strokeWidth="2"/>
              <path d="M14 57q31 11 62 0M3 93q42 13 84 0M-3 127q48 13 96 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
              <path d="M45 139v19" stroke="#8b6545" strokeWidth="9"/><circle cx="29" cy="75" r="5" fill="#f3cf76"/><circle cx="61" cy="107" r="5" fill="#d98e72"/><circle cx="42" cy="124" r="4" fill="#f3cf76"/>
            </g>
            <g transform="translate(730 205) scale(1.08)">
              <path d="M45 0 4 78h25L-4 139h98L60 78h26Z" fill="url(#tree-green)"/><path d="M45 0 27 35h17L12 78h22L5 119M45 0l18 35H46l32 43H55l31 41" fill="none" stroke="#78b69a" strokeWidth="2"/>
              <path d="M14 57q31 11 62 0M3 93q42 13 84 0M-3 127q48 13 96 0" fill="none" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
              <path d="M45 139v19" stroke="#8b6545" strokeWidth="9"/><circle cx="29" cy="75" r="5" fill="#f3cf76"/><circle cx="61" cy="107" r="5" fill="#d98e72"/><circle cx="42" cy="124" r="4" fill="#f3cf76"/>
            </g>
            <g transform="translate(205 255) scale(.7)">
              <path d="M0 0q-20-24-40-5l12 7-20 7 22 8q22 6 35-7l20 8q20 6 34-8l-14-5 18-10-24-5q-20-5-31 10Z" fill="#17263d" stroke="#d9e7f1" strokeWidth="3"/>
              <path d="M-25 15q-18 16-34 5m90-4q15 14 34 4" fill="none" stroke="#d9e7f1" strokeWidth="4"/><path d="M-7-3q-12-22-22-20m48 19q12-22 22-18" fill="none" stroke="#d9e7f1" strokeWidth="3"/>
              <path d="M-40 32q48 18 100 0" fill="none" stroke="#d6a75e" strokeWidth="5" strokeLinecap="round"/>
            </g>
            <g transform="translate(340 277)" fill="#a97849" stroke="#a97849" strokeWidth="3" strokeLinecap="round">
              <path d="M0 24q18-17 42-8l24 12-10 8-25-4-17 7-15-7Z"/><path d="m12 20-9-20 16 12M42 17q4-21 17-22m-10 7 11-8m-11 8-9-9" fill="none"/><path d="m20 40-3 30m31-29 5 29" fill="none"/>
              <path d="M86 23q18-17 42-8l24 12-10 8-25-4-17 7-15-7Z"/><path d="m98 19-9-20 16 12m23 6q4-21 17-22m-10 7 11-8m-11 8-9-9" fill="none"/><path d="m106 39-3 30m31-28 5 28" fill="none"/>
            </g>
            <g transform="translate(470 277)">
              <ellipse cx="0" cy="32" rx="24" ry="23" fill="#fff" stroke="#d6e4ed" strokeWidth="2"/><circle cx="0" cy="2" r="16" fill="#fff" stroke="#d6e4ed" strokeWidth="2"/><circle cx="-5" cy="-2" r="2.5" fill="#20364f"/><circle cx="5" cy="-2" r="2.5" fill="#20364f"/><path d="m0 4 14 4-14 4Z" fill="#e9a04c"/><path d="M-10-14q10-13 20 0" fill="none" stroke="#dbe8f0" strokeWidth="5"/><path d="M-16 25q16 12 32 0" fill="none" stroke="#d4e3eb" strokeWidth="3"/>
            </g>
            <g transform="translate(0 0)">
              <path d="M0 330q110-24 220-3t220 0q120-22 230 0t230-2v115H0Z" fill="url(#snow-ground)"/>
              <path d="M0 331q110-24 220-3t220 0q120-22 230 0t230-2" fill="none" stroke="#fff" strokeWidth="13"/>
              <path d="M0 355q110-12 220 0t220 0q120-12 230 0t230 0" fill="none" stroke="#c6dce9" strokeWidth="3" opacity=".7"/>
            </g>
            <g fill="#f9e5b7"><circle cx="120" cy="190" r="4"/><circle cx="145" cy="211" r="3"/><circle cx="755" cy="186" r="4"/><circle cx="780" cy="207" r="3"/><circle cx="285" cy="224" r="3"/><circle cx="630" cy="225" r="3"/></g>
          </svg>
          <div className="xmas-snow" aria-hidden="true">{Array.from({length:28},(_,i)=><i key={i} style={{left:`${(i*31+9)%100}%`,animationDelay:`${(i%10)*-.8}s`,animationDuration:`${5+(i%5)}s`}} />)}</div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-3 top-3 z-20 rounded-full border border-white/30 bg-[#071b43]/55 p-2 text-white backdrop-blur-sm"><X className="h-4 w-4" /></button>
        </div>
        <div className="bg-[#102b50] px-5 pb-6 pt-5 text-center text-white sm:px-8">
          <p className="font-serif text-lg font-semibold text-[#ffe7b4]">Santa Claus is bringing a little extra glow</p>
          <p className="mt-1 text-[11px] text-[#f3f6fb]">A festive treat for your skin and someone you love.</p>
          <div className="mx-auto mt-4 grid max-w-[430px] grid-cols-3 gap-2">
            <div className="rounded-xl border border-white/20 bg-[#1b3b60] px-2 py-3 text-white shadow-inner"><div className="text-xl">🎁</div><p className="mt-1 text-[10px] font-semibold">Festive Duo</p><p className="mt-1 text-[9px] text-blue-100/80">2 face washes</p></div>
            <div className="rounded-xl border border-[#e5d7b8] bg-[#f8f5eb] px-2 py-3 text-[#173a2d]"><div className="text-xl">✨</div><p className="mt-1 text-[10px] font-semibold">Save ₹199</p><p className="mt-1 text-[9px] text-[#52685d]">Special bundle</p></div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2 py-3"><div className="text-xl">❄️</div><p className="mt-1 text-[10px] font-semibold">Free delivery</p><p className="mt-1 text-[9px] text-blue-100/65">On prepaid orders</p></div>
          </div>
          <div className="mt-5 rounded-2xl bg-[#fffdf5] px-4 py-4 text-left text-[#10291f] ring-1 ring-[#e6d8b7]">
            <div className="flex items-center justify-between gap-3">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#425b4d]">Christmas & New Year special</p><p className="mt-1 font-serif text-3xl font-semibold">₹699 <span className="align-middle text-sm font-normal text-[#657469] line-through">₹898</span></p></div>
              <span className="rounded-full bg-[#e2edda] px-3 py-1.5 text-[10px] font-extrabold text-[#173a2d]">SAVE ₹199</span>
            </div>
            <button type="button" onClick={claimFestiveDuo} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-[#f2d9a2] bg-gradient-to-r from-[#d8bd7d] via-[#ead8a6] to-[#c9a45e] px-5 py-3 text-sm font-bold text-[#102b50] shadow-[0_5px_18px_rgba(205,174,112,0.28)] transition hover:from-[#e7d19b] hover:via-[#f4e6c0] hover:to-[#d8b979]">Get the festive duo <ArrowRight className="h-4 w-4" /></button>
          </div>
          <button onClick={close} className="mt-3 w-full py-1 text-[11px] text-[#e4edf6] transition hover:text-white">Maybe later</button>
        </div>
      </section>
      <style jsx global>{`
        .screen-snowfall { position:fixed; inset:0; z-index:9999; overflow:hidden; pointer-events:none; }
        .screen-snowfall span { position:absolute; top:-14px; display:block; border-radius:50%; background:#fff; box-shadow:0 0 5px 2px rgba(255,255,255,.8), 0 0 14px rgba(205,230,255,.65); animation:screen-snow-drift linear infinite; will-change:transform; }
        @keyframes screen-snow-drift { 0% { transform:translate3d(0,-3vh,0); } 50% { transform:translate3d(34px,52vh,0); } 100% { transform:translate3d(-18px,108vh,0); } }
        .xmas-snow { position:absolute; inset:0; z-index:2; overflow:hidden; pointer-events:none; }
        .xmas-snow i { position:absolute; top:-10px; width:4px; height:4px; border-radius:50%; background:#fff; opacity:.9; box-shadow:0 0 7px rgba(255,255,255,.8); animation:xmas-fall linear infinite; }
        @keyframes xmas-fall { 0% { transform:translate3d(0,-10px,0); opacity:0; } 15% { opacity:.9; } 100% { transform:translate3d(24px,370px,0); opacity:.12; } }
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
        @media (max-width: 480px) { .christmas-hero { height:245px; } .christmas-hero svg { object-position:center; } .festive-card { max-width:390px; } }\n        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card, .screen-snowfall span, .xmas-snow i { animation: none !important; } }
      `}</style>
    </div>
  );
}
