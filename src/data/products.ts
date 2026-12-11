export interface Product {
  id: string;
  shopifyVariantId?: string;
  name: string;
  subtitle: string;
  price: number;
  currency: string;
  size: string;
  rating?: number;
  status: "available" | "coming_soon";
  category: "Face Wash" | "Serums" | "Moisturisers" | "Sunscreen" | "Haircare";
  image: string;
  tagline: string;
  descriptionPlaceholder: string;
  ingredients: {
    name: string;
    botanical: string;
    description: string;
    highlight: string;
  }[];
  howToUse: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const BOMELI_PRODUCT: Product = {
  id: "bomeli-glass-skin-foaming-face-wash",
  name: "BOMELI Glass Skin Foaming Face Wash",
  subtitle: "Gentle Clarifying & Radiant Cleanser",
  price: 449,
  currency: "₹",
  size: "100 ml | 3.38 fl. oz.",
  status: "available",
  category: "Face Wash",
  image: "/brand/product-bottle.png",
  tagline: "Enriched with 6 botanical extracts for luminous clarity",
  descriptionPlaceholder:
    "A luxurious, micro-foaming cleanser crafted to purify, soothe, and illuminate your complexion without stripping natural moisture. Designed for everyday morning and evening rituals.",
  ingredients: [
    {
      name: "Aloe Vera Extract",
      botanical: "Aloe Barbadensis Leaf",
      description: "Naturally hydrating botanical essence known for gentle skin nourishment and calming moisture retention.",
      highlight: "Deep Hydration & Soothing",
    },
    {
      name: "Grapefruit Extract",
      botanical: "Citrus Paradisi Fruit",
      description: "Refreshing citrus botanical extract that revitalises dull skin tone and provides a fresh sensory aura.",
      highlight: "Revitalising Botanical Extract",
    },
    {
      name: "Green Tea Extract",
      botanical: "Camellia Sinensis Leaf",
      description: "Rich in botanical polyphenols to promote a clean, balanced, and healthy-looking complexion.",
      highlight: "Rich in Natural Antioxidants",
    },
    {
      name: "Cucumber Extract",
      botanical: "Cucumis Sativus",
      description: "Cooling botanical infusion that calms sensitive zones and restores comfortable equilibrium.",
      highlight: "Cooling Moisture & Balance",
    },
    {
      name: "Kojic Acid",
      botanical: "Natural Bio-Ferment",
      description: "A gentle clarifying ingredient recognized for enhancing even tone and supporting skin luminosity.",
      highlight: "Even Tone & Radiant Clarity",
    },
    {
      name: "Niacinamide",
      botanical: "Vitamin B3",
      description: "A supportive skin vitamin known to reinforce moisture barrier resilience and refine texture appearance.",
      highlight: "Refines Texture & Barrier Care",
    },
  ],
  howToUse: [
    {
      step: "01",
      title: "Dispense Gentle Foam",
      detail: "Pump 1 to 2 clouds of rich micro-foam onto damp palms using the precision ergonomic dispenser.",
    },
    {
      step: "02",
      title: "Massage In Circles",
      detail: "Gently massage across damp face and neck in circular motions for 30 to 45 seconds, avoiding direct eye contact.",
    },
    {
      step: "03",
      title: "Rinse With Lukewarm Water",
      detail: "Thoroughly rinse with clean lukewarm water and pat dry with a soft clean towel. Follow with your preferred serum or moisturiser.",
    },
  ],
};

export const FUTURE_CATEGORIES = [
  {
    id: "cat-face-wash",
    name: "Face Wash",
    count: "1 Product",
    status: "active",
    description: "Gentle daily foaming cleansers crafted with natural botanical extracts.",
  },
  {
    id: "cat-serums",
    name: "Serums",
    count: "Coming Soon",
    status: "coming_soon",
    description: "Concentrated botanical elixir drops targeted for radiant hydration.",
  },
  {
    id: "cat-moisturisers",
    name: "Moisturisers",
    count: "Coming Soon",
    status: "coming_soon",
    description: "Lightweight cream formulas designed for dewy, balanced moisture barrier.",
  },
  {
    id: "cat-sunscreen",
    name: "Sunscreen",
    count: "Coming Soon",
    status: "coming_soon",
    description: "Ultra-sheer protective daily shields without white cast.",
  },
  {
    id: "cat-haircare",
    name: "Haircare",
    count: "Coming Soon",
    status: "coming_soon",
    description: "Restorative herbal scalp and hair formulations for strong, glossy locks.",
  },
];
