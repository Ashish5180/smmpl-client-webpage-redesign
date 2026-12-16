"use client";

import React from "react";
import { useInView } from "motion/react";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -4% 0px" });

  return (
    <div
      ref={ref}
      className={className}
      data-reveal={visible ? "entered" : "waiting"}
      style={{ animationDelay: `${delay}s` }}
    >
      {children}
    </div>
  );
}
