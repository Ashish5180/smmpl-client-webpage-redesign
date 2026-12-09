import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SpecTable } from "@/components/ui/SpecTable";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCategoryBar } from "@/components/products/ProductCategoryBar";
import { ProductGalleryShowcase } from "@/components/products/ProductGalleryShowcase";
import { siteConfig } from "@/lib/site";
import {
  getAllProductSlugs,
  getAllProductsCatalog,
  getProductBySlug,
} from "@/sanity/lib/products";

export const revalidate = 30;

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { product } = await getProductBySlug(slug);

  if (!product) {
    return {
      title: `Product Not Found | ${siteConfig.name}`,
    };
  }

  const galleryImages = product.gallery
    .map((g) => g.url)
    .filter((u) => u.startsWith("http"));
  const ogUrls =
    product.image.url.startsWith("http") &&
    !galleryImages.includes(product.image.url)
      ? [product.image.url, ...galleryImages]
      : galleryImages;

  return {
    title: product.seoTitle,
    description: product.seoDescription || product.description,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription || product.description,
      url: `/products/${product.slug}`,
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      ...(ogUrls.length > 0
        ? { images: ogUrls.slice(0, 6).map((url) => ({ url })) }
        : {}),
    },
    twitter: {
      card: ogUrls.length > 0 ? "summary_large_image" : "summary",
      title: product.seoTitle,
      description: product.seoDescription || product.description,
      ...(ogUrls.length > 0 ? { images: ogUrls.slice(0, 1) } : {}),
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [{ product, siblings }, allCategories] = await Promise.all([
    getProductBySlug(slug),
    getAllProductsCatalog(),
  ]);

  if (!product) {
    notFound();
  }

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const pageUrl = `${baseUrl}/products/${product.slug}`;
  const externalImages = product.gallery
    .map((photo) => photo.url)
    .filter((u) => u.startsWith("http"));

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: `${baseUrl}/`,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Products",
          item: `${baseUrl}/products`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: product.title,
          item: pageUrl,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Product",
      name: product.title,
      description: product.seoDescription || product.description,
      url: pageUrl,
      category: product.title,
      brand: {
        "@type": "Brand",
        name: siteConfig.name,
      },
      manufacturer: {
        "@type": "Organization",
        name: siteConfig.legalName,
        url: baseUrl,
      },
      ...(externalImages.length > 0 ? { image: externalImages } : {}),
    },
    ...(product.gallery.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "ImageGallery",
            name: `${product.title} Photography Gallery`,
            url: pageUrl,
            associatedMedia: product.gallery.map((photo, idx) => ({
              "@type": "ImageObject",
              position: idx + 1,
              name: photo.title,
              caption: photo.caption || photo.alt,
              contentUrl: photo.fullUrl,
              thumbnailUrl: photo.url,
            })),
          },
        ]
      : []),
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={structuredData} />

      {/* SECTION 1: QUIET EDITORIAL HERO */}
      <section
        aria-labelledby="product-detail-heading"
        className="bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-14 border-b border-line"
      >
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-muted font-body">
              <li>
                <Link
                  href="/"
                  className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                >
                  Products
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink font-medium">
                {product.title}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="font-mono text-xs text-neutral-600 tabular-nums">
                  DIVISION {product.number}
                </span>
              </div>

              <h1
                id="product-detail-heading"
                className="font-heading font-semibold text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.025em]"
              >
                <MaskedHeadline text={product.title} />
              </h1>

              <FadeIn immediate delay={0.12}>
                <p className="mt-5 text-neutral-600 text-base sm:text-lg leading-relaxed font-body max-w-[56ch]">
                  {product.tagline || product.description}
                </p>
              </FadeIn>
            </div>

            {product.gallery.length > 0 && (
              <div className="shrink-0 font-mono text-xs text-muted tabular-nums">
                {String(product.gallery.length).padStart(2, "0")}{" "}
                {product.gallery.length === 1
                  ? "Published Photograph"
                  : "Published Photographs"}
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* STICKY DIVISION SWITCHER */}
      <ProductCategoryBar
        categories={allCategories}
        activeSlug={product.slug}
      />

      {/* SECTION 2: FRAMELESS DYNAMIC SANITY GALLERY */}
      <section
        aria-labelledby="product-gallery-heading"
        className="py-16 md:py-24"
      >
        <Container>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">GALLERY</span>
              </div>
              <h2
                id="product-gallery-heading"
                className="font-heading font-bold text-ink text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] tracking-[-0.015em]"
              >
                {product.title} Showcase
              </h2>
            </div>

            {product.gallery.length > 0 && (
              <p className="text-xs text-muted font-body">
                Select any photograph to inspect full resolution
              </p>
            )}
          </div>

          <ProductGalleryShowcase
            categoryTitle={product.title}
            photos={product.gallery}
          />
        </Container>
      </section>

      {/* SECTION 3: SPECIFICATIONS & TOOL ROOM LINK */}
      {product.specifications.length > 0 && (
        <section
          aria-labelledby="product-specs-heading"
          className="py-16 md:py-24 bg-[#f9f9fb] border-t border-line"
        >
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 mb-3">
                  <span className="w-5 h-[2px] bg-brand inline-block" />
                  <span className="eyebrow text-neutral-600">
                    CAPABILITIES
                  </span>
                </div>
                <h2
                  id="product-specs-heading"
                  className="font-heading font-bold text-ink text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.12] tracking-[-0.015em] text-balance"
                >
                  Engineering Scope
                </h2>
                <p className="mt-4 text-neutral-600 text-base leading-relaxed font-body max-w-[44ch]">
                  {product.description}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-5">
                  <Link
                    href="/infrastructure"
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-action transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                  >
                    <span>Inspect our IMT Manesar machinery</span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7">
                <SpecTable
                  rows={product.specifications}
                  ariaLabel={`${product.title} engineering specifications`}
                  caption={`${product.title} capabilities at SMMIPL`}
                />
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* SECTION 4: OTHER DIVISIONS LEDGER */}
      {siblings.length > 0 && (
        <section
          aria-labelledby="other-divisions-heading"
          className="py-16 md:py-20 border-t border-line"
        >
          <Container>
            <div className="flex items-baseline justify-between gap-4 mb-8">
              <h2
                id="other-divisions-heading"
                className="font-heading font-bold text-ink text-2xl sm:text-3xl tracking-tight"
              >
                Other Tooling Divisions
              </h2>
              <Link
                href="/products"
                className="text-sm font-semibold text-ink hover:text-brand-action transition-colors"
              >
                View all
              </Link>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {siblings.map((sib) => (
                <li key={sib._id}>
                  <Link
                    href={`/products/${sib.slug}`}
                    className="group py-5 flex items-center justify-between gap-6 hover:text-brand-dark transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-brand-dark tabular-nums shrink-0">
                        {sib.number}
                      </span>
                      <span className="font-heading font-semibold text-lg sm:text-xl text-ink group-hover:text-brand-dark transition-colors">
                        {sib.title}
                      </span>
                    </div>

                    <ArrowRight
                      className="w-4 h-4 text-muted group-hover:text-brand group-hover:translate-x-1 transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      {/* SECTION 5: FLAT RED CTA BAND */}
      <section
        aria-labelledby="product-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="product-cta-heading"
                className="font-heading font-bold text-paper text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-balance"
              >
                Planning a {product.title.toLowerCase()} requirement?
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body">
                Share part drawings, cavity targets, or sample references with
                our IMT Manesar engineering team.
              </p>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 rounded-full bg-paper text-ink font-semibold text-sm sm:text-base shrink-0 self-start md:self-auto transition-colors hover:bg-neutral-100 focus-visible:outline-2 focus-visible:outline-paper focus-visible:outline-offset-2"
            >
              <span>Get a Quote</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
