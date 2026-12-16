"use client";

import type { RefObject } from "react";
import { ArrowLeft, ArrowRight, Play, Pause } from "lucide-react";
import type { HeroSlide } from "@/lib/hero-slides";

interface HeroControlsProps {
  slides: HeroSlide[];
  activeIdx: number;
  progress: RefObject<HTMLDivElement | null>;
  isPaused: boolean;
  onSelectSlide: (index: number) => void;
  onTogglePause: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function HeroControls({
  slides, activeIdx, progress, isPaused, onSelectSlide, onTogglePause, onPrev, onNext,
}: HeroControlsProps) {
  return (
    <div className="slide-controls">
      <div className="slide-selectors" role="group" aria-label="Slide selectors">
        {slides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            aria-pressed={activeIdx === index}
            aria-label={`Go to slide ${index + 1}: ${slide.productName}`}
            onClick={() => onSelectSlide(index)}
          >
            {activeIdx === index && <div ref={progress} className="slide-progress" />}
          </button>
        ))}
      </div>
      <button type="button" onClick={onTogglePause}
        aria-label={isPaused ? "Play slide rotation" : "Pause slide rotation"}>
        {isPaused ? <Play size={16} /> : <Pause size={16} />}
      </button>
      <button type="button" onClick={onPrev} aria-label="Previous slide"><ArrowLeft size={20} /></button>
      <button type="button" onClick={onNext} aria-label="Next slide"><ArrowRight size={20} /></button>
    </div>
  );
}
