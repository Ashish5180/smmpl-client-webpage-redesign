"use client";

import React, { useRef } from "react";
import { useInView } from "motion/react";
import { CountUp } from "./CountUp";
import type { StatItem } from "@/lib/stats";

interface StatsBandProps {
  stats: StatItem[];
}

export function StatsBand({ stats }: StatsBandProps) {
  const bandRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(bandRef, { once: true, amount: 0.3 });

  return (
    <div ref={bandRef} className="client-stats">
      {stats.map((stat) => (
        <div key={stat._id} className="client-stat">
          <p className="font-heading tabular-nums">
            <CountUp
              value={stat.value}
              suffix={stat.suffix}
              duration={1150}
              inView={isInView}
            />
          </p>

          <p className="stat-label">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
