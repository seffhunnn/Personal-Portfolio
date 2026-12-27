"use client";

import { useEffect, useRef } from "react";

export function SectionIndex({
  index,
  accent = false,
  tone,
}: {
  index: string;
  accent?: boolean;
  tone?: "terracotta" | "sage" | "ochre" | "blue" | "blush";
}) {
  const toneClass = accent
    ? { text: "text-terracotta", line: "bg-terracotta" }
    : tone === "sage"
      ? { text: "text-sage", line: "bg-sage-soft" }
      : tone === "ochre"
        ? { text: "text-ochre", line: "bg-ochre-soft" }
        : tone === "blue"
          ? { text: "text-dusty-blue", line: "bg-dusty-blue-soft" }
          : tone === "blush"
            ? { text: "text-blush", line: "bg-blush-soft" }
            : { text: "text-terracotta", line: "bg-terracotta/70" };

  return (
    <div className="flex items-center gap-3 shrink-0 select-none">
      <span
        className={`font-mono text-[11px] tracking-[0.06em] tabular-index ${toneClass.text}`}
      >
        {index}
      </span>
      <span
        aria-hidden="true"
        className={`inline-block h-px w-6 ${toneClass.line}`}
      />
    </div>
  );
}

/** Delicate hand-drawn terracotta loop accent over the hero brutalist photo */
export function HeroInkLoop({ className = "" }: { className?: string }) {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    const timer = window.setTimeout(() => {
      path.style.transition = "stroke-dashoffset 1.35s cubic-bezier(0.22, 1, 0.36, 1)";
      path.style.strokeDashoffset = "0";
    }, 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <svg
      viewBox="0 0 220 74"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        ref={pathRef}
        d="M6 68 C 28 38, 66 24, 92 31 C 108 35, 98 49, 86 43 C 73 37, 88 18, 126 19 C 165 20, 198 14, 214 6"
        stroke="var(--stroke-loop)"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Delicate hand-drawn terracotta scribble beside the About mountain photo */
export function AboutScribble({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 86 C 18 68, 28 42, 34 22 C 26 48, 22 72, 26 88 C 36 62, 46 34, 52 10 C 42 42, 38 72, 44 86 C 52 68, 60 44, 65 28 C 58 54, 56 76, 62 84"
        stroke="var(--stroke-scribble)"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Subtle coloured editorial certification marks */
export function CertBrandMark({
  brand,
  tone,
}: {
  brand: "azure" | "guvi" | "letsupgrade" | "course" | "achievement";
  tone?: "sage" | "blue" | "terracotta";
}) {
  const colorClass =
    tone === "sage"
      ? "text-sage"
      : tone === "blue"
        ? "text-dusty-blue"
        : tone === "terracotta"
          ? "text-terracotta"
          : "text-ink";

  if (brand === "azure") {
    return (
      <svg
        width="16"
        height="16"
        viewBox="0 0 16 16"
        fill="currentColor"
        aria-hidden="true"
        className={`${colorClass} shrink-0`}
      >
        <rect x="0.5" y="0.5" width="6.5" height="6.5" />
        <rect x="9" y="0.5" width="6.5" height="6.5" />
        <rect x="0.5" y="9" width="6.5" height="6.5" />
        <rect x="9" y="9" width="6.5" height="6.5" />
      </svg>
    );
  }

  if (brand === "guvi") {
    const bgClass =
      tone === "sage"
        ? "bg-sage text-ivory"
        : tone === "blue"
          ? "bg-dusty-blue text-ivory"
          : tone === "terracotta"
            ? "bg-terracotta text-ivory"
            : "bg-ink text-ivory";
    return (
      <span
        aria-hidden="true"
        className={`inline-flex h-[18px] w-[18px] items-center justify-center rounded-full ${bgClass} text-[10px] font-bold leading-none shrink-0`}
      >
        I
      </span>
    );
  }

  return (
    <svg
      width="17"
      height="17"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={`${colorClass} shrink-0`}
    >
      <circle cx="9" cy="9" r="5.5" />
      <path d="M9 1.5v2M9 14.5v2M1.5 9h2M14.5 9h2M3.7 3.7l1.4 1.4M12.9 12.9l1.4 1.4M14.3 3.7l-1.4 1.4M5.1 12.9l-1.4 1.4" />
    </svg>
  );
}

export function GitHubIcon({ className = "h-[16px] w-[16px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedInIcon({ className = "h-[16px] w-[16px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}
