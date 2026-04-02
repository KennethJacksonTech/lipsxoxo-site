export type Product = {
  name: string;
  category: string;
  size: string;
  price: string;
  detail: string;
};

export type Collection = {
  name: string;
  products: string;
  price: string;
};

export const categories = [
  "Skincare",
  "Solutions",
  "Cosmetics",
  "LipSense",
  "Bodycare",
  "Suncare",
  "Fragrance",
] as const;

export type Category = (typeof categories)[number];

export const categoryPlaceholderColors: Record<Category, string> = {
  Skincare: "bg-surface-secondary",
  Solutions: "bg-surface-secondary",
  Cosmetics: "bg-accent-primary",
  LipSense: "bg-accent-secondary",
  Bodycare: "bg-accent-kiss/20",
  Suncare: "bg-accent-kiss/20",
  Fragrance: "bg-border-subtle",
};

export const products: Product[] = [
  // Skincare
  { name: "3-in-1 Cleanser", category: "Skincare", size: "4 oz / 120 mL", price: "$30", detail: "Cleanses, exfoliates, conditions" },
  { name: "DayTime Moisturizer", category: "Skincare", size: "1.5 oz / 45 mL", price: "$50", detail: "SPF 15, SenePlex Complex" },
  { name: "Evening Moisturizer", category: "Skincare", size: "1.5 oz / 45 mL", price: "$60", detail: "Nighttime cellular renewal" },
  { name: "Climate Control", category: "Skincare", size: "1.5 oz / 45 mL", price: "$60", detail: "Environmental protection barrier" },
  { name: "SeneSerum-C", category: "Skincare", size: "1 oz / 30 mL", price: "$65", detail: "Vitamin C + SenePlex Complex" },
  { name: "EyeCrème", category: "Skincare", size: "0.5 oz / 15 mL", price: "$50", detail: "Targets fine lines around eyes" },
  { name: "EyeLuminator", category: "Skincare", size: "0.5 oz / 15 mL", price: "$55", detail: "Brightens under-eye area" },
  { name: "Collagen Night Pak", category: "Skincare", size: "2 oz / 60 mL", price: "$85", detail: "Intensive overnight collagen treatment" },

  // Solutions
  { name: "Anti-Wrinkle Treatment", category: "Solutions", size: "1 oz / 30 mL", price: "$65", detail: "Targeted wrinkle reduction" },
  { name: "Spot-On", category: "Solutions", size: "0.5 oz / 15 mL", price: "$50", detail: "Dark spot correction" },
  { name: "Facial Resurfacer", category: "Solutions", size: "1.7 oz / 50 mL", price: "$50", detail: "Deep resurfacing treatment" },
  { name: "Polishing Exfoliator", category: "Solutions", size: "2 oz / 60 mL", price: "$50", detail: "Micro-polishing exfoliation" },
  { name: "Dark Circle Treatment", category: "Solutions", size: "0.5 oz / 15 mL", price: "$50", detail: "Under-eye dark circle correction" },
  { name: "NailExtend", category: "Solutions", size: "0.5 oz / 15 mL", price: "$45", detail: "Nail strengthening treatment" },
  { name: "Nangai Oil", category: "Solutions", size: "1 oz / 30 mL", price: "$45", detail: "Multi-use moisturizing oil" },
  { name: "LashExtend", category: "Solutions", size: "0.25 oz / 7.5 mL", price: "$50", detail: "Lash growth + conditioning" },
  { name: "LipVolumizer", category: "Solutions", size: "0.27 oz / 8 mL", price: "$50", detail: "Lip plumping treatment" },

  // Cosmetics
  { name: "Silk Pore & Wrinkle Minimizer", category: "Cosmetics", size: "1 oz / 30 mL", price: "$60", detail: "Primer — smooths pores and lines" },
  { name: "Tinted Moisturizer", category: "Cosmetics", size: "1.5 oz / 45 mL", price: "$45", detail: "Sheer coverage + hydration" },
  { name: "Pearlizer", category: "Cosmetics", size: "1.5 oz / 45 mL", price: "$50", detail: "Luminous glow enhancer" },
  { name: "Advanced Anti-Aging Pearlizer", category: "Cosmetics", size: "1.5 oz / 45 mL", price: "$60", detail: "Pearlizer + anti-aging benefits" },
  { name: "Foundation", category: "Cosmetics", size: "1 oz / 30 mL", price: "$50", detail: "Long-lasting, multiple shades" },
  { name: "Concealer", category: "Cosmetics", size: "0.2 oz / 6 mL", price: "$25", detail: "Spot concealing" },
  { name: "Cream Blush", category: "Cosmetics", size: "0.21 oz / 6 mL", price: "$30", detail: "Creamy, buildable color" },
  { name: "Translucid Powder", category: "Cosmetics", size: "0.32 oz / 9 g", price: "$50", detail: "Setting powder, multiple shades" },
  { name: "Fooops! Color Remover", category: "Cosmetics", size: "1 oz / 30 mL", price: "$20", detail: "Makeup removal corrector" },
  { name: "Brush Cleaner", category: "Cosmetics", size: "2 oz / 60 mL", price: "$20", detail: "Brush sanitizer" },

  // LipSense
  { name: "LipSense Lip Color", category: "LipSense", size: "0.25 oz / 7.4 mL", price: "$25", detail: "50+ shades, lasts up to 18 hours" },
  { name: "Lip Liner", category: "LipSense", size: "—", price: "$22", detail: "Defines lip shape" },
  { name: "Moisturizing Gloss", category: "LipSense", size: "0.40 oz / 11.8 mL", price: "$20", detail: "Seals LipSense, adds shine" },
  { name: "Lip Balm", category: "LipSense", size: "—", price: "$20", detail: "Daily moisture + SenePlex" },
  { name: "Ooops! Remover", category: "LipSense", size: "1 oz / 30 mL", price: "$10", detail: "LipSense removal" },
  { name: "Matte Eyeshadow", category: "LipSense", size: "—", price: "$22", detail: "Multiple matte shades" },
  { name: "Shimmer Eyeshadow", category: "LipSense", size: "—", price: "$22", detail: "Multiple shimmer shades" },
  { name: "Brow Color", category: "LipSense", size: "—", price: "$20", detail: "Brow definition" },
  { name: "Lash Builder", category: "LipSense", size: "—", price: "$20", detail: "Lash volume base" },
  { name: "Eyeliner", category: "LipSense", size: "—", price: "$25", detail: "Long-lasting eye definition" },
  { name: "Mascara", category: "LipSense", size: "—", price: "$20", detail: "Volume + length" },

  // Bodycare
  { name: "Body Scrub", category: "Bodycare", size: "8 oz", price: "$20", detail: "Exfoliating body treatment" },
  { name: "Body Wash", category: "Bodycare", size: "8 oz", price: "$20", detail: "Gentle cleansing body wash" },
  { name: "Body Lotion", category: "Bodycare", size: "6 oz", price: "$45", detail: "Advanced hydration body lotion" },
  { name: "Hand Cream with Shea Butter", category: "Bodycare", size: "2.66 oz / 80 mL", price: "$20", detail: "Shea butter + cucumber moisturizer" },
  { name: "Detoxifying & Moisturizing Mask", category: "Bodycare", size: "4 oz / 113 g", price: "$50", detail: "Mineral mask, removes impurities" },
  { name: "Shea Butter Body Cream", category: "Bodycare", size: "4 oz / 118 mL", price: "$30", detail: "Rich emollient body cream" },

  // Suncare
  { name: "Self-Tanning Bronzing Coconut Milk", category: "Suncare", size: "4 fl oz / 120 mL", price: "$50", detail: "DHA-based, streak-free, water-resistant" },
  { name: "SeneSun SPF 30 SunScreen", category: "Suncare", size: "4 fl oz / 120 mL", price: "$45", detail: "Light SPF 30, water-resistant 40 min" },

  // Fragrance
  { name: "Abundance Fresh Parfum", category: "Fragrance", size: "1 oz / 30 mL", price: "$70", detail: "Citrus, botanicals, driftwood" },
  { name: "Abundance Bloom Parfum", category: "Fragrance", size: "1 oz / 30 mL", price: "$70", detail: "Lush pear, rose bloom, amber" },
  { name: "Abundance Lush Parfum", category: "Fragrance", size: "1 oz / 30 mL", price: "$70", detail: "Passionfruit, vanilla orchid, jasmine" },
  { name: "Abundance Travel Trio", category: "Fragrance", size: "3 × 0.17 oz / 5 mL", price: "$70", detail: "All 3 scents in rollerball vials" },
];

export const collections: Collection[] = [
  { name: "SeneDerm SkinCare Collection", products: "3-in-1 Cleanser, DayTime Moisturizer, Evening Moisturizer, EyeCrème", price: "$190" },
  { name: "SeneDerm Oily to Acne Collection", products: "3-in-1 Cleanser, DayTime Moisturizer, Evening Moisturizer, Spot-On", price: "$190" },
  { name: "SeneDerm Advanced Anti-Aging Collection", products: "Climate Control, SeneSerum-C, Evening Moisturizer, Collagen Night Pak with brush", price: "$210" },
  { name: "SeneDerm Solutions Enhancement Collection", products: "LashExtend Clear, LipVolumizer Clear, Polishing Exfoliator", price: "$150" },
  { name: "MakeSense Original Collection", products: "Foundation Shade, Pearlizer, Fooops! Color Remover", price: "$120" },
  { name: "MakeSense Advanced Anti-Aging Collection", products: "Foundation Shade, Pearlizer, Fooops! Color Remover", price: "$140" },
  { name: "SeneDerm Powder Collection", products: "Natural Translucid Powder, Bronze Dust Powder, Silver Rose Translucid Powder", price: "$150" },
  { name: "LipSense Lip Collection", products: "LipSense Shade, Glossy Gloss, Ooops! Remover", price: "$55" },
  { name: "SeneDerm BodyCare Collection", products: "Body Wash, Body Scrub, Advanced Hydration Body Lotion, Hand Cream, Body Pooof", price: "$105" },
  { name: "SeneDerm SunCare Collection", products: "SeneSun SPF SunScreen, Self-Tanning Bronzing Coconut Milk", price: "$95" },
  { name: "Abundance Travel Trio", products: "Fresh, Lush, Bloom rollerballs", price: "$70" },
];
