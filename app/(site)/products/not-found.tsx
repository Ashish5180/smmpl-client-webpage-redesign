import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";

export default function ProductNotFound() {
  return (
    <section className="bg-paper text-ink pt-32 pb-24">
      <Container>
        <div className="max-w-xl">
          <p className="font-mono text-xs text-brand">404</p>
          <h1 className="mt-3 font-heading font-bold text-ink text-3xl sm:text-4xl tracking-tight">
            Product division not found
          </h1>
          <p className="mt-4 text-neutral-600 text-base leading-relaxed font-body">
            The product page you requested is unavailable. Browse our five core
            manufacturing divisions below.
          </p>
          <Link
            href="/products"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink hover:text-brand-action transition-colors min-h-[44px]"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to all products</span>
          </Link>
        </div>
      </Container>
    </section>
  );
}
