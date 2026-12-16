import { StorefrontLayout } from "@/components/layout/StorefrontLayout";
import { BrandPhilosophy } from "@/components/sections/BrandPhilosophy";
import { IngredientsSection } from "@/components/sections/IngredientsSection";
import Link from "next/link";

export const metadata = {
  title: "Our Story | BOMELI Skin & Hair Care",
  description: "Inspired by Korean skincare rituals and rooted in India's botanical heritage, discover the philosophy behind BOMELI.",
};

export default function OurStoryPage() {
  return (
    <StorefrontLayout>
      <div className="bg-ivory-100">
        <section className="bg-forest-900 text-ivory-100 px-5 py-20 sm:py-28 text-center">
          <p className="text-xs uppercase tracking-[0.28em] text-champagne-400 mb-4">The BOMELI story</p>
          <h1 className="font-serif text-4xl sm:text-6xl leading-tight">Inspired by Korea.<br />Rooted in India.</h1>
          <p className="max-w-2xl mx-auto mt-6 text-sm sm:text-base leading-relaxed text-ivory-200/75">
            Two rich skincare traditions. One thoughtful approach to everyday care.
          </p>
        </section>

        <section className="py-16 sm:py-24 bg-ivory-100">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
            <p className="text-xs uppercase tracking-[0.24em] text-champagne-700 font-semibold mb-4">Two traditions. One philosophy.</p>
            <h2 className="font-serif text-3xl sm:text-4xl text-forest-900 leading-snug">Modern skincare inspiration, guided by timeless botanical wisdom.</h2>
            <div className="w-16 h-0.5 bg-champagne-500 mx-auto my-7" />
            <div className="space-y-5 text-sm sm:text-base text-forest-700 leading-8 text-left">
              <p>
                At BOMELI, we believe skincare can bring together the best of different worlds. We look to Korea for inspiration in thoughtful routines, gentle cleansing, hydration and the pursuit of healthy-looking, radiant skin.
              </p>
              <p>
                We look to India's rich heritage of Ayurveda and botanical beauty rituals for inspiration from plants and ingredients that have been valued through generations. This heritage reminds us to approach beauty with care, balance and respect for nature.
              </p>
              <p>
                Our aim is to bring these inspirations into a modern everyday skincare experience: pairing botanical extracts with contemporary skincare ingredients and considered formulation practices.
              </p>
              <p>
                We don't believe skincare needs to be complicated, or that tradition and innovation need to compete. We believe they can complement one another in simple rituals that make caring for your skin feel special.
              </p>
            </div>
          </div>
        </section>

        <BrandPhilosophy />

        <section className="py-14 sm:py-20 bg-sage-100/60">
          <div className="max-w-4xl mx-auto px-5 text-center">
            <h2 className="font-serif text-3xl sm:text-4xl text-forest-900">A little more intention in every day.</h2>
            <p className="max-w-2xl mx-auto mt-5 text-sm sm:text-base leading-relaxed text-forest-700">
              From the ingredients we select to the experience of each product, our focus is thoughtful skincare that feels considered, approachable and enjoyable to use.
            </p>
            <p className="font-serif text-xl sm:text-2xl text-forest-900 mt-8">BOMELI — Where Korean Skincare Inspiration Meets Indian Botanical Heritage.</p>
            <Link href="/shop" className="inline-flex mt-8 px-7 py-3 rounded-full bg-forest-800 text-ivory-100 text-xs uppercase tracking-widest font-semibold hover:bg-forest-900 transition">
              Discover BOMELI
            </Link>
          </div>
        </section>

        <IngredientsSection />
      </div>
    </StorefrontLayout>
  );
}
