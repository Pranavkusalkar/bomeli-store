import React from "react";
import { BOMELI_PRODUCT } from "@/data/products";
import { Sparkles, Leaf, Droplets, ShieldCheck } from "lucide-react";

const ingredientIcons = [Droplets, Sparkles, ShieldCheck, Droplets, Sparkles, ShieldCheck];

const ingredientImages = [
  "https://savara-skincare.com/cdn/shop/files/a-serene-flat-lay-photograph-of-a-fresh-_EAbeiG72RNKnqiv4QcefEg_hzKEPsZ7Qxu4KY70HIB26A.png?v=1766944411&width=1445",
  "https://strapi.bellouet.surpuissant.io/uploads/2508_BELLOUET_2_aeabdf7ded.jpeg",
  "https://us.amorepacific.com/cdn/shop/files/image_01_Art_of_Science.jpg?v=1633034651&width=1200",
  "https://sexsea.in/cdn/shop/files/2151364854.jpg?v=1753296379&width=1200",
  "https://www.nouvellepharmac.com/storage/01KF3PJXY4HQ2K42Z5VVD6T2MZ.png",
  "https://skinnlabglobal.com/cdn/shop/files/niacinamide-rcovery-serum-2.png?v=1691375091&width=1200",
];

const ingredientImageAlts = [
  "Fresh aloe vera leaf with translucent gel",
  "Fresh pink grapefruit slices with green leaves",
  "Dew-kissed green tea leaves",
  "Fresh cucumber slices with water droplets",
  "Kojic acid powder in a glass laboratory dish",
  "Clear niacinamide serum in a glass dropper",
];

export function IngredientsSection() {
  return (
    <section id="ingredients" className="py-16 sm:py-24 bg-forest-900 text-ivory-100 relative overflow-hidden scroll-mt-24">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-forest-800/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <span className="text-xs uppercase tracking-widest text-champagne-400 font-semibold px-3 py-1 bg-forest-800 rounded-full inline-block mb-3 border border-forest-700">
            Thoughtfully selected ingredients
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-ivory-100 tracking-tight">
            The Science Behind Our Ingredients
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-ivory-200/75 text-sm sm:text-base leading-relaxed">
            Six ingredients. One thoughtful skincare ritual. Discover the role each botanical extract and modern skincare active plays in our daily cleanser.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {BOMELI_PRODUCT.ingredients.map((ing, idx) => {
            const IngredientIcon = ingredientIcons[idx] ?? Leaf;
            return (
              <article
                key={ing.name}
                className="group bg-forest-800/65 border border-forest-700/80 rounded-2xl p-4 sm:p-5 hover:border-champagne-500/60 hover:bg-forest-800 transition duration-300 flex flex-col min-h-[390px]"
              >
                <div className="relative w-full aspect-[16/9] overflow-hidden rounded-xl mb-4 bg-forest-900">
                  <img
                    src={ingredientImages[idx]}
                    alt={ingredientImageAlts[idx]}
                    loading="lazy"
                    width="900"
                    height="506"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/35 via-transparent to-transparent pointer-events-none" />
                  <span className="absolute left-3 top-3 text-[11px] font-mono text-champagne-100 font-semibold px-2.5 py-1 bg-forest-950/75 rounded-md border border-champagne-100/20 backdrop-blur-sm">
                    0{idx + 1}
                  </span>
                  <IngredientIcon aria-hidden="true" className="absolute right-3 top-3 w-5 h-5 text-white drop-shadow" />
                </div>
                <h3 className="font-serif text-xl sm:text-2xl text-ivory-100 mb-1 group-hover:text-champagne-300 transition">
                  {ing.name}
                </h3>
                <p className="text-[11px] text-champagne-400/90 font-medium tracking-wide mb-3">
                  {ing.botanical}
                </p>
                <span className="self-start text-[10px] uppercase tracking-wider text-forest-100 bg-forest-700/80 border border-forest-600/70 px-2.5 py-1 rounded-full mb-3">
                  {ing.highlight}
                </span>
                <p className="text-sm text-ivory-200/75 leading-relaxed">
                  {ing.description}
                </p>
              </article>
            );
          })}
        </div>

        <div className="mt-10 sm:mt-12 max-w-3xl mx-auto text-center">
          <div className="w-12 h-px bg-champagne-500/70 mx-auto mb-5" />
          <p className="font-serif text-2xl sm:text-3xl text-ivory-100 mb-3">
            Thoughtfully chosen. Beautifully combined.
          </p>
          <p className="text-sm text-ivory-200/70 leading-relaxed">
            Botanical inspiration meets modern skincare ingredients — a considered approach to your everyday cleansing ritual.
          </p>
          <p className="text-[11px] text-ivory-200/45 leading-relaxed mt-5 max-w-2xl mx-auto">
            Ingredient benefits are based on general cosmetic ingredient properties. Results depend on the complete formulation, ingredient concentration and use; this is a rinse-off cleanser, not a leave-on treatment.
          </p>
        </div>
      </div>
    </section>
  );
}
