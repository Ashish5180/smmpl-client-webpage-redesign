"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { Container } from "@/components/ui/Container";
import type { MissionVisionBlock } from "@/lib/about-config";

const UNREAD_HEX = "#d1d5db"; // Tailwind gray-300
const INK_HEX = "#0b0b0c"; // --color-ink
const BRAND_HEX = "#E03A2B"; // --color-brand
const COMPLETE_PROGRESS = 0.95;

function normalizeToken(token: string): string {
  return token.toLowerCase().replace(/^[("'“]+|[.,;:!?)}"']+$/g, "");
}

/**
 * Matches multi-word highlight phrases against split statement words
 * while ignoring trailing punctuation so styled spans preserve exact spacing.
 */
export function getHighlightedWordIndices(
  words: string[],
  highlights: string[]
): Set<number> {
  const normalizedWords = words.map(normalizeToken);
  const highlighted = new Set<number>();

  for (const phrase of highlights) {
    const phraseWords = phrase
      .trim()
      .split(/\s+/)
      .map(normalizeToken)
      .filter(Boolean);
    if (phraseWords.length === 0) continue;

    for (let i = 0; i <= normalizedWords.length - phraseWords.length; i++) {
      let allMatch = true;
      for (let j = 0; j < phraseWords.length; j++) {
        if (normalizedWords[i + j] !== phraseWords[j]) {
          allMatch = false;
          break;
        }
      }
      if (allMatch) {
        for (let j = 0; j < phraseWords.length; j++) {
          highlighted.add(i + j);
        }
      }
    }
  }

  return highlighted;
}

interface MissionWordProps {
  word: string;
  index: number;
  totalWords: number;
  isHighlighted: boolean;
  scrollYProgress: MotionValue<number>;
  animateScroll: boolean;
}

function MissionWord({
  word,
  index,
  totalWords,
  isHighlighted,
  scrollYProgress,
  animateScroll,
}: MissionWordProps) {
  // 3-word window across [0, 0.95] so word (totalWords - 1) finishes exactly at 0.95
  const step = COMPLETE_PROGRESS / (totalWords + 2);
  const start = index * step;
  const end = Math.min(COMPLETE_PROGRESS, (index + 3) * step);
  const targetHex = isHighlighted ? BRAND_HEX : INK_HEX;

  const color = useTransform(
    scrollYProgress,
    [start, end],
    [UNREAD_HEX, targetHex]
  );

  return (
    <motion.span
      style={animateScroll ? { color } : undefined}
      className={
        animateScroll
          ? undefined
          : isHighlighted
            ? "text-brand"
            : "text-ink"
      }
    >
      {word}{" "}
    </motion.span>
  );
}

interface MissionScrollProps {
  data: MissionVisionBlock;
  sectionId?: string;
}

export function MissionScroll({
  data,
  sectionId = "our-mission",
}: MissionScrollProps) {
  const wrapperRef = useRef<HTMLElement | null>(null);
  const prefersReduced = useReducedMotion();
  const [hasMounted, setHasMounted] = useState(false);

  // SSR + no-JS start in the complete final state; scroll tracking activates only once hydrated
  useEffect(() => {
    const id = requestAnimationFrame(() => setHasMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const animateScroll = hasMounted && !prefersReduced;

  const words = useMemo(
    () => data.statement.trim().split(/\s+/).filter(Boolean),
    [data.statement]
  );

  const highlightedIndices = useMemo(
    () => getHighlightedWordIndices(words, data.highlights),
    [words, data.highlights]
  );

  const [activeCommitmentIdx, setActiveCommitmentIdx] = useState<number>(
    Math.max(0, data.commitments.length - 1)
  );
  const [isComplete, setIsComplete] = useState<boolean>(true);

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start start", "end end"],
  });

  const rulerWidth = useTransform(
    scrollYProgress,
    [0, COMPLETE_PROGRESS],
    ["0%", "100%"]
  );

  // Reset commitment/ruler tracking to 0 once hydrated motion starts, then only update on index change
  useEffect(() => {
    if (!animateScroll) return;

    const updateFromProgress = (progress: number) => {
      const done = progress >= COMPLETE_PROGRESS;
      setIsComplete((prev) => (prev === done ? prev : done));

      const currentWord = Math.min(
        words.length - 1,
        Math.max(0, Math.floor((progress / COMPLETE_PROGRESS) * words.length))
      );

      let nextIdx = 0;
      for (let i = 0; i < data.commitments.length; i++) {
        if (currentWord >= data.commitments[i].startWord) {
          nextIdx = i;
        }
      }

      setActiveCommitmentIdx((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const id = requestAnimationFrame(() =>
      updateFromProgress(scrollYProgress.get())
    );
    return () => cancelAnimationFrame(id);
  }, [animateScroll, data.commitments, scrollYProgress, words.length]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (!animateScroll) return;

    const done = latest >= COMPLETE_PROGRESS;
    setIsComplete((prev) => (prev === done ? prev : done));

    const currentWord = Math.min(
      words.length - 1,
      Math.max(0, Math.floor((latest / COMPLETE_PROGRESS) * words.length))
    );

    let nextIdx = 0;
    for (let i = 0; i < data.commitments.length; i++) {
      if (currentWord >= data.commitments[i].startWord) {
        nextIdx = i;
      }
    }

    setActiveCommitmentIdx((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  const activeCommitment =
    data.commitments[activeCommitmentIdx] ?? data.commitments[0];
  const headingId = `${sectionId}-heading`;

  return (
    <section
      ref={wrapperRef}
      id={sectionId}
      aria-labelledby={headingId}
      className="relative bg-[#f9f9fb] text-ink border-t border-line h-[260vh] lg:h-[320vh] motion-reduce:h-auto motion-reduce:py-20"
    >
      <div className="sticky top-0 h-[100svh] motion-reduce:static motion-reduce:h-auto flex flex-col justify-between pt-24 sm:pt-28 pb-6 sm:pb-8">
        <Container className="flex-1 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column (8/12): Giant faint outlined numeral + Red eyebrow + Word-by-word Statement */}
            <div className="lg:col-span-8 relative">
              {/* Faint large outlined numeral (20rem on xl, 1px stroke, 6% opacity, flat, zero blur) */}
              {activeCommitment && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none select-none absolute -top-10 -left-2 sm:-top-14 lg:-top-20 lg:-left-4 z-0 overflow-hidden"
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={activeCommitment.number}
                      initial={animateScroll ? { opacity: 0 } : false}
                      animate={{ opacity: 1 }}
                      exit={animateScroll ? { opacity: 0 } : undefined}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      style={{
                        WebkitTextStroke: "1px rgba(11, 11, 12, 0.06)",
                      }}
                      className="block font-heading font-semibold text-[9rem] sm:text-[13rem] xl:text-[20rem] leading-none tracking-tight text-transparent tabular-nums"
                    >
                      {activeCommitment.number}
                    </motion.span>
                  </AnimatePresence>
                </div>
              )}

              <div className="relative z-10">
                {/* Red Eyebrow */}
                <div className="flex items-center gap-2.5 mb-4 sm:mb-5">
                  <span className="w-5 h-[2px] bg-brand inline-block" />
                  <h2 id={headingId} className="eyebrow text-neutral-700 font-body">
                    {data.eyebrow}
                  </h2>
                </div>

                {/* Screen-reader & plain-text accessible statement */}
                <p className="sr-only">{data.statement}</p>

                {/* Word-by-word animated display statement */}
                <p
                  aria-hidden="true"
                  className="font-heading font-medium text-[clamp(1.5rem,6vw,2.25rem)] lg:text-[clamp(2rem,2.4vw,4rem)] leading-[1.15] tracking-[-0.02em] text-balance"
                >
                  {words.map((word, idx) => (
                    <MissionWord
                      key={`${idx}-${word}`}
                      word={word}
                      index={idx}
                      totalWords={words.length}
                      isHighlighted={highlightedIndices.has(idx)}
                      scrollYProgress={scrollYProgress}
                      animateScroll={animateScroll}
                    />
                  ))}
                </p>

                {/* Mobile & Tablet (<1024px) Commitments Dots + Active Label */}
                {data.commitments.length > 0 && (
                  <div className="lg:hidden mt-6 flex items-center gap-4">
                    <div className="flex items-center gap-2" aria-hidden="true">
                      {data.commitments.map((item, idx) => {
                        const isDotActive = !animateScroll || idx === activeCommitmentIdx;
                        const isDotDone = animateScroll && (isComplete || idx < activeCommitmentIdx);

                        return (
                          <span
                            key={item._id}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              isDotActive
                                ? "w-6 bg-brand"
                                : isDotDone
                                  ? "w-2 bg-ink"
                                  : "w-2 bg-gray-300"
                            }`}
                          />
                        );
                      })}
                    </div>

                    {activeCommitment && (
                      <span className="font-mono text-xs text-ink font-medium">
                        <span className="text-brand mr-1.5">
                          {activeCommitment.number}
                        </span>
                        {activeCommitment.label}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Right Column (4/12, >=1024px): Vertical Commitments Checklist */}
            <aside
              aria-label="Mission commitments"
              className="hidden lg:block lg:col-span-4"
            >
              <ul className="divide-y divide-line border-y border-line">
                {data.commitments.map((item, idx) => {
                  const isPast = !animateScroll || isComplete || idx < activeCommitmentIdx;
                  const isActive = animateScroll && !isComplete && idx === activeCommitmentIdx;

                  return (
                    <li
                      key={item._id}
                      className="relative py-4 pl-4 flex items-center justify-between gap-4"
                    >
                      {/* Active left 2px red bar */}
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute left-0 top-2 bottom-2 w-[2px] bg-brand origin-top transition-transform duration-300 ease-out ${
                          isActive ? "scale-y-100" : "scale-y-0"
                        }`}
                      />

                      <div className="flex items-baseline gap-4 min-w-0">
                        <span
                          className={`font-mono text-xs tabular-nums transition-colors duration-200 ${
                            isActive || isPast
                              ? "text-brand font-medium"
                              : "text-gray-400"
                          }`}
                        >
                          {item.number}
                        </span>
                        <span
                          className={`font-heading text-lg tracking-tight transition-colors duration-200 ${
                            isActive
                              ? "text-ink font-semibold"
                              : isPast
                                ? "text-ink font-medium"
                                : "text-gray-400 font-normal"
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>

                      {/* Completed check (drawn via stroke-dashoffset) */}
                      <svg
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                        className="w-4 h-4 shrink-0"
                      >
                        <path
                          d="M3 8.5L6.5 12L13 4.5"
                          stroke={BRAND_HEX}
                          strokeWidth="1.75"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeDasharray="16"
                          strokeDashoffset={isPast ? 0 : 16}
                          className="transition-[stroke-dashoffset] duration-300 ease-out"
                        />
                      </svg>
                    </li>
                  );
                })}
              </ul>
            </aside>
          </div>
        </Container>

        {/* Bottom Ruler with 16px minor ticks & every-5th (80px) major ticks */}
        <Container className="w-full pt-4">
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
              {data.eyebrow}
            </span>
            <span
              className={`font-mono text-xs tabular-nums transition-opacity duration-200 ${
                !animateScroll || isComplete
                  ? "opacity-100 text-brand font-medium"
                  : "opacity-0"
              }`}
              aria-hidden={animateScroll && !isComplete}
            >
              100%
            </span>
          </div>

          <div className="relative h-4 w-full" aria-hidden="true">
            {/* Base 1px gray-300 line */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gray-300" />

            {/* Minor ticks every 16px */}
            <div
              className="absolute bottom-0 left-0 right-0 h-2"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #d1d5db 0 1px, transparent 1px 16px)",
              }}
            />

            {/* Major taller ticks every 5th tick (80px) */}
            <div
              className="absolute bottom-0 left-0 right-0 h-3.5"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(to right, #9ca3af 0 1px, transparent 1px 80px)",
              }}
            />

            {/* Red 2px progress line + right-anchored red marker */}
            <motion.div
              style={animateScroll ? { width: rulerWidth } : { width: "100%" }}
              className="absolute bottom-0 left-0 h-[2px] bg-brand"
            >
              <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-brand" />
            </motion.div>
          </div>
        </Container>
      </div>
    </section>
  );
}
