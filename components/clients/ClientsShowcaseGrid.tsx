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

  if (clients.length === 0) {
    return (
      <div className="py-16 text-center">
        <p className="text-base text-neutral-600 font-body">
          Partner logos published in Sanity Studio will appear here automatically.
        </p>
      </div>
    );
  }

  // Adapt layout cleanly to the exact number of logos returned from Sanity
  const layoutClass =
    clients.length <= 3
      ? "flex flex-wrap items-center justify-center gap-x-14 gap-y-12 sm:gap-x-20 lg:gap-x-24"
      : "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-14 sm:gap-x-12 sm:gap-y-16 items-center justify-items-center";

  return (
    <div onMouseLeave={() => setHoveredId(null)} className={layoutClass}>
      {clients.map((client, idx) => {
        const isHovered = hoveredId === client._id;
        const isDimmed = hoveredId !== null && !isHovered;

        const content = (
          <motion.div
            initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: prefersReduced ? 0.15 : 0.45,
              ease: EASE_OUT,
              delay: prefersReduced ? 0 : Math.min(idx * 0.04, 0.32),
            }}
            className="relative py-4 px-2 flex flex-col items-center justify-center"
          >
            {/* Frameless floating logo */}
            <div
              className={`relative flex items-center justify-center h-16 sm:h-20 transition-[opacity,filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isDimmed
                  ? "opacity-25 grayscale"
                  : isHovered
                    ? "opacity-100 grayscale-0 scale-[1.06]"
                    : "opacity-75 grayscale"
              }`}
            >
              <Image
                src={client.logo.url}
                alt={client.logo.alt}
                width={client.logo.width}
                height={client.logo.height}
                sizes="(max-width: 768px) 42vw, 200px"
                unoptimized={client.logo.url.includes(".svg")}
                className="max-h-14 sm:max-h-16 md:max-h-20 w-auto max-w-[180px] sm:max-w-[200px] object-contain"
              />
            </div>

            {/* Quiet floating caption below logo on hover/focus */}
            <div
              className={`mt-3 flex items-center justify-center gap-1 transition-[opacity,transform] duration-300 ease-out ${
                isHovered
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-1"
              }`}
            >
              <span className="font-mono text-[11px] text-neutral-600 whitespace-nowrap">
                {client.name}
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

        const triggerClass =
          "group relative focus-visible:outline-2 focus-visible:outline-brand-action focus-visible:outline-offset-4 rounded-lg";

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
              className={triggerClass}
            >
              {content}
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
            className={triggerClass}
          >
            {content}
          </div>
        );
      })}
    </div>
  );
}
