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

const bottleCutout = "data:image/webp;base64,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";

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

            <div className="relative mx-auto w-full max-w-[430px] lg:max-w-[460px]">
              <div
                aria-hidden="true"
                className="absolute -inset-6 rounded-[3rem] bg-[radial-gradient(ellipse_at_center,rgba(215,196,154,0.18),transparent_68%)] blur-2xl"
              />
              <div className="relative isolate flex aspect-[4/5] items-center justify-center overflow-hidden rounded-[2rem] border border-champagne-400/25 bg-[linear-gradient(145deg,#f5f0e6_0%,#e9e0cf_52%,#d9cbb0_100%)] shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
                <div
                  aria-hidden="true"
                  className="absolute -left-12 top-8 h-64 w-40 rotate-[-24deg] rounded-full bg-[radial-gradient(ellipse,rgba(89,119,73,0.18),transparent_70%)] blur-2xl"
                />
                <div
                  aria-hidden="true"
                  className="absolute -right-12 bottom-8 h-64 w-40 rotate-[24deg] rounded-full bg-[radial-gradient(ellipse,rgba(89,119,73,0.16),transparent_70%)] blur-2xl"
                />
                <div className="absolute bottom-[9%] left-[18%] right-[18%] h-8 rounded-full bg-forest-900/15 blur-xl" />
                <Image
                  src={bottleCutout}
                  alt="BOMELI Glass Skin Foaming Face Wash, 100 ml"
                  width={150}
                  height={514}
                  priority
                  unoptimized
                  sizes="(max-width: 1024px) 72vw, 330px"
                  className="relative z-10 h-[82%] w-auto max-w-[58%] object-contain drop-shadow-[0_22px_24px_rgba(22,35,24,0.26)]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#c9b895]/30 to-transparent"
                />
              </div>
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
