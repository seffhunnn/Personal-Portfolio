"use client";

import { useEffect, useRef } from "react";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  shouldSkipInitialScrollSetup,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

interface ParagraphRevealProps {
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
  mode?: "scrub" | "entrance";
}

function setupScrollParagraph(
  el: HTMLElement,
  mode: "scrub" | "entrance",
  delay: number
) {
  const { gsap } = getGsap();
  const ctx = gsap.context(() => {
    const spans = el.querySelectorAll<HTMLElement>("[data-para-word]");
    if (!spans.length) return;

    if (mode === "entrance") {
      gsap.fromTo(
        spans,
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.022,
          delay,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
          scrollTrigger: {
            trigger: el,
            start: "top 95%",
            once: true,
          },
        }
      );
      return;
    }

    gsap.fromTo(
      spans,
      { opacity: 0.22 },
      {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          end: "bottom 58%",
          scrub: 0.5,
        },
      }
    );
  }, el);

  return () => ctx.revert();
}

export function ParagraphReveal({
  text,
  className = "",
  immediate = false,
  delay = 0.2,
  mode = "scrub",
}: ParagraphRevealProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    if (!immediate) {
      return setupScrollParagraph(el, mode, delay);
    }

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const spans = el.querySelectorAll<HTMLElement>("[data-para-word]");
      if (!spans.length) return;

      gsap.fromTo(
        spans,
        { opacity: 0.16, y: 8 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.022,
          delay,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
        }
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay, mode, text]);

  useEffect(() => {
    if (immediate || isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupScrollParagraph(el, mode, delay);
  }, [immediate, delay, mode, text]);

  return (
    <p
      ref={ref}
      data-immediate-para={immediate ? "true" : undefined}
      className={className}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-para-word
          className="inline-block will-change-[opacity]"
          aria-hidden="true"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </p>
  );
}
