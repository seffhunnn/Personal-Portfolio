"use client";

import { useEffect, useRef } from "react";
import { EDITORIAL_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

interface ParagraphRevealProps {
  text: string;
  className?: string;
  immediate?: boolean;
  delay?: number;
  mode?: "scrub" | "entrance";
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

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const spans = el.querySelectorAll<HTMLElement>("[data-para-word]");
      if (!spans.length) return;

      if (immediate || mode === "entrance") {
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
        return;
      }

      // Progressive scroll-scrubbed word reading reveal
      gsap.fromTo(
        spans,
        { opacity: 0.22 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            end: "bottom 58%",
            scrub: 0.5,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay, mode, text]);

  return (
    <p ref={ref} className={className} aria-label={text}>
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
