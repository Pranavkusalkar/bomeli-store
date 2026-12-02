"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const WA_NUMBER = "917028276964";
const WA_MESSAGE = encodeURIComponent(
  "Hello BOMELI! I'm interested in ordering the Glass Skin Foaming Face Wash. Please help me."
);
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${WA_MESSAGE}`;

export function WhatsAppFAB() {
  const [visible, setVisible] = useState(false);
  const [tooltipOpen, setTooltipOpen] = useState(false);

  // Show FAB after user scrolls 300px
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-show tooltip after 5 seconds for first visit
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!sessionStorage.getItem("wa_tooltip_shown")) {
        setTooltipOpen(true);
        sessionStorage.setItem("wa_tooltip_shown", "1");
        setTimeout(() => setTooltipOpen(false), 5000);
      }
    }, 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Tooltip bubble */}
      {tooltipOpen && (
        <div className="relative bg-white border border-sage-200 rounded-2xl shadow-xl px-4 py-3 max-w-[220px] animate-in fade-in slide-in-from-bottom-3 duration-300">
          <button
            onClick={() => setTooltipOpen(false)}
            className="absolute top-1.5 right-2 text-forest-500 hover:text-forest-900"
            aria-label="Dismiss"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <p className="text-xs text-forest-800 leading-relaxed pr-4">
            <strong className="text-forest-900">Need help?</strong><br />
            Chat with us on WhatsApp for instant support & ordering!
          </p>
          {/* Triangle pointer */}
          <div className="absolute -bottom-2 right-6 w-4 h-2 overflow-hidden">
            <div className="w-3 h-3 bg-white border-r border-b border-sage-200 rotate-45 mx-auto -translate-y-1.5" />
          </div>
        </div>
      )}

      {/* FAB Button */}
      <a
        href={WA_LINK}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        onClick={() => setTooltipOpen(false)}
        className="group flex items-center gap-0 overflow-hidden rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 hover:shadow-[#25D366]/50 transition-all duration-300 hover:gap-2 hover:pr-4"
        style={{ minWidth: "52px", height: "52px" }}
      >
        <span className="flex items-center justify-center w-[52px] h-[52px] flex-shrink-0">
          {/* WhatsApp SVG icon */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            className="w-7 h-7 fill-white"
            aria-hidden="true"
          >
            <path d="M24 4C12.954 4 4 12.954 4 24c0 3.73 1.015 7.223 2.785 10.213L4 44l10.082-2.743A19.924 19.924 0 0 0 24 44c11.046 0 20-8.954 20-20S35.046 4 24 4zm0 36a16 16 0 0 1-8.19-2.258l-.586-.354-6.084 1.655 1.681-5.924-.38-.608A15.95 15.95 0 0 1 8 24c0-8.837 7.163-16 16-16s16 7.163 16 16-7.163 16-16 16zm8.773-11.618c-.48-.24-2.84-1.4-3.28-1.56-.44-.16-.76-.24-1.08.24-.32.48-1.24 1.56-1.52 1.88-.28.32-.56.36-1.04.12-.48-.24-2.024-.746-3.855-2.38-1.425-1.272-2.387-2.843-2.667-3.323-.28-.48-.03-.74.21-.98.218-.215.48-.56.72-.84.24-.28.32-.48.48-.8.16-.32.08-.6-.04-.84-.12-.24-1.08-2.6-1.48-3.56-.389-.936-.784-.808-1.08-.823l-.92-.016c-.32 0-.84.12-1.28.6s-1.68 1.64-1.68 4s1.72 4.64 1.96 4.96c.24.32 3.38 5.16 8.2 7.24 1.147.496 2.043.792 2.74 1.013 1.152.366 2.2.315 3.028.19.924-.138 2.84-1.16 3.24-2.28.4-1.12.4-2.08.28-2.28-.12-.2-.44-.32-.92-.56z" />
          </svg>
        </span>
        <span className="text-xs font-semibold tracking-wide whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 max-w-0 group-hover:max-w-xs overflow-hidden">
          Chat with Us
        </span>
      </a>
    </div>
  );
}
