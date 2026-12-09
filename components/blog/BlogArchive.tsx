"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { formatBlogDate, type BlogPostPreview } from "@/lib/blog-preview";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface BlogArchiveProps {
  posts: BlogPostPreview[];
}

export function BlogArchive({ posts }: BlogArchiveProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [query, setQuery] = useState<string>("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category))).filter(Boolean);
    return ["All", ...unique];
  }, [posts]);

  const trimmedQuery = query.trim().toLowerCase();
  const isDefaultView = selectedCategory === "All" && trimmedQuery === "";

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCat =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesQuery =
        !trimmedQuery ||
        post.title.toLowerCase().includes(trimmedQuery) ||
        post.excerpt.toLowerCase().includes(trimmedQuery) ||
        post.category.toLowerCase().includes(trimmedQuery);
      return matchesCat && matchesQuery;
    });
  }, [posts, selectedCategory, trimmedQuery]);

  // Featured spread highlights the newest post when viewing unfiltered "All"
  const featuredPost = isDefaultView && filteredPosts.length > 0 ? filteredPosts[0] : null;
  const listPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  if (posts.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-base text-neutral-600 font-body">
          Articles published in Sanity Studio will appear here automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-12 md:space-y-16">
      {/* Featured Dispatch (60/40 Asymmetric Editorial Lead) */}
      {featuredPost && (
        <motion.article
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: EASE_OUT }}
        >
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4 rounded-3xl"
          >
            {/* Left Frameless Image Stage */}
            <div className="lg:col-span-7 relative aspect-[16/10] w-full rounded-3xl overflow-hidden">
              <Image
                src={featuredPost.image}
                alt={featuredPost.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                unoptimized={featuredPost.image.endsWith(".svg")}
                placeholder="blur"
                blurDataURL={featuredPost.blurDataURL}
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>

            {/* Right Editorial Copy */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-mono uppercase tracking-wider text-brand-dark font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                    Latest Dispatch
                  </span>
                  <span className="text-neutral-300" aria-hidden="true">
                    /
                  </span>
                  <span className="font-mono text-neutral-700">
                    {featuredPost.category}
                  </span>
                  <span className="text-neutral-300" aria-hidden="true">
                    /
                  </span>
                  <time
                    dateTime={featuredPost.publishedAt}
                    className="font-mono text-muted tabular-nums"
                  >
                    {formatBlogDate(featuredPost.publishedAt)}
                  </time>
                </div>

                <h2 className="mt-4 font-heading font-bold text-ink text-[clamp(1.75rem,2.6vw,2.5rem)] leading-[1.12] tracking-[-0.015em] group-hover:text-brand-dark transition-colors duration-200 text-balance">
                  {featuredPost.title}
                </h2>

                <p className="mt-4 text-neutral-600 text-base leading-relaxed font-body max-w-[48ch]">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-8 pt-5 border-t border-line flex items-center justify-between">
                <span className="font-mono text-xs text-muted tabular-nums">
                  {featuredPost.readingMinutes} min read
                </span>

                <span className="inline-flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-brand transition-colors">
                  <span>Read article</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </div>
          </Link>
        </motion.article>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-y border-line py-2">
        <div
          role="tablist"
          aria-label="Filter articles by category"
          className="flex flex-wrap items-center gap-5 sm:gap-7"
        >
          {categories.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4 ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span>{category}</span>
                {isActive && (
                  <motion.span
                    layoutId="blog-category-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0.05 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-brand"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Clean Minimalist Search Field */}
        <div className="relative w-full md:w-64">
          <Search
            className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search engineering articles"
            className="w-full h-10 pl-9 pr-8 rounded-full border border-line bg-[#f9f9fb] text-sm text-ink placeholder:text-muted focus:bg-paper focus:border-ink focus:outline-none transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-muted hover:text-ink cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Editorial Article Ledger */}
      {listPosts.length > 0 ? (
        <ul className="divide-y divide-line border-b border-line">
          {listPosts.map((post, idx) => {
            const issueNumber = String(
              (featuredPost ? idx + 2 : idx + 1)
            ).padStart(2, "0");

            return (
              <li key={post._id}>
                <motion.div
                  initial={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.45,
                    ease: EASE_OUT,
                    delay: prefersReduced ? 0 : idx * 0.05,
                  }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group relative py-8 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-10 items-center focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2"
                  >
                    {/* 2px red line growing left-to-right along top border on hover/focus */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-[400ms] ease-out"
                    />

                    {/* Frameless Thumbnail (4 cols) */}
                    <div className="md:col-span-4 relative aspect-[16/10] w-full rounded-2xl overflow-hidden">
                      <Image
                        src={post.image}
                        alt={post.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 32vw"
                        unoptimized={post.image.endsWith(".svg")}
                        placeholder="blur"
                        blurDataURL={post.blurDataURL}
                        className="object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      />
                    </div>

                    {/* Copy & Meta (7 cols) */}
                    <div className="md:col-span-7">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="font-mono text-brand-dark font-medium tabular-nums">
                          {issueNumber}
                        </span>
                        <span className="text-neutral-300" aria-hidden="true">
                          ·
                        </span>
                        <span className="font-mono text-neutral-700 font-medium">
                          {post.category}
                        </span>
                        <span className="text-neutral-300" aria-hidden="true">
                          ·
                        </span>
                        <time
                          dateTime={post.publishedAt}
                          className="font-mono text-muted tabular-nums"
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

                      <h3 className="mt-3 font-heading font-semibold text-ink text-xl sm:text-2xl lg:text-[1.75rem] leading-[1.18] tracking-[-0.015em] group-hover:text-brand-dark transition-colors duration-200">
                        {post.title}
                      </h3>

                      <p className="mt-2.5 text-neutral-600 text-sm sm:text-base leading-relaxed font-body line-clamp-2 max-w-[60ch]">
                        {post.excerpt}
                      </p>
                    </div>

                    {/* Arrow Indicator (1 col) */}
                    <div className="hidden md:flex md:col-span-1 justify-end">
                      <span className="w-11 h-11 rounded-full border border-line group-hover:border-brand group-hover:bg-brand-action group-hover:text-paper flex items-center justify-center text-ink transition-colors duration-200">
                        <ArrowRight
                          className="w-4 h-4 transition-transform duration-200 group-hover:-rotate-45"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              </li>
            );
          })}
        </ul>
      ) : !featuredPost ? (
        <div className="py-16 text-center border-b border-line">
          <p className="text-neutral-600 text-base font-body">
            No articles match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="mt-4 inline-flex items-center px-5 h-10 rounded-full border border-ink text-sm font-medium text-ink hover:bg-ink hover:text-paper transition-colors cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : null}
    </div>
  );
}
