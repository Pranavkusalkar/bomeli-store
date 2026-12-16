import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Instagram, MessageCircle, Mail, ShieldCheck } from "lucide-react";

const exploreLinks = [
  { label: "Home", href: "/" }, { label: "Shop all products", href: "/shop" },
  { label: "Our story", href: "/about" }, { label: "Customer reviews", href: "/reviews" },
  { label: "Contact us", href: "/contact" },
];
const policyLinks = [
  { label: "Shipping & delivery", href: "/policies#shipping" },
  { label: "Returns & refunds", href: "/policies#returns" },
  { label: "Privacy policy", href: "/policies#privacy" },
  { label: "Terms & conditions", href: "/policies#terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-forest-800 bg-forest-900 text-ivory-100">
      <div className="border-b border-forest-800/80 bg-forest-800/40 py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 px-4 text-center sm:grid-cols-3 sm:px-6 sm:text-left lg:px-8">
          <div className="flex items-center justify-center gap-3 sm:justify-start"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-champagne-400"><ShieldCheck className="h-5 w-5" /></span><div><h4 className="text-sm font-semibold">Thoughtful daily skincare</h4><p className="text-xs text-ivory-200/60">Made for everyday rituals</p></div></div>
          <a href="https://wa.me/917028276964" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-3 transition hover:text-champagne-300 sm:justify-start"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-[#25D366]"><MessageCircle className="h-5 w-5" /></span><div><h4 className="text-sm font-semibold">WhatsApp support</h4><p className="text-xs text-ivory-200/60">+91 70282 76964</p></div></a>
          <a href="mailto:hello@bomeli.in" className="flex items-center justify-center gap-3 transition hover:text-champagne-300 sm:justify-start"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-700 text-champagne-400"><Mail className="h-5 w-5" /></span><div><h4 className="text-sm font-semibold">Email support</h4><p className="text-xs text-ivory-200/60">hello@bomeli.in</p></div></a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5"><Link href="/" className="relative block h-14 w-52" aria-label="BOMELI home"><Image src="/brand/bomeli-logo-transparent.png" alt="BOMELI Skin & Hair Care" fill className="object-contain object-left brightness-0 invert" /></Link><p className="max-w-sm text-xs leading-6 text-ivory-200/70">Thoughtful skincare rituals, botanical inspiration and everyday care from BOMELI.</p><div className="flex gap-3 pt-1"><a href="https://www.instagram.com/Bomeli_Skincare/" target="_blank" rel="noopener noreferrer" aria-label="BOMELI on Instagram" className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-champagne-400 transition hover:bg-forest-700"><Instagram className="h-4 w-4" /></a><a href="https://wa.me/917028276964" target="_blank" rel="noopener noreferrer" aria-label="BOMELI on WhatsApp" className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-[#25D366] transition hover:bg-forest-700"><MessageCircle className="h-4 w-4" /></a><a href="mailto:hello@bomeli.in" aria-label="Email BOMELI" className="flex h-9 w-9 items-center justify-center rounded-full bg-forest-800 text-champagne-400 transition hover:bg-forest-700"><Mail className="h-4 w-4" /></a></div></div>
          <div className="md:col-span-3"><h5 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-400">Explore</h5><ul className="space-y-3 text-xs text-ivory-200/75">{exploreLinks.map((link) => <li key={link.href}><Link href={link.href} className="transition hover:text-champagne-300">{link.label}</Link></li>)}</ul></div>
          <div className="md:col-span-4"><h5 className="mb-4 text-xs font-semibold uppercase tracking-[0.18em] text-champagne-400">Customer information</h5><ul className="space-y-3 text-xs text-ivory-200/75">{policyLinks.map((link) => <li key={link.href}><Link href={link.href} className="transition hover:text-champagne-300">{link.label}</Link></li>)}</ul></div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-forest-800 pt-6 text-center text-[11px] text-ivory-200/45 sm:flex-row sm:text-left"><p>© {new Date().getFullYear()} BOMELI Skincare. All rights reserved.</p><p>Crafted for everyday skincare rituals.</p></div>
      </div>
    </footer>
  );
}
