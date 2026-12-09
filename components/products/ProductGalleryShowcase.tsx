"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ProductGalleryPhoto } from "@/lib/products";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ProductGalleryShowcaseProps {
  categoryTitle: string;
  photos: ProductGalleryPhoto[];
}

export function ProductGalleryShowcase({
  categoryTitle,
  photos,
}: ProductGalleryShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const openLightbox = (index: number, triggerEl: HTMLButtonElement) => {
    lastTriggerRef.current = triggerEl;
    setLightboxIdx(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIdx(null);
    lastTriggerRef.current?.focus();
  }, []);

  const showPrev = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setLightboxIdx((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (lightboxIdx !== null && !dialog.open) {
      dialog.showModal();
    } else if (lightboxIdx === null && dialog.open) {
      dialog.close();
    }
  }, [lightboxIdx]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        showPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        showNext();
      } else if (e.key === "Escape") {
        e.preventDefault();
        closeLightbox();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx, showPrev, showNext, closeLightbox]);

  if (photos.length === 0) {
    return (
      <div className="py-12 border-y border-line">
        <p className="text-base text-neutral-600 font-body max-w-[58ch]">
          Photographs uploaded to{" "}
          <span className="text-ink font-medium">{categoryTitle}</span> in
          Sanity Studio will appear in this gallery automatically.
        </p>
      </div>
    );
  }

  const activePhoto =
    lightboxIdx !== null ? photos[lightboxIdx] ?? null : null;

  // 1 photo: expansive single-stage spotlight; 2+ photos: lead horizontal feature + clean editorial gallery grid
  const leadPhoto = photos[0];
  const restPhotos = photos.slice(1);
  const gridColsClass =
    restPhotos.length === 1
      ? "grid-cols-1 md:grid-cols-2"
      : restPhotos.length === 2
        ? "grid-cols-1 md:grid-cols-2"
        : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3";

  return (
    <>
      <div
        onMouseLeave={() => setHoveredId(null)}
        className="space-y-12 md:space-y-16"
      >
        {/* Featured Lead Specimen */}
        <motion.figure
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReduced ? 0.15 : 0.5, ease: EASE_OUT }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end"
        >
          <div className="lg:col-span-8">
            <button
              type="button"
              onClick={(e) => openLightbox(0, e.currentTarget)}
              onMouseEnter={() => setHoveredId(leadPhoto._id)}
              onFocus={() => setHoveredId(leadPhoto._id)}
              onBlur={() => setHoveredId(null)}
              aria-label={`Inspect ${leadPhoto.title} photograph in full screen`}
              className="group relative block w-full aspect-[16/10] rounded-3xl overflow-hidden bg-[#f4f4f6] text-left cursor-zoom-in focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4"
            >
              <Image
                src={leadPhoto.url}
                alt={leadPhoto.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
                unoptimized={leadPhoto.url.endsWith(".svg")}
                placeholder={leadPhoto.blurDataURL ? "blur" : "empty"}
                blurDataURL={leadPhoto.blurDataURL}
                className={`object-cover transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  hoveredId && hoveredId !== leadPhoto._id
                    ? "opacity-75"
                    : "opacity-100 group-hover:scale-[1.025]"
                }`}
              />
            </button>
          </div>

          <figcaption className="lg:col-span-4 pb-2 border-b border-line">
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-xs text-brand-dark font-medium tabular-nums">
                01
              </span>
              {leadPhoto.tag && (
                <span className="font-mono text-xs text-muted">
                  {leadPhoto.tag}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-heading font-semibold text-2xl text-ink tracking-tight">
              {leadPhoto.title}
            </h3>

            <p className="mt-2 text-sm text-neutral-600 leading-relaxed font-body">
              {leadPhoto.caption || leadPhoto.alt}
            </p>

            <button
              type="button"
              onClick={(e) => openLightbox(0, e.currentTarget)}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-brand-action transition-colors cursor-pointer min-h-[44px] focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-2 rounded-xs"
            >
              <span>Inspect full view</span>
              <ArrowUpRight className="w-4 h-4 text-brand" aria-hidden="true" />
            </button>
          </figcaption>
        </motion.figure>

        {/* Remaining Dynamic Sanity Gallery Grid */}
        {restPhotos.length > 0 && (
          <div className={`grid ${gridColsClass} gap-x-8 gap-y-12`}>
            {restPhotos.map((photo, idx) => {
              const globalIdx = idx + 1;
              const numLabel = String(globalIdx + 1).padStart(2, "0");
              const isDimmed = hoveredId !== null && hoveredId !== photo._id;

              return (
                <motion.figure
                  key={photo._id}
                  initial={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, y: 14 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: prefersReduced ? 0.15 : 0.45,
                    ease: EASE_OUT,
                    delay: prefersReduced ? 0 : Math.min(idx * 0.04, 0.24),
                  }}
                  className="group"
                >
                  <button
                    type="button"
                    onClick={(e) => openLightbox(globalIdx, e.currentTarget)}
                    onMouseEnter={() => setHoveredId(photo._id)}
                    onFocus={() => setHoveredId(photo._id)}
                    onBlur={() => setHoveredId(null)}
                    aria-label={`Inspect ${photo.title} photograph`}
                    className="relative block w-full aspect-[4/3] rounded-2xl overflow-hidden bg-[#f4f4f6] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4"
                  >
                    <Image
                      src={photo.url}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      unoptimized={photo.url.endsWith(".svg")}
                      placeholder={photo.blurDataURL ? "blur" : "empty"}
                      blurDataURL={photo.blurDataURL}
                      className={`object-cover transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isDimmed
                          ? "opacity-65"
                          : "opacity-100 group-hover:scale-[1.03]"
                      }`}
                    />
                  </button>

                  <figcaption className="mt-4 pt-3 border-t border-line">
                    <div className="flex items-baseline justify-between gap-3">
                      <div className="flex items-baseline gap-2.5 min-w-0">
                        <span className="font-mono text-xs text-brand-dark tabular-nums shrink-0">
                          {numLabel}
                        </span>
                        <span className="font-heading font-semibold text-base text-ink truncate">
                          {photo.title}
                        </span>
                      </div>

                      {photo.tag && (
                        <span className="font-mono text-[11px] text-muted shrink-0">
                          {photo.tag}
                        </span>
                      )}
                    </div>

                    {photo.caption && (
                      <p className="mt-1.5 text-sm text-neutral-600 font-body line-clamp-2">
                        {photo.caption}
                      </p>
                    )}
                  </figcaption>
                </motion.figure>
              );
            })}
          </div>
        )}
      </div>

      {/* Accessible Native Dialog Lightbox */}
      <dialog
        ref={dialogRef}
        onCancel={(e) => {
          e.preventDefault();
          closeLightbox();
        }}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox();
          }
        }}
        aria-label={activePhoto ? `${activePhoto.title} specimen view` : "Product image viewer"}
        className="m-auto w-[min(94vw,1160px)] max-h-[92vh] bg-ink text-paper rounded-3xl p-0 border border-white/10 backdrop:bg-black/85 backdrop:backdrop-blur-xs overflow-hidden"
      >
        {activePhoto && lightboxIdx !== null && (
          <div className="flex flex-col max-h-[92vh]">
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-xs text-brand tabular-nums shrink-0">
                  {String(lightboxIdx + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <p className="font-heading font-semibold text-base sm:text-lg text-paper truncate">
                  {activePhoto.title}
                </p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close specimen viewer"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-paper hover:bg-white/10 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-brand"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Stage Image */}
            <div className="relative flex-1 min-h-[320px] sm:min-h-[480px] bg-black flex items-center justify-center p-4 sm:p-8">
              <div className="relative w-full h-[55vh] sm:h-[62vh]">
                <Image
                  src={activePhoto.fullUrl}
                  alt={activePhoto.alt}
                  fill
                  sizes="94vw"
                  unoptimized={activePhoto.fullUrl.endsWith(".svg")}
                  className="object-contain"
                />
              </div>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    aria-label="Previous product photograph"
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ink/80 border border-white/15 text-paper hover:border-paper flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    aria-label="Next product photograph"
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-ink/80 border border-white/15 text-paper hover:border-paper flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Footer Caption */}
            <div className="px-5 sm:px-7 py-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm">
              <p className="text-neutral-300 font-body">
                {activePhoto.caption || activePhoto.alt}
              </p>
              {activePhoto.tag && (
                <span className="font-mono text-xs text-neutral-400 shrink-0">
                  {activePhoto.tag}
                </span>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
