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
              <linearGradient id="night-sky" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#07183b"/><stop offset="1" stopColor="#102b5b"/></linearGradient>
              <linearGradient id="snow-shelf" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#fff"/><stop offset="1" stopColor="#dce9f2"/></linearGradient>
              <filter id="sign-shadow" x="-30%" y="-30%" width="160%" height="180%"><feDropShadow dx="0" dy="9" stdDeviation="8" floodColor="#000" floodOpacity=".38"/></filter>
            </defs>
            <rect width="900" height="440" fill="url(#night-sky)"/>
            <g fill="#dce9f8" opacity=".55">
              <circle cx="80" cy="48" r="3"/><circle cx="170" cy="88" r="2"/><circle cx="270" cy="35" r="2"/><circle cx="640" cy="54" r="3"/><circle cx="770" cy="82" r="2"/><circle cx="840" cy="32" r="3"/><circle cx="520" cy="110" r="2"/><circle cx="350" cy="135" r="2"/>
            </g>
            <path d="M0 235q100-65 200-6t210-12q110-68 220 0t270-8v130H0Z" fill="#142e5b"/>
            <g stroke="#b58a54" strokeWidth="5"><path d="M330 0v85M570 0v85"/></g>
            <g filter="url(#sign-shadow)">
              <path d="M280 80h340v118H280Z" fill="#b99a72" stroke="#ead8b7" strokeWidth="8"/>
              <path d="M294 93h312v91H294Z" fill="#d8c5a5" stroke="#8d6e4d" strokeWidth="3"/>
              <path d="M302 119h296M302 151h296" stroke="#b49a79" strokeWidth="3" opacity=".65"/>
              <path d="M265 80h370v23H265Z" fill="#e4d2b1" stroke="#9b7a54" strokeWidth="4"/>
              <path d="M267 188h366v20H267Z" fill="#d9c5a4" stroke="#98754f" strokeWidth="4"/>
              <path d="M285 74q22 20 43 0t43 0 43 0 43 0 43 0 43 0 43 0 43 0" fill="none" stroke="#fff" strokeWidth="13" strokeLinecap="round"/>
              <path d="M279 191q22 16 44 0t44 0 44 0 44 0 44 0 44 0 44 0 44 0" fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round"/>
              <circle cx="292" cy="91" r="4" fill="#72573d"/><circle cx="608" cy="91" r="4" fill="#72573d"/>
              <text x="450" y="132" textAnchor="middle" fontFamily="Georgia,serif" fontSize="35" fontWeight="bold" fill="#fff8e8">Merry</text>
              <text x="450" y="169" textAnchor="middle" fontFamily="Georgia,serif" fontSize="35" fontWeight="bold" fill="#fff8e8">Christmas</text>
            </g>
            <g transform="translate(0 0)">
              <path d="M0 294q90-12 180 0t180 0 180 0 180 0 180 0v146H0Z" fill="url(#snow-shelf)"/>
              <path d="M0 313q18 23 34 0t34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0 34 0" fill="none" stroke="#fff" strokeWidth="14" strokeLinecap="round"/>
            </g>
            <g transform="translate(100 222)">
              <path d="M0 76 38 0l38 76H53l30 61H-7l30-61Z" fill="#087247"/><path d="M38 137v20" stroke="#8c6241" strokeWidth="8"/><path d="M12 80q26 10 52 0M4 113q34 13 68 0" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round"/>
              <circle cx="23" cy="73" r="4" fill="#f7cf71"/><circle cx="51" cy="105" r="4" fill="#e7b66e"/>
            </g>
            <g transform="translate(690 222)">
              <path d="M0 76 38 0l38 76H53l30 61H-7l30-61Z" fill="#087247"/><path d="M38 137v20" stroke="#8c6241" strokeWidth="8"/><path d="M12 80q26 10 52 0M4 113q34 13 68 0" stroke="#fff" strokeWidth="7" fill="none" strokeLinecap="round"/>
            </g>
            <g transform="translate(285 275)" fill="#9c7549" stroke="#9c7549" strokeWidth="4" strokeLinecap="round">
              <path d="M0 30q20-18 45-4l18 13-20 6-22-5-17 6-10-5Z"/><path d="M12 28 3 10l18 12M42 27q13-24 23-20l-6 20"/><path d="M15 43v26M42 43v26" fill="none"/>
              <path d="M88 25q21-18 46-4l18 13-20 6-22-5-17 6-10-5Z"/><path d="M100 23 91 5l18 12M130 22q13-24 23-20l-6 20"/><path d="M103 40v29M130 40v29" fill="none"/>
            </g>
            <g transform="translate(430 277)">
              <circle cx="0" cy="27" r="20" fill="#fff"/><circle cx="0" cy="0" r="14" fill="#fff"/><circle cx="-5" cy="-3" r="2" fill="#243b57"/><circle cx="5" cy="-3" r="2" fill="#243b57"/><path d="m0 2 13 3-13 3" fill="#e99b43"/><path d="M-8-14q8-10 16 0" fill="none" stroke="#d5e3ed" strokeWidth="5"/>
            </g>
            <g fill="#fff"><circle cx="220" cy="255" r="3"/><circle cx="365" cy="235" r="2"/><circle cx="560" cy="250" r="3"/><circle cx="625" cy="235" r="2"/></g>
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
