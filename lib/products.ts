/**
 * Product categories configuration shaped to mirror Sanity CMS schema (`product`).
 * Aligned strictly to SMMIPL's five primary divisions in site navigation.
 * TODO(client): Confirm all placeholder descriptions & technical specs and upload photography in Sanity Studio.
 */

export interface ProductImage {
  url: string;
  alt: string;
  blurDataURL?: string;
}

export interface ProductGalleryPhoto {
  _id: string;
  title: string;
  url: string;
  fullUrl: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
  tag?: string;
  caption?: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductCategory {
  _id: string;
  number: string;
  title: string;
  slug: string;
  description: string;
  image: ProductImage;
}

export interface ProductCategoryDetail extends ProductCategory {
  tagline: string;
  seoTitle: string;
  seoDescription: string;
  gallery: ProductGalleryPhoto[];
  specifications: ProductSpecRow[];
  hasSanityCover: boolean;
}

export const PRODUCTS_HEADER = {
  eyebrow: "WHAT WE MAKE",
  heading: "Our Products",
  subtext:
    "Precision moulds, casting dies, casting spares, sheet metal tooling, and industrial chrome plating engineered for demanding production runs.",
  ctaLabel: "All Products",
  ctaHref: "/products",
} as const;

export const PRODUCT_CATEGORIES: ProductCategoryDetail[] = [
  {
    _id: "product-plastic-moulds",
    number: "01",
    title: "Plastic Moulds",
    slug: "plastic-moulds",
    tagline: "Single, multi-cavity up to 64 cavities, insert, 2K, and sequential hot-runner injection moulds.",
    description:
      "Single and multi-cavity injection moulds engineered for automotive, home appliance, and industrial polymer components.",
    seoTitle: "Plastic Injection Moulds Manufacturer | SMMIPL",
    seoDescription:
      "Precision plastic injection moulds including up to 64-cavity, 4-drop sequential hot runner, insert, and 2K moulds built at SMMIPL IMT Manesar.",
    image: {
      url: "/products/plastic-moulds.svg",
      alt: "Precision plastic injection mould tooling engineered at SMMIPL",
    },
    hasSanityCover: false,
    gallery: [],
    specifications: [
      { label: "Mould Architecture", value: "Standard, Multi-Cavity, Insert & 2K Moulds" },
      { label: "Hot Runner Proven", value: "4-drop sequential gating systems" },
      { label: "Cavity Count", value: "Single cavity up to 64 cavities developed" },
      { label: "Deep-Hole Cooling", value: "In-house gun drilling for balanced thermal control" },
    ],
  },
  {
    _id: "product-casting-dies",
    number: "02",
    title: "Casting Dies",
    slug: "casting-dies",
    tagline: "High-pressure (HPDC) and low-pressure (LPDC) casting dies machined for sustained thermal cycling.",
    description:
      "High-pressure and low-pressure aluminium and zinc die casting moulds built for thermal durability and repeatable cycles.",
    seoTitle: "HPDC & LPDC Casting Dies Manufacturer | SMMIPL",
    seoDescription:
      "High-pressure (HPDC) and low-pressure (LPDC) aluminium and zinc casting dies machined up to 2600x1400x800 mm at SMMIPL IMT Manesar.",
    image: {
      url: "/products/casting-dies.svg",
      alt: "High-pressure and low-pressure casting die assembly at SMMIPL",
    },
    hasSanityCover: false,
    gallery: [],
    specifications: [
      { label: "Die Types", value: "HPDC Dies & LPDC Dies" },
      { label: "Bolster Machining Envelope", value: "CNC VMCs up to 2600 × 1400 × 800 mm" },
      { label: "EDM & Wire Cut Capacity", value: "Up to 1 Ton heavy die block load" },
      { label: "Applications", value: "Automotive powertrain, structural & housing castings" },
    ],
  },
  {
    _id: "product-casting-spares",
    number: "03",
    title: "Casting Spares",
    slug: "casting-spares",
    tagline: "Replacement sleeves, core pins, inserts, and die sub-assemblies built to match active production dies.",
    description:
      "Precision-machined sleeves, plunger tips, cores, and die-casting replacement spares tailored to OEM die assemblies.",
    seoTitle: "Die Casting Spares & Core Inserts | SMMIPL",
    seoDescription:
      "Custom replacement casting spares, core pins, cavity inserts, and precision die sub-assemblies manufactured to blueprint at SMMIPL.",
    image: {
      url: "/products/casting-spares.svg",
      alt: "Precision-machined die casting spares and core inserts at SMMIPL",
    },
    hasSanityCover: false,
    gallery: [],
    specifications: [
      { label: "Component Scope", value: "Core pins, cavity inserts, sleeves & plunger spares" },
      { label: "Fine Profiling", value: "1-Ton EDM & Wire Cut for tight-clearance slots" },
      { label: "Compatibility", value: "Machined to customer CAD or worn sample" },
      { label: "Thermal Channels", value: "Concentric & gun-drilled cooling bores" },
    ],
  },
  {
    _id: "product-sheet-metal-tool",
    number: "04",
    title: "Sheet Metal Tool",
    slug: "sheet-metal-tool",
    tagline: "Tandem stamping tools alongside trimming, checking, and shrinkage fixtures for sheet-metal lines.",
    description:
      "Progressive, compound, and tandem stamping tools alongside trimming, checking, and shrinkage fixtures.",
    seoTitle: "Sheet Metal Tandem Tools & Checking Fixtures | SMMIPL",
    seoDescription:
      "Sheet metal tandem stamping tools, jigs, gauges, and trimming, checking & shrinkage fixtures built at SMMIPL IMT Manesar.",
    image: {
      url: "/products/sheet-metal-tool.svg",
      alt: "Sheet metal tandem stamping tool and checking fixture at SMMIPL",
    },
    hasSanityCover: false,
    gallery: [],
    specifications: [
      { label: "Stamping Tooling", value: "Sheet Metal Tandem, Compound & Progressive Tools" },
      { label: "Inspection Hardware", value: "Jigs, Gauges & Checking Fixtures" },
      { label: "Post-Process Fixtures", value: "Trimming & Shrinkage Fixtures" },
      { label: "Punch & Die Profiling", value: "CNC Wire Cut & High-Speed Contour VMC" },
    ],
  },
  {
    _id: "product-chrome-plating",
    number: "05",
    title: "Chrome Plating",
    slug: "chrome-plating",
    tagline: "Industrial hard-chrome surface finishing for wear resistance, clean release, and mould longevity.",
    description:
      "Industrial hard-chrome surface finishing for injection mould cores, cavities, pins, and wear-critical tooling components.",
    seoTitle: "Industrial Chrome Plating for Moulds & Tooling | SMMIPL",
    seoDescription:
      "Hard chrome surface finishing and wear-protection treatments for plastic moulds, casting inserts, and industrial tooling at SMMIPL.",
    image: {
      url: "/hero/chrome-plating.svg",
      alt: "Industrial chrome plating surface finishing for precision tooling at SMMIPL",
    },
    hasSanityCover: false,
    gallery: [],
    specifications: [
      { label: "Surface Function", value: "Corrosion protection, wear resistance & part release" },
      { label: "Eligible Components", value: "Mould cores, cavities, ejector pins & shafts" },
      { label: "Service Mode", value: "New tooling finish & tool refurbishment" },
      { label: "Quality Control", value: "Pre-dispatch dimensional & visual inspection" },
    ],
  },
];
