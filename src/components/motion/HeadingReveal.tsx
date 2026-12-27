"use client";

import { useEffect, useRef, ReactNode } from "react";
import { EDITORIAL_EASE, getGsap, prefersReducedMotion } from "@/lib/gsap";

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

function readToken(el: HTMLElement, name: string, fallback: string): string {
  if (typeof window === "undefined") return fallback;
  return getComputedStyle(el).getPropertyValue(name).trim() || fallback;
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

  useEffect(() => {
    const el = containerRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();

    // Masked lift reveal runs once — horizontal clip is open (-100%) and cleared on complete
    const liftCtx = gsap.context(() => {
      const wrappers = el.querySelectorAll<HTMLElement>("[data-word-mask]");
      const innerWords = el.querySelectorAll<HTMLElement>("[data-word-inner]");
      if (!innerWords.length) return;

      const clearMasks = () => {
        gsap.set(wrappers, { clearProps: "clipPath" });
      };

      if (immediate) {
        gsap.set(wrappers, { clipPath: "inset(-22% -100% -22% -100%)" });
        gsap.fromTo(
          innerWords,
          { yPercent: 122, opacity: 0.25 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.9,
            stagger: 0.075,
            delay,
            ease: EDITORIAL_EASE,
            clearProps: "transform",
            onComplete: clearMasks,
          }
        );
        return;
      }

      gsap.set(wrappers, { clipPath: "inset(-22% -100% -22% -100%)" });
      gsap.fromTo(
        innerWords,
        { yPercent: 118 },
        {
          yPercent: 0,
          duration: 0.85,
          stagger: 0.07,
          delay,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
          onComplete: clearMasks,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
        }
      );
    }, el);

    // Theme-aware colour scrub rebuilt whenever theme switches
    let colorCtx: gsap.Context | null = null;

    const setupColorScrub = () => {
      colorCtx?.revert();
      if (!scrubColor) return;

      const startInk = readToken(el, "--heading-start", "#9aa1b0");
      const endInk = readToken(el, "--ink-primary", "#101a38");
      const startAccent = readToken(el, "--heading-accent-start", "#eba29c");
      const endAccent = readToken(el, "--accent-terracotta", "#e85b50");

      colorCtx = gsap.context(() => {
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
    };

    setupColorScrub();

    const handleThemeChange = () => {
      // Wait one tick after CSS variables update on :root
      window.requestAnimationFrame(setupColorScrub);
    };

    window.addEventListener("portfolio-themechange", handleThemeChange);

    return () => {
      window.removeEventListener("portfolio-themechange", handleThemeChange);
      colorCtx?.revert();
      liftCtx.revert();
    };
  }, [immediate, delay, scrubColor, text]);

  return (
    <Tag ref={containerRef} className={className} aria-label={trailingDot ? `${text}.` : text}>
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

interface LinesRevealProps {
  children: ReactNode;
  className?: string;
}

export function LinesReveal({ children, className = "" }: LinesRevealProps) {
  return <div className={className}>{children}</div>;
}
