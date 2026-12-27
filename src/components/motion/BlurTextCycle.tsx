"use client";

import { useEffect, useRef, useState } from "react";
import { getGsap, prefersReducedMotion } from "@/lib/gsap";

interface BlurTextCycleProps {
  phrases: string[];
  className?: string;
  holdSeconds?: number;
}

/**
 * Character-by-character blur-rise text cycler matching the Sequence_01.mp4 reference:
 * - Current phrase drifts upward, blurs softly, and fades out
 * - Next phrase enters character-by-character from left to right, rising into focus from blur
 */
export function BlurTextCycle({
  phrases,
  className = "",
  holdSeconds = 2.0,
}: BlurTextCycleProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const wordRef = useRef<HTMLSpanElement>(null);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const el = wordRef.current;
    if (!el || phrases.length < 2) return;

    if (prefersReducedMotion()) {
      return;
    }

    const { gsap } = getGsap();
    const chars = el.querySelectorAll<HTMLElement>("[data-blur-char]");
    if (!chars.length) return;

    let cancelled = false;
    let holdTimer: number | undefined;
    const isInitial = !hasMountedRef.current;
    hasMountedRef.current = true;

    const charStagger = Math.min(0.055, Math.max(0.028, 0.56 / chars.length));

    const ctx = gsap.context(() => {
      const scheduleExit = () => {
        holdTimer = window.setTimeout(() => {
          if (cancelled) return;
          gsap.to(el, {
            y: "-0.55em",
            opacity: 0,
            filter: "blur(8px)",
            duration: 0.24,
            ease: "power2.in",
            onComplete: () => {
              if (cancelled) return;
              setActiveIndex((prev) => (prev + 1) % phrases.length);
            },
          });
        }, holdSeconds * 1000);
      };

      gsap.set(el, { y: 0, opacity: 1, filter: "blur(0px)" });

      if (isInitial) {
        gsap.set(chars, {
          y: 0,
          x: 0,
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
        });
        scheduleExit();
      } else {
        gsap.fromTo(
          chars,
          {
            y: "0.42em",
            x: "-0.06em",
            scale: 0.92,
            opacity: 0,
            filter: "blur(9px)",
          },
          {
            y: 0,
            x: 0,
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.42,
            stagger: charStagger,
            ease: "power3.out",
            clearProps: "transform,filter",
            onComplete: scheduleExit,
          }
        );
      }
    }, el);

    return () => {
      cancelled = true;
      if (holdTimer) window.clearTimeout(holdTimer);
      ctx.revert();
    };
  }, [activeIndex, phrases, holdSeconds]);

  const currentPhrase = phrases[activeIndex] ?? "";

  return (
    <span
      ref={wordRef}
      className={`inline-block whitespace-nowrap ${className}`}
      aria-live="polite"
      aria-label={currentPhrase}
    >
      {currentPhrase.split("").map((char, idx) => (
        <span
          key={`${activeIndex}-${idx}`}
          data-blur-char
          aria-hidden="true"
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
    </span>
  );
}
