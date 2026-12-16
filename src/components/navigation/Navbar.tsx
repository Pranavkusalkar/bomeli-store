"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Search, Menu, X, ArrowUpRight } from "lucide-react";

export function Navbar() {
  const { openCart, totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const navLinks = [
    { label: "Home", href: "/" },
    { label: "Shop", href: "/shop#product-details" },
    { label: "Our Story", href: "/our-story" },
    { label: "Reviews", href: "/reviews" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 bg-ivory-100/90 backdrop-blur-md border-b border-champagne-500/20 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center">
            <nav aria-label="Main navigation" className="hidden md:flex items-center justify-self-start space-x-8">
              {navLinks.slice(0, 2).map((link) => (
                <Link key={link.label} href={link.href} className="text-xs uppercase tracking-widest text-forest-800 hover:text-champagne-700 font-medium transition duration-200">
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="col-start-2 row-start-1 flex items-center justify-center">
              <Link href="/" aria-label="BOMELI home" className="inline-block relative py-2 group">
                <div className="relative w-44 sm:w-56 h-12 flex items-center justify-center">
                  <Image src="/brand/bomeli-logo-transparent.png" alt="BOMELI SKIN & HAIR CARE" fill priority className="object-contain transition-transform duration-300 group-hover:scale-[1.02]" />
                </div>
              </Link>
            </div>

            <div className="hidden md:flex items-center justify-self-end space-x-7">
              {navLinks.slice(2).map((link) => (
                <Link key={link.label} href={link.href} className="text-xs uppercase tracking-widest text-forest-800 hover:text-champagne-700 font-medium transition duration-200">
                  {link.label}
                </Link>
              ))}
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-forest-800 hover:text-champagne-700 transition p-1.5" aria-label="Search">
                <Search className="w-4 h-4" />
              </button>
              <button onClick={openCart} className="relative flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-800 text-ivory-100 hover:bg-forest-700 transition" aria-label={`Open shopping bag, ${totalItems} items`}>
                <ShoppingBag className="w-3.5 h-3.5 text-champagne-400" />
                <span className="text-xs font-semibold tracking-wider">BAG</span>
                <span className="bg-champagne-500 text-forest-900 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold">{totalItems}</span>
              </button>
            </div>

            <div className="col-start-3 row-start-1 flex items-center justify-self-end space-x-3 md:hidden">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-forest-800 p-2" aria-label="Search"><Search className="w-4 h-4" /></button>
              <button onClick={openCart} className="relative p-2 text-forest-800" aria-label={`Open shopping bag, ${totalItems} items`}>
                <ShoppingBag className="w-5 h-5" />
                {totalItems > 0 && <span className="absolute top-1 right-1 bg-forest-800 text-ivory-100 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-bold">{totalItems}</span>}
              </button>
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-forest-800 p-2" aria-label="Toggle menu">
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {searchOpen && (
          <div className="border-t border-champagne-500/20 bg-ivory-50 px-4 py-4 animate-in fade-in slide-in-from-top-2 duration-200">
            <form action="/shop" method="get" className="max-w-2xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-forest-600/60" />
              <input type="search" name="q" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search products..." aria-label="Search products" className="flex-1 bg-transparent border-none outline-none text-forest-900 placeholder-forest-600/50 text-sm font-sans" autoFocus />
              <button type="submit" className="text-xs text-forest-700 hover:text-forest-900 uppercase tracking-wider font-semibold">Search</button>
              <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="text-xs text-forest-600 hover:text-forest-900 uppercase tracking-wider font-medium">Close</button>
            </form>
            {searchQuery.trim() && (
              <div className="max-w-2xl mx-auto mt-3 p-3 bg-white rounded-lg border border-sage-200 text-xs text-forest-800 flex items-center justify-between gap-3">
                <span>Search BOMELI products for “{searchQuery}”.</span>
                <Link href={`/shop?q=${encodeURIComponent(searchQuery)}`} onClick={() => setSearchOpen(false)} className="text-forest-700 font-semibold flex items-center gap-1 hover:underline">View results <ArrowUpRight className="w-3 h-3" /></Link>
              </div>
            )}
          </div>
        )}

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-champagne-500/20 bg-ivory-100 px-6 py-6 space-y-4">
            <nav aria-label="Mobile navigation" className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link key={link.label} href={link.href} onClick={() => setMobileMenuOpen(false)} className="text-sm font-serif text-forest-900 hover:text-champagne-700 py-1 transition">{link.label}</Link>
              ))}
            </nav>
            <div className="pt-4 border-t border-sage-200 flex flex-col gap-2">
              <a href="https://wa.me/917028276964" target="_blank" rel="noopener noreferrer" className="w-full py-2.5 text-center text-xs font-semibold uppercase tracking-wider bg-forest-800 text-ivory-100 rounded-lg">WhatsApp Concierge (+91 7028276964)</a>
              <a href="https://www.instagram.com/Bomeli_Skincare/" target="_blank" rel="noopener noreferrer" className="w-full py-2 text-center text-xs text-forest-700 hover:underline">Follow @Bomeli_Skincare</a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
