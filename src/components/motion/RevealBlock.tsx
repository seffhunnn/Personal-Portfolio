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

interface SectionRuleProps {
  className?: string;
}

function setupRuleReveal(el: HTMLElement) {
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
          start: "top 95%",
          once: true,
        },
      }
    );
  }, el);

  return () => ctx.revert();
}

export function SectionRule({ className = "" }: SectionRuleProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    return setupRuleReveal(el);
  }, []);

  useEffect(() => {
    if (isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupRuleReveal(el);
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

function setupBlockReveal(
  el: HTMLElement,
  delay: number,
  y: number,
  staggerChildren: boolean,
  useScrollTrigger: boolean,
  triggerStart = "top 95%"
) {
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
          ...(useScrollTrigger
            ? {
                scrollTrigger: {
                  trigger: el,
                  start: triggerStart,
                  once: true,
                },
              }
            : {}),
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
        ...(useScrollTrigger
          ? {
              scrollTrigger: {
                trigger: el,
                start: triggerStart,
                once: true,
              },
            }
          : {}),
      }
    );
  }, el);

  return () => ctx.revert();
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

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const isHomeProjects = Boolean(el.closest("[data-ssr-section='home-projects']"));
    if (!isClientNavigated() && !isHomeProjects) return;

    return setupBlockReveal(
      el,
      delay,
      y,
      staggerChildren,
      !immediate,
      isHomeProjects ? "top 88%" : "top 95%"
    );
  }, [delay, y, immediate, staggerChildren]);

  useEffect(() => {
    if (immediate || isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (el.closest("[data-ssr-section='home-projects']")) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupBlockReveal(el, delay, y, staggerChildren, true);
  }, [delay, y, immediate, staggerChildren]);

  return (
    <div
      ref={ref}
      data-reveal-immediate={immediate && !staggerChildren ? "true" : undefined}
      className={className}
    >
      {children}
    </div>
  );
}
