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
        <div className="christmas-hero relative h-[330px] overflow-hidden bg-[#102c3d] text-white sm:h-[360px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 760 430" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Snowy Christmas night with mountains, pine forest, a cabin and a decorated Christmas tree">
            <defs>
              <linearGradient id="winterSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#173d58"/><stop offset=".58" stopColor="#39718d"/><stop offset="1" stopColor="#9cc4d2"/></linearGradient>
              <linearGradient id="snowGround" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f8fbf7"/><stop offset="1" stopColor="#dce9e7"/></linearGradient>
              <linearGradient id="cabinWood" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#9a6745"/><stop offset="1" stopColor="#4c342a"/></linearGradient>
              <linearGradient id="pineGreen" x1="0" y1="0" x2="1" y2="0"><stop stopColor="#315d4b"/><stop offset="1" stopColor="#102f2c"/></linearGradient>
              <filter id="softGlow"><feGaussianBlur stdDeviation="5"/></filter>
            </defs>
            <rect width="760" height="430" fill="url(#winterSky)"/>
            <circle cx="595" cy="75" r="39" fill="#f6e8c5" opacity=".18" filter="url(#softGlow)"/>
            <circle cx="595" cy="75" r="21" fill="#fff4d9" opacity=".9"/>
            <path d="M0 225 112 92l54 64 90-117 114 159 95-121 103 128 93-100 99 120v205H0Z" fill="#b8d3dc"/>
            <path d="m65 148 47-56 32 39-21-7-11 13-14-8-15 19Z M211 75l45-36 44 61-25-16-17 8-19-11-13 13Z M416 177l49-100 55 70-25-15-16 12-15-12-18 24Z M614 145l47-50 44 55-22-12-16 9-18-10-15 13Z" fill="#f7fbfa"/>
            <path d="M0 235 115 174l82 53 104-93 104 102 105-79 105 77 85-53 60 49v200H0Z" fill="#315c61" opacity=".9"/>
            <path d="M0 270 98 209l79 56 94-79 86 84 93-70 91 74 90-66 129 79v143H0Z" fill="#173f3a"/>
            <g opacity=".95" fill="#12362f">
              <path d="m20 285 31-77 31 77H62v50H40v-50Z"/><path d="m82 300 37-93 37 93h-26v62h-23v-62Z"/>
              <path d="m165 294 29-72 29 72h-19v49h-20v-49Z"/><path d="m250 299 38-96 38 96h-27v66h-23v-66Z"/>
              <path d="m345 298 33-82 33 82h-23v58h-20v-58Z"/><path d="m450 300 39-98 39 98h-28v70h-23v-70Z"/>
              <path d="m545 297 31-78 31 78h-22v57h-19v-57Z"/><path d="m650 300 39-97 39 97h-27v70h-24v-70Z"/>
            </g>
            <g transform="translate(520 205)">
              <path d="M0 78 73 15l89 63v104H0Z" fill="url(#cabinWood)" stroke="#ead9c2" strokeWidth="4"/>
              <path d="m-13 82 86-75 101 75-11 15L73 28 0 96Z" fill="#3e302b" stroke="#e8e1d3" strokeWidth="4"/>
              <path d="M55 182v-64q18-28 37 0v64" fill="#52372b" stroke="#d5b18a" strokeWidth="3"/>
              <rect x="18" y="102" width="32" height="32" rx="2" fill="#f4d99b" stroke="#f8eee0" strokeWidth="4"/>
              <path d="M34 102v32M18 118h32" stroke="#79533c" strokeWidth="3"/>
              <rect x="111" y="102" width="31" height="32" rx="2" fill="#f4d99b" stroke="#f8eee0" strokeWidth="4"/>
              <path d="M126 102v32M111 118h31" stroke="#79533c" strokeWidth="3"/>
              <path d="M12 77q22-12 43 0M101 72q22-13 48 0" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
              <path d="M122 12v-27h17v40" fill="#553d31" stroke="#e9e4d8" strokeWidth="3"/>
              <path d="M118-13q12-12 27 0" stroke="#fff" strokeWidth="8" strokeLinecap="round"/>
            </g>
            <g transform="translate(350 170)">
              <path d="M50 0 17 63h19L8 105h22L0 151h100l-30-46h22L64 63h19Z" fill="url(#pineGreen)" stroke="#c5d8c9" strokeWidth="2"/>
              <path d="M50 150v30" stroke="#76533c" strokeWidth="10" strokeLinecap="round"/>
              <path d="M50-4 55 8l-5 9-5-9Z" fill="#f7df9b"/>
              <path d="M22 91q27 17 56 0M13 130q37 20 74 0" fill="none" stroke="#e9d7a9" strokeWidth="2.5" opacity=".8"/>
              <circle cx="33" cy="72" r="5" fill="#e9b85c"/><circle cx="68" cy="83" r="5" fill="#f4e8ca"/><circle cx="44" cy="112" r="5" fill="#d98e6d"/><circle cx="72" cy="129" r="5" fill="#e9b85c"/><circle cx="28" cy="139" r="4" fill="#f4e8ca"/>
              <path d="M50 31v8m-4-4h8M17 111v7m-3.5-3.5h7M83 104v7m-3.5-3.5h7" stroke="#f9edc9" strokeWidth="2"/>
            </g>
            <path d="M0 324q112-30 222-2t212-1q105-35 195 1t131 0v108H0Z" fill="url(#snowGround)"/>
            <path d="M0 356q120-25 225 0t222-2q120-27 313 2" fill="none" stroke="#fff" strokeWidth="9" opacity=".8"/>
            <g fill="#fff" opacity=".9">
              <circle cx="56" cy="48" r="2.4"/><circle cx="153" cy="31" r="2"/><circle cx="298" cy="55" r="2.5"/><circle cx="435" cy="32" r="2"/><circle cx="496" cy="100" r="2.5"/><circle cx="707" cy="52" r="2.5"/><circle cx="245" cy="150" r="2"/><circle cx="678" cy="177" r="2"/>
            </g>
          </svg>
          <div className="snowfall-layer" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => <span key={i} style={{ left: `${(i * 41 + 7) % 100}%`, animationDelay: `${(i % 9) * -.7}s`, animationDuration: `${5 + (i % 5)}s` }} />)}
          </div>
          <div className="absolute bottom-3 left-4 z-10 flex h-[225px] w-[118px] items-center justify-center overflow-hidden rounded-xl border border-white/80 bg-[#f8f7f1] shadow-[0_12px_30px_rgba(0,0,0,.3)] sm:bottom-4 sm:left-6 sm:h-[255px] sm:w-[142px]">
            <img
              src="/brand/website/website/bomeli%20face%20wash%20infographics%201.png"
              alt="Original BOMELI Glass Skin Foaming Face Wash bottle"
              className="h-full w-full object-contain p-1"
            />
          </div>
          <div className="absolute right-5 top-5 z-10 rounded-md border border-white/35 bg-[#102c3d]/55 px-3 py-1.5 text-[10px] font-semibold tracking-[0.2em] text-white backdrop-blur-sm sm:right-7 sm:top-6">
            BOMELI <span className="ml-1 text-[8px] font-normal tracking-[0.18em] text-white/75">SKIN & HAIR CARE</span>
          </div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 z-20 rounded-full bg-[#102c3d]/35 p-2 text-white transition hover:bg-[#102c3d]/65">
            <X className="h-5 w-5" />
          </button>
          <div className="absolute left-6 top-6 z-10 max-w-[300px] pl-[125px] sm:left-8 sm:top-8 sm:pl-[150px]">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-[#102c3d]/35 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.17em] text-white backdrop-blur-sm">
              <Sparkles className="h-3 w-3" /> Christmas · New Year
            </div>
            <p className="mt-5 font-serif text-3xl leading-[1.02] text-white drop-shadow-md sm:text-5xl">Merry Christmas</p>
            <p className="mt-2 max-w-[210px] text-[11px] leading-relaxed text-white/90 drop-shadow sm:text-sm">A season of giving, glowing and little moments of joy.</p>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-[10px] font-medium text-white backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#f3d58f]" /> A special gift from BOMELI
            </div>
          </div>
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
