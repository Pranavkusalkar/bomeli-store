import React from "react";
import { MessageCircle, Instagram, Clock, ShieldCheck, ArrowRight } from "lucide-react";

export function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block mb-3">
            Official Concierge & Support
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            Connect With BOMELI
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-600/80 text-sm sm:text-base leading-relaxed">
            Have questions about the Glass Skin Foaming Face Wash or need instant order assistance? Reach out directly through our official channels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          {/* WhatsApp Direct Card */}
          <div className="bg-white p-8 rounded-3xl border border-sage-200 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-forest-900">
                Business WhatsApp
              </h3>
              <p className="text-xs sm:text-sm text-forest-700/80 leading-relaxed">
                Connect directly with our skincare concierge for quick inquiries, bulk orders, shipping status, and instant checkout assistance.
              </p>

              <div className="space-y-2 pt-2 text-xs text-forest-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-forest-900">Direct Number:</span>
                  <span className="font-mono text-sm font-semibold">+91 7028276964</span>
                </div>
                <div className="flex items-center gap-2 text-forest-600/70">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Available Monday through Saturday · Rapid Response</span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/917028276964?text=Hello%20BOMELI%20Skincare!%20I%20have%20an%20inquiry%20regarding%20the%20Glass%20Skin%20Foaming%20Face%20Wash."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-[#25D366] hover:bg-[#1fb355] text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition duration-200 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

          {/* Instagram Official Card */}
          <div className="bg-white p-8 rounded-3xl border border-sage-200 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 via-rose-500 to-purple-600 flex items-center justify-center text-white">
                <Instagram className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-forest-900">
                Official Instagram
              </h3>
              <p className="text-xs sm:text-sm text-forest-700/80 leading-relaxed">
                Follow our official social community for botanical ritual inspiration, behind-the-scenes formulation moments, and brand updates.
              </p>

              <div className="space-y-2 pt-2 text-xs text-forest-800">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-forest-900">Handle:</span>
                  <span className="font-mono text-sm font-semibold text-rose-700">@Bomeli_Skincare</span>
                </div>
                <div className="flex items-center gap-2 text-forest-600/70">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Official Verified Brand Profile</span>
                </div>
              </div>
            </div>

            <a
              href="https://www.instagram.com/Bomeli_Skincare/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-gradient-to-r from-purple-700 via-rose-600 to-amber-600 hover:opacity-95 text-white rounded-xl text-xs font-semibold uppercase tracking-wider flex items-center justify-center gap-2 transition duration-200 shadow-sm"
            >
              <Instagram className="w-4 h-4" />
              <span>Visit @Bomeli_Skincare</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </a>
          </div>

        </div>

      </div>
    </section>
  );
}
