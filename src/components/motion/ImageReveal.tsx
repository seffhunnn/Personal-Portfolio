"use client";

import { useEffect, useRef, ReactNode } from "react";
import { EDITORIAL_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

interface ImageRevealProps {
  children: ReactNode;
  className?: string;
  direction?: "up" | "left" | "right" | "fade";
  immediate?: boolean;
  delay?: number;
  scale?: number;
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

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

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

      const animVars: gsap.TweenVars = {
        clipPath: "inset(0% 0% 0% 0%)",
        opacity: 1,
        duration: 1.05,
        delay,
        ease: EDITORIAL_EASE,
        clearProps: "clipPath",
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: "top 90%",
          once: true,
        };
      }

      gsap.fromTo(
        el,
        {
          clipPath: fromClip,
          opacity: direction === "fade" ? 0 : 0.92,
        },
        animVars
      );

      if (media) {
        const mediaVars: gsap.TweenVars = {
          scale: 1,
          duration: 1.25,
          delay,
          ease: EDITORIAL_EASE,
        };

        if (!immediate) {
          mediaVars.scrollTrigger = {
            trigger: el,
            start: "top 90%",
            once: true,
          };
        }

        gsap.fromTo(media, { scale }, mediaVars);
      }
    }, el);

    return () => ctx.revert();
  }, [direction, immediate, delay, scale]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
