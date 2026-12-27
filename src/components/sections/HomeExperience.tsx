"use client";

import Link from "next/link";
import { experiences } from "@/data/experience";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import {
  EDITORIAL_ROW_CLASS,
  EDITORIAL_ROW_DATE_CLASS,
  EDITORIAL_ROW_INDEX_CLASS,
  EDITORIAL_ROW_TITLE_CLASS,
  EditorialListSection,
} from "@/components/sections/EditorialListSection";

export function HomeExperience() {
  const preview = experiences.slice(0, 3);

  return (
    <EditorialListSection
      index="04"
      heading="Experience"
      sectionClassName="bg-ivory"
      bottomEdge={
        <TornPaperEdge
          fill="var(--bg-navy-band)"
          lipColor="var(--slate-navy)"
          variant={0}
          flipX
        />
      }
    >
      {preview.map((item, idx) => (
        <Link
          key={item.id}
          data-stagger-item
          href={`/experience#${item.id}`}
          className={EDITORIAL_ROW_CLASS}
        >
          <span className={EDITORIAL_ROW_INDEX_CLASS}>
            {String(idx + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <h3
              className={`${EDITORIAL_ROW_TITLE_CLASS} group-hover:text-ink-secondary`}
            >
              {item.organization}
            </h3>
            <p className="mt-0.5 text-[13.5px] font-medium text-coral">
              {item.role}
            </p>
            <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.52] text-ink-muted max-w-[52ch]">
              {item.shortSummary}
            </p>
          </div>

          <span className={EDITORIAL_ROW_DATE_CLASS}>{item.period}</span>
        </Link>
      ))}
    </EditorialListSection>
  );
}
