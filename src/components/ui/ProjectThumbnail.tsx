"use client";

import { useRef, MouseEvent } from "react";
import Image from "next/image";
import type { Project } from "@/data/projects";

interface ProjectThumbnailProps {
  project: Project;
  size?: "card" | "feature";
}

interface ThumbAccent {
  primary: string;
  secondary: string;
  surface: string;
  coverImage: string;
}

const THUMB_ACCENTS: Record<string, ThumbAccent> = {
  // Charcoal-navy with muted coral & warm slate undertone
  "my-prompt-sucks": {
    primary: "#d87b70",
    secondary: "#8d9dbb",
    surface: "#111830",
    coverImage: "/projects/thumb-my-prompt-sucks.jpg",
  },
  // Deep slate-navy with cool desaturated blue-grey undertone
  fragverse: {
    primary: "#a5b5d2",
    secondary: "#7a8cb0",
    surface: "#121a34",
    coverImage: "/projects/thumb-fragverse.jpg",
  },
  // Deep navy with muted slate-blue & subtle coral-rose undertone
  "ai-crop-disease-detection": {
    primary: "#9ab0ce",
    secondary: "#d8897e",
    surface: "#101932",
    coverImage: "/projects/thumb-crop-disease.jpg",
  },
  // Charcoal-navy with warm burgundy-clay & blue-grey undertone
  "queryo-docs": {
    primary: "#cf8b80",
    secondary: "#8e9db8",
    surface: "#13182d",
    coverImage: "/projects/thumb-queryo-docs.jpg",
  },
  // Deep navy-slate with dusty blue-grey & muted coral undertone
  "skill-bee": {
    primary: "#9eb0ca",
    secondary: "#c97f76",
    surface: "#101831",
    coverImage: "/projects/thumb-skill-bee.jpg",
  },
  // Charcoal-navy with muted burgundy-coral & slate undertone
  "reel-sync": {
    primary: "#d47a70",
    secondary: "#95a4c2",
    surface: "#11172f",
    coverImage: "/projects/thumb-reel-sync.jpg",
  },
  // Midnight navy with steel slate-blue & muted coral-burgundy undertone
  "adaptive-multimodal-scam-detection": {
    primary: "#8fa8cc",
    secondary: "#ce7a70",
    surface: "#0f162e",
    coverImage: "/projects/thumb-scam-detection.jpg",
  },
};

const DEFAULT_ACCENT: ThumbAccent = THUMB_ACCENTS["my-prompt-sucks"];

function ProjectVisual({
  slug,
  accent,
}: {
  slug: string;
  accent: ThumbAccent;
}) {
  if (slug === "my-prompt-sucks") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        <rect
          x="14"
          y="16"
          width="192"
          height="94"
          rx="8"
          stroke="rgba(245,241,232,0.16)"
          strokeWidth="1.15"
          fill="rgba(245,241,232,0.02)"
        />
        <line
          x1="14"
          y1="38"
          x2="206"
          y2="38"
          stroke="rgba(245,241,232,0.11)"
          strokeWidth="1"
        />
        <circle cx="28" cy="27" r="2.2" fill={accent.primary} fillOpacity="0.6" />
        <circle cx="38" cy="27" r="2.2" fill={accent.secondary} fillOpacity="0.45" />
        <rect
          x="166"
          y="21"
          width="28"
          height="12"
          rx="3"
          stroke={accent.primary}
          strokeOpacity="0.62"
          strokeWidth="1"
          fill={accent.primary}
          fillOpacity="0.1"
        />
        <line
          x1="173"
          y1="27"
          x2="187"
          y2="27"
          stroke={accent.primary}
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="28"
          y1="56"
          x2="108"
          y2="56"
          stroke={accent.secondary}
          strokeOpacity="0.34"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <line
          x1="28"
          y1="66"
          x2="78"
          y2="66"
          stroke="rgba(245,241,232,0.13)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <rect
          className="thumb-art-shift"
          x="28"
          y="80"
          width="164"
          height="18"
          rx="4"
          stroke={accent.primary}
          strokeOpacity="0.52"
          strokeWidth="1"
          fill={accent.primary}
          fillOpacity="0.08"
        />
        <line
          className="thumb-art-shift"
          x1="38"
          y1="89"
          x2="138"
          y2="89"
          stroke="rgba(245,241,232,0.58)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          className="thumb-art-shift"
          x1="145"
          y1="84.5"
          x2="145"
          y2="93.5"
          stroke={accent.primary}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (slug === "fragverse") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        <rect
          className="thumb-fan-left"
          x="52"
          y="24"
          width="62"
          height="84"
          rx="6"
          transform="rotate(-9 83 66)"
          stroke={accent.secondary}
          strokeOpacity="0.34"
          strokeWidth="1.1"
          fill="#1D1F28"
        />
        <rect
          className="thumb-fan-right"
          x="114"
          y="24"
          width="62"
          height="84"
          rx="6"
          transform="rotate(9 145 66)"
          stroke={accent.primary}
          strokeOpacity="0.3"
          strokeWidth="1.1"
          fill="#1D1F28"
        />
        <g className="thumb-art-lift">
          <rect
            x="80"
            y="14"
            width="66"
            height="92"
            rx="7"
            stroke={accent.primary}
            strokeOpacity="0.48"
            strokeWidth="1.2"
            fill="#222430"
          />
          <path
            d="M84 82 L101 60 L114 74 L126 56 L142 82"
            stroke={accent.secondary}
            strokeOpacity="0.55"
            strokeWidth="1.15"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <circle
            cx="127"
            cy="35"
            r="5"
            stroke={accent.primary}
            strokeOpacity="0.85"
            strokeWidth="1.2"
            fill={accent.primary}
            fillOpacity="0.18"
          />
          <line
            x1="89"
            y1="94"
            x2="122"
            y2="94"
            stroke="rgba(245,241,232,0.22)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (slug === "ai-crop-disease-detection") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        <path
          d="M72 28 V18 H82 M148 18 H158 V28 M158 94 V104 H148 M82 104 H72 V94"
          stroke={accent.primary}
          strokeOpacity="0.72"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M115 26 C138 40, 144 68, 115 92 C86 68, 92 40, 115 26 Z"
          stroke={accent.primary}
          strokeOpacity="0.54"
          strokeWidth="1.2"
          fill={accent.secondary}
          fillOpacity="0.08"
        />
        <path
          d="M115 34 V98 M115 52 L127 44 M115 62 L102 53 M115 72 L126 65 M115 79 L104 72"
          stroke={accent.secondary}
          strokeOpacity="0.45"
          strokeWidth="1"
          strokeLinecap="round"
        />
        <line
          className="thumb-scan-line"
          x1="78"
          y1="61"
          x2="152"
          y2="61"
          stroke={accent.primary}
          strokeOpacity="0.82"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
      </svg>
    );
  }

  if (slug === "queryo-docs") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        <rect
          x="74"
          y="22"
          width="74"
          height="88"
          rx="6"
          transform="rotate(-5 111 66)"
          stroke={accent.secondary}
          strokeOpacity="0.3"
          strokeWidth="1.1"
          fill="#1D1C21"
        />
        <g className="thumb-art-lift">
          <rect
            x="82"
            y="16"
            width="76"
            height="92"
            rx="6"
            stroke={accent.primary}
            strokeOpacity="0.44"
            strokeWidth="1.15"
            fill="#222127"
          />
          <line x1="94" y1="34" x2="132" y2="34" stroke="rgba(245,241,232,0.3)" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="94" y1="45" x2="144" y2="45" stroke={accent.secondary} strokeOpacity="0.28" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="94" y1="53" x2="138" y2="53" stroke="rgba(245,241,232,0.14)" strokeWidth="1.5" strokeLinecap="round" />
          <rect
            x="92"
            y="64"
            width="56"
            height="14"
            rx="3"
            fill={accent.primary}
            fillOpacity="0.14"
            stroke={accent.primary}
            strokeOpacity="0.62"
            strokeWidth="1"
          />
          <line x1="97" y1="71" x2="134" y2="71" stroke="rgba(245,241,232,0.58)" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="94" y1="90" x2="140" y2="90" stroke="rgba(245,241,232,0.14)" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (slug === "reel-sync") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        <rect
          x="36"
          y="18"
          width="148"
          height="92"
          rx="8"
          stroke="rgba(245,241,232,0.16)"
          strokeWidth="1.15"
          fill="rgba(245,241,232,0.02)"
        />
        <polygon
          className="thumb-art-lift"
          points="102,42 102,66 123,54"
          stroke={accent.primary}
          strokeOpacity="0.72"
          strokeWidth="1.2"
          strokeLinejoin="round"
          fill={accent.primary}
          fillOpacity="0.12"
        />
        {/* Scrubber track & A-B loop range */}
        <line
          x1="50"
          y1="88"
          x2="170"
          y2="88"
          stroke="rgba(245,241,232,0.2)"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <line
          className="thumb-art-shift"
          x1="78"
          y1="88"
          x2="136"
          y2="88"
          stroke={accent.primary}
          strokeOpacity="0.75"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          className="thumb-art-shift"
          cx="116"
          cy="88"
          r="3.2"
          fill={accent.primary}
        />
        <line
          x1="78"
          y1="82"
          x2="78"
          y2="94"
          stroke={accent.secondary}
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <line
          x1="136"
          y1="82"
          x2="136"
          y2="94"
          stroke={accent.secondary}
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (slug === "adaptive-multimodal-scam-detection") {
    return (
      <svg
        viewBox="0 0 220 130"
        fill="none"
        aria-hidden="true"
        className="thumb-art h-full w-full"
      >
        {/* Acoustic waveform bars */}
        <line x1="48" y1="54" x2="48" y2="74" stroke={accent.primary} strokeOpacity="0.48" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="58" y1="42" x2="58" y2="86" stroke={accent.primary} strokeOpacity="0.68" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="68" y1="34" x2="68" y2="94" stroke={accent.primary} strokeOpacity="0.82" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="78" y1="48" x2="78" y2="80" stroke={accent.primary} strokeOpacity="0.58" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="88" y1="56" x2="88" y2="72" stroke={accent.primary} strokeOpacity="0.42" strokeWidth="1.8" strokeLinecap="round" />
        {/* Multimodal fusion routes */}
        <path
          d="M96 64 H122 M122 64 C132 64, 134 44, 146 44 M122 64 C132 64, 134 84, 146 84"
          stroke="rgba(245,241,232,0.22)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
        <circle
          className="thumb-art-lift"
          cx="122"
          cy="64"
          r="5"
          stroke={accent.secondary}
          strokeOpacity="0.72"
          strokeWidth="1.2"
          fill={accent.secondary}
          fillOpacity="0.14"
        />
        <rect
          className="thumb-art-lift"
          x="146"
          y="36"
          width="34"
          height="16"
          rx="4"
          stroke={accent.primary}
          strokeOpacity="0.56"
          strokeWidth="1.1"
          fill={accent.primary}
          fillOpacity="0.08"
        />
        <rect
          x="146"
          y="76"
          width="34"
          height="16"
          rx="4"
          stroke={accent.secondary}
          strokeOpacity="0.48"
          strokeWidth="1.1"
          fill="rgba(245,241,232,0.02)"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 220 130"
      fill="none"
      aria-hidden="true"
      className="thumb-art h-full w-full"
    >
      <rect x="64" y="20" width="44" height="40" rx="6" stroke={accent.secondary} strokeOpacity="0.34" strokeWidth="1.15" fill="rgba(245,241,232,0.02)" />
      <rect
        className="thumb-art-lift"
        x="116"
        y="20"
        width="44"
        height="40"
        rx="6"
        stroke={accent.primary}
        strokeOpacity="0.68"
        strokeWidth="1.15"
        fill={accent.primary}
        fillOpacity="0.09"
      />
      <circle className="thumb-art-lift" cx="150" cy="30" r="2.5" fill={accent.primary} />
      <rect x="64" y="68" width="44" height="40" rx="6" stroke="rgba(245,241,232,0.16)" strokeWidth="1.15" fill="rgba(245,241,232,0.02)" />
      <rect x="116" y="68" width="44" height="40" rx="6" stroke={accent.secondary} strokeOpacity="0.32" strokeWidth="1.15" fill="rgba(245,241,232,0.02)" />
      <line x1="74" y1="44" x2="96" y2="44" stroke="rgba(245,241,232,0.22)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="126" y1="44" x2="148" y2="44" stroke="rgba(245,241,232,0.48)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="74" y1="92" x2="92" y2="92" stroke="rgba(245,241,232,0.16)" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="126" y1="92" x2="146" y2="92" stroke={accent.secondary} strokeOpacity="0.32" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Refined minimal editorial project thumbnail:
 * Consistent #191A20 charcoal ground with each project's restrained desaturated
 * ambient tint, thin line diagram, cursor spotlight, and lower-left DM Sans title.
 */
export function ProjectThumbnail({
  project,
  size = "card",
}: ProjectThumbnailProps) {
  const isFeature = size === "feature";
  const thumbRef = useRef<HTMLDivElement>(null);
  const accent = THUMB_ACCENTS[project.slug] ?? DEFAULT_ACCENT;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const el = thumbRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    thumbRef.current?.setAttribute("data-hovered", "true");
  };

  const handleMouseLeave = () => {
    thumbRef.current?.setAttribute("data-hovered", "false");
  };

  return (
    <div
      ref={thumbRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      data-hovered="false"
      style={{ backgroundColor: accent.surface }}
      className={`project-minimal-thumb relative flex h-full w-full items-center justify-center overflow-hidden select-none ${
        isFeature ? "p-7 sm:p-9" : "p-5 sm:p-6"
      }`}
      role="img"
      aria-label={`${project.title} project thumbnail`}
    >
      {/* Real dark matte-grain gradient backdrop */}
      <Image
        src={accent.coverImage}
        alt=""
        fill
        draggable={false}
        sizes={
          isFeature
            ? "(max-width: 1024px) 100vw, 50vw"
            : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        }
        className="pointer-events-none object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transform-none"
      />

      {/* Subtle cursor-following radial spotlight */}
      <div
        aria-hidden="true"
        className="project-thumb-spotlight pointer-events-none absolute inset-0 z-0"
      />

      {/* Minimal functional diagram tucked cleanly into upper-right corner away from center title */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute z-0 aspect-[220/130] opacity-45 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-70 ${
          isFeature
            ? "right-6 top-5 w-[31%] max-w-[185px]"
            : "right-4 top-3.5 w-[35%] max-w-[138px]"
        }`}
      >
        <ProjectVisual slug={project.slug} accent={accent} />
      </div>

      {/* Prominent centered project title */}
      <p
        className={`relative z-10 text-center font-semibold tracking-[-0.03em] text-warm-white transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-95 ${
          isFeature
            ? "text-[clamp(1.7rem,2.6vw,2.35rem)] leading-[1.08]"
            : "text-[clamp(1.25rem,1.8vw,1.55rem)] leading-[1.1]"
        }`}
      >
        {project.coverLines.map((line, i) => (
          <span key={`${line}-${i}`} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
