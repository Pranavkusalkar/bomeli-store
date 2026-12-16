"use client";

import React, { FormEvent, useState } from "react";
import { MessageCircle, Instagram, Mail, ArrowUpRight, Send } from "lucide-react";

const WHATSAPP_NUMBER = "917028276964";

export function ContactSection() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const sendWhatsAppMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = encodeURIComponent(`Hello BOMELI, I'm ${name.trim()}. ${message.trim()}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  return (
    <section className="relative bg-ivory-100 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center"><span className="mb-3 inline-block rounded-full bg-sage-200/50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-champagne-700">Official customer support</span><h1 className="font-serif text-4xl tracking-tight text-forest-900 sm:text-5xl">We’re here to help.</h1><div className="mx-auto mb-4 mt-5 h-0.5 w-16 bg-champagne-500" /><p className="text-sm leading-7 text-forest-600/80 sm:text-base">Questions about a product, an order or your skincare routine? Choose a support channel or send us a WhatsApp message.</p></div>
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-3">
          <a href="https://wa.me/917028276964" target="_blank" rel="noopener noreferrer" className="group rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#25D366]/10 text-[#1FA855]"><MessageCircle className="h-6 w-6" /></span><h2 className="font-serif text-2xl text-forest-900">WhatsApp</h2><p className="mt-2 text-sm leading-6 text-forest-600">Chat with our team about products and orders.</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800">+91 70282 76964 <ArrowUpRight className="h-4 w-4" /></span></a>
          <a href="mailto:hello@bomeli.in?subject=BOMELI%20Customer%20Support" className="group rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-champagne-400/20 text-forest-800"><Mail className="h-6 w-6" /></span><h2 className="font-serif text-2xl text-forest-900">Email</h2><p className="mt-2 text-sm leading-6 text-forest-600">Write to us and include your order reference when relevant.</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800">hello@bomeli.in <ArrowUpRight className="h-4 w-4" /></span></a>
          <a href="https://www.instagram.com/Bomeli_Skincare/" target="_blank" rel="noopener noreferrer" className="group rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600"><Instagram className="h-6 w-6" /></span><h2 className="font-serif text-2xl text-forest-900">Instagram</h2><p className="mt-2 text-sm leading-6 text-forest-600">Follow BOMELI for product news and brand updates.</p><span className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-800">@Bomeli_Skincare <ArrowUpRight className="h-4 w-4" /></span></a>
        </div>
        <form onSubmit={sendWhatsAppMessage} className="mx-auto mt-8 max-w-3xl rounded-3xl border border-sage-200 bg-white p-6 shadow-sm sm:p-9">
          <div className="mb-6"><h2 className="font-serif text-2xl text-forest-900">Send us a message</h2><p className="mt-1 text-sm text-forest-600">This form opens WhatsApp with your message ready to send.</p></div>
          <div className="grid gap-4 sm:grid-cols-2"><label className="text-xs font-semibold text-forest-800">Your name<input required value={name} onChange={(event) => setName(event.target.value)} className="mt-2 w-full rounded-xl border border-sage-300 bg-ivory-50 px-4 py-3 text-sm font-normal outline-none focus:border-forest-700" placeholder="Enter your name" /></label><label className="text-xs font-semibold text-forest-800 sm:col-span-2">How can we help?<textarea required rows={4} value={message} onChange={(event) => setMessage(event.target.value)} className="mt-2 w-full rounded-xl border border-sage-300 bg-ivory-50 px-4 py-3 text-sm font-normal outline-none focus:border-forest-700" placeholder="Write your question or order query..." /></label></div>
          <button type="submit" className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest-800 px-6 py-4 text-xs font-semibold uppercase tracking-widest text-ivory-100 transition hover:bg-forest-700 sm:w-auto"><Send className="h-4 w-4" /> Continue on WhatsApp</button>
        </form>
      </div>
    </section>
  );
}
