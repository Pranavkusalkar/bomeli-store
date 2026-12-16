"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { BOMELI_PRODUCT } from "@/data/products";
import { CustomerReviews } from "@/components/sections/CustomerReviews";
import { ArrowLeft, Check, Loader2, ShoppingBag, ShieldCheck, Truck, Star } from "lucide-react";

type Variant = { id: string; title: string; availableForSale?: boolean; price?: { amount?: string; currencyCode?: string }; compareAtPrice?: { amount?: string; currencyCode?: string } | null };
type Product = { id: string; handle: string; title: string; description?: string; availableForSale?: boolean; featuredImage?: { url: string; altText?: string } | null; variants?: { nodes: Variant[] } };

function money(value?: string) {
  if (!value) return "Price unavailable";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(value));
}

export function ShopifyProductDetail({ handle }: { handle: string }) {
  const { addToCart, buyNow } = useCart();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [variantId, setVariantId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");

  useEffect(() => {
    fetch("/api/shopify/products")
      .then((response) => { if (!response.ok) throw new Error("Unable to load this product."); return response.json(); })
      .then((data) => {
        const found = (data.products || []).find((item: Product) => item.handle === handle) as Product | undefined;
        if (!found) throw new Error("We could not find this product in the BOMELI collection.");
        setProduct(found);
        const firstAvailable = found.variants?.nodes?.find((variant) => variant.availableForSale) || found.variants?.nodes?.[0];
        setVariantId(firstAvailable?.id || "");
      })
      .catch((reason: Error) => setError(reason.message))
      .finally(() => setLoading(false));
  }, [handle]);

  const selectedVariant = useMemo(() => product?.variants?.nodes?.find((variant) => variant.id === variantId), [product, variantId]);
  const price = selectedVariant?.price?.amount;
  const compareAt = selectedVariant?.compareAtPrice?.amount;
  const isCurrentFlagship = product?.handle === BOMELI_PRODUCT.id;
  const soldOut = !product?.availableForSale || !selectedVariant?.availableForSale;

  const currentProductForCart = () => {
    if (!product || !selectedVariant) return BOMELI_PRODUCT;
    return { ...BOMELI_PRODUCT, shopifyVariantId: selectedVariant.id, name: product.title, price: Number(price || BOMELI_PRODUCT.price) };
  };

  const handleAddToBag = () => {
    if (!product || !selectedVariant || soldOut || !isCurrentFlagship) return;
    addToCart(currentProductForCart(), quantity);
    setNotice("Added to your bag.");
  };

  const handleBuyNow = async () => {
    if (!product || !selectedVariant || soldOut) return;
    setBusy(true);
    setError("");
    try {
      if (isCurrentFlagship) {
        buyNow(currentProductForCart(), quantity);
        setNotice("Your item is in the bag. Review it and continue to checkout.");
        setBusy(false);
        return;
      }
      const response = await fetch("/api/shopify/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lines: [{ merchandiseId: selectedVariant.id, quantity }] }),
      });
      const data = await response.json();
      if (!response.ok || !data.cart?.checkoutUrl) throw new Error(data.error || "Shopify checkout could not be started.");
      window.location.assign(data.cart.checkoutUrl);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Something went wrong. Please try again.");
      setBusy(false);
    }
  };

  if (loading) return <div className="bg-ivory-100 px-4 py-28 text-center text-sm text-forest-600">Loading product details…</div>;
  if (error || !product) return <div className="bg-ivory-100 px-4 py-24 text-center"><h1 className="font-serif text-3xl text-forest-900">Product unavailable</h1><p className="mt-3 text-sm text-forest-600">{error || "This product is not available."}</p><Link href="/shop" className="mt-6 inline-flex rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white">Back to shop</Link></div>;

  return (
    <>
    <section className="bg-ivory-100 py-10 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link href="/shop" className="mb-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-forest-700 transition hover:text-champagne-700"><ArrowLeft className="h-4 w-4" /> Back to shop</Link>
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-square overflow-hidden rounded-3xl border border-sage-200 bg-white p-8 sm:p-12"><Image src={product.featuredImage?.url || "/brand/product-bottle.png"} alt={product.featuredImage?.altText || product.title} fill unoptimized priority sizes="(max-width: 1024px) 95vw, 50vw" className="object-contain p-6" /></div>
          <div className="flex flex-col justify-center">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-champagne-700">BOMELI skincare</p>
            <h1 className="mt-3 font-serif text-4xl leading-tight text-forest-900 sm:text-5xl">{product.title}</h1>
            {isCurrentFlagship && <a href="/reviews" className="mb-3 inline-flex items-center gap-2 text-xs text-forest-700 transition hover:text-champagne-700"><span className="flex gap-0.5 text-champagne-600">{Array.from({ length: 5 }).map((_, index) => <Star key={index} className="h-3.5 w-3.5 fill-current" />)}</span><strong className="text-forest-900">4.9/5</strong><span>Customer rating · Read reviews</span></a>}
            <div className="mt-5 flex flex-wrap items-baseline gap-3 border-b border-sage-200 pb-5"><span className="font-serif text-3xl font-semibold text-forest-900">{money(price)}</span>{compareAt && Number(compareAt) > Number(price) && <span className="text-sm text-forest-500 line-through">{money(compareAt)}</span>}<span className="text-xs text-forest-600">Price shown by Shopify</span></div>
            {product.variants?.nodes && product.variants.nodes.length > 1 && <label className="mt-6 block text-xs font-semibold uppercase tracking-wider text-forest-800">Choose an option<select value={variantId} onChange={(event) => setVariantId(event.target.value)} className="mt-2 block w-full rounded-xl border border-sage-300 bg-white px-4 py-3 text-sm font-normal text-forest-900">{product.variants.nodes.map((variant) => <option key={variant.id} value={variant.id}>{variant.title} {variant.availableForSale ? "" : "— Sold out"}</option>)}</select></label>}
            <p className="mt-6 whitespace-pre-line text-sm leading-7 text-forest-700">{product.description || "Discover the BOMELI approach to everyday skincare."}</p>
            <div className="mt-6 flex flex-wrap gap-4 text-xs text-forest-700"><span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-forest-600" /> Secure checkout</span><span className="inline-flex items-center gap-2"><Truck className="h-4 w-4 text-forest-600" /> Delivery details at checkout</span></div>
            <div className="mt-8 flex items-center gap-4"><span className="text-xs font-semibold uppercase tracking-wider text-forest-700">Qty</span><div className="flex items-center overflow-hidden rounded-xl border border-sage-300 bg-white"><button type="button" onClick={() => setQuantity((value) => Math.max(1, value - 1))} className="px-4 py-3 text-forest-900" aria-label="Decrease quantity">−</button><span className="min-w-8 text-center text-sm font-semibold text-forest-900">{quantity}</span><button type="button" onClick={() => setQuantity((value) => Math.min(50, value + 1))} className="px-4 py-3 text-forest-900" aria-label="Increase quantity">+</button></div></div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {isCurrentFlagship && <button type="button" disabled={soldOut} onClick={handleAddToBag} className="flex items-center justify-center gap-2 rounded-xl border border-forest-800 px-5 py-4 text-xs font-semibold uppercase tracking-widest text-forest-900 transition hover:bg-forest-50 disabled:cursor-not-allowed disabled:opacity-50"><ShoppingBag className="h-4 w-4" /> Add to bag</button>}
              <button type="button" disabled={soldOut || busy} onClick={handleBuyNow} className={`flex items-center justify-center gap-2 rounded-xl bg-forest-800 px-5 py-4 text-xs font-semibold uppercase tracking-widest text-ivory-100 transition hover:bg-forest-700 disabled:cursor-not-allowed disabled:opacity-50 ${isCurrentFlagship ? "" : "sm:col-span-2"}`}>{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Check className="h-4 w-4 text-champagne-400" />} {soldOut ? "Sold out" : isCurrentFlagship ? "Buy now" : "Continue to secure checkout"}</button>
            </div>
            {notice && <p role="status" className="mt-4 rounded-xl bg-sage-100 px-4 py-3 text-sm text-forest-800">{notice}</p>}
            {error && <p role="alert" className="mt-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            {isCurrentFlagship && <p className="mt-3 text-xs leading-5 text-forest-500">Your flagship product uses the existing BOMELI bag and checkout experience.</p>}
          </div>
        </div>
      </div>
    </section>
    <CustomerReviews />
    </>
  );
}
