"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { useReducedMotion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <ReactLenis root options={{ autoRaf: true, lerp: 0.11, smoothWheel: !reduced }}>
      <RouteSync />
      {children}
    </ReactLenis>
  );
}

/** Cancels scroll momentum when the route changes. */
function RouteSync() {
  const lenis = useLenis();
  const pathname = usePathname();
  useEffect(() => {
    if (!lenis) return;
    lenis.stop();
    lenis.start();
    lenis.resize();
  }, [pathname, lenis]);
  return null;
}
