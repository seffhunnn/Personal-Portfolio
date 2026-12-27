"use client";

import type { ReactNode } from "react";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { SectionIndex } from "@/components/ui/EditorialMarks";

interface EditorialListSectionProps {
  index: string;
  heading: string;
  surface?: "navy";
  sectionClassName: string;
  children: ReactNode;
  bottomEdge: ReactNode;
}

/**
 * Shared two-column editorial band used by Experience and Recognition so
 * container width, 35/65 proportions, vertical heading centering, spacing,
 * and hairline dividers stay locked to one design system.
 */
export function EditorialListSection({
  index,
  heading,
  surface,
  sectionClassName,
  children,
  bottomEdge,
}: EditorialListSectionProps) {
  return (
    <section
      data-section-index={index}
      {...(surface ? { "data-surface": surface } : {})}
      className={`relative w-full pt-10 md:pt-12 lg:pt-14 ${sectionClassName}`}
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pb-10 md:pb-12 lg:pb-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[35fr_65fr] lg:gap-6 lg:items-center">
          {/* Left Section Label (~35%, vertically centered against full list) */}
          <div className="flex min-w-0 items-center gap-5">
            <SectionIndex index={index} accent />
            <HeadingReveal
              text={heading}
              className="font-display text-[clamp(2.25rem,3.6vw,3.15rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink"
            />
          </div>

          {/* Right Editorial Row List (~65%) */}
          <RevealBlock
            staggerChildren
            y={14}
            className="min-w-0 border-t border-rule"
          >
            {children}
          </RevealBlock>
        </div>
      </div>

      {bottomEdge}
    </section>
  );
}

export const EDITORIAL_ROW_CLASS =
  "group grid grid-cols-1 gap-1.5 border-b border-rule py-5 md:grid-cols-[36px_minmax(0,1fr)_auto] md:gap-x-5 md:py-6 md:items-baseline";

export const EDITORIAL_ROW_INDEX_CLASS =
  "text-[11.5px] font-medium tracking-[0.06em] text-coral tabular-index";

export const EDITORIAL_ROW_TITLE_CLASS =
  "text-[19px] sm:text-[20.5px] font-semibold leading-[1.25] tracking-[-0.025em] text-ink transition-colors duration-300";

export const EDITORIAL_ROW_DATE_CLASS =
  "mt-1 md:mt-0 text-[12px] tracking-[0.01em] text-ink-muted md:text-right whitespace-nowrap tabular-index transition-colors duration-300 group-hover:text-ink";
