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
        <div className="christmas-hero relative h-[340px] overflow-hidden bg-[#08264b] text-white sm:h-[390px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="xmasNight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#071b3d"/><stop offset=".58" stopColor="#164b7c"/><stop offset="1" stopColor="#7eaccb"/></linearGradient>
              <radialGradient id="moonGlow"><stop stopColor="#fff9e7" stopOpacity=".9"/><stop offset="1" stopColor="#fff9e7" stopOpacity="0"/></radialGradient>
              <linearGradient id="snowbank" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#cbdde9"/></linearGradient>
              <linearGradient id="villageLight" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#ffdf9b"/><stop offset="1" stopColor="#e7a95c"/></linearGradient>
            </defs>
            <rect width="900" height="500" fill="url(#xmasNight)"/>
            <circle cx="660" cy="160" r="120" fill="url(#moonGlow)"/>
            <circle cx="660" cy="160" r="78" fill="#fff7df"/>
            <circle cx="635" cy="132" r="10" fill="#e8e8dc" opacity=".35"/><circle cx="691" cy="185" r="14" fill="#e8e8dc" opacity=".28"/><circle cx="675" cy="116" r="6" fill="#e8e8dc" opacity=".25"/>
            <path d="M0 300 110 220l75 37 96-112 96 108 93-87 93 92 91-114 95 112 84-70 67 55v259H0Z" fill="#497eb1"/>
            <path d="m60 258 50-38 37 18-28-2-12 12-14-8-16 18ZM281 170l96 83-34-17-18 11-24-14-22 8-24-20ZM540 257l114-141 95 108-41-22-21 12-22-16-23 13-27-13Z" fill="#edf5f8"/>
            <path d="M0 332 115 270l93 47 105-85 105 91 100-76 110 80 92-76 105 68 75-40v221H0Z" fill="#173f61"/>
            <g fill="#092c42">
              <path d="m30 380 42-125 42 125H86v91H58v-91Z"/><path d="m115 390 50-145 50 145h-34v105h-32V390Z"/>
              <path d="m225 386 38-112 38 112h-26v90h-24v-90Z"/><path d="m720 390 47-140 47 140h-32v105h-30V390Z"/>
              <path d="m810 382 43-128 43 128h-29v113h-28V382Z"/>
            </g>
            <g transform="translate(370 300)">
              <path d="M0 98 55 0l55 98H80l48 88H-18l48-88Z" fill="#174b3b" stroke="#b8d4ca" strokeWidth="3"/>
              <path d="M55 185v36" stroke="#72523d" strokeWidth="12"/>
              <path d="M55-12 61 2l-6 11-6-11Z" fill="#ffe6a7"/>
              <path d="M16 113q39 18 78 0M2 157q53 22 106 0" fill="none" stroke="#e9f0e9" strokeWidth="5" strokeLinecap="round"/>
              <circle cx="31" cy="86" r="6" fill="#f4c56f"/><circle cx="82" cy="106" r="6" fill="#d98e85"/><circle cx="43" cy="145" r="6" fill="#f4c56f"/><circle cx="83" cy="164" r="6" fill="#f7e7bd"/>
            </g>
            <g transform="translate(500 340)">
              <path d="M0 53 55 8l58 45v86H0Z" fill="#65483f" stroke="#e9edf0" strokeWidth="5"/>
              <path d="m-12 58 67-60 70 60-9 13L55 14 0 71Z" fill="#283a4b" stroke="#e9edf0" strokeWidth="5"/>
              <rect x="17" y="75" width="27" height="29" fill="url(#villageLight)" stroke="#fff1d4" strokeWidth="3"/><path d="M30 75v29M17 89h27" stroke="#745341" strokeWidth="2"/>
              <rect x="76" y="75" width="27" height="29" fill="url(#villageLight)" stroke="#fff1d4" strokeWidth="3"/><path d="M89 75v29M76 89h27" stroke="#745341" strokeWidth="2"/>
              <path d="M48 139v-34q12-18 24 0v34" fill="#302b36" stroke="#d9c4ac" strokeWidth="3"/>
            </g>
            <g transform="translate(115 165)" fill="#061b31" stroke="#061b31" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M0 54q32-24 65-5l27 19-28 9-32-6-22 10-19-6 17-21Z"/>
              <path d="M17 60 4 37l26 14M63 51q18-34 31-31l-10 27"/>
              <path d="M78 46q42-34 75-13l30 20-22 8-35-8-27 9-21-6Z"/>
              <path d="M104 39 91 16l26 13M152 34q18-34 31-30l-10 28"/>
              <path d="M184 54q30-25 58-10l22 17-20 8-27-6-20 8-17-5Z"/>
              <path d="M201 48 190 28l23 12M245 43q15-27 27-25l-8 22"/>
              <path d="M-5 84q110 17 267-3" fill="none" strokeWidth="4"/>
              <path d="M-18 82q-14 22 9 28h39" fill="none" strokeWidth="6"/>
            </g>
            <path d="M0 440q130-45 250-8t240-2q130-43 230-2t180-1v73H0Z" fill="url(#snowbank)"/>
            <g fill="#fff" opacity=".95">
              <circle cx="55" cy="52" r="3"/><circle cx="150" cy="100" r="2"/><circle cx="255" cy="44" r="3"/><circle cx="345" cy="96" r="2"/><circle cx="455" cy="40" r="3"/><circle cx="560" cy="75" r="2"/><circle cx="790" cy="62" r="3"/><circle cx="850" cy="140" r="2"/><circle cx="300" cy="205" r="2"/><circle cx="760" cy="230" r="2"/>
            </g>
          </svg>
          <div className="xmas-snow" aria-hidden="true">{Array.from({length:34},(_,i)=><i key={i} style={{left:`${(i*31+9)%100}%`,animationDelay:`${(i%10)*-.8}s`,animationDuration:`${5+(i%5)}s`}} />)}</div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-4 top-4 z-20 rounded-full border border-white/30 bg-[#08264b]/40 p-2 text-white backdrop-blur-sm transition hover:bg-[#08264b]/70"><X className="h-5 w-5" /></button>
          <div className="absolute inset-x-0 top-7 z-10 px-6 text-center sm:top-8">
            <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#f8dfad] sm:text-[10px]">BOMELI · Season of giving</p>
            <h2 id="festive-offer-title" className="mt-3 font-serif text-[38px] italic leading-none text-white drop-shadow-[0_3px_8px_rgba(0,0,0,.45)] sm:text-[54px]">Merry Christmas</h2>
            <p className="mt-2 font-serif text-base tracking-[0.14em] text-[#f9e4b9] sm:text-lg"> & Happy New Year</p>
            <div className="mx-auto mt-3 h-px w-16 bg-[#f1d49b]/80" />
            <p className="mt-2 text-[10px] tracking-[0.08em] text-white/85 sm:text-xs">A little joy. A little glow. A gift worth sharing.</p>
          </div>
        </div>
        <div className="px-6 pb-6 pt-5">
          <div className="flex items-end justify-between gap-3">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-forest-600">THE FESTIVE DUO · 2 × 100 ML GLASS SKIN FACE WASH</p>
              <div className="mt-1 flex items-baseline gap-2">
                <span className="font-serif text-4xl font-semibold text-forest-900">₹699</span>
                <span className="text-sm text-forest-500 line-through">₹898</span>
              </div>
            </div>
            <span className="mb-1 rounded-full bg-[#e8efdf] px-3 py-1.5 text-xs font-bold text-forest-800">SAVE ₹199</span>
          </div>
          <a href="#product-details" onClick={close} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-forest-900 px-5 py-3.5 text-sm font-semibold tracking-wide text-ivory-100 shadow-md transition hover:bg-forest-800">
            Unlock the Christmas & New Year offer <ArrowRight className="h-4 w-4" />
          </a>
          <button onClick={close} className="mt-3 w-full py-1 text-xs text-forest-600/75 transition hover:text-forest-900">Maybe later</button>
        </div>
      </section>
      <style jsx>{`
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
        @media (max-width: 480px) { .christmas-hero { height:310px; } .christmas-hero svg { object-position:58% center; } .festive-card { max-width:390px; } }\n        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card, .snowfall-layer span, .xmas-snow i { animation: none !important; } }
      `}</style>
    </div>
  );
}
