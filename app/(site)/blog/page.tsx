import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { FadeIn, MaskedHeadline } from "@/components/about/AboutMotion";
import { BlogArchive } from "@/components/blog/BlogArchive";
import { JsonLd } from "@/components/seo/JsonLd";
import { siteConfig } from "@/lib/site";
import { getAllBlogPosts } from "@/sanity/lib/blog";

export const revalidate = 30;

const BLOG_TITLE = `Mould & Die Engineering Blog | ${siteConfig.name}`;
const BLOG_DESCRIPTION =
  "Technical articles from SMMIPL on HPDC die life, multi-cavity injection moulds, checking fixtures, and IMT Manesar precision tool room practices.";

export async function generateMetadata(): Promise<Metadata> {
  const posts = await getAllBlogPosts();
  const ogImages = posts
    .map((p) => p.image)
    .filter((u) => u.startsWith("http"))
    .slice(0, 3)
    .map((url) => ({ url }));

  return {
    title: BLOG_TITLE,
    description: BLOG_DESCRIPTION,
    alternates: {
      canonical: "/blog",
    },
    openGraph: {
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      url: "/blog",
      type: "website",
      locale: "en_IN",
      siteName: siteConfig.name,
      ...(ogImages.length > 0 ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      ...(ogImages.length > 0 ? { images: ogImages.map((i) => i.url) } : {}),
    },
  };
}

export default async function BlogPage() {
  const posts = await getAllBlogPosts();
  const baseUrl = siteConfig.url.replace(/\/$/, "");

  const blogStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: BLOG_TITLE,
      description: BLOG_DESCRIPTION,
      url: `${baseUrl}/blog`,
      publisher: { "@type": "Organization", name: siteConfig.legalName },
      blogPost: posts.slice(0, 10).map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.publishedAt,
        url: `${baseUrl}/blog/${post.slug}`,
        ...(post.image.startsWith("http") ? { image: post.image } : {}),
      })),
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={blogStructuredData} />
      {/* SECTION 1: QUIET JOURNAL MASTHEAD */}
      <section
        aria-labelledby="blog-hero-heading"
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
                Journal
              </li>
            </ol>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="eyebrow text-neutral-600">JOURNAL</span>
              </div>

              <h1
                id="blog-hero-heading"
                className="font-heading font-semibold text-ink text-[clamp(2.5rem,5vw,4.5rem)] leading-[1.03] tracking-[-0.025em]"
              >
                <MaskedHeadline
                  text="Tooling Notes & Engineering Journal."
                  highlightPhrase="Journal."
                />
              </h1>

              <FadeIn immediate delay={0.12}>
                <p className="mt-5 text-neutral-600 text-base sm:text-lg leading-relaxed font-body max-w-[56ch]">
                  Practical notes on high-pressure die casting, multi-cavity
                  injection moulds, thermal balance, and shop-floor metrology.
                </p>
              </FadeIn>
            </div>

            {posts.length > 0 && (
              <div className="shrink-0 font-mono text-xs text-muted tabular-nums">
                {String(posts.length).padStart(2, "0")} Published Dispatches
              </div>
            )}
          </div>
        </Container>
      </section>

      {/* SECTION 2: FEATURED DISPATCH + FILTERABLE LEDGER */}
      <section aria-label="All engineering articles" className="py-16 md:py-24">
        <Container>
          <BlogArchive posts={posts} />
        </Container>
      </section>

      {/* SECTION 3: FLAT RED CTA BAND (WCAG AA #B02418) */}
      <section
        aria-labelledby="blog-cta-heading"
        className="bg-brand-dark text-paper py-20"
      >
        <Container>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <h2
                id="blog-cta-heading"
                className="font-heading font-bold text-paper text-[clamp(1.75rem,3.2vw,2.5rem)] leading-[1.15] tracking-[-0.015em] text-balance"
              >
                Need DFM feedback on a part drawing?
              </h2>
              <p className="mt-3 text-paper/90 text-base leading-relaxed font-body">
                Send your CAD files or tooling brief to our IMT Manesar
                engineering team for review.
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
