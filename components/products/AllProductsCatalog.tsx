"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import { coverFit, productCover } from "@/components/products/productCover";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import type { ProductCategoryDetail, ProductGalleryPhoto } from "@/lib/products";
import { ProductGalleryShowcase } from "./ProductGalleryShowcase";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface AllProductsCatalogProps {
  categories: ProductCategoryDetail[];
}

interface IndexedGalleryPhoto extends ProductGalleryPhoto {
  categorySlug: string;
  categoryTitle: string;
}

export function AllProductsCatalog({ categories }: AllProductsCatalogProps) {
  const prefersReduced = useReducedMotion();
  const [selectedSlug, setSelectedSlug] = useState<string>("all");

  // Flatten all Sanity-uploaded product images with their division label
  const allSanityPhotos = useMemo<IndexedGalleryPhoto[]>(() => {
    return categories.flatMap((category) =>
      category.gallery.map((photo) => ({
        ...photo,
        categorySlug: category.slug,
        categoryTitle: category.title,
        tag: photo.tag || category.title,
      }))
    );
  }, [categories]);

  const categoriesWithPhotos = useMemo(() => {
    return categories.filter((c) => c.gallery.length > 0);
  }, [categories]);

  const filteredPhotos = useMemo(() => {
    if (selectedSlug === "all") return allSanityPhotos;
    return allSanityPhotos.filter((p) => p.categorySlug === selectedSlug);
  }, [allSanityPhotos, selectedSlug]);

  return (
    <div className="space-y-20 md:space-y-28">
      {/* PART 1: FIVE PRODUCT DIVISIONS — ASYMMETRIC EDITORIAL LEDGER */}
      <div className="divide-y divide-line border-y border-line">
        {categories.map((category, idx) => {
          const isEven = idx % 2 === 1;
          const cover = productCover(category.image);
          const previewThumbnails = category.gallery.slice(1, 5);

          return (
            <motion.article
              key={category._id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: prefersReduced ? 0.15 : 0.45,
                ease: EASE_OUT,
                delay: prefersReduced ? 0 : Math.min(idx * 0.04, 0.2),
              }}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              {/* Frameless Category Visual */}
              <div
                className={`lg:col-span-6 ${
                  isEven ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <Link
                  href={`/products/${category.slug}`}
                  className="group relative block w-full aspect-[16/10] rounded-3xl overflow-hidden bg-[#f4f4f6] focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4"
                >
                  <Image
                    src={cover.url}
                    alt={cover.alt}
                    fill
                    priority={idx === 0}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    unoptimized={cover.url.endsWith(".svg") || cover.url.startsWith("https://cdn.sanity.io/")}
                    placeholder={cover.blurDataURL ? "blur" : "empty"}
                    blurDataURL={cover.blurDataURL}
                    className={`${coverFit(cover.url)} transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                </Link>
              </div>

              {/* Division Narrative & Live Sub-gallery Strip */}
              <div
                className={`lg:col-span-6 flex flex-col justify-between ${
                  isEven ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-brand-dark font-medium tabular-nums">
                      {category.number}
                    </span>
                    {category.gallery.length > 0 && (
                      <span className="font-mono text-xs text-muted tabular-nums">
                        {String(category.gallery.length).padStart(2, "0")}{" "}
                        {category.gallery.length === 1 ? "Photo" : "Photos"}
                      </span>
                    )}
                  </div>

                  <h2 className="mt-3 font-heading font-bold text-ink text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.1] tracking-[-0.015em]">
                    <Link
                      href={`/products/${category.slug}`}
                      className="hover:text-brand-dark transition-colors focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                    >
                      {category.title}
                    </Link>
                  </h2>

                  <p className="mt-3 text-neutral-600 text-base leading-relaxed font-body max-w-[50ch]">
                    {category.tagline || category.description}
                  </p>

                  {/* Dynamic micro-strip of Sanity gallery thumbnails when multiple photos are published */}
                  {previewThumbnails.length > 0 && (
                    <div className="mt-6 flex items-center gap-2.5">
                      {previewThumbnails.map((thumb) => (
                        <Link
                          key={thumb._id}
                          href={`/products/${category.slug}`}
                          aria-label={`View ${thumb.title}`}
                          className="relative w-16 h-12 rounded-lg overflow-hidden bg-[#f4f4f6] shrink-0 group focus-visible:outline-2 focus-visible:outline-brand-action"
                        >
                          <Image
                            src={thumb.url}
                            alt={thumb.alt}
                            fill
                            sizes="64px"
                            unoptimized={thumb.url.endsWith(".svg")}
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        </Link>
                      ))}
                      {category.gallery.length > 5 && (
                        <span className="font-mono text-xs text-muted pl-1 tabular-nums">
                          +{category.gallery.length - 5}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t border-line flex items-center justify-between gap-4">
                  <Link
                    href={`/products/${category.slug}`}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-action transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
                  >
                    <span>
                      {category.gallery.length > 0
                        ? `View ${category.title} gallery`
                        : `Explore ${category.title}`}
                    </span>
                    <ArrowRight
                      className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </Link>

                  <Link
                    href="/contact"
                    className="text-xs font-medium text-muted hover:text-ink transition-colors min-h-[44px] inline-flex items-center"
                  >
                    Request quote
                  </Link>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* PART 2: DYNAMIC SANITY PRODUCT PHOTOGRAPHY EXHIBITION */}
      {allSanityPhotos.length > 0 && (
        <section aria-labelledby="products-gallery-wall-heading">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <span className="w-5 h-[2px] bg-brand inline-block" />
                <span className="text-xs font-semibold tracking-wider uppercase text-neutral-600 font-body">
                  TOOLING ARCHIVE
                </span>
              </div>
              <h2
                id="products-gallery-wall-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.75rem)] leading-[1.12] tracking-[-0.015em]"
              >
                Manufactured Parts & Moulds
              </h2>
            </div>

            <p className="font-mono text-xs text-muted tabular-nums">
              {String(filteredPhotos.length).padStart(2, "0")} Shown
            </p>
          </div>

          {/* Division Filter Tabs with Sliding Hairline */}
          <div
            role="tablist"
            aria-label="Filter product photography by division"
            className="flex flex-wrap items-center gap-5 sm:gap-7 border-y border-line mb-10"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSlug === "all"}
              onClick={() => setSelectedSlug("all")}
              className={`relative py-3.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-[-2px] ${
                selectedSlug === "all"
                  ? "text-ink"
                  : "text-muted hover:text-ink"
              }`}
            >
              <span>All Divisions</span>
              {selectedSlug === "all" && (
                <motion.span
                  layoutId="products-wall-tab-underline"
                  transition={
                    prefersReduced
                      ? { duration: 0.05 }
                      : { type: "spring", stiffness: 420, damping: 36 }
                  }
                  className="absolute inset-x-0 bottom-0 h-[2px] bg-brand"
                />
              )}
            </button>

            {categoriesWithPhotos.map((category) => {
              const isActive = selectedSlug === category.slug;
              return (
                <button
                  key={category._id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedSlug(category.slug)}
                  className={`relative py-3.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-[-2px] ${
                    isActive ? "text-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span>{category.title}</span>
                  {isActive && (
                    <motion.span
                      layoutId="products-wall-tab-underline"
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

          <ProductGalleryShowcase
            categoryTitle={
              selectedSlug === "all"
                ? "All Products"
                : categories.find((c) => c.slug === selectedSlug)?.title ||
                  "Selected Division"
            }
            photos={filteredPhotos}
          />
        </section>
      )}
    </div>
  );
}
