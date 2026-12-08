"use client";

import React from "react";
import { motion, useReducedMotion, useScroll } from "motion/react";

export function ReadingProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();

  if (prefersReduced) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-brand origin-left z-[60] pointer-events-none"
    />
  );
}
