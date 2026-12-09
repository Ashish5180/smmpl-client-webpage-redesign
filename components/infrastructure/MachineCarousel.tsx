"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import type { MachineCategory, MachineItem } from "@/lib/infrastructure-config";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 6500;

interface MachineCarouselProps {
  machines: MachineItem[];
  categories: Array<{ id: "all" | MachineCategory; label: string }>;
}

const SLIDE_VARIANTS = {
  enter: (dir: number) => ({
    x: dir >= 0 ? "4%" : "-4%",
    scale: 1.04,
    opacity: 0,
  }),
  center: {
    x: "0%",
    scale: 1,
    opacity: 1,
  },
  exit: (dir: number) => ({
    x: dir >= 0 ? "-4%" : "4%",
    scale: 0.985,
    opacity: 0,
  }),
};

/**
 * Calm proportional bed silhouette rendered until real machine photography is uploaded.
 */
function MachineEnvelopeBlueprint({ machine }: { machine: MachineItem }) {
  const [x, y] = machine.envelopeRatio ?? [1200, 650];
  const widthPct = Math.min(76, Math.max(36, Math.round((x / 2600) * 76)));
  const heightPct = Math.min(62, Math.max(30, Math.round((y / 1400) * 62)));

  return (
    <div className="relative w-full h-full bg-[#f4f5f7] flex items-center justify-center p-8 sm:p-12 select-none">
      <motion.div
        key={machine._id}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: EASE_OUT }}
        style={{ width: `${widthPct}%`, height: `${heightPct}%` }}
        className="relative border border-ink/20 bg-paper flex flex-col items-center justify-center p-4 text-center"
      >
        <span className="absolute -top-[3px] -left-[3px] w-1.5 h-1.5 bg-brand" />
        <span className="absolute -bottom-[3px] -right-[3px] w-1.5 h-1.5 bg-brand" />

        <span className="font-mono text-sm sm:text-base font-medium text-ink tabular-nums">
          {machine.highlightSpec}
        </span>
        <span className="mt-1.5 font-mono text-[11px] text-muted">
          Upload {machine.brand} {machine.machineType} photo in Studio
        </span>
      </motion.div>
    </div>
  );
}

export function MachineCarousel({ machines, categories }: MachineCarouselProps) {
  const prefersReduced = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | MachineCategory
  >("all");
  const [activeIdx, setActiveIdx] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [isTabHidden, setIsTabHidden] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const [showFullSchedule, setShowFullSchedule] = useState<boolean>(false);

  const touchStartXRef = useRef<number | null>(null);
  const lastFrameRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const progressRef = useRef<number>(0);

  const filteredMachines = useMemo(() => {
    if (selectedCategory === "all") return machines;
    return machines.filter((m) => m.category === selectedCategory);
  }, [machines, selectedCategory]);

  const total = filteredMachines.length;
  const safeIdx = total > 0 ? activeIdx % total : 0;
  const currentMachine = filteredMachines[safeIdx] ?? machines[0];

  const handleCategoryChange = (cat: "all" | MachineCategory) => {
    setSelectedCategory(cat);
    setDirection(1);
    setActiveIdx(0);
    progressRef.current = 0;
    setProgress(0);
  };

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (total <= 1) return;
      const wrapped = ((nextIndex % total) + total) % total;
      setDirection(nextIndex >= safeIdx ? 1 : -1);
      setActiveIdx(wrapped);
      progressRef.current = 0;
      setProgress(0);
    },
    [safeIdx, total]
  );

  const nextSlide = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    setActiveIdx((prev) => (prev + 1) % total);
    progressRef.current = 0;
    setProgress(0);
  }, [total]);

  const prevSlide = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    setActiveIdx((prev) => (prev - 1 + total) % total);
    progressRef.current = 0;
    setProgress(0);
  }, [total]);

  useEffect(() => {
    const onVis = () => setIsTabHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  useEffect(() => {
    if (prefersReduced || total <= 1 || isPaused || isHovered || isTabHidden) {
      lastFrameRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      return;
    }

    const tick = (now: number) => {
      if (lastFrameRef.current === null) {
        lastFrameRef.current = now;
      }
      const dt = now - lastFrameRef.current;
      lastFrameRef.current = now;

      const next = progressRef.current + (dt / AUTOPLAY_MS) * 100;
      if (next >= 100) {
        progressRef.current = 0;
        nextSlide();
      } else {
        progressRef.current = next;
        setProgress(next);
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [prefersReduced, total, isPaused, isHovered, isTabHidden, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const dx = touchStartXRef.current - e.changedTouches[0].clientX;
    if (dx > 48) nextSlide();
    else if (dx < -48) prevSlide();
    touchStartXRef.current = null;
  };

  const handleRegionKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      nextSlide();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      prevSlide();
    }
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="SMMIPL Manufacturing Machine Lineup"
      onKeyDown={handleRegionKeyDown}
      className="space-y-8"
    >
      {/* Calm Hairline Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-line">
        <div
          role="tablist"
          aria-label="Filter machines by category"
          className="flex flex-wrap items-center gap-6"
        >
          {categories.map((cat) => {
            const count =
              cat.id === "all"
                ? machines.length
                : machines.filter((m) => m.category === cat.id).length;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(cat.id)}
                className={`relative pb-3.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4 ${
                  isSelected ? "text-ink" : "text-muted hover:text-ink"
                }`}
              >
                <span>{cat.label}</span>
                <span className="ml-1.5 font-mono text-xs text-muted tabular-nums">
                  {count}
                </span>
                {isSelected && (
                  <motion.span
                    layoutId="machine-tab-underline"
                    transition={
                      prefersReduced
                        ? { duration: 0.05 }
                        : { type: "spring", stiffness: 420, damping: 36 }
                    }
                    className="absolute inset-x-0 -bottom-px h-[2px] bg-brand"
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setShowFullSchedule((prev) => !prev)}
          aria-expanded={showFullSchedule}
          className="pb-3.5 text-xs font-mono font-medium text-ink hover:text-brand transition-colors self-start sm:self-auto cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
        >
          {showFullSchedule ? "Hide all bed sizes ↑" : "Compare all 11 bed sizes ↓"}
        </button>
      </div>

      {/* Main Split Stage: Pure Visual Frame + Spacious Editorial Spec Readout */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center"
      >
        {/* Left 7/12: Smooth Animated Image Viewport */}
        <div className="lg:col-span-7">
          <div className="relative w-full aspect-[16/10] rounded-3xl overflow-hidden border border-line bg-[#f4f5f7]">
            <AnimatePresence initial={false} custom={direction} mode="popLayout">
              <motion.div
                key={currentMachine._id}
                custom={direction}
                variants={prefersReduced ? undefined : SLIDE_VARIANTS}
                initial={prefersReduced ? { opacity: 0 } : "enter"}
                animate={prefersReduced ? { opacity: 1 } : "center"}
                exit={prefersReduced ? { opacity: 0 } : "exit"}
                transition={{
                  duration: prefersReduced ? 0.15 : 0.65,
                  ease: EASE_OUT,
                }}
                className="absolute inset-0"
              >
                {currentMachine.image.url ? (
                  <Image
                    src={currentMachine.image.url}
                    alt={currentMachine.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    unoptimized={currentMachine.image.url.endsWith(".svg")}
                    placeholder={
                      currentMachine.image.blurDataURL ? "blur" : "empty"
                    }
                    blurDataURL={currentMachine.image.blurDataURL}
                    className="object-cover object-center"
                  />
                ) : (
                  <MachineEnvelopeBlueprint machine={currentMachine} />
                )}
              </motion.div>
            </AnimatePresence>

            {/* Thin progress bar along bottom edge */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 inset-x-0 h-[2px] bg-black/[0.06] z-20"
            >
              <div
                className="h-full bg-brand transition-none"
                style={{ width: `${prefersReduced ? 100 : progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right 5/12: Spacious Technical Dossier */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={currentMachine._id}
              initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: -6 }}
              transition={{
                duration: prefersReduced ? 0.12 : 0.3,
                ease: EASE_OUT,
              }}
            >
              <p className="font-mono text-xs text-muted tracking-wider uppercase tabular-nums">
                {String(safeIdx + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")} · {currentMachine.categoryLabel}
              </p>

              <h3 className="mt-3 font-heading font-semibold text-ink text-[clamp(2rem,3.2vw,3rem)] leading-[1.06] tracking-[-0.02em]">
                {currentMachine.brand}{" "}
                <span className="text-brand">{currentMachine.machineType}</span>
              </h3>

              <div className="mt-6 pt-5 border-t border-line">
                <span className="block text-xs text-muted font-body">
                  Working Bed Size
                </span>
                <p className="mt-1 font-mono text-xl sm:text-2xl font-medium text-ink tabular-nums">
                  {currentMachine.bedSize}
                  {currentMachine.capacity && (
                    <span className="ml-2 text-brand-dark font-semibold">
                      ({currentMachine.capacity})
                    </span>
                  )}
                </p>
              </div>

              <p className="mt-5 text-neutral-600 text-base leading-relaxed font-body max-w-[42ch]">
                {currentMachine.scope}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Clean Controls */}
          <div className="mt-8 pt-6 border-t border-line flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous machine"
                className="w-10 h-10 rounded-full border border-line bg-paper hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next machine"
                className="w-10 h-10 rounded-full border border-line bg-paper hover:border-ink flex items-center justify-center text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? "Play carousel" : "Pause carousel"}
              className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-line bg-paper hover:border-ink font-mono text-xs text-ink transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action"
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3 fill-current" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Minimal Hairline Index Strip */}
      <div
        className="flex gap-6 overflow-x-auto pt-4 pb-2 border-t border-line snap-x snap-mandatory"
        aria-label="Machine quick selector"
      >
        {filteredMachines.map((machine, idx) => {
          const isActive = idx === safeIdx;

          return (
            <button
              key={machine._id}
              type="button"
              onClick={() => goToIndex(idx)}
              aria-current={isActive ? "true" : undefined}
              className={`relative snap-start shrink-0 pt-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-brand-action ${
                isActive ? "text-ink" : "text-neutral-400 hover:text-neutral-700"
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-[2px] bg-brand transition-transform duration-300 origin-left ${
                  isActive ? "scale-x-100" : "scale-x-0"
                }`}
              />
              <span className="font-mono text-[11px] tabular-nums block">
                {machine.code} · {machine.machineType}
              </span>
              <span className="mt-0.5 font-heading font-semibold text-sm block whitespace-nowrap">
                {machine.brand}
              </span>
            </button>
          );
        })}
      </div>

      {/* Collapsible Full Specification Comparison Table */}
      <AnimatePresence initial={false}>
        {showFullSchedule && (
          <motion.div
            initial={
              prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }
            }
            animate={{ opacity: 1, height: "auto" }}
            exit={prefersReduced ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={{ duration: prefersReduced ? 0.1 : 0.3, ease: EASE_OUT }}
            className="overflow-hidden"
          >
            <div className="overflow-x-auto border-y border-line bg-paper">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-line font-mono text-[11px] uppercase tracking-wider text-muted">
                    <th className="py-3.5 pr-4">#</th>
                    <th className="py-3.5 px-4">Type</th>
                    <th className="py-3.5 px-4">Brand</th>
                    <th className="py-3.5 px-4">Bed Size / Capacity</th>
                    <th className="py-3.5 pl-4 hidden md:table-cell">Scope</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line text-sm">
                  {filteredMachines.map((machine, idx) => {
                    const isCurrent = idx === safeIdx;
                    return (
                      <tr
                        key={machine._id}
                        onClick={() => goToIndex(idx)}
                        className={`cursor-pointer transition-colors ${
                          isCurrent ? "bg-brand/[0.04]" : "hover:bg-neutral-50"
                        }`}
                      >
                        <td className="py-3.5 pr-4 font-mono text-xs tabular-nums text-brand-dark font-medium">
                          {machine.code}
                        </td>
                        <td className="py-3.5 px-4">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              goToIndex(idx);
                            }}
                            className="text-left font-heading font-semibold text-ink hover:text-brand focus-visible:outline-2 focus-visible:outline-brand-action rounded-xs cursor-pointer"
                          >
                            {machine.machineType}
                          </button>
                        </td>
                        <td className="py-3.5 px-4 text-neutral-700">
                          {machine.brand}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs font-medium text-ink tabular-nums">
                          {machine.highlightSpec}
                        </td>
                        <td className="py-3.5 pl-4 text-neutral-600 hidden md:table-cell">
                          {machine.scope}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
