import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { IngredientsSection } from "@/components/sections/IngredientsSection";

export const metadata = {
  title: "Our Story | BOMELI Skin & Hair Care",
  description: "Discover the values behind BOMELI and our thoughtful approach to everyday skincare rituals.",
};

export default function OurStoryPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-16 sm:py-24 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-3">The BOMELI philosophy</p>
          <h1 className="font-serif text-4xl sm:text-6xl">Care, made intentional.</h1>
          <p className="max-w-2xl mx-auto mt-5 text-sm sm:text-base leading-relaxed text-ivory-200/75">A thoughtful approach to daily skincare, inspired by botanicals, honest formulation and the little rituals that make a day feel better.</p>
        </section>
        <BrandPhilosophy />
        <IngredientsSection />
      </div>
    </StorefrontLayout>
  );
}
