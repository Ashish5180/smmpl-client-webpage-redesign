"use client";

import { MotionConfig } from "motion/react";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, type ReactNode } from "react";

export function SiteMotion({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const curtain = useRef<HTMLDivElement>(null);

  // Run only after a route has committed. Native links, hashes and form state
  // remain under Next's control, including back/forward scroll restoration.
  useLayoutEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const wipe = curtain.current?.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-101%)" }],
      { duration: 440, easing: "cubic-bezier(.76,0,.24,1)" }
    );
    return () => wipe?.cancel();
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="site flex min-h-screen flex-col bg-paper text-ink">
        <div ref={curtain} aria-hidden="true" className="route-curtain" />
        {children}
      </div>
    </MotionConfig>
  );
}
