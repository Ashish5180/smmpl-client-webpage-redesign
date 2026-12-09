"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { FacilityGalleryItem } from "@/lib/infrastructure-config";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FacilityShowcaseProps {
  facilities: FacilityGalleryItem[];
}

export function FacilityShowcase({ facilities }: FacilityShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const total = facilities.length;
  const safeIdx = total > 0 ? activeIdx % total : 0;

  const prev = () => setActiveIdx((p) => (p - 1 + total) % total);
  const next = () => setActiveIdx((p) => (p + 1) % total);

  return (
    <div className="space-y-6">
      {/* Subtle Carousel Controls */}
      {total > 1 && (
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {facilities.map((item, idx) => {
              const isActive = idx === safeIdx;
              return (
                <button
                  key={item._id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`Focus ${item.title}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action ${
                    isActive
                      ? "w-8 bg-brand"
                      : "w-2.5 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                />
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={prev}
              aria-label="Previous facility photo"
              className="w-10 h-10 rounded-full border border-line bg-paper hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next facility photo"
              className="w-10 h-10 rounded-full border border-line bg-paper hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Clean Asymmetric Expanding Dual-Bay Stage */}
      <div className="flex flex-col lg:flex-row gap-6">
        {facilities.map((item, idx) => {
          const isActive = idx === safeIdx;
          const hasPhoto = Boolean(item.image.url);

          return (
            <article
              key={item._id}
              onMouseEnter={() => setActiveIdx(idx)}
              onClick={() => setActiveIdx(idx)}
              style={{ flexGrow: isActive ? 1.8 : 1 }}
              className={`lg:basis-0 lg:min-w-0 cursor-pointer group ${
                prefersReduced
                  ? ""
                  : "transition-[flex-grow] duration-[650ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              }`}
            >
              {/* Pure Image Frame (no overlapping boxes) */}
              <div className="relative h-[280px] sm:h-[360px] lg:h-[440px] rounded-3xl overflow-hidden border border-line bg-[#eef0f3]">
                <motion.div
                  initial={false}
                  animate={{
                    scale: prefersReduced ? 1 : isActive ? 1 : 1.04,
                  }}
                  transition={{ duration: 0.65, ease: EASE_OUT }}
                  className="absolute inset-0"
                >
                  {hasPhoto ? (
                    <Image
                      src={item.image.url}
                      alt={item.image.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 55vw"
                      unoptimized={item.image.url.endsWith(".svg")}
                      placeholder={item.image.blurDataURL ? "blur" : "empty"}
                      blurDataURL={item.image.blurDataURL}
                      className={`object-cover transition-[filter] duration-500 ${
                        isActive ? "grayscale-0" : "lg:grayscale"
                      }`}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center select-none">
                      <span className="font-mono text-xs uppercase tracking-widest text-muted">
                        Photo Slot · {item.slotCode}
                      </span>
                      <span className="mt-1.5 text-xs text-neutral-500 font-body">
                        Upload in Studio → Facility Photos
                      </span>
                    </div>
                  )}
                </motion.div>
              </div>

              {/* Clean Caption Outside the Frame */}
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-heading font-semibold text-xl text-ink tracking-tight">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-neutral-600 font-body max-w-[48ch]">
                    {item.caption}
                  </p>
                </div>
                <span className="font-mono text-xs text-brand-dark shrink-0">
                  {item.highlightTag}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
