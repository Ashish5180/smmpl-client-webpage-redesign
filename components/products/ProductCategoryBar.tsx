"use client";

import React from "react";
import Link from "next/link";
import { motion, useReducedMotion } from "motion/react";
import type { ProductCategoryDetail } from "@/lib/products";

interface ProductCategoryBarProps {
  categories: ProductCategoryDetail[];
  activeSlug?: string;
}

export function ProductCategoryBar({
  categories,
  activeSlug,
}: ProductCategoryBarProps) {
  const prefersReduced = useReducedMotion();

  const items = [
    { slug: "", title: "All Products", href: "/products" },
    ...categories.map((c) => ({
      slug: c.slug,
      title: c.title,
      href: `/products/${c.slug}`,
    })),
  ];

  return (
    <nav
      aria-label="Product divisions"
      className="border-b border-line bg-paper"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto">
          {items.map((item) => {
            const isActive =
              item.slug === ""
                ? !activeSlug
                : activeSlug === item.slug;

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative shrink-0 py-4 text-sm font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-[-2px] ${
                  isActive ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span>{item.title}</span>
                {isActive && (
                  <motion.span
                    layoutId="product-division-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0.05 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-brand"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
