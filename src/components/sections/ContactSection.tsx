import React from "react";
import { MessageCircle, Instagram, Mail, ArrowUpRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="bg-ivory-100 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-12 max-w-2xl text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.24em] text-champagne-700">Customer care</p>
          <h2 className="font-serif text-3xl tracking-tight text-forest-900 sm:text-4xl">Choose how to reach us.</h2>
          <p className="mt-4 text-sm leading-7 text-forest-600 sm:text-base">
            Need help with a product, an order or a delivery? Send us a message and include your order number when relevant.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl gap-5 md:grid-cols-3">
          <a href="https://wa.me/917028276964?text=Hello%20BOMELI%2C%20I%20need%20help." target="_blank" rel="noopener noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <MessageCircle className="h-7 w-7 text-[#25D366]" />
            <h3 className="mt-6 font-serif text-2xl text-forest-900">WhatsApp</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-forest-600">For order assistance, delivery questions and product enquiries.</p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900">+91 70282 76964 <ArrowUpRight className="h-4 w-4" /></span>
          </a>
          <a href="mailto:hello@bomeli.in" className="group flex min-h-64 flex-col rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Mail className="h-7 w-7 text-champagne-700" />
            <h3 className="mt-6 font-serif text-2xl text-forest-900">Email</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-forest-600">For detailed questions, business enquiries or written support.</p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900">hello@bomeli.in <ArrowUpRight className="h-4 w-4" /></span>
          </a>
          <a href="https://www.instagram.com/Bomeli_Skincare/" target="_blank" rel="noopener noreferrer" className="group flex min-h-64 flex-col rounded-3xl border border-sage-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
            <Instagram className="h-7 w-7 text-rose-600" />
            <h3 className="mt-6 font-serif text-2xl text-forest-900">Instagram</h3>
            <p className="mt-2 flex-1 text-sm leading-6 text-forest-600">Follow brand updates and send us a direct message.</p>
            <span className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-900">@Bomeli_Skincare <ArrowUpRight className="h-4 w-4" /></span>
          </a>
        </div>
      </div>
    </section>
  );
}
