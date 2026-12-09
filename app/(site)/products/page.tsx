import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { JsonLd } from "@/components/seo/JsonLd";
import { ProductCategoryBar } from "@/components/products/ProductCategoryBar";
import { AllProductsCatalog } from "@/components/products/AllProductsCatalog";
import { siteConfig } from "@/lib/site";
import { getAllProductsCatalog } from "@/sanity/lib/products";

export const revalidate = 30;

export async function generateMetadata(): Promise<Metadata> {
  const categories = await getAllProductsCatalog();
  const ogImages = categories
    .flatMap((c) => [c.image.url, ...c.gallery.map((g) => g.url)])
    .filter((u) => u.startsWith("http"))
    .slice(0, 4)
    .map((url) => ({ url }));

  const description =
    "Explore SMMIPL precision tooling divisions: Plastic Moulds, Casting Dies, Casting Spares, Sheet Metal Tool, and Chrome Plating manufactured in IMT Manesar.";

  return {
    title: `Precision Moulds, Dies & Tooling Products | ${siteConfig.name}`,
    description,
    alternates: {
      canonical: "/products",
    },
    openGraph: {
      title: `Precision Moulds, Dies & Tooling Products | ${siteConfig.name}`,
      description,
      url: "/products",
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      ...(ogImages.length > 0 ? { images: ogImages } : {}),
    },
    twitter: {
      card: ogImages.length > 0 ? "summary_large_image" : "summary",
      title: `Precision Moulds, Dies & Tooling Products | ${siteConfig.name}`,
      description,
      ...(ogImages.length > 0 ? { images: ogImages.map((i) => i.url) } : {}),
    },
  };
}

export default async function ProductsPage() {
  const categories = await getAllProductsCatalog();
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const totalPhotos = categories.reduce((sum, c) => sum + c.gallery.length, 0);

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
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `Products & Tooling Divisions | ${siteConfig.name}`,
      url: `${baseUrl}/products`,
      description:
        "Precision plastic moulds, HPDC/LPDC casting dies, casting spares, sheet metal tandem tools, and chrome plating.",
      hasPart: categories.map((cat) => ({
        "@type": "CollectionPage",
        name: cat.title,
        description: cat.description,
        url: `${baseUrl}/products/${cat.slug}`,
      })),
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={structuredData} />

      {/* SECTION 1: QUIET ARCHITECTURAL HERO */}
      <section
        aria-labelledby="products-hero-heading"
        className="bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-14 border-b border-line"
      >
        <Container>
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-xs text-muted font-body">
              <li>
                <Link
                  href="/"
                  className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-ink font-medium">
                Products
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">OUR PRODUCTS</span>
              </div>

              <h1
                id="products-hero-heading"
                className="font-heading font-semibold text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.025em]"
              >
                <MaskedHeadline
                  text="Precision tooling built for production."
                  highlightPhrase="production."
                />
              </h1>

              <FadeIn immediate delay={0.12}>
                <p className="mt-5 text-neutral-600 text-base sm:text-lg leading-relaxed font-body max-w-[56ch]">
                  Five dedicated tooling divisions covering plastic injection
                  moulds, casting dies, replacement spares, stamping tools, and
                  industrial chrome plating.
                </p>
              </FadeIn>
            </div>

            <div className="shrink-0 font-mono text-xs text-muted tabular-nums">
              {String(categories.length).padStart(2, "0")} Divisions
              {totalPhotos > 0
                ? ` · ${String(totalPhotos).padStart(2, "0")} Photos`
                : ""}
            </div>
          </div>
        </Container>
      </section>

      {/* STICKY DIVISION SWITCHER BAR */}
      <ProductCategoryBar categories={categories} />

      {/* SECTION 2: ALL FIVE DIVISIONS + DYNAMIC PHOTOGRAPHY WALL */}
      <section aria-label="Product divisions and photography" className="py-16 md:py-24">
        <Container>
          <AllProductsCatalog categories={categories} />
        </Container>
      </section>

      {/* SECTION 3: FLAT RED CTA BAND (WCAG AA #B02418) */}
      <section
        aria-labelledby="products-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="products-cta-heading"
                className="font-heading font-bold text-paper text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-balance"
              >
                Need a tooling quote or cavity feasibility review?
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body">
                Send your STEP/IGES CAD models or component drawings to our IMT
                Manesar engineering desk.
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
