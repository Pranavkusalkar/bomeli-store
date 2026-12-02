import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, ArrowRight, ShieldCheck, HeartHandshake } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-forest-900 text-ivory-100 border-t border-forest-800">
      {/* Top Banner */}
      <div className="border-b border-forest-800/80 py-8 bg-forest-800/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-700/60 flex items-center justify-center text-champagne-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ivory-100 font-serif">Original Botanical Formulation</h4>
              <p className="text-xs text-ivory-200/60">6 authentic herbal and skin-clarifying extracts</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-700/60 flex items-center justify-center text-champagne-400">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ivory-100 font-serif">Direct WhatsApp Concierge</h4>
              <p className="text-xs text-ivory-200/60">+91 7028276964 for personal order assistance</p>
            </div>
          </div>

          <div className="flex items-center justify-center md:justify-start gap-3">
            <div className="w-10 h-10 rounded-full bg-forest-700/60 flex items-center justify-center text-champagne-400">
              <HeartHandshake className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-semibold text-ivory-100 font-serif">Made for Everyday Rituals</h4>
              <p className="text-xs text-ivory-200/60">Gentle pH-balanced formula suited for men & women</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-5">
            <div className="relative w-52 h-14">
              <Image
                src="/brand/bomeli-logo-transparent.png"
                alt="BOMELI SKIN & HAIR CARE"
                fill
                className="object-contain filter brightness-0 invert"
              />
            </div>
            <p className="text-xs leading-relaxed text-ivory-200/75 max-w-sm">
              BOMELI is dedicated to thoughtful daily skincare rituals. Powered by botanicals and skin-nurturing vitamins, crafted to inspire quiet confidence and effortless glass skin radiance.
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href="https://www.instagram.com/Bomeli_Skincare/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-800 flex items-center justify-center text-champagne-400 hover:bg-forest-700 hover:text-ivory-100 transition"
                aria-label="Follow us on Instagram @Bomeli_Skincare"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/917028276964"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-forest-800 flex items-center justify-center text-[#25D366] hover:bg-[#25D366] hover:text-white transition"
                aria-label="Chat on WhatsApp +91 7028276964"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-serif text-sm tracking-wider uppercase text-champagne-400 font-semibold">
              Explore
            </h5>
            <ul className="space-y-2 text-xs text-ivory-200/80">
              <li>
                <Link href="#hero" className="hover:text-champagne-300 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#product" className="hover:text-champagne-300 transition">
                  Shop Face Wash
                </Link>
              </li>
              <li>
                <Link href="#ingredients" className="hover:text-champagne-300 transition">
                  Key Ingredients
                </Link>
              </li>
              <li>
                <Link href="#brand-philosophy" className="hover:text-champagne-300 transition">
                  Our Philosophy
                </Link>
              </li>
              <li>
                <Link href="#experience" className="hover:text-champagne-300 transition">
                  Product Experience
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories (Future-ready) */}
          <div className="md:col-span-2 space-y-3">
            <h5 className="font-serif text-sm tracking-wider uppercase text-champagne-400 font-semibold">
              Collections
            </h5>
            <ul className="space-y-2 text-xs text-ivory-200/80">
              <li className="flex items-center gap-1.5 font-medium text-ivory-100">
                <span>Face Wash</span>
                <span className="text-[10px] bg-champagne-500/20 text-champagne-300 px-1.5 py-0.2 rounded">Now Available</span>
              </li>
              <li className="text-ivory-200/40">Serums (Coming Soon)</li>
              <li className="text-ivory-200/40">Moisturisers (Coming Soon)</li>
              <li className="text-ivory-200/40">Sunscreen (Coming Soon)</li>
              <li className="text-ivory-200/40">Haircare (Coming Soon)</li>
            </ul>
          </div>

          {/* Customer Service & Policies */}
          <div className="md:col-span-3 space-y-3">
            <h5 className="font-serif text-sm tracking-wider uppercase text-champagne-400 font-semibold">
              Customer Care
            </h5>
            <ul className="space-y-2 text-xs text-ivory-200/80">
              <li>
                <a href="https://wa.me/917028276964" className="hover:text-champagne-300 transition flex items-center gap-1">
                  WhatsApp: +91 7028276964
                </a>
              </li>
              <li>
                <a href="https://www.instagram.com/Bomeli_Skincare/" target="_blank" rel="noopener noreferrer" className="hover:text-champagne-300 transition">
                  Instagram: @Bomeli_Skincare
                </a>
              </li>
              <li>
                <span className="text-ivory-200/60 cursor-pointer hover:text-ivory-100">Shipping & Returns Policy</span>
              </li>
              <li>
                <span className="text-ivory-200/60 cursor-pointer hover:text-ivory-100">Privacy Policy</span>
              </li>
              <li>
                <span className="text-ivory-200/60 cursor-pointer hover:text-ivory-100">Terms & Conditions</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-14 pt-8 border-t border-forest-800 text-xs text-ivory-200/50 flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} BOMELI SKIN & HAIR CARE. All rights reserved.</p>
          <p className="text-[11px] text-ivory-200/40">
            Crafted for pure, luminous everyday skin. Online-only exclusive store.
          </p>
        </div>
      </div>
    </footer>
  );
}
