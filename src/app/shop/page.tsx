import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { ProductShowcase } from "@/components/sections/ProductShowcase";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import { HowToUseSection } from "@/components/sections/HowToUseSection";
import { CustomerReviews } from "@/components/sections/CustomerReviews";

export const metadata = {
  title: "Shop | BOMELI Skin & Hair Care",
  description: "Shop BOMELI Glass Skin Foaming Face Wash, a 100 ml daily cleanser enriched with six botanical and skin-care ingredients.",
};

export default function ShopPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-14 sm:py-20 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-3">THE FIRST BOMELI RITUAL</p>
          <h1 className="font-serif text-4xl sm:text-5xl">Meet your everyday cleanser.</h1>
          <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base leading-relaxed text-ivory-200/75">A lightweight foaming face wash with botanical extracts and modern skincare ingredients, created for a simple, considered cleanse.</p>
        </section>
        <ProductShowcase />
        <IngredientsSection />
        <HowToUseSection />
        <CustomerReviews />
      </div>
    </StorefrontLayout>
  );
}
