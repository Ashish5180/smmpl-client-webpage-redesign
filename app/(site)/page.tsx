import type { Metadata } from "next";
import React from "react";
import "./home-sections.css";
import { Hero } from "@/components/home/Hero";
import { HeroCarousel } from "@/components/home/HeroCarousel";
import { HERO_SLIDES } from "@/lib/hero-slides";
import { LeadershipSection } from "@/components/home/LeadershipSection";
import { AboutSection } from "@/components/home/AboutSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProductsSection } from "@/components/home/ProductsSection";
import { TrustedSection } from "@/components/home/TrustedSection";
import { QuoteBuilder } from "@/components/quote/QuoteBuilder";
import { BlogSection } from "@/components/home/BlogSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { getHomePageData, getSiteLayoutSettings } from "@/sanity/lib/queries";
import { getAllBlogPosts } from "@/sanity/lib/blog";

const HOME_TITLE = "Plastic Moulds & Casting Dies Manufacturer | SMMIPL";
const HOME_DESCRIPTION =
  "Precision plastic moulds, HPDC/LPDC casting dies, casting spares, sheet metal tools & chrome plating by SMMIPL in IMT Manesar, Gurugram.";

export async function generateMetadata(): Promise<Metadata> {
  const { heroSlides } = await getHomePageData();
  const ogImages = heroSlides
    .map((s) => s.image)
    .filter((u) => u.startsWith("http"))
    .slice(0, 3)
    .map((url) => ({ url, width: 1920, height: 1080, alt: siteConfig.legalName }));

  return {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    alternates: {
      canonical: "/",
    },
    openGraph: {
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      url: "/",
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      ...(ogImages.length > 0 ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: HOME_TITLE,
      description: HOME_DESCRIPTION,
      ...(ogImages.length > 0 ? { images: ogImages.map((i) => i.url) } : {}),
    },
  };
}

export default async function HomePage() {
  const [
    { heroSlides, leaders, industries, products, stats, clientRows },
    blogPosts,
    settings,
  ] = await Promise.all([
    getHomePageData(),
    getAllBlogPosts(),
    getSiteLayoutSettings(),
  ]);
  const recentPosts = blogPosts.slice(0, 3);
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const primaryImage = heroSlides.find((s) => s.image.startsWith("http"))?.image;

  const homeStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      name: siteConfig.name,
      alternateName: siteConfig.legalName,
      url: baseUrl,
      publisher: { "@id": `${baseUrl}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${baseUrl}/#organization`,
      name: siteConfig.legalName,
      alternateName: siteConfig.name,
      url: baseUrl,
      logo: `${baseUrl}/logo/smmipl.svg`,
      email: settings.email,
      telephone: settings.phonePrimary,
      sameAs: settings.socialLinks.map((s) => s.href),
      address: {
        "@type": "PostalAddress",
        streetAddress: settings.address,
        addressLocality: "IMT Manesar, Gurugram",
        addressRegion: "Haryana",
        postalCode: "122052",
        addressCountry: "IN",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "SMMIPL Precision Tooling Divisions",
        itemListElement: products.map((product) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Product",
            name: product.title,
            description: product.description,
            url: `${baseUrl}/products/${product.slug}`,
          },
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "LocalBusiness",
      "@id": `${baseUrl}/#localbusiness`,
      name: siteConfig.legalName,
      url: baseUrl,
      telephone: settings.phonePrimary,
      email: settings.email,
      ...(primaryImage ? { image: primaryImage } : {}),
      address: {
        "@type": "PostalAddress",
        streetAddress: settings.address,
        addressLocality: "IMT Manesar, Gurugram",
        addressRegion: "Haryana",
        postalCode: "122052",
        addressCountry: "IN",
      },
      parentOrganization: { "@id": `${baseUrl}/#organization` },
    },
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
      ],
    },
  ];

  return (
    <div className="home-page">
      <JsonLd data={homeStructuredData} />

      <Hero />
      <LeadershipSection leaders={leaders} />
      <AboutSection />
      <HeroCarousel slides={heroSlides.length ? heroSlides : HERO_SLIDES} />

      <IndustriesSection industries={industries} />

      <ProductsSection products={products} />

      <TrustedSection stats={stats} clientRows={clientRows} />

      <QuoteBuilder className="home-quote" />

      <BlogSection posts={recentPosts} />
    </div>
  );
}
