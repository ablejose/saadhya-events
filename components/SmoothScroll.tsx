"use client";

import { useEffect } from "react";

/**
 * Smooth inertial scrolling (Lenis) driving GSAP's ScrollTrigger.
 * All heavy libs are imported dynamically inside useEffect to avoid SSR/hydration issues.
 * Disabled entirely under prefers-reduced-motion or on coarse pointers (native scroll is fine).
 */
export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        window.matchMedia("(pointer: coarse)").matches);

    if (reduce) return;

    let lenis: any;
    let rafId: number | null = null;
    let cleanupTicker: (() => void) | null = null;

    (async () => {
      const Lenis = (await import("lenis")).default;
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      lenis = new Lenis({
        duration: 1.15,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });

      lenis.on("scroll", ScrollTrigger.update); // 1
      const tick = (t: number) => lenis.raf(t * 1000); // 2
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0); // 3

      cleanupTicker = () => gsap.ticker.remove(tick);
    })();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      cleanupTicker?.();
      lenis?.destroy?.();
    };
  }, []);

  return <>{children}</>;
}
