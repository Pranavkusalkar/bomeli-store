import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, Sparkles, FlaskConical } from "lucide-react";
import { StorefrontLayout } from "@/components/layout/StorefrontLayout";

export const metadata: Metadata = {
  title: "Our Story | BOMELI Skin & Hair Care",
  description:
    "Discover BOMELI's approach to skincare: inspired by Korean skincare rituals and India's rich botanical heritage, brought together with contemporary skincare ingredients.",
  alternates: {
    canonical: "/our-story",
  },
  openGraph: {
    title: "Our Story | BOMELI Skin & Hair Care",
    description:
      "Inspired by Korea. Rooted in India. Discover the thoughtful skincare philosophy behind BOMELI.",
    url: "/our-story",
    siteName: "BOMELI Skin & Hair Care",
    type: "website",
  },
};

const inspirations = [
  {
    number: "01",
    icon: Sparkles,
    eyebrow: "A considered approach",
    title: "Inspired by Korean skincare",
    description:
      "Korean skincare has helped bring attention to the value of consistent routines, gentle cleansing and hydration. We take inspiration from this thoughtful approach to caring for skin, and from the belief that everyday rituals deserve care and attention.",
  },
  {
    number: "02",
    icon: Leaf,
    eyebrow: "A heritage of botanicals",
    title: "Rooted in India's traditions",
    description:
      "India has a rich heritage of Ayurveda and botanical self-care. Generations have valued plants and natural ingredients in everyday beauty rituals. This heritage inspires our appreciation for botanicals and our respect for the wisdom found in nature.",
  },
  {
    number: "03",
    icon: FlaskConical,
    eyebrow: "Tradition meets today",
    title: "Made relevant for modern routines",
    description:
      "We bring these inspirations into a contemporary skincare perspective, pairing selected botanical extracts with modern cosmetic ingredients. Our goal is to create considered products that feel easy to understand and enjoyable to use.",
  },
];

const values = [
  {
    title: "Thoughtful by nature",
    description:
      "We value ingredients for their purpose and place in a formula, not simply because they are trending.",
  },
  {
    title: "Clear, considered care",
    description:
      "We want customers to understand what they are choosing, how to use it and what a product is designed to do.",
  },
  {
    title: "Everyday, not occasional",
    description:
      "We believe skincare can be a simple moment of care in the everyday, not a complicated routine or an occasional indulgence.",
  },
];

export default function OurStoryPage() {
  return (
    <StorefrontLayout>
      <div className="overflow-hidden bg-ivory-100">
        <section
          aria-labelledby="story-hero-title"
          className="relative isolate bg-forest-900 text-ivory-100"
        >
          <div className="pointer-events-none absolute -right-32 -top-40 h-[28rem] w-[28rem] rounded-full border border-champagne-500/15" />
          <div className="pointer-events-none absolute -right-16 -top-24 h-[22rem] w-[22rem] rounded-full border border-champagne-500/10" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:px-10 lg:py-24">
            <div className="max-w-2xl text-center lg:text-left">
              <p className="mb-5 inline-flex rounded-full border border-champagne-500/30 bg-forest-800/70 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-400 sm:text-xs">
                The story behind BOMELI
              </p>
              <h1
                id="story-hero-title"
                className="font-serif text-4xl leading-[1.12] tracking-tight text-ivory-100 sm:text-5xl lg:text-6xl"
              >
                Inspired by Korea.
                <span className="mt-1 block text-champagne-300">Rooted in India.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-ivory-200/80 sm:text-base sm:leading-8 lg:mx-0">
                Two rich skincare perspectives come together in one simple belief:
                caring for your skin should feel thoughtful, balanced and part of
                everyday life.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
                <Link
                  href="/shop#product-details"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-champagne-500 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition hover:bg-champagne-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-300"
                >
                  Discover our skincare <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/shop#ingredients"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory-100/35 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 transition hover:border-champagne-400 hover:text-champagne-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-300"
                >
                  Explore ingredients
                </Link>
              </div>
            </div>

            <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-none">
              <div className="absolute aspect-square w-[88%] rounded-full border border-champagne-400/25 bg-forest-800/60" />
              <div className="absolute aspect-square w-[72%] rounded-full border border-champagne-400/15" />
              <div className="relative z-10 w-[68%] max-w-[330px] drop-shadow-[0_24px_35px_rgba(0,0,0,0.28)]">
                <Image
                  src="/brand/website/website/bomeli%20face%20wash%20infographics%201.png"
                  alt="BOMELI Glass Skin Foaming Face Wash"
                  width={561}
                  height={701}
                  priority
                  sizes="(max-width: 1024px) 55vw, 330px"
                  className="h-auto w-full object-contain"
                />
              </div>
              <p className="absolute bottom-1 left-1/2 z-20 w-full -translate-x-1/2 text-center text-[9px] font-medium uppercase tracking-[0.24em] text-champagne-300/80 sm:bottom-0">
                A thoughtful daily skincare ritual
              </p>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="belief-title"
          className="bg-ivory-100 px-5 py-16 sm:px-8 sm:py-24"
        >
          <div className="mx-auto max-w-4xl">
            <p className="text-center text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-700 sm:text-xs">
              What we believe
            </p>
            <h2
              id="belief-title"
              className="mx-auto mt-4 max-w-3xl text-center font-serif text-3xl leading-tight text-forest-900 sm:text-4xl lg:text-5xl"
            >
              Good skincare is a ritual, not a race.
            </h2>
            <div className="mx-auto my-7 h-px w-16 bg-champagne-500" />
            <div className="space-y-5 text-sm leading-8 text-forest-700 sm:text-base sm:leading-8">
              <p>
                At BOMELI, our point of view is shaped by two traditions we deeply
                admire. From Korea, we take inspiration from a considered approach
                to skincare: consistent routines, gentle cleansing and the
                importance of hydration.
              </p>
              <p>
                From India, we draw inspiration from a long-standing heritage of
                Ayurveda and botanical self-care, where plants and nature have
                played a meaningful role in personal care across generations.
              </p>
              <p>
                We bring these influences together with contemporary cosmetic
                ingredients and formulation practices. The result is BOMELI's own
                modern approach to everyday skincare, shaped by ideas we value
                from both traditions.
              </p>
              <p>
                We believe the result should be uncomplicated: products with a
                clear purpose, an enjoyable experience and a place in the small
                rituals that help you care for yourself.
              </p>
            </div>
          </div>
        </section>

        <section aria-label="BOMELI botanical skincare inspiration" className="bg-ivory-100 px-5 pb-12 sm:px-8 sm:pb-16">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-sage-200 shadow-sm">
            <Image
              src="/brand/website/website/bomeli%20facewash%20a%2B%20%20PREMIUM%20FULL%20IMAGE%202.png"
              alt="BOMELI Glass Skin Foaming Face Wash presented with aloe vera, grapefruit and fresh botanical ingredients"
              width={1464}
              height={600}
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section
          aria-labelledby="inspirations-title"
          className="bg-sage-100/55 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-3xl text-center sm:mb-14">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-700 sm:text-xs">
                Two traditions. One thoughtful approach.
              </p>
              <h2
                id="inspirations-title"
                className="mt-4 font-serif text-3xl leading-tight text-forest-900 sm:text-4xl lg:text-5xl"
              >
                Where our inspiration comes from.
              </h2>
              <p className="mt-5 text-sm leading-7 text-forest-700 sm:text-base">
                These are the ideas that guide the way we think about everyday
                skincare and the products we set out to create.
              </p>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {inspirations.map(({ number, icon: Icon, eyebrow, title, description }) => (
                <article
                  key={number}
                  className="flex h-full flex-col rounded-3xl border border-sage-200 bg-white p-7 shadow-[0_12px_35px_rgba(16,41,27,0.04)] sm:p-8"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="font-serif text-3xl text-champagne-600">{number}</span>
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-sage-100 text-forest-800">
                      <Icon aria-hidden="true" className="h-5 w-5" />
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-champagne-700">
                    {eyebrow}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl leading-snug text-forest-900">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-forest-700/85">
                    {description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>


        <section
          aria-labelledby="values-title"
          className="bg-ivory-100 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-10 max-w-2xl text-center">
              <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-700 sm:text-xs">
                The BOMELI way
              </p>
              <h2
                id="values-title"
                className="mt-4 font-serif text-3xl text-forest-900 sm:text-4xl"
              >
                The values behind every ritual.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {values.map((value) => (
                <article
                  key={value.title}
                  className="rounded-2xl border border-sage-200 bg-white/80 p-6 sm:p-7"
                >
                  <h3 className="font-serif text-xl text-forest-900">{value.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-forest-700/85">
                    {value.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="product-story-title"
          className="bg-forest-900 px-5 py-16 text-center text-ivory-100 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-3xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-champagne-400 sm:text-xs">
              Our first daily ritual
            </p>
            <h2
              id="product-story-title"
              className="mt-4 font-serif text-3xl leading-tight sm:text-4xl lg:text-5xl"
            >
              Meet the BOMELI Glass Skin Foaming Face Wash.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-ivory-200/75 sm:text-base">
              Our face wash brings together aloe vera, grapefruit, green tea and
              cucumber extracts with niacinamide and kojic acid. Explore the
              ingredients, understand their role and discover how the cleanser
              fits into a simple daily routine.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/shop#product-details"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-champagne-500 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-forest-900 transition hover:bg-champagne-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-300"
              >
                Explore the face wash <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop#ingredients"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-ivory-100/35 px-7 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory-100 transition hover:border-champagne-400 hover:text-champagne-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-champagne-300"
              >
                Discover the ingredients
              </Link>
            </div>
          </div>
        </section>
      </div>
    </StorefrontLayout>
  );
}
