"use client";

import Image from "next/image";
import { ChevronsLeftRight, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";

const REST = 72;
const RESET_MS = 300;
const SWEEP_MS = 1010;
const DOCK_MS = 520;
const CONTROL_MS = 460;
const ease = (t: number) => (1 - Math.cos(Math.PI * Math.min(1, Math.max(0, t)))) / 2;

// Bore centres in the registered drawing and steel illustration (1402 × 1122).
const bores = [[541, 237], [728, 257], [912, 273], [476, 456], [666, 472], [862, 491]];

export function DieComparison() {
  const input = useRef<HTMLInputElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frame = useRef(0);
  const waiting = useRef(false);

  const stop = useCallback(() => {
    waiting.current = false;
    cancelAnimationFrame(frame.current);
    stage.current?.removeAttribute("data-scanning");
  }, []);

  const position = useCallback((value: number) => {
    stage.current?.style.setProperty("--cut", `${value}%`);
    if (input.current) input.current.valueAsNumber = Math.round(value);
  }, []);

  const move = useCallback((end: number, mode: "open" | "replay" | "control" = "control") => {
    stop();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      position(end);
      return;
    }

    const scan = mode !== "control";
    const from = mode === "open" ? 0 : (input.current?.valueAsNumber ?? REST);
    const sweepEnd = RESET_MS + SWEEP_MS;
    const duration = scan ? sweepEnd + DOCK_MS : CONTROL_MS;
    const start = performance.now();
    if (scan) stage.current?.setAttribute("data-scanning", "");
    position(from);

    // One continuous pass, then dock the handle with some drawing still visible.
    const tick = (now: number) => {
      const elapsed = now - start;
      if (!scan) {
        position(from + (end - from) * ease(elapsed / CONTROL_MS));
      } else if (elapsed < RESET_MS) {
        position(from * (1 - ease(elapsed / RESET_MS)));
      } else if (elapsed < sweepEnd) {
        position(100 * ease((elapsed - RESET_MS) / SWEEP_MS));
      } else {
        position(100 + (end - 100) * ease((elapsed - sweepEnd) / DOCK_MS));
      }
      if (elapsed < duration) {
        frame.current = requestAnimationFrame(tick);
      } else {
        stop();
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, [position, stop]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => {
      stop();
      position(REST);
    };
    // A slow connection should never spend the sweep revealing an unloaded image.
    // Direct interaction cancels the pending opening as well as an active frame.
    if (media.matches) {
      settle();
    } else {
      waiting.current = true;
      const images = Array.from(stage.current?.querySelectorAll("img") ?? []);
      Promise.allSettled(images.map((image) => image.decode())).then(() => {
        if (waiting.current) move(REST, "open");
      });
    }
    media.addEventListener("change", settle);
    return () => {
      stop();
      media.removeEventListener("change", settle);
    };
  }, [move, position, stop]);

  return (
    <figure className="comparison">
      <div ref={stage} className="comparison-stage">
        <Image src="/visuals/outline.webp" alt="" fill unoptimized loading="eager" />
        <svg className="inspection" viewBox="0 0 1402 1122" aria-hidden="true">
          {bores.map(([x, y]) => (
            <g key={x} transform={`translate(${x} ${y}) rotate(5)`}>
              <ellipse rx="87" ry="64" />
              <path d="M-106 0h37m138 0h37M0-83v37m0 92v37" />
            </g>
          ))}
        </svg>
        <div className="comparison-window">
          <Image
            src="/visuals/assembly.webp"
            alt="Illustration of a six-cavity die, from line drawing to finished steel"
            fill unoptimized preload className="comparison-steel"
          />
        </div>
        <div className="comparison-guide" aria-hidden="true">
          <div className="comparison-edge">
            <span><ChevronsLeftRight size={26} strokeWidth={1.7} /></span>
          </div>
        </div>
        <input
          ref={input}
          type="range"
          aria-label="Percentage of finished die shown"
          min={0}
          max={100}
          defaultValue={REST}
          onPointerDown={stop}
          onKeyDown={stop}
          onInput={(event) => {
            stop();
            position(event.currentTarget.valueAsNumber);
          }}
        />
      </div>
      <figcaption>
        <button type="button" onClick={() => move(100)}>Finished die</button>
        <button type="button" onClick={() => move(REST, "replay")}>
          <RotateCcw size={14} aria-hidden="true" /> Replay
        </button>
        <button type="button" onClick={() => move(0)}>Drawing</button>
      </figcaption>
    </figure>
  );
}
