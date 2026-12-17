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
  subtitle: "Daily Foaming Cleanser",
  price: 449,
  currency: "₹",
  size: "100 ml | 3.38 fl. oz.",
  status: "available",
  category: "Face Wash",
  image: "/brand/product-bottle.png",
  tagline: "A thoughtful blend of botanical extracts and modern skincare actives",
  descriptionPlaceholder:
    "A daily foaming cleanser bringing together botanical extracts and modern skincare ingredients for a fresh, comfortable cleansing ritual.",
  ingredients: [
    {
      name: "Aloe Vera Extract",
      botanical: "Aloe Barbadensis Leaf",
      description: "A familiar botanical ingredient used in skincare. Aloe vera is included as part of the formula’s botanical blend.",
      highlight: "Moisture & Comfort",
    },
    {
      name: "Grapefruit Extract",
      botanical: "Citrus Paradisi Fruit",
      description: "Grapefruit is a citrus-derived botanical extract included in the formula’s ingredient blend.",
      highlight: "Botanical Antioxidants",
    },
    {
      name: "Green Tea Extract",
      botanical: "Camellia Sinensis Leaf",
      description: "Green tea is a botanical extract known for its naturally occurring polyphenols and widely used in skincare formulations.",
      highlight: "Antioxidant Care",
    },
    {
      name: "Cucumber Extract",
      botanical: "Cucumis Sativus",
      description: "Cucumber is a familiar skincare botanical, included for its skin-conditioning role in the formula.",
      highlight: "Refreshing Care",
    },
    {
      name: "Kojic Acid",
      botanical: "Kojic Acid",
      description: "Kojic acid is a cosmetic ingredient used in some skincare formulations. Its presence here describes the formula only and is not a promise of a particular result.",
      highlight: "Brightening Care",
    },
    {
      name: "Niacinamide",
      botanical: "Vitamin B3",
      description: "Also known as vitamin B3, niacinamide is a widely used skincare ingredient. Its effect depends on the complete formula and how the product is used.",
      highlight: "Barrier & Tone Support",
    },
  ],
  howToUse: [
    {
      step: "01",
      title: "Wet Your Face",
      detail: "Dampen your face with clean water and dispense the foam into your palms.",
    },
    {
      step: "02",
      title: "Apply & Lather",
      detail: "Work the foam gently between your palms and spread it across your face.",
    },
    {
      step: "03",
      title: "Massage Gently",
      detail: "Massage over your face using gentle circular motions, avoiding the eye area.",
    },
    {
      step: "04",
      title: "Rinse & Pat Dry",
      detail: "Rinse thoroughly with water and pat your skin dry with a clean, soft towel.",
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
