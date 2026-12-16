"use client";

import React from "react";
import { motion, useScroll } from "motion/react";
import { useMotionPreference } from "@/components/ui/useMotionPreference";

export function ReadingProgressBar() {
  const prefersReduced = useMotionPreference();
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
