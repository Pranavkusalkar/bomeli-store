"use client";

import React, { Suspense } from "react";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/navigation/Navbar";
import { Footer } from "@/components/navigation/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { PaymentResultModal } from "@/components/checkout/PaymentResultModal";
import { WhatsAppFAB } from "@/components/ui/WhatsAppFAB";

export function StorefrontLayout({ children }: { children: React.ReactNode }) {
  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-ivory-100 selection:bg-champagne-500 selection:text-forest-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        <Suspense fallback={null}>
          <PaymentResultModal />
        </Suspense>
        <WhatsAppFAB />
      </div>
    </CartProvider>
  );
}
