"use client";

import { useEffect, useRef, CSSProperties } from "react";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  readSurfaceHeadingTokens,
  shouldSkipInitialScrollSetup,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

interface HeadingRevealProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  accentWord?: string;
  accentClassName?: string;
  immediate?: boolean;
  delay?: number;
  scrubColor?: boolean;
  trailingDot?: boolean;
}

function setupScrollHeading(
  el: HTMLElement,
  delay: number,
  scrubColor: boolean
) {
  const { gsap } = getGsap();

  const liftCtx = gsap.context(() => {
    const wrappers = el.querySelectorAll<HTMLElement>("[data-word-mask]");
    const innerWords = el.querySelectorAll<HTMLElement>("[data-word-inner]");
    if (!innerWords.length) return;

    gsap.set(wrappers, { clipPath: "inset(-32% -100% -24% -100%)" });
    gsap.fromTo(
      innerWords,
      { yPercent: 126, opacity: 0 },
      {
        yPercent: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.07,
        delay,
        ease: EDITORIAL_EASE,
        clearProps: "transform",
        onComplete: () => {
          gsap.set(wrappers, { clearProps: "clipPath" });
        },
        scrollTrigger: {
          trigger: el,
          start: "top 95%",
          once: true,
        },
      }
    );
  }, el);

  if (!scrubColor) {
    return () => liftCtx.revert();
  }

  const { startInk, endInk, startAccent, endAccent } =
    readSurfaceHeadingTokens(el);

  const colorCtx = gsap.context(() => {
    const standardWords = el.querySelectorAll<HTMLElement>(
      "[data-word-color='primary']"
    );
    const accentWords = el.querySelectorAll<HTMLElement>(
      "[data-word-color='accent']"
    );

    if (standardWords.length) {
      gsap.fromTo(
        standardWords,
        { color: startInk },
        {
          color: endInk,
          stagger: 0.09,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 98%",
            end: "top 82%",
            scrub: 0.45,
          },
        }
      );
    }

    if (accentWords.length) {
      gsap.fromTo(
        accentWords,
        { color: startAccent },
        {
          color: endAccent,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top 98%",
            end: "top 82%",
            scrub: 0.45,
          },
        }
      );
    }
  }, el);

  return () => {
    colorCtx.revert();
    liftCtx.revert();
  };
}

export function HeadingReveal({
  text,
  as: Tag = "h2",
  className = "",
  accentWord,
  accentClassName = "italic text-terracotta",
  immediate = false,
  delay = 0,
  scrubColor = true,
  trailingDot = false,
}: HeadingRevealProps) {
  const containerRef = useRef<HTMLHeadingElement>(null);
  const words = text.split(" ");

  // Client-navigated mounts initialize synchronously behind transition curtain before paint
  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    if (!immediate) {
      return setupScrollHeading(el, delay, scrubColor);
    }

    const isContactHero = Boolean(el.closest("[data-contact-hero='true']"));
    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      const wrappers = el.querySelectorAll<HTMLElement>("[data-word-mask]");
      const innerWords = el.querySelectorAll<HTMLElement>("[data-word-inner]");
      if (!innerWords.length) return;

      gsap.set(wrappers, {
        clipPath: isContactHero
          ? "inset(-28% -100% -20% -100%)"
          : "inset(-32% -100% -24% -100%)",
      });
      gsap.fromTo(
        innerWords,
        { yPercent: isContactHero ? 108 : 126, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: isContactHero ? 0.62 : 0.9,
          stagger: isContactHero ? 0.025 : 0.075,
          delay,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
          onComplete: () => {
            gsap.set(wrappers, { clearProps: "clipPath" });
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay, scrubColor, text]);

  // Initial load below-the-fold headings defer setup until after hero paint
  useEffect(() => {
    if (immediate || isClientNavigated()) return;
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupScrollHeading(el, delay, scrubColor);
  }, [immediate, delay, scrubColor, text]);

  return (
    <Tag
      ref={containerRef}
      data-immediate-heading={immediate ? "true" : undefined}
      style={
        immediate && delay
          ? ({ "--heading-delay": `${delay}s` } as CSSProperties)
          : undefined
      }
      className={className}
      aria-label={trailingDot ? `${text}.` : text}
    >
      {words.map((word, idx) => {
        const cleanWord = word.replace(/[.,!?]/g, "");
        const isAccent =
          accentWord &&
          cleanWord.toLowerCase() === accentWord.replace(/[.,!?]/g, "").toLowerCase();
        const isLast = idx === words.length - 1;

        return (
          <span
            key={`${word}-${idx}`}
            data-word-mask
            className="inline-block align-bottom"
            aria-hidden="true"
          >
            <span
              data-word-inner
              data-word-color={isAccent ? "accent" : "primary"}
              style={immediate ? ({ "--word-i": idx } as CSSProperties) : undefined}
              className={`inline-block ${
                isAccent ? accentClassName : ""
              }`}
            >
              {word}
              {isLast && trailingDot ? (
                <span className="text-terracotta">.</span>
              ) : null}
              {!isLast ? "\u00A0" : ""}
            </span>
          </span>
        );
      })}
    </Tag>
  );
}
