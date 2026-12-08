"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { CountUp } from "@/components/home/CountUp";
import type { AboutFact } from "@/lib/about-config";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MaskedHeadline({
  text,
  className,
  highlightPhrase,
}: {
  text: string;
  className?: string;
  highlightPhrase?: string;
}) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");
  const highlightTokens = new Set(
    (highlightPhrase ?? "")
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
  );

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const isHighlighted = highlightTokens.has(word.toLowerCase());

        return (
          <span
            key={`${word}-${idx}`}
            className="inline-block overflow-hidden align-bottom pt-[0.06em] -mt-[0.06em] pb-[0.22em] -mb-[0.22em] mr-[0.24em] last:mr-0"
          >
            <motion.span
              className={`inline-block ${isHighlighted ? "text-brand" : ""}`}
              initial={
                prefersReduced ? { opacity: 0 } : { y: "115%", opacity: 0 }
              }
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: prefersReduced ? 0.2 : 0.65,
                ease: EASE_OUT,
                delay: prefersReduced ? 0 : idx * 0.08,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export function FadeIn({
  children,
  className,
  delay = 0,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const initial = prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16 };
  const target = { opacity: 1, y: 0 };

  if (immediate) {
    return (
      <motion.div
        initial={initial}
        animate={target}
        transition={{
          duration: prefersReduced ? 0.15 : 0.5,
          ease: EASE_OUT,
          delay: prefersReduced ? 0 : delay,
        }}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={initial}
      whileInView={target}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: prefersReduced ? 0.15 : 0.5,
        ease: EASE_OUT,
        delay: prefersReduced ? 0 : delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function AboutFactsStrip({ facts }: { facts: AboutFact[] }) {
  const stripRef = useRef<HTMLDListElement | null>(null);
  const isInView = useInView(stripRef, { once: true, amount: 0.3 });
  const prefersReduced = useReducedMotion();

  return (
    <dl
      ref={stripRef}
      className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-line border-y border-line"
    >
      {facts.map((fact, idx) => {
        const isNumeric = typeof fact.numericValue === "number";

        return (
          <motion.div
            key={fact._id}
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={
              isInView
                ? { opacity: 1, y: 0 }
                : prefersReduced
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12 }
            }
            transition={{
              duration: prefersReduced ? 0.15 : 0.45,
              ease: EASE_OUT,
              delay: prefersReduced ? 0 : idx * 0.06,
            }}
            className="py-5 sm:px-4 sm:first:pl-0 sm:last:pr-0 flex flex-col justify-between"
          >
            <dt className="order-2 mt-1.5 text-xs sm:text-sm text-neutral-600 font-body">
              {fact.label}
            </dt>
            <dd
              className={`order-1 font-heading font-semibold text-ink tracking-tight leading-[1.15] ${
                isNumeric
                  ? "text-2xl sm:text-[1.75rem] tabular-nums"
                  : "text-lg sm:text-[1.15rem]"
              }`}
            >
              {isNumeric && !prefersReduced ? (
                <CountUp
                  value={fact.numericValue!}
                  suffix={fact.suffix ?? ""}
                  duration={1200}
                  inView={isInView}
                />
              ) : (
                fact.value
              )}
            </dd>
          </motion.div>
        );
      })}
    </dl>
  );
}
