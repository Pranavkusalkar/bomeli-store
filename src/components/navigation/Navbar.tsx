"use client";

import React, { FormEvent, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Shop", href: "/shop" },
  { label: "Our Story", href: "/about" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const { openCart, totalItems } = useCart();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    router.push(query ? `/shop?search=${encodeURIComponent(query)}` : "/shop");
    setSearchOpen(false);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-champagne-500/20 bg-ivory-100/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-4">
          <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
            {navLinks.slice(0, 2).map((link) => <Link key={link.href} href={link.href} className="text-[11px] font-semibold uppercase tracking-[0.18em] text-forest-800 transition hover:text-champagne-700">{link.label}</Link>)}
          </nav>

          <Link href="/" className="relative flex h-12 w-40 flex-shrink-0 items-center justify-center sm:w-48" aria-label="BOMELI home">
            <Image src="/brand/bomeli-logo-transparent.png" alt="BOMELI Skin & Hair Care" fill priority className="object-contain" sizes="192px" />
          </Link>

          <div className="hidden items-center gap-6 md:flex">
            {navLinks.slice(2).map((link) => <Link key={link.href} href={link.href} className="text-[11px] font-semibold uppercase tracking-[0.16em] text-forest-800 transition hover:text-champagne-700">{link.label}</Link>)}
            <button type="button" onClick={() => setSearchOpen((value) => !value)} className="p-2 text-forest-800 transition hover:text-champagne-700" aria-label="Search products"><Search className="h-4 w-4" /></button>
            <button type="button" onClick={openCart} className="relative flex items-center gap-2 rounded-full bg-forest-800 px-3.5 py-2 text-ivory-100 transition hover:bg-forest-700" aria-label={`Open shopping bag, ${totalItems} items`}>
              <ShoppingBag className="h-4 w-4 text-champagne-400" /><span className="text-[10px] font-semibold tracking-widest">BAG</span><span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-champagne-500 px-1 text-[10px] font-bold text-forest-900">{totalItems}</span>
            </button>
          </div>

          <div className="flex items-center gap-1 md:hidden">
            <button type="button" onClick={() => setSearchOpen((value) => !value)} className="p-2 text-forest-800" aria-label="Search products"><Search className="h-5 w-5" /></button>
            <button type="button" onClick={openCart} className="relative p-2 text-forest-800" aria-label="Open shopping bag"><ShoppingBag className="h-5 w-5" />{totalItems > 0 && <span className="absolute right-0.5 top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-forest-800 px-1 text-[9px] font-bold text-white">{totalItems}</span>}</button>
            <button type="button" onClick={() => setMobileMenuOpen((value) => !value)} className="p-2 text-forest-800" aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}>{mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button>
          </div>
        </div>
      </div>

      {searchOpen && <form onSubmit={submitSearch} className="border-t border-champagne-500/20 bg-white px-4 py-4"><div className="mx-auto flex max-w-2xl items-center gap-3"><Search className="h-4 w-4 text-forest-500" /><input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} autoFocus placeholder="Search products..." aria-label="Search products" className="min-w-0 flex-1 bg-transparent text-sm text-forest-900 outline-none placeholder:text-forest-500/60" /><button type="submit" className="rounded-full bg-forest-800 px-4 py-2 text-[10px] font-semibold uppercase tracking-widest text-white">Search</button></div></form>}

      {mobileMenuOpen && <div className="border-t border-champagne-500/20 bg-ivory-100 px-6 py-5 md:hidden"><nav className="flex flex-col gap-4" aria-label="Mobile navigation">{navLinks.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-medium text-forest-900">{link.label}</Link>)}</nav><div className="mt-5 border-t border-sage-200 pt-4"><a href="https://wa.me/917028276964" target="_blank" rel="noopener noreferrer" className="block rounded-lg bg-forest-800 px-4 py-3 text-center text-xs font-semibold uppercase tracking-wider text-white">Chat on WhatsApp</a></div></div>}
    </header>
  );
}
