import type { Metadata } from "next";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { ProjectsArchive } from "@/components/sections/ProjectsArchive";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Selected Work",
  "Selected web applications, AI/ML experiments, and CLI tools engineered by Mohd Saif Ansari."
);

export default function ProjectsPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Deep Navy Hero Band matching Home, About & Experience */}
      <section data-surface="navy" className="hero-navy-band relative w-full">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12 pt-12 pb-14 md:pt-16 md:pb-18 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-8 bg-coral"
              />
              <span>ARCHIVE / SELECTED WORK</span>
            </div>

            <HeadingReveal
              as="h1"
              text="Selected Work"
              immediate
              scrubColor={false}
              trailingDot
              className="font-display text-[clamp(2.8rem,5.6vw,4.6rem)] font-bold leading-[0.96] tracking-[-0.04em] text-warm-white"
            />

            <ParagraphReveal
              text="A few projects I have worked on looking at various ideas, technologies and how to solve problems efficiently."
              immediate
              delay={0.2}
              className="mt-6 max-w-[50ch] text-[18px] sm:text-[19.5px] leading-[1.56] text-ink-secondary"
            />
          </div>
        </div>

        <TornPaperEdge fill="var(--bg-ivory)" variant={0} immediate />
      </section>

      {/* Main Showcase Section (Warm Cream) */}
      <section className="w-full bg-ivory pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-12">
          <ProjectsArchive />
        </div>
      </section>
    </div>
  );
}
