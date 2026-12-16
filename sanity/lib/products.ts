import { defineQuery } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import {
  PRODUCT_CATEGORIES,
  type ProductCategoryDetail,
  type ProductGalleryPhoto,
} from "@/lib/products";
import { client } from "./client";
import { urlFor } from "./image";

const NEUTRAL_BLUR_DATA_URL =
  "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==";

type SanityProductImage = SanityImageSource & {
  _key?: string;
  title?: string;
  alt?: string;
  tag?: string;
  caption?: string;
  asset?: {
    _id: string;
    metadata?: {
      lqip?: string;
      dimensions?: {
        width: number;
        height: number;
      };
    };
  };
};

interface RawSanityProduct {
  _id: string;
  title: string;
  slug?: { current?: string };
  tagline?: string;
  description?: string;
  seoDescription?: string;
  order?: number;
  image?: SanityProductImage;
  gallery?: SanityProductImage[];
  specifications?: Array<{
    _key?: string;
    label?: string;
    value?: string;
  }>;
}

export const ALL_PRODUCTS_CATALOG_QUERY = defineQuery(`
  *[_type == "product"] | order(coalesce(order, 999) asc, _createdAt asc) {
    _id,
    title,
    slug,
    tagline,
    description,
    seoDescription,
    order,
    image {
      asset->{
        _id,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      alt,
      hotspot,
      crop
    },
    gallery[] {
      _key,
      title,
      alt,
      tag,
      caption,
      asset->{
        _id,
        metadata {
          lqip,
          dimensions { width, height }
        }
      },
      hotspot,
      crop
    },
    specifications[] {
      _key,
      label,
      value
    }
  }
`);

function buildGalleryPhoto(
  img: SanityProductImage,
  fallbackTitle: string,
  index: number,
  overrides?: { title?: string; tag?: string }
): ProductGalleryPhoto | null {
  if (!img?.asset?._id) return null;

  const dims = img.asset.metadata?.dimensions;
  const rawW = dims?.width && dims.width > 0 ? dims.width : 1400;
  const rawH = dims?.height && dims.height > 0 ? dims.height : 1050;
  const targetWidth = Math.min(rawW, 1400);
  const targetHeight = Math.max(400, Math.round((targetWidth * rawH) / rawW));

  return {
    _id: img._key || `${img.asset._id}-${index}`,
    title:
      overrides?.title?.trim() ||
      img.title?.trim() ||
      `${fallbackTitle} — View ${String(index + 1).padStart(2, "0")}`,
    url: urlFor(img)
      .width(1400)
      .auto("format")
      .quality(85)
      .url(),
    fullUrl: urlFor(img)
      .width(2000)
      .auto("format")
      .quality(90)
      .url(),
    alt: img.alt?.trim() || `${fallbackTitle} precision tooling at SMMIPL`,
    width: targetWidth,
    height: targetHeight,
    blurDataURL: img.asset.metadata?.lqip || NEUTRAL_BLUR_DATA_URL,
    tag: overrides?.tag?.trim() || img.tag?.trim() || undefined,
    caption: img.caption?.trim() || undefined,
  };
}

function mergeProductWithFallback(
  doc: RawSanityProduct,
  index: number
): ProductCategoryDetail {
  const slug = doc.slug?.current || `product-${index + 1}`;
  const fallback = PRODUCT_CATEGORIES.find((item) => item.slug === slug);

  // Deduplicate cover image if also explicitly included in gallery[]
  const galleryAssetIds = new Set(
    (doc.gallery ?? []).map((g) => g.asset?._id).filter(Boolean)
  );

  const photos: ProductGalleryPhoto[] = [];
  if (doc.image?.asset?._id && !galleryAssetIds.has(doc.image.asset._id)) {
    const coverPhoto = buildGalleryPhoto(doc.image, doc.title, 0, {
      title: doc.title,
      tag: "Overview",
    });
    if (coverPhoto) photos.push(coverPhoto);
  }

  for (const item of doc.gallery ?? []) {
    const mapped = buildGalleryPhoto(item, doc.title, photos.length);
    if (mapped) photos.push(mapped);
  }

  const specifications = (doc.specifications ?? [])
    .filter((s) => Boolean(s.label && s.value))
    .map((s) => ({
      label: s.label as string,
      value: s.value as string,
    }));

  const coverUrl = doc.image?.asset?._id
    ? urlFor(doc.image).width(1400).auto("format").quality(85).url()
    : photos[0]?.url || fallback?.image.url || "/products/plastic-moulds.svg";

  return {
    _id: doc._id,
    number: String(index + 1).padStart(2, "0"),
    title: doc.title || fallback?.title || "Product Category",
    slug,
    tagline: doc.tagline?.trim() || fallback?.tagline || doc.description || "",
    description: doc.description || fallback?.description || "",
    seoTitle: fallback?.seoTitle || `${doc.title} | SMMIPL`,
    seoDescription:
      doc.seoDescription?.trim() ||
      doc.description ||
      fallback?.seoDescription ||
      "",
    image: {
      url: coverUrl,
      alt:
        doc.image?.alt ||
        photos[0]?.alt ||
        fallback?.image.alt ||
        doc.title,
      blurDataURL:
        doc.image?.asset?.metadata?.lqip ||
        photos[0]?.blurDataURL ||
        NEUTRAL_BLUR_DATA_URL,
    },
    hasSanityCover: Boolean(doc.image?.asset?._id || photos.length > 0),
    gallery: photos,
    specifications:
      specifications.length > 0
        ? specifications
        : fallback?.specifications ?? [],
  };
}

/**
 * Fetches all 5 core product categories enriched with live Sanity images & galleries.
 * Preserves canonical dropdown routes even if some Sanity categories are not yet published.
 */
export async function getAllProductsCatalog(): Promise<ProductCategoryDetail[]> {
  try {
    const docs = await client
      .withConfig({ useCdn: false })
      .fetch<RawSanityProduct[]>(
        ALL_PRODUCTS_CATALOG_QUERY,
        {},
        { next: { revalidate: 30, tags: ["product"] } }
      );

    const canonicalIdsBySlug = new Map(
      PRODUCT_CATEGORIES.map((p) => [p.slug, p._id])
    );
    const sanityBySlug = new Map<string, RawSanityProduct>();
    for (const doc of docs ?? []) {
      const slug = doc.slug?.current;
      if (!slug) continue;
      if (
        !sanityBySlug.has(slug) ||
        doc._id === canonicalIdsBySlug.get(slug)
      ) {
        sanityBySlug.set(slug, doc);
      }
    }

    // Start with the 5 canonical categories in navigation order
    const canonical = PRODUCT_CATEGORIES.map((fallback, idx) => {
      const match = sanityBySlug.get(fallback.slug);
      return match ? mergeProductWithFallback(match, idx) : fallback;
    });

    // Append any extra Sanity-published categories not in canonical list
    const canonicalSlugs = new Set(PRODUCT_CATEGORIES.map((p) => p.slug));
    const extras = (docs ?? [])
      .filter((doc) => doc.slug?.current && !canonicalSlugs.has(doc.slug.current))
      .map((doc, idx) =>
        mergeProductWithFallback(doc, canonical.length + idx)
      );

    return [...canonical, ...extras];
  } catch (error) {
    console.error("Failed to fetch product catalog from Sanity:", error);
    return PRODUCT_CATEGORIES;
  }
}

export async function getProductBySlug(slug: string): Promise<{
  product: ProductCategoryDetail | null;
  siblings: ProductCategoryDetail[];
}> {
  const allProducts = await getAllProductsCatalog();
  const product = allProducts.find((item) => item.slug === slug) ?? null;
  const siblings = allProducts.filter((item) => item.slug !== slug);
  return { product, siblings };
}

export async function getAllProductSlugs(): Promise<string[]> {
  const allProducts = await getAllProductsCatalog();
  return allProducts.map((p) => p.slug);
}
