import type { Metadata } from "next";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "next-sanity";
import type { SanityImageSource } from "@sanity/image-url";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ReadingProgressBar } from "@/components/blog/ReadingProgressBar";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatBlogDate } from "@/lib/blog-preview";
import { siteConfig } from "@/lib/site";
import { getAllBlogSlugs, getBlogPostBySlug } from "@/sanity/lib/blog";
import { urlFor } from "@/sanity/lib/image";

export const revalidate = 30;

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { post } = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: `Article Not Found | ${siteConfig.name}`,
    };
  }

  const ogImage = post.image.startsWith("http") ? [{ url: post.image }] : undefined;

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      type: "article",
      locale: "en_IN",
      siteName: siteConfig.name,
      publishedTime: post.publishedAt,
      images: ogImage,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
      images: ogImage?.map((i) => i.url),
    },
  };
}

type InlinePortableImageValue = SanityImageSource & {
  alt?: string;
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

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="mt-12 mb-4 font-heading font-bold text-ink text-2xl sm:text-3xl leading-[1.18] tracking-[-0.015em]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-8 mb-3 font-heading font-semibold text-ink text-xl sm:text-2xl leading-[1.22] tracking-tight">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="mb-6 text-[1.0625rem] leading-[1.8] text-neutral-700 font-body">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 pl-5 border-l-2 border-brand text-lg leading-relaxed text-ink font-body">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="my-6 pl-5 space-y-2.5 list-disc text-[1.0625rem] leading-[1.75] text-neutral-700 font-body">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="my-6 pl-5 space-y-2.5 list-decimal text-[1.0625rem] leading-[1.75] text-neutral-700 font-body">
        {children}
      </ol>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    link: ({ value, children }) => {
      const href = typeof value?.href === "string" ? value.href : "#";
      const isExternal = href.startsWith("http");
      return (
        <a
          href={href}
          target={isExternal ? "_blank" : undefined}
          rel={isExternal ? "noopener noreferrer" : undefined}
          className="text-brand-dark underline underline-offset-4 hover:text-brand transition-colors"
        >
          {children}
        </a>
      );
    },
  },
  types: {
    image: ({ value }: { value: InlinePortableImageValue }) => {
      if (!value?.asset) return null;
      const width = value.asset.metadata?.dimensions?.width ?? 1200;
      const height = value.asset.metadata?.dimensions?.height ?? 800;
      const lqip = value.asset.metadata?.lqip;

      return (
        <figure className="my-10">
          <div className="relative overflow-hidden rounded-2xl">
            <Image
              src={urlFor(value).width(1400).auto("format").quality(85).url()}
              alt={value.alt || ""}
              width={width}
              height={height}
              sizes="(max-width: 768px) 100vw, 720px"
              placeholder={lqip ? "blur" : "empty"}
              blurDataURL={lqip}
              className="w-full h-auto object-cover"
            />
          </div>
          {value.alt && (
            <figcaption className="mt-2.5 font-mono text-xs text-muted">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { post, related } = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const postUrl = `${baseUrl}/blog/${post.slug}`;

  const articleStructuredData = [
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${baseUrl}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${baseUrl}/blog` },
        { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title,
      description: post.excerpt,
      datePublished: post.publishedAt,
      mainEntityOfPage: postUrl,
      articleSection: post.category,
      ...(post.image.startsWith("http") ? { image: [post.image] } : {}),
      author: {
        "@type": "Organization",
        name: siteConfig.legalName,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.legalName,
        logo: {
          "@type": "ImageObject",
          url: `${baseUrl}/logo/smmipl.svg`,
        },
      },
    },
  ];

  return (
    <div className="bg-paper text-ink">
      <JsonLd data={articleStructuredData} />
      <ReadingProgressBar />

      {/* ARTICLE HEADER */}
      <article>
        <header className="bg-[#f9f9fb] pt-28 sm:pt-32 md:pt-36 pb-12 border-b border-line">
          <Container>
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-xs text-muted font-body">
                <li>
                  <Link
                    href="/"
                    className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action rounded-xs"
                  >
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link
                    href="/blog"
                    className="hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-brand-action rounded-xs"
                  >
                    Journal
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-ink font-medium truncate max-w-[36ch]">
                  {post.category}
                </li>
              </ol>
            </nav>

            <div className="max-w-4xl">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-brand-dark font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                  {post.category}
                </span>
                <span className="text-neutral-300" aria-hidden="true">
                  ·
                </span>
                <time
                  dateTime={post.publishedAt}
                  className="font-mono text-neutral-600 tabular-nums"
                >
                  {formatBlogDate(post.publishedAt)}
                </time>
                <span className="text-neutral-300" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-muted">
                  {post.readingMinutes} min read
                </span>
              </div>

              <h1 className="mt-4 font-heading font-semibold text-ink text-[clamp(2rem,4vw,3.5rem)] leading-[1.08] tracking-[-0.02em] text-balance">
                {post.title}
              </h1>

              <p className="mt-5 text-neutral-600 text-lg sm:text-xl leading-relaxed font-body max-w-[62ch]">
                {post.excerpt}
              </p>
            </div>
          </Container>
        </header>

        {/* FRAMELESS COVER IMAGE */}
        <div className="pt-10 md:pt-12">
          <Container>
            <div className="relative w-full aspect-[16/9] sm:aspect-[21/10] rounded-3xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.alt}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1216px"
                unoptimized={post.image.endsWith(".svg")}
                placeholder="blur"
                blurDataURL={post.blurDataURL}
                className="object-cover"
              />
            </div>
          </Container>
        </div>

        {/* CALM READING COLUMN WITH STICKY MARGIN RAIL */}
        <section className="py-14 md:py-20">
          <Container>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Sticky Wayfinding Rail */}
              <aside className="lg:col-span-3 lg:sticky lg:top-28 space-y-6 border-b lg:border-b-0 lg:border-r border-line pb-8 lg:pb-0 lg:pr-8">
                <Link
                  href="/blog"
                  className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand transition-colors focus-visible:outline-2 focus-visible:outline-brand-action rounded-xs"
                >
                  <ArrowLeft
                    className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1"
                    aria-hidden="true"
                  />
                  <span>All articles</span>
                </Link>

                <dl className="space-y-4 pt-4 border-t border-line text-sm">
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Topic
                    </dt>
                    <dd className="mt-0.5 font-medium text-ink">
                      {post.category}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Published
                    </dt>
                    <dd className="mt-0.5 font-mono text-ink tabular-nums">
                      {formatBlogDate(post.publishedAt)}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider text-muted">
                      Reading Time
                    </dt>
                    <dd className="mt-0.5 font-mono text-ink tabular-nums">
                      {post.readingMinutes} min
                    </dd>
                  </div>
                </dl>

                <div className="pt-4 border-t border-line">
                  <p className="text-xs text-neutral-600 leading-relaxed font-body">
                    Have a related tooling requirement?
                  </p>
                  <Link
                    href="/contact"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-dark hover:text-brand transition-colors"
                  >
                    <span>Discuss with an engineer</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </aside>

              {/* Right Calm Reading Measure (<= 66ch) */}
              <div className="lg:col-span-9">
                <div className="max-w-[66ch]">
                  {post.body && post.body.length > 0 ? (
                    <PortableText
                      value={post.body}
                      components={portableTextComponents}
                    />
                  ) : post.fallbackSections && post.fallbackSections.length > 0 ? (
                    post.fallbackSections.map((section) => (
                      <section key={section.heading} className="mb-10 last:mb-0">
                        <h2 className="mb-4 font-heading font-bold text-ink text-2xl sm:text-3xl leading-[1.18] tracking-[-0.015em]">
                          {section.heading}
                        </h2>
                        {section.paragraphs.map((para, pIdx) => (
                          <p
                            key={pIdx}
                            className="mb-5 text-[1.0625rem] leading-[1.8] text-neutral-700 font-body"
                          >
                            {para}
                          </p>
                        ))}
                      </section>
                    ))
                  ) : (
                    <p className="text-[1.0625rem] leading-[1.8] text-neutral-700 font-body">
                      {post.excerpt}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </Container>
        </section>
      </article>

      {/* RELATED / FURTHER READING */}
      {related.length > 0 && (
        <section
          aria-labelledby="related-articles-heading"
          className="py-16 md:py-20 bg-[#f9f9fb] border-t border-line"
        >
          <Container>
            <div className="flex items-end justify-between gap-4 mb-10">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <span className="w-5 h-[2px] bg-brand inline-block" />
                  <span className="eyebrow text-neutral-600">CONTINUE READING</span>
                </div>
                <h2
                  id="related-articles-heading"
                  className="font-heading font-bold text-ink text-2xl sm:text-3xl tracking-tight"
                >
                  More from the Journal
                </h2>
              </div>

              <Link
                href="/blog"
                className="text-sm font-semibold text-ink hover:text-brand transition-colors"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-line border-y border-line">
              {related.map((item, idx) => (
                <Link
                  key={item._id}
                  href={`/blog/${item.slug}`}
                  className={`group py-8 block focus-visible:outline-2 focus-visible:outline-brand-action ${
                    idx === 0 ? "md:pr-10" : "md:pl-10"
                  }`}
                >
                  <div className="flex items-center gap-3 text-xs font-mono">
                    <span className="text-brand-dark font-medium">
                      {item.category}
                    </span>
                    <span className="text-neutral-300" aria-hidden="true">
                      ·
                    </span>
                    <time dateTime={item.publishedAt} className="text-muted tabular-nums">
                      {formatBlogDate(item.publishedAt)}
                    </time>
                  </div>
                  <h3 className="mt-3 font-heading font-semibold text-xl text-ink group-hover:text-brand-dark transition-colors leading-snug">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-neutral-600 line-clamp-2 font-body">
                    {item.excerpt}
                  </p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </div>
  );
}
