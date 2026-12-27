"use client";

import Link from "next/link";
import { certifications } from "@/data/certifications";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import {
  EDITORIAL_ROW_CLASS,
  EDITORIAL_ROW_DATE_CLASS,
  EDITORIAL_ROW_INDEX_CLASS,
  EDITORIAL_ROW_TITLE_CLASS,
  EditorialListSection,
} from "@/components/sections/EditorialListSection";

export function HomeCertifications() {
  return (
    <EditorialListSection
      index="05"
      heading="Recognition"
      surface="navy"
      sectionClassName="bg-navy"
      bottomEdge={<TornPaperEdge fill="var(--bg-ivory)" variant={1} />}
    >
      {certifications.slice(0, 3).map((cert, idx) => (
        <Link
          key={cert.id}
          data-stagger-item
          href={`/certifications#${cert.id}`}
          className={EDITORIAL_ROW_CLASS}
        >
          <span className={EDITORIAL_ROW_INDEX_CLASS}>
            {String(idx + 1).padStart(2, "0")}
          </span>

          <div className="min-w-0">
            <h3
              className={`${EDITORIAL_ROW_TITLE_CLASS} group-hover:text-coral`}
            >
              {cert.issuer}
            </h3>
            <p className="mt-1 text-[13.5px] sm:text-[14px] leading-[1.52] text-ink-secondary max-w-[52ch]">
              {cert.title}
            </p>
          </div>

          <span className={EDITORIAL_ROW_DATE_CLASS}>{cert.period}</span>
        </Link>
      ))}
    </EditorialListSection>
  );
}
