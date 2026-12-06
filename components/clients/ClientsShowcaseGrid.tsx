"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { ClientShowcaseItem } from "@/sanity/lib/clients";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface ClientsShowcaseGridProps {
  clients: ClientShowcaseItem[];
}

export function ClientsShowcaseGrid({ clients }: ClientsShowcaseGridProps) {
  const prefersReduced = useReducedMotion();
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div
      onMouseLeave={() => setHoveredId(null)}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 border-t border-l border-line"
    >
      {clients.map((client, idx) => {
        const isHovered = hoveredId === client._id;
        const isDimmed = hoveredId !== null && !isHovered;

        const inner = (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReduced ? 0.15 : 0.45,
              ease: EASE_OUT,
              delay: prefersReduced ? 0 : Math.min(idx * 0.035, 0.35),
            }}
            className="relative h-44 sm:h-52 lg:h-56 p-6 sm:p-8 flex flex-col items-center justify-center transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] bg-paper group-hover:bg-[#f9f9fb] group-focus-visible:bg-[#f9f9fb]"
          >
            {/* 2px gentle top hairline accent on hover/focus */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-brand origin-left scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            />

            {/* Logo or Calm Wordmark Fallback */}
            <div
              className={`relative flex items-center justify-center w-full h-16 sm:h-20 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isDimmed
                  ? "opacity-35 grayscale"
                  : isHovered
                    ? "opacity-100 grayscale-0 scale-[1.04]"
                    : "opacity-75 grayscale"
              }`}
            >
              {client.logo ? (
                <Image
                  src={client.logo.url}
                  alt={client.logo.alt}
                  width={client.logo.width}
                  height={client.logo.height}
                  sizes="(max-width: 768px) 45vw, 22vw"
                  unoptimized={client.logo.url.includes(".svg")}
                  className="max-h-14 sm:max-h-16 w-auto max-w-[82%] object-contain"
                />
              ) : (
                <span className="font-heading font-semibold text-base sm:text-lg text-neutral-400 group-hover:text-ink transition-colors duration-300 text-center tracking-tight select-none">
                  {client.name}
                </span>
              )}
            </div>

            {/* Quiet Bottom Company Name Reveal on Hover/Focus */}
            <div
              className={`absolute bottom-3.5 inset-x-4 flex items-center justify-center gap-1.5 transition-all duration-300 ease-out ${
                isHovered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-1"
              }`}
            >
              <span className="font-mono text-[11px] text-neutral-600 truncate max-w-[85%]">
                {client.logo ? client.name : "Upload logo in Studio → Clients"}
              </span>
              {client.website && (
                <ArrowUpRight
                  className="w-3 h-3 text-brand shrink-0"
                  aria-hidden="true"
                />
              )}
            </div>
          </motion.div>
        );

        const cellClass =
          "group relative border-r border-b border-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:ring-inset";

        if (client.website) {
          return (
            <a
              key={client._id}
              href={client.website}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${client.name}`}
              onMouseEnter={() => setHoveredId(client._id)}
              onFocus={() => setHoveredId(client._id)}
              onBlur={() => setHoveredId(null)}
              className={cellClass}
            >
              {inner}
            </a>
          );
        }

        return (
          <div
            key={client._id}
            tabIndex={0}
            aria-label={client.name}
            onMouseEnter={() => setHoveredId(client._id)}
            onFocus={() => setHoveredId(client._id)}
            onBlur={() => setHoveredId(null)}
            className={cellClass}
          >
            {inner}
          </div>
        );
      })}
    </div>
  );
}
