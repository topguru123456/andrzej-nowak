"use client";

import "lenis/dist/lenis.css";
import { useEffect } from "react";
import { registerLenis } from "@/lib/scroll";

export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const state: { frame: number; cancelled: boolean; destroy?: () => void } = {
      frame: 0,
      cancelled: false,
    };

    void (async () => {
      const { default: Lenis } = await import("lenis");
      if (state.cancelled) return;
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -16 } });
      registerLenis(lenis);
      state.destroy = () => lenis.destroy();
      const raf = (time: number) => {
        lenis.raf(time);
        state.frame = requestAnimationFrame(raf);
      };
      state.frame = requestAnimationFrame(raf);
    })();

    return () => {
      state.cancelled = true;
      cancelAnimationFrame(state.frame);
      state.destroy?.();
      registerLenis(null);
    };
  }, []);

  return null;
}
