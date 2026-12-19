"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { trackMetaEvent } from "@/lib/metaPixel";
import { CheckoutModal } from "@/components/checkout/CheckoutModal";
import { X, Plus, Minus, Trash2, ArrowRight, ShieldCheck, Sparkles } from "lucide-react";

export function CartDrawer() {
  const { cart, isOpen, closeCart, updateQuantity, removeFromCart, subtotal, totalItems, isCheckoutOpen, openCheckout, closeCheckout } = useCart();
  const [shopifyLoading, setShopifyLoading] = useState(false);
  const [shopifyError, setShopifyError] = useState("");
  const bogoDiscount = Math.min(1, Math.floor(totalItems / 2)) * 199;
  const displayedTotal = subtotal - bogoDiscount;

  const handleCheckoutClick = async () => {
    setShopifyError("");
    trackMetaEvent("InitiateCheckout", {
      content_type: "product",
      content_ids: cart.map((item) => item.product.shopifyVariantId || item.product.id),
      num_items: totalItems,
      value: displayedTotal,
      currency: "INR",
    });
    const lines = cart.map((item) => ({ merchandiseId: item.product.shopifyVariantId, quantity: item.quantity }));
    if (lines.some((line) => !line.merchandiseId)) {
      setShopifyError("Please refresh the product page and add the item again before checkout.");
      return;
    }
    setShopifyLoading(true);
    try {
      const response = await fetch("/api/shopify/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines }),
      });
      const result = await response.json();
      if (!response.ok || !result.cart?.checkoutUrl) throw new Error(result.error || "Shopify checkout could not be started.");
      const checkoutUrl = new URL(result.cart.checkoutUrl);
      if (checkoutUrl.protocol !== "https:") throw new Error("Shopify returned an invalid checkout URL.");
      window.location.assign(checkoutUrl.toString());
    } catch (error) {
      setShopifyError(error instanceof Error ? error.message : "Unable to start Shopify checkout.");
      setShopifyLoading(false);
    }
  };

  if (!isOpen && !isCheckoutOpen) return null;

  return (
    <>
      {isOpen && (
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-forest-900/60 backdrop-blur-sm transition-opacity"
          onClick={closeCart}
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <div className="w-screen max-w-md bg-ivory-100 shadow-2xl flex flex-col border-l border-champagne-500/20">
            {/* Header */}
            <div className="p-6 bg-forest-800 text-ivory-100 flex items-center justify-between border-b border-forest-700">
              <div>
                <h2 className="font-serif text-xl tracking-wide flex items-center gap-2">
                  Shopping Bag
                  <span className="text-xs bg-champagne-500 text-forest-900 px-2.5 py-0.5 rounded-full font-sans font-semibold">
                    {totalItems}
                  </span>
                </h2>
                <p className="text-xs text-champagne-400 mt-0.5">BOMELI SKIN & HAIR CARE</p>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-forest-700 transition text-ivory-100"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Contents */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-sage-200/50 flex items-center justify-center text-forest-600 mb-4">
                    <Sparkles className="w-8 h-8 text-champagne-600" />
                  </div>
                  <h3 className="font-serif text-xl text-forest-800 mb-1">Your bag is empty</h3>
                  <p className="text-sm text-forest-600/80 max-w-xs mb-6">
                    Discover our Glass Skin Foaming Face Wash to begin your luminous daily ritual.
                  </p>
                  <button
                    onClick={closeCart}
                    className="px-6 py-2.5 bg-forest-800 text-ivory-100 rounded-full font-medium text-xs tracking-wider uppercase hover:bg-forest-700 transition"
                  >
                    Explore Product
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="p-3 bg-white rounded-xl border border-sage-200/60 flex gap-3 items-center"
                    >
                      <div className="relative w-16 h-20 bg-ivory-200/60 rounded-lg overflow-hidden flex-shrink-0 flex items-center justify-center">
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-contain p-1"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-serif text-sm font-semibold text-forest-900 truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-xs text-forest-600/75 mb-2">{item.product.size}</p>

                        <div className="flex items-center justify-between">
                          <span className="font-medium text-forest-900 text-sm">
                            ₹{item.product.price}
                          </span>
                          {/* Quantity Adjuster */}
                          <div className="flex items-center border border-sage-200 rounded-lg overflow-hidden bg-ivory-50">
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1.5 hover:bg-sage-200 transition text-forest-800"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-2.5 text-xs font-semibold text-forest-900">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1.5 hover:bg-sage-200 transition text-forest-800"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-forest-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              )}
              {totalItems === 1 && (
                <div className="rounded-xl border border-sage-200 bg-white p-4 shadow-sm">
                  <div className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-champagne-600" />
                    <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-forest-600">Christmas & New Year glow deal</p>
                  </div>
                  <div className="mt-2">
                    <h3 className="font-serif text-xl font-semibold leading-tight text-forest-900">Your glow deserves a plus-one.</h3>
                    <p className="mt-1 text-xs leading-relaxed text-forest-700">Keep one. Gift one. Or make it your everyday glow ritual — get 2 face washes for ₹699.</p>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-sage-100 pt-3">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-xl font-semibold text-forest-900">₹699</span>
                      <span className="text-xs text-forest-500 line-through">₹898</span>
                      <span className="text-[10px] font-semibold text-forest-700">Save ₹199</span>
                    </div>
                  </div>
                  <button
                    onClick={() => updateQuantity(cart[0].product.id, 2)}
                    className="mt-3 w-full rounded-lg bg-forest-800 px-4 py-2.5 text-xs font-semibold tracking-wide text-ivory-100 transition hover:bg-forest-900"
                  >
                    Add second bottle <ArrowRight className="ml-1 inline h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {totalItems >= 2 && (
                <div className="rounded-xl border border-sage-200 bg-white px-3 py-2.5 text-xs text-forest-800">
                  <p className="font-semibold">Christmas & New Year offer applied</p>
                  <p className="mt-0.5 text-forest-600">Your festive glow pair is ready · You save ₹199.</p>
                </div>
              )}
            </div>

            {/* Footer & Checkout */}
            {cart.length > 0 && (
              <div className="p-5 bg-white border-t border-sage-200 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm text-forest-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-forest-900">₹{displayedTotal.toLocaleString("en-IN")} INR</span>
                  </div>
                  <div className="flex justify-between text-sm text-forest-600">
                    <span>Shipping</span>
                    <span className="text-forest-700 font-medium">Free (Promotional)</span>
                  </div>
                  <div className="flex justify-between text-base font-serif font-bold text-forest-900 pt-2 border-t border-sage-200">
                    <span>Total</span>
                    <span>₹{displayedTotal.toLocaleString("en-IN")} INR</span>
                  </div>
                </div>

                {shopifyError && <p role="alert" className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-3">{shopifyError}</p>}
                <button onClick={handleCheckoutClick} disabled={shopifyLoading} className="w-full py-3.5 bg-forest-800 hover:bg-forest-900 text-ivory-100 rounded-xl font-medium tracking-wide flex items-center justify-center gap-2 transition duration-200 shadow-md shadow-forest-900/10 disabled:opacity-60">
                  {shopifyLoading ? "Connecting to secure checkout..." : "Proceed to Shopify Checkout"}
                  {!shopifyLoading && <ArrowRight className="w-4 h-4 text-champagne-400" />}
                </button>

                <div className="flex items-center justify-center gap-2 text-[10px] text-forest-600/70 pt-0.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-champagne-600" />
                  <span>100% Genuine Botanical Formulation · Secure SSL Checkout</span>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
      )}

      {/* Checkout Modal — always rendered when isCheckoutOpen (Buy Now or Proceed to Checkout) */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={closeCheckout}
      />
    </>
  );
}
