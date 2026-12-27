"use client";

import { useEffect, useRef, ReactNode } from "react";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  shouldSkipInitialScrollSetup,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "fade";
  immediate?: boolean;
  delay?: number;
  scale?: number;
}

function setupImageReveal(
  el: HTMLElement,
  direction: "up" | "left" | "right" | "fade",
  delay: number,
  scale: number,
  useScrollTrigger: boolean,
  triggerStart = "top 95%"
) {
  const { gsap } = getGsap();
  const ctx = gsap.context(() => {
    const media = el.querySelector<HTMLElement>("img");
    const fromClip =
      direction === "left"
        ? "inset(0% 100% 0% 0%)"
        : direction === "right"
          ? "inset(0% 0% 0% 100%)"
          : direction === "fade"
            ? "inset(0% 0% 0% 0%)"
            : "inset(100% 0% 0% 0%)";

    const triggerVars = useScrollTrigger
      ? {
          scrollTrigger: {
            trigger: el,
            start: triggerStart,
            once: true,
          },
        }
      : {};

    gsap.fromTo(
      el,
      {
        clipPath: fromClip,
        opacity: direction === "fade" ? 0 : 0.92,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.05,
        delay,
        ease: EDITORIAL_EASE,
        clearProps: "clipPath",
        ...triggerVars,
      }
    );

    if (media) {
      gsap.fromTo(
        media,
        { scale },
        {
          scale: 1,
          duration: 1.25,
          delay,
          ease: EDITORIAL_EASE,
          ...triggerVars,
        }
      );
    }
  }, el);

  return () => ctx.revert();
}

export function ImageReveal({
  children,
  className = "",
  direction = "up",
  immediate = false,
  delay = 0,
  scale = 1.08,
}: ImageRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const isHomeProjects = Boolean(el.closest("[data-ssr-section='home-projects']"));
    if (!isClientNavigated() && !isHomeProjects) return;

    return setupImageReveal(
      el,
      direction,
      delay,
      scale,
      !immediate,
      isHomeProjects ? "top 88%" : "top 95%"
    );
  }, [direction, immediate, delay, scale]);

  useEffect(() => {
    if (immediate || isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.closest("[data-ssr-section='home-projects']")) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupImageReveal(el, direction, delay, scale, true);
  }, [direction, immediate, delay, scale]);

  return (
    <div
      ref={ref}
      data-immediate-image={immediate ? direction : undefined}
      className={`overflow-hidden ${className}`}
    >
      {children}
    </div>
  );
}
