import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import {
  PRODUCTS_HEADER,
  PRODUCT_CATEGORIES,
  type ProductCategory,
} from "@/lib/products";
import { ProductsShowcase } from "./ProductsShowcase";
import { ProductsAccordion } from "./ProductsAccordion";

interface ProductsSectionProps {
  products?: ProductCategory[];
}

export function ProductsSection({ products }: ProductsSectionProps) {
  const activeProducts =
    products && products.length > 0 ? products : PRODUCT_CATEGORIES;
  return (
    <section
      id="our-products"
      aria-labelledby="our-products-heading"
      className="product-section bg-surface text-ink"
    >
      <Container>
        {/* Header: Left Eyebrow + H2 + One-line subtext, Right All Products link */}
        <Reveal className="product-intro">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="section-caption">{PRODUCTS_HEADER.eyebrow}</p>

              <h2
                id="our-products-heading"
                className="font-heading font-bold text-ink text-[clamp(1.85rem,3.6vw,2.85rem)] leading-[1.12] tracking-[-0.015em] text-balance"
              >
                {PRODUCTS_HEADER.heading}
              </h2>

              <p className="text-neutral-600 text-base leading-[1.6] font-body mt-3">
                {PRODUCTS_HEADER.subtext}
              </p>
            </div>

            <Link
              href={PRODUCTS_HEADER.ctaHref}
              className="action self-start md:self-end shrink-0"
            >
              <span>{PRODUCTS_HEADER.ctaLabel}</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </Reveal>

        {/* Desktop (>=1024px) 55/45 Interactive Index & Sticky Preview */}
        <ProductsShowcase products={activeProducts} />

        {/* Tablet & Mobile (<1024px) Accordion */}
        <ProductsAccordion products={activeProducts} />
      </Container>
    </section>
  );
}
