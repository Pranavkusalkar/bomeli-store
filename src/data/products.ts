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
  shopifyVariantId: "gid://shopify/ProductVariant/69266604589255",
  name: "BOMELI Glass Skin Foaming Face Wash",
  subtitle: "Gentle Clarifying & Radiant Cleanser",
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
      description: "Aloe vera is valued for its moisturising and soothing properties. It helps leave skin feeling soft, comfortable and refreshed after cleansing.",
      highlight: "Moisture & Comfort",
    },
    {
      name: "Grapefruit Extract",
      botanical: "Citrus Paradisi Fruit",
      description: "Grapefruit extract contains naturally occurring antioxidant compounds. It adds botanical character to the formula and helps support skin against everyday oxidative stress.",
      highlight: "Botanical Antioxidants",
    },
    {
      name: "Green Tea Extract",
      botanical: "Camellia Sinensis Leaf",
      description: "Green tea contains polyphenols with antioxidant properties. It is valued in skincare for helping protect against oxidative stress and supporting a calm-looking complexion.",
      highlight: "Antioxidant Care",
    },
    {
      name: "Cucumber Extract",
      botanical: "Cucumis Sativus",
      description: "Cucumber extract is valued for its refreshing, skin-conditioning properties and helps leave skin feeling fresh and comfortable.",
      highlight: "Refreshing Care",
    },
    {
      name: "Kojic Acid",
      botanical: "Kojic Acid",
      description: "Kojic acid is a recognised cosmetic brightening ingredient. With an appropriately formulated product and consistent use, it can help improve the appearance of dark spots and uneven skin tone.",
      highlight: "Brightening Care",
    },
    {
      name: "Niacinamide",
      botanical: "Vitamin B3",
      description: "Also known as vitamin B3, niacinamide helps support the skin's moisture barrier and can improve the appearance of uneven tone, excess oil and skin texture.",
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
