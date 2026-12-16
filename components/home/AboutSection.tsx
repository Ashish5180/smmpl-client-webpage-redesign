import React from "react";
import Link from "next/link";
import {
  Layers,
  Cpu,
  Compass,
  Wrench,
  Gauge,
  Crosshair,
  ArrowRight,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { AboutVisual } from "./AboutVisual";

const TOOLING_CAPABILITIES = [
  { label: "Injection Molding", icon: Layers },
  { label: "HPDC Dies", icon: Cpu },
  { label: "LPDC Dies", icon: Compass },
  { label: "Sheet Metal Tandem Tools", icon: Wrench },
  { label: "Jigs & Gauges", icon: Gauge },
  { label: "Fixtures (Trimming, Checking, Shrinkage)", icon: Crosshair },
];

export function AboutSection() {
  return (
    <section
      id="about-smmipl"
      aria-labelledby="about-smmipl-heading"
      className="company-story bg-paper text-ink"
    >
      <Container>
        <div className="story-layout">
          {/* Left Column: Semantic Story & Technical Tooling Scope */}
          <Reveal className="story-copy">
            <p className="section-caption">About SMMIPL</p>

            {/* Main Section Heading */}
            <h2
              id="about-smmipl-heading"
              className="font-heading font-bold text-ink text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.14] tracking-[-0.015em] text-balance mb-6"
            >
              Welcome to <span>Shri Maruti Moulds</span> India Private Limited
            </h2>

            {/* Paragraph 1 */}
            <p className="text-neutral-700 text-base sm:text-[1.05rem] leading-[1.65] font-body max-w-[65ch]">
              At Shri Maruti Moulds India Private Limited, we are excellence in the
              field of design, development and manufacturing of high-quality all
              type of tooling solutions.
            </p>

            {/* Structured Tooling Capabilities Matrix */}
            <div
              className="tooling-list"
              aria-label="SMMIPL Core Tooling Solutions"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-muted font-body">
                  Tooling Specializations
                </span>
                <span className="font-mono text-[11px] text-muted">
                  6 Core Solutions
                </span>
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {TOOLING_CAPABILITIES.map(({ label, icon: Icon }) => (
                  <li
                    key={label}
                    className="flex items-start gap-2 text-sm font-medium text-ink font-body"
                  >
                    <Icon className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <span>{label}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Paragraph 2 */}
            <p className="text-neutral-600 text-base sm:text-[1.02rem] leading-[1.65] font-body mb-8 max-w-[65ch]">
              We have become one of India’s leading commercial tool rooms, with over
              7+ years of experience serving the automotive and engineering
              industries. Our state-of-the-art manufacturing facility, combined with
              robust project management expertise, positions us as a trusted
              tooling supplier to numerous OEMs.
            </p>

            {/* CTA Button */}
            <div className="flex flex-wrap items-center gap-4">
              <Link
                href="/about-us"
                className="action"
              >
                <span>Know More</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>

              <span className="font-mono text-xs text-muted">
                IMT Manesar // Gurugram
              </span>
            </div>
          </Reveal>
          <AboutVisual />
        </div>
      </Container>
    </section>
  );
}