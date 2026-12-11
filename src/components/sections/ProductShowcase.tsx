"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { BOMELI_PRODUCT } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Zap, Check, Sparkles, Shield, Droplets, Leaf } from "lucide-react";

export function ProductShowcase() {
  const { addToCart, buyNow } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [addedAnimation, setAddedAnimation] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [shopifyVariantId, setShopifyVariantId] = useState<string | null>(null);
  const [shopifyPrice, setShopifyPrice] = useState(BOMELI_PRODUCT.price);
  const [shopifyCompareAtPrice, setShopifyCompareAtPrice] = useState(549);
  const [shopifyAvailable, setShopifyAvailable] = useState(true);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/shopify/products")
      .then((response) => {
        if (!response.ok) throw new Error("Shopify product request failed");
        return response.json();
      })
      .then((data) => {
        const product = data.products?.find((item: { handle?: string }) => item.handle === "bomeli-glass-skin-foaming-face-wash");
        const variant = product?.variants?.nodes?.[0];
        if (!product || !variant || cancelled) return;
        setShopifyVariantId(variant.id);
        setShopifyPrice(Number(variant.price?.amount ?? BOMELI_PRODUCT.price));
        setShopifyCompareAtPrice(Number(variant.compareAtPrice?.amount ?? 549));
        setShopifyAvailable(Boolean(variant.availableForSale && product.availableForSale));
      })
      .catch((error) => console.error("Could not load Shopify product:", error));
    return () => { cancelled = true; };
  }, []);

  const productImages = [
    { src: "/brand/bomeli-real-bottle-clean.png", alt: "BOMELI face wash bottle on a clean white background" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%201.png", alt: "BOMELI Glass Skin Foaming Face Wash product creative" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%202.png", alt: "BOMELI face wash product details" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%203.png", alt: "BOMELI face wash formula and benefits" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%204.png", alt: "BOMELI skincare product creative" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%205.png", alt: "BOMELI skincare product creative" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%206.png", alt: "BOMELI skincare product creative" },
    { src: "/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%207.png", alt: "BOMELI skincare product creative" },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveImage((current) => (current + 1) % productImages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  const handleAddToCart = () => {
    addToCart({ ...BOMELI_PRODUCT, shopifyVariantId: shopifyVariantId ?? undefined, price: shopifyPrice }, quantity);
    setAddedAnimation(true);
    setTimeout(() => setAddedAnimation(false), 2000);
  };

  const handleBuyNow = () => {
    buyNow({ ...BOMELI_PRODUCT, shopifyVariantId: shopifyVariantId ?? undefined, price: shopifyPrice }, quantity);
  };

  return (
    <section id="product" className="py-24 bg-ivory-100 relative overflow-hidden">
      {/* Decorative background foliage accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-sage-200/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 rounded-full bg-champagne-400/20 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block mb-3">
            Confirmed Star Product
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            Meet BOMELI Glass Skin Foaming Face Wash
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-600/80 text-sm sm:text-base leading-relaxed">
            Crafted for an effortless morning awakening and a calming evening cleanse. Infused with 6 active botanicals for radiant glass skin clarity.
          </p>
        </div>

        <div className="mb-12 max-w-5xl mx-auto">
          <Image src="/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%201.png" alt="BOMELI Glass Skin Foaming Face Wash premium product creative" width={1800} height={1200} priority className="w-full h-auto rounded-2xl shadow-lg" />
        </div>

        {/* Product Card / Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-sage-200/70">
          
          {/* Left: Product Real Image Frame */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl bg-white p-4 sm:p-6 flex items-center justify-center border border-sage-200/60 shadow-inner group overflow-hidden">
              <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                <span className="bg-forest-800 text-ivory-100 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
                  100% Genuine Formula
                </span>
                <span className="bg-champagne-500/90 text-forest-900 text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full shadow-sm">
                  100 ml / 3.38 fl. oz.
                </span>
              </div>

              <div className="relative w-full h-full">
                {productImages.map((image, index) => (
                  <div
                    key={image.src}
                    className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${index === activeImage ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                    aria-hidden={index !== activeImage}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 90vw, 40vw"
                      className="object-contain"
                    />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveImage((current) => (current - 1 + productImages.length) % productImages.length)}
                aria-label="Previous product image"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 border border-sage-200 shadow-md text-forest-900 hover:bg-white transition"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => setActiveImage((current) => (current + 1) % productImages.length)}
                aria-label="Next product image"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 border border-sage-200 shadow-md text-forest-900 hover:bg-white transition"
              >
                ›
              </button>
            </div>

            <p className="text-[11px] text-forest-600/70 mt-3 text-center">
              *Actual BOMELI product packaging photograph. Built-in micro-foamer pump for optimal lather.
            </p>
          </div>

          {/* Right: Product Details, Pricing, & Commerce Actions */}
          <div className="lg:col-span-6 space-y-6">
            
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase tracking-widest font-bold text-forest-600">
                  Daily Cleanser · Men & Women
                </span>
                <span className="inline-block w-1 h-1 rounded-full bg-forest-400" />
                <span className="text-xs text-forest-700 font-medium">{shopifyAvailable ? "In Stock" : "Currently Unavailable"}</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-forest-900">
                Glass Skin Foaming Face Wash
              </h3>
              <p className="text-sm text-forest-600 font-medium">
                Volume: 100 ml | 3.38 fl. oz.
              </p>
            </div>

            {/* Price block */}
            <div className="flex items-baseline gap-3 pb-4 border-b border-sage-200">
              <span className="font-serif text-4xl font-bold text-forest-900">₹{shopifyPrice}</span>
              <span className="text-sm text-forest-500 line-through">₹{shopifyCompareAtPrice}</span>
              <span className="text-[10px] uppercase tracking-wider font-bold text-forest-900 bg-champagne-400 px-2.5 py-1 rounded-full">{shopifyCompareAtPrice > shopifyPrice ? `${Math.round(((shopifyCompareAtPrice - shopifyPrice) / shopifyCompareAtPrice) * 100)}% OFF` : ""}</span>
              <span className="w-full text-xs uppercase tracking-wider text-forest-600/80 font-medium">INR (Inclusive of all taxes)</span>
            </div>

            {/* Product description placeholder (editable) */}
            <div className="space-y-3">
              <h4 className="text-xs uppercase tracking-widest font-semibold text-champagne-700">
                About The Formula
              </h4>
              <p className="text-xs sm:text-sm text-forest-700 leading-relaxed">
                {BOMELI_PRODUCT.descriptionPlaceholder}
              </p>
            </div>

            {/* Quick feature pill highlights */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-ivory-50 border border-sage-200/80 text-xs text-forest-800">
                <Leaf className="w-4 h-4 text-forest-600 flex-shrink-0" />
                <span>6 Natural Botanicals</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-ivory-50 border border-sage-200/80 text-xs text-forest-800">
                <Droplets className="w-4 h-4 text-forest-600 flex-shrink-0" />
                <span>Micro-Foaming Action</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-ivory-50 border border-sage-200/80 text-xs text-forest-800">
                <Sparkles className="w-4 h-4 text-forest-600 flex-shrink-0" />
                <span>Glass Skin Radiance</span>
              </div>
              <div className="flex items-center gap-2.5 p-2.5 rounded-xl bg-ivory-50 border border-sage-200/80 text-xs text-forest-800">
                <Shield className="w-4 h-4 text-forest-600 flex-shrink-0" />
                <span>pH Balanced & Gentle</span>
              </div>
            </div>

            {/* Quantity Selector & Add to Cart Controls */}
            <div className="pt-4 space-y-4">
              <div className="flex items-center gap-4">
                <label className="text-xs font-semibold uppercase tracking-wider text-forest-700">
                  Quantity:
                </label>
                <div className="flex items-center border border-sage-300 rounded-xl overflow-hidden bg-white shadow-sm">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="px-3.5 py-2 text-forest-800 hover:bg-sage-100 font-bold transition"
                    aria-label="Decrease quantity"
                  >
                    -
                  </button>
                  <span className="px-4 py-2 text-sm font-semibold text-forest-900">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="px-3.5 py-2 text-forest-800 hover:bg-sage-100 font-bold transition"
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <button
                  onClick={handleAddToCart}
                  className="w-full py-4 px-6 rounded-xl bg-forest-800 hover:bg-forest-900 text-ivory-100 font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-lg shadow-forest-900/15 transition duration-200 transform active:scale-[0.98]"
                >
                  {addedAnimation ? (
                    <>
                      <Check className="w-4 h-4 text-champagne-400" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4 text-champagne-400" />
                      <span>Add to Cart — ₹{shopifyPrice * quantity}</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleBuyNow}
                  className="w-full py-4 px-6 rounded-xl bg-champagne-500 hover:bg-champagne-600 text-forest-900 font-semibold text-xs uppercase tracking-widest flex items-center justify-center gap-2.5 shadow-md transition duration-200 transform active:scale-[0.98]"
                >
                  <Zap className="w-4 h-4 fill-forest-900" />
                  <span>Buy Now</span>
                </button>
              </div>

              {/* Quick WhatsApp order link */}
              <div className="text-center pt-2">
                <a
                  href={`https://wa.me/917028276964?text=${encodeURIComponent(
                    `Hello BOMELI! I want to order ${quantity}x BOMELI Glass Skin Foaming Face Wash (₹${
                      BOMELI_PRODUCT.price * quantity
                    } INR). Please confirm delivery.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-forest-700 hover:text-forest-900 underline underline-offset-4 font-medium"
                >
                  Prefer ordering directly over WhatsApp? Click here (+91 7028276964)
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
