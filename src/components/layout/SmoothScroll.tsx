"use client";

import { useEffect, useRef, ReactNode } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

export function SmoothScroll({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);
  const prevPathnameRef = useRef<string | null>(null);
  const isPopStateRef = useRef(false);

  useEffect(() => {
    const onPopState = () => {
      isPopStateRef.current = true;
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const { gsap, ScrollTrigger } = getGsap();

    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    let cancelled = false;
    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);

    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(500, 33);

    // Refresh ScrollTrigger once webfonts settle without blocking initial hydration
    let fontRaf: number | undefined;
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (cancelled) return;
        fontRaf = window.requestAnimationFrame(() => ScrollTrigger.refresh());
      });
    }

    return () => {
      cancelled = true;
      if (fontRaf) window.cancelAnimationFrame(fontRaf);
      gsap.ticker.remove(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const { ScrollTrigger } = getGsap();
    const didChangeRoute =
      prevPathnameRef.current !== null && prevPathnameRef.current !== pathname;
    const isPopState = isPopStateRef.current;

    prevPathnameRef.current = pathname;
    isPopStateRef.current = false;

    if (!didChangeRoute) return;

    // Never override scroll position on initial page load/reload or browser back/forward
    if (!isPopState && !window.location.hash) {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    }

    const frame = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return <>{children}</>;
}
