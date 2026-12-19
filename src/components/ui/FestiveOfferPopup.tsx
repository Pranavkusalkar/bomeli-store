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
        className="festive-card relative z-10 w-full max-w-[620px] max-h-[calc(100dvh-24px)] overflow-y-auto rounded-[24px] border border-[#d7c49a] bg-[#fbf8ef] text-forest-900 shadow-[0_25px_90px_rgba(0,0,0,0.45)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="christmas-hero relative h-[270px] overflow-hidden bg-[#071b43] text-white sm:h-[300px]">
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 440" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <defs>
              <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#071630"/><stop offset=".55" stopColor="#102d55"/><stop offset="1" stopColor="#1c4266"/></linearGradient>
              <radialGradient id="winter-glow"><stop stopColor="#d8e9f5" stopOpacity=".25"/><stop offset="1" stopColor="#d8e9f5" stopOpacity="0"/></radialGradient>
              <linearGradient id="ice-shelf" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset=".48" stopColor="#f2f8fc"/><stop offset="1" stopColor="#c8dce9"/></linearGradient>
              <linearGradient id="evergreen" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#2f8868"/><stop offset=".5" stopColor="#0e5a45"/><stop offset="1" stopColor="#073a35"/></linearGradient>
              <linearGradient id="gold-frame" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#f4dfae"/><stop offset=".5" stopColor="#b88b4b"/><stop offset="1" stopColor="#f7e8c4"/></linearGradient>
              <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#020b19" floodOpacity=".45"/></filter>
            </defs>
            <rect width="900" height="440" fill="url(#night-sky)"/>
            <ellipse cx="450" cy="190" rx="470" ry="250" fill="url(#winter-glow)"/>
            <g fill="#eaf4ff" opacity=".8">
              <circle cx="72" cy="48" r="2.5"/><circle cx="154" cy="98" r="1.8"/><circle cx="245" cy="42" r="2"/><circle cx="350" cy="82" r="1.5"/><circle cx="555" cy="47" r="2.2"/><circle cx="675" cy="80" r="1.8"/><circle cx="800" cy="38" r="2.4"/><circle cx="860" cy="130" r="1.5"/><circle cx="460" cy="132" r="1.6"/>
            </g>
            <path d="M0 246 105 177l78 45 102-92 105 105 94-81 96 81 106-112 94 89 120-65v130H0Z" fill="#284d75"/>
            <path d="m105 177 78 45-35-12-19 9-24-15-21 8-18-8ZM285 130l105 105-37-19-19 8-25-20-26 10-23-19ZM586 235l106-112 94 89-34-15-20 8-27-17-25 10-23-16Z" fill="#e8f2f7"/>
            <path d="M0 285q130-66 260-8t255-5q130-65 255-5t130-7v180H0Z" fill="#102e4c"/>
            <g filter="url(#soft-shadow)">
              <path d="M330 0v64M570 0v64" stroke="url(#gold-frame)" strokeWidth="3"/>
              <rect x="277" y="61" width="346" height="133" rx="12" fill="#0c2947" fillOpacity=".88" stroke="url(#gold-frame)" strokeWidth="3"/>
              <rect x="287" y="71" width="326" height="113" rx="8" fill="none" stroke="#e6d3ad" strokeOpacity=".5"/>
              <path d="M296 83h308" stroke="#d9bd88" strokeOpacity=".35"/>
              <text x="450" y="126" textAnchor="middle" fontFamily="Georgia,serif" fontSize="39" fontStyle="italic" fill="#fff8e9">Merry Christmas</text>
              <text x="450" y="157" textAnchor="middle" fontFamily="Georgia,serif" fontSize="17" letterSpacing="3" fill="#f1d8a8">&amp; HAPPY NEW YEAR</text>
              <path d="M405 169h90" stroke="#d7b879" strokeWidth="1"/>
            </g>
            <g transform="translate(88 218)">
              <path d="M42 0 0 83h26L-2 139h91L61 83h25Z" fill="url(#evergreen)"/>
              <path d="M42 0 26 35h14L12 77h20L7 118M42 0l16 35H44l28 42H51l25 41" fill="none" stroke="#75ad91" strokeOpacity=".65" strokeWidth="2"/>
              <path d="M15 57q27 9 54 0M4 91q38 12 76 0M-1 126q43 13 86 0" fill="none" stroke="#f8fcff" strokeWidth="7" strokeLinecap="round"/>
              <path d="M43 139v21" stroke="#8b694d" strokeWidth="9"/>
              <circle cx="26" cy="76" r="4" fill="#e7c27d"/><circle cx="58" cy="108" r="4" fill="#d9a8a0"/>
            </g>
            <g transform="translate(716 218) scale(.96)">
              <path d="M42 0 0 83h26L-2 139h91L61 83h25Z" fill="url(#evergreen)"/>
              <path d="M42 0 26 35h14L12 77h20L7 118M42 0l16 35H44l28 42H51l25 41" fill="none" stroke="#75ad91" strokeOpacity=".65" strokeWidth="2"/>
              <path d="M15 57q27 9 54 0M4 91q38 12 76 0M-1 126q43 13 86 0" fill="none" stroke="#f8fcff" strokeWidth="7" strokeLinecap="round"/>
              <path d="M43 139v21" stroke="#8b694d" strokeWidth="9"/>
              <circle cx="26" cy="76" r="4" fill="#e7c27d"/><circle cx="58" cy="108" r="4" fill="#d9a8a0"/>
            </g>
            <g transform="translate(0 0)">
              <path d="M0 300q110-20 220-2t220 0q120-17 230 0t230-1v142H0Z" fill="url(#ice-shelf)"/>
              <path d="M0 305q110-20 220-2t220 0q120-17 230 0t230-1" fill="none" stroke="#fff" strokeWidth="13"/>
              <path d="M0 322q16 13 22 42l8-1 5-30 15 42 8-1 3-35 17 28 7-1 3-24 18 38 8-1 5-33 16 26 8-1 5-29 18 40 8-1 3-35 17 26 8-1 5-24 16 36 8-1 4-31 18 24 8-1 5-25 16 34 8-1 5-27 18 25 8-1 4-35 17 42 8-1 5-29 17 27 8-1 4-24 18 34 8-1 5-30 17 24 8-1 4-24 18 34 8-1 5-31 18 24 8-1 4-25 18 35 8-1 5-30 18 24 8-1 5-27 18 37 8-1 4-31 18 24 8-1 5-26 18 36 8-1 5-29 18 24 8-1 5-26 18 34 8-1 4-28 18 23 8-1 5-25 18 33 8-1 4-30 18 23 8-1 4-25 18 34 8-1 4-30 18 24 8-1 5-25 18 34 8-1 4-30 18 24 8-1 5-25 18 34 8-1 4-28 18 24 8-1 5-24 18 32 8-1 4-28 18 22 8-1 4-22 18 30 8-1 5-26 18 20 8-1 4-20 18 28 8-1 4-24 18 19 8-1 4-18 18 25 8-1 4-22 18 18 8-1 4-17 18 23 8-1 4-20 18 18 8-1 4-16 18 20 8-1 4-18 18 15 8-1 4-14 18 18 8-1 4-15 18 13 8-1 4-13 18 14 8-1 4-12 18 11 8-1 4-10 18 10 8-1 4-8 18 8 8-1 4-6 18 5 8-1 4-4 18 3 8-1 4-2 18 1 8-1 4-1" fill="none" stroke="#d4e5ef" strokeWidth="5" strokeLinecap="round" opacity=".9"/>
              <path d="M0 345q180-8 360 0t360 0 180 0" fill="none" stroke="#fff" strokeWidth="2" opacity=".7"/>
            </g>
            <g transform="translate(300 270)" fill="#9b7049" stroke="#9b7049" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 27q15-14 39-8l22 11-9 8-25-3-16 7-16-5Z"/><path d="m14 24-7-18 12 10M45 20q4-18 15-19M54 8l7-8M55 8l-8-7" fill="none"/>
              <path d="m24 40-3 27m30-25 5 25" fill="none"/><path d="m66 29 14 2" fill="none"/>
              <path d="M103 24q16-14 40-8l22 11-9 8-25-3-16 7-16-5Z"/><path d="m109 21-7-18 12 10M140 17q4-18 15-19M149 5l7-8M150 5l-8-7" fill="none"/>
              <path d="m119 37-3 29m30-27 5 27" fill="none"/>
            </g>
            <g transform="translate(445 276)">
              <ellipse cx="0" cy="29" rx="22" ry="21" fill="#fff"/><circle cx="0" cy="2" r="15" fill="#fff"/><circle cx="-5" cy="-1" r="2" fill="#253d58"/><circle cx="5" cy="-1" r="2" fill="#253d58"/><path d="m0 4 13 3-13 3Z" fill="#e8a14e"/><path d="M-9-13q9-12 18 0" fill="none" stroke="#d9e8f2" strokeWidth="5"/><path d="M-18 23q18 12 36 0" fill="none" stroke="#dce8ee" strokeWidth="3"/>
            </g>
            <g fill="#f7fbff" opacity=".9"><circle cx="220" cy="248" r="2.5"/><circle cx="365" cy="230" r="2"/><circle cx="560" cy="247" r="2.5"/><circle cx="625" cy="232" r="2"/></g>
          </svg>
          <div className="xmas-snow" aria-hidden="true">{Array.from({length:28},(_,i)=><i key={i} style={{left:`${(i*31+9)%100}%`,animationDelay:`${(i%10)*-.8}s`,animationDuration:`${5+(i%5)}s`}} />)}</div>
          <button onClick={close} aria-label="Close festive offer" className="absolute right-3 top-3 z-20 rounded-full border border-white/30 bg-[#071b43]/55 p-2 text-white backdrop-blur-sm"><X className="h-4 w-4" /></button>
        </div>
        <div className="bg-[#102b50] px-5 pb-6 pt-5 text-center text-white sm:px-8">
          <p className="font-serif text-lg font-semibold text-[#ffe7b4]">Santa Claus is bringing a little extra glow</p>
          <p className="mt-1 text-[11px] text-[#f3f6fb]">A festive treat for your skin and someone you love.</p>
          <div className="mx-auto mt-4 grid max-w-[430px] grid-cols-3 gap-2">
            <div className="rounded-xl border border-[#e5d7b8] bg-[#f8f5eb] px-2 py-3 text-[#173a2d]"><div className="text-xl">🎁</div><p className="mt-1 text-[10px] font-semibold">Festive Duo</p><p className="mt-1 text-[9px] text-[#52685d]">2 face washes</p></div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2 py-3"><div className="text-xl">✨</div><p className="mt-1 text-[10px] font-semibold">Save ₹199</p><p className="mt-1 text-[9px] text-blue-100/65">Special bundle</p></div>
            <div className="rounded-xl border border-white/15 bg-white/[0.06] px-2 py-3"><div className="text-xl">❄️</div><p className="mt-1 text-[10px] font-semibold">Free delivery</p><p className="mt-1 text-[9px] text-blue-100/65">On prepaid orders</p></div>
          </div>
          <div className="mt-5 rounded-2xl bg-[#fffdf5] px-4 py-4 text-left text-[#10291f] ring-1 ring-[#e6d8b7]">
            <div className="flex items-center justify-between gap-3">
              <div><p className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#425b4d]">Christmas & New Year special</p><p className="mt-1 font-serif text-3xl font-semibold">₹699 <span className="align-middle text-sm font-normal text-[#657469] line-through">₹898</span></p></div>
              <span className="rounded-full bg-[#e2edda] px-3 py-1.5 text-[10px] font-extrabold text-[#173a2d]">SAVE ₹199</span>
            </div>
            <a href="#product-details" onClick={close} className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-[#123d2c] px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-[#1a4430]">Get the festive duo <ArrowRight className="h-4 w-4" /></a>
          </div>
          <button onClick={close} className="mt-3 w-full py-1 text-[11px] text-[#e4edf6] transition hover:text-white">Maybe later</button>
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
        @media (max-width: 480px) { .christmas-hero { height:245px; } .christmas-hero svg { object-position:center; } .festive-card { max-width:390px; } }\n        @media (prefers-reduced-motion: reduce) { .confetti-piece, .firework, .festive-card, .snowfall-layer span, .xmas-snow i { animation: none !important; } }
      `}</style>
    </div>
  );
}
