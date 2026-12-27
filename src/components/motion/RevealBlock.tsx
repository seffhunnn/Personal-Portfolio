"use client";

import { useEffect, useRef, ReactNode } from "react";
import { EDITORIAL_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

interface SectionRuleProps {
  className?: string;
}

export function SectionRule({ className = "" }: SectionRuleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.95,
          ease: EDITORIAL_EASE,
          transformOrigin: "left center",
          scrollTrigger: {
            trigger: el,
            start: "top 94%",
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`h-px w-full bg-rule will-change-transform ${className}`}
    />
  );
}

interface RevealBlockProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  immediate?: boolean;
  staggerChildren?: boolean;
}

export function RevealBlock({
  children,
  className = "",
  delay = 0,
  y = 20,
  immediate = false,
  staggerChildren = false,
}: RevealBlockProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      if (staggerChildren) {
        const targets = el.querySelectorAll<HTMLElement>("[data-stagger-item]");
        if (!targets.length) return;
        gsap.fromTo(
          targets,
          { y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            delay,
            stagger: 0.1,
            ease: EDITORIAL_EASE,
            clearProps: "transform",
            ...(immediate
              ? {}
              : {
                  scrollTrigger: {
                    trigger: el,
                    start: "top 88%",
                    once: true,
                  },
                }),
          }
        );
        return;
      }

      gsap.fromTo(
        el,
        { y, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          delay,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
          ...(immediate
            ? {}
            : {
                scrollTrigger: {
                  trigger: el,
                  start: "top 90%",
                  once: true,
                },
              }),
        }
      );
    }, el);

    return () => ctx.revert();
  }, [delay, y, immediate, staggerChildren]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
