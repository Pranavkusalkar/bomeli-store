"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf, Search } from "lucide-react";

type ShopifyVariant = { id: string; price?: { amount?: string; currencyCode?: string }; availableForSale?: boolean };
type ShopifyProduct = {
  id: string; handle: string; title: string; description?: string; productType?: string;
  availableForSale?: boolean; featuredImage?: { url: string; altText?: string } | null;
  priceRange?: { minVariantPrice?: { amount: string; currencyCode: string } };
  compareAtPriceRange?: { maxVariantPrice?: { amount: string; currencyCode: string } };
  variants?: { nodes: ShopifyVariant[] };
};

function formatPrice(amount?: string) {
  if (!amount) return "Price unavailable";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(Number(amount));
}

export function ShopCatalogue() {
  const [products, setProducts] = useState<ShopifyProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setSearch(params.get("search") || "");
    fetch("/api/shopify/products")
      .then((response) => { if (!response.ok) throw new Error("Products are temporarily unavailable."); return response.json(); })
      .then((data) => setProducts(Array.isArray(data.products) ? data.products : []))
      .catch((reason: Error) => setError(reason.message || "Unable to load products right now."))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(() => {
    const uniqueCategories = Array.from(new Set(products.map((product) => product.productType?.trim()).filter((value): value is string => Boolean(value))));
    return ["All", ...uniqueCategories];
  }, [products]);
  const filteredProducts = useMemo(() => {
    const term = search.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory = category === "All" || product.productType === category;
      const matchesSearch = !term || [product.title, product.description, product.productType].some((value) => value?.toLowerCase().includes(term));
      return matchesCategory && matchesSearch;
    });
  }, [products, search, category]);

  return (
    <section className="bg-ivory-100 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-sage-200/60 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-forest-800"><Leaf className="h-3.5 w-3.5" /> The BOMELI collection</span>
          <h1 className="mt-5 font-serif text-4xl tracking-tight text-forest-900 sm:text-5xl">Explore the collection</h1>
          <p className="mt-4 text-sm leading-7 text-forest-600 sm:text-base">Thoughtful skincare for the rituals you return to every day.</p>
        </div>

        <div className="mx-auto mt-9 flex max-w-lg items-center gap-3 rounded-full border border-sage-300 bg-white px-5 py-3 shadow-sm">
          <Search className="h-4 w-4 flex-shrink-0 text-forest-500" />
          <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search the collection" aria-label="Search products" className="w-full bg-transparent text-sm text-forest-900 outline-none placeholder:text-forest-500/60" />
        </div>

        {!loading && !error && products.length > 0 && <div className="mt-5 flex flex-wrap justify-center gap-2">{categories.map((item) => <button key={item} type="button" onClick={() => setCategory(item)} className={`rounded-full border px-4 py-2 text-[10px] font-semibold uppercase tracking-widest transition ${category === item ? "border-forest-800 bg-forest-800 text-white" : "border-sage-300 bg-white text-forest-700 hover:border-forest-700"}`}>{item === "All" ? "All products" : item}</button>)}</div>}

        {loading && <div className="py-20 text-center text-sm text-forest-600">Loading the BOMELI collection…</div>}
        {!loading && error && <div className="mx-auto mt-12 max-w-xl rounded-2xl border border-sage-300 bg-white p-8 text-center"><h2 className="font-serif text-2xl text-forest-900">The collection is taking a moment</h2><p className="mt-2 text-sm text-forest-600">{error}</p><button type="button" onClick={() => window.location.reload()} className="mt-5 rounded-full bg-forest-800 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white">Try again</button></div>}
        {!loading && !error && filteredProducts.length === 0 && <div className="py-20 text-center"><h2 className="font-serif text-2xl text-forest-900">No products found</h2><p className="mt-2 text-sm text-forest-600">Try another search, or explore the full collection.</p></div>}

        {!loading && !error && filteredProducts.length > 0 && (
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => {
              const image = product.featuredImage?.url || "/brand/product-bottle.png";
              const price = product.priceRange?.minVariantPrice?.amount;
              const compareAt = product.compareAtPriceRange?.maxVariantPrice?.amount;
              return (
                <article key={product.id} className="group overflow-hidden rounded-3xl border border-sage-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                  <Link href={`/products/${product.handle}`} className="block">
                    <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F8F5ED] p-8">
                      <Image src={image} alt={product.featuredImage?.altText || product.title} fill unoptimized sizes="(max-width: 768px) 90vw, 30vw" className="object-contain p-5 transition duration-500 group-hover:scale-[1.04]" />
                      {!product.availableForSale && <span className="absolute left-5 top-5 rounded-full bg-forest-900 px-3 py-1 text-[9px] font-semibold uppercase tracking-widest text-white">Sold out</span>}
                    </div>
                    <div className="p-6">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-champagne-700">{product.productType || "BOMELI skincare"}</p>
                      <h2 className="mt-2 font-serif text-xl text-forest-900">{product.title}</h2>
                      <div className="mt-4 flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2"><span className="text-lg font-semibold text-forest-900">{formatPrice(price)}</span>{compareAt && Number(compareAt) > Number(price) && <span className="text-xs text-forest-500 line-through">{formatPrice(compareAt)}</span>}</div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-forest-800">Explore <ArrowUpRight className="h-3.5 w-3.5" /></span>
                      </div>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
