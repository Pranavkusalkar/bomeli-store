import React from "react";
import { Sparkles, Leaf, FlaskConical } from "lucide-react";

export function BrandPhilosophy() {
  const pillars = [
    {
      icon: Sparkles,
      title: "Inspired by Korean Skincare",
      description: "We take inspiration from Korea's thoughtful approach to daily skincare, with an emphasis on gentle cleansing, hydration and healthy-looking, radiant skin.",
    },
    {
      icon: Leaf,
      title: "Rooted in Indian Botanical Heritage",
      description: "India's rich tradition of Ayurveda and plant-based beauty rituals inspires our appreciation for botanical ingredients such as aloe vera, green tea, cucumber and grapefruit.",
    },
    {
      icon: FlaskConical,
      title: "Botanicals Meet Modern Skincare",
      description: "Our face wash brings botanical extracts together with contemporary skincare ingredients, including niacinamide and kojic acid, in one considered daily cleansing ritual.",
    },
  ];

  return (
    <section id="brand-philosophy" className="py-16 sm:py-20 bg-ivory-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-12">
          <span className="text-xs uppercase tracking-widest text-champagne-700 font-semibold px-3 py-1 bg-sage-200/50 rounded-full inline-block">
            Our story & values
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-forest-900 tracking-tight">
            Beauty Begins With Your Daily Ritual
          </h2>
          <div className="w-16 h-0.5 bg-champagne-500 mx-auto mt-4 mb-4" />
          <p className="text-forest-700 text-sm sm:text-base leading-relaxed">
            At BOMELI, we bring together inspiration from Korean skincare and India's botanical heritage to make everyday care feel thoughtful, simple and enjoyable.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {pillars.map(({ icon: Icon, title, description }) => (
            <article key={title} className="bg-white p-7 sm:p-8 rounded-3xl border border-sage-200 shadow-sm space-y-4 text-center flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-sage-100 flex items-center justify-center">
                <Icon className="w-6 h-6 text-champagne-600" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-xl font-bold text-forest-900">{title}</h3>
              <p className="text-xs sm:text-sm text-forest-600/80 leading-relaxed">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
