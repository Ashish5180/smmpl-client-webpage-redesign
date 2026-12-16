"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion, useInView } from "motion/react";
import { useMotionPreference } from "@/components/ui/useMotionPreference";
import { HERO_AUTOPLAY_DURATION_MS, type HeroSlide } from "@/lib/hero-slides";
import { sanityImageLoader } from "@/sanity/lib/image";
import { HeroControls } from "./HeroControls";

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const root = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const swipe = useRef<number | null>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const reduced = useMotionPreference();
  const inView = useInView(root);
  const active = index % slides.length;
  const slide = slides[active];
  const stopped = paused ?? Boolean(reduced);
  const frozen = hidden || hovered || stopped || !inView;
  const advance = useCallback((direction: number) => {
    setIndex((i) => (i + direction + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    const visibility = () => setHidden(document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => document.removeEventListener("visibilitychange", visibility);
  }, []);

  // Keep the clock off React's render path and resume at the same point.
  const clock = useRef<Animation | null>(null);
  useEffect(() => {
    if (slides.length < 2 || !progress.current) return;
    const timer = progress.current.animate(
      [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }],
      { duration: HERO_AUTOPLAY_DURATION_MS, fill: "forwards" }
    );
    timer.pause();
    timer.onfinish = () => advance(1);
    clock.current = timer;
    return () => {
      timer.onfinish = null;
      timer.cancel();
      clock.current = null;
    };
  }, [active, advance, slides.length]);

  useEffect(() => {
    if (frozen) clock.current?.pause();
    else clock.current?.play();
  }, [active, frozen, slides.length]);

  useEffect(() => {
    if (!inView) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest("input, textarea, select, dialog, [contenteditable], header")) return;
      if (event.key === "ArrowLeft") advance(-1);
      if (event.key === "ArrowRight") advance(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [advance, inView]);

  return (
    <div
      ref={root}
      role="region"
      aria-roledescription="carousel"
      aria-label="SMMIPL Precision Engineering Capabilities"
      className="hero-carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onTouchStart={(event) => { swipe.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        if (swipe.current === null) return;
        const delta = swipe.current - event.changedTouches[0].clientX;
        if (Math.abs(delta) > 50) advance(delta > 0 ? 1 : -1);
        swipe.current = null;
      }}
    >
      <div className="slide-photo">
        <AnimatePresence initial={false}>
          <motion.div
            key={slide.id}
            className="absolute inset-0"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              sizes="(min-width: 768px) 62vw, 100vw"
              loader={slide.image.startsWith("https://cdn.sanity.io") ? sanityImageLoader : undefined}
              unoptimized={slide.image.endsWith(".svg")}
              placeholder={slide.blurDataURL ? "blur" : "empty"}
              blurDataURL={slide.blurDataURL}
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="slide-panel">
        <div aria-live={stopped ? "polite" : "off"}>
          <span className="font-mono text-sm tabular-nums">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <p key={slide.id} className="slide-name">{slide.productName}</p>
        </div>
        {slides.length > 1 && (
          <HeroControls
            slides={slides}
            activeIdx={active}
            isPaused={stopped}
            onSelectSlide={setIndex}
            onTogglePause={() => setPaused(!stopped)}
            onNext={() => advance(1)}
            onPrev={() => advance(-1)}
            progress={progress}
          />
        )}
      </div>
    </div>
  );
}
