import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { SectionIndex } from "@/components/ui/EditorialMarks";
import { ProjectThumbnail } from "@/components/ui/ProjectThumbnail";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";

const TONE_BADGE: Record<string, string> = {
  ochre: "tag-coral",
  blue: "tag-navy",
  sage: "tag-slate",
  terracotta: "tag-coral",
  blush: "tag-slate",
};

export function HomeProjects() {
  const featuredProjects = projects.filter((p) => p.featured).slice(0, 3);

  return (
    <section
      data-section-index="02"
      data-ssr-section="home-projects"
      className="relative w-full bg-ivory pt-10 md:pt-14 lg:pt-16"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pb-12 md:pb-16 lg:pb-20">

        {/* Section Header Row */}
        <div
          data-ssr-header
          className="mb-9 md:mb-10 flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between"
        >
          <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2 md:gap-x-10">
            <div className="flex items-center gap-5">
              <SectionIndex index="02" accent />
              <HeadingReveal
                text="Selected Work"
                className="font-display text-[clamp(2.25rem,3.6vw,3.15rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink"
              />
            </div>
            <p className="font-editorial italic text-[17px] text-ink-secondary md:pl-8 lg:pl-16">
            A few work of mine you should check out.
            </p>
          </div>

          <Link
            href="/projects"
            className="editorial-link group self-start md:self-auto text-[13px] font-medium text-ink transition-colors hover:text-coral whitespace-nowrap"
          >
            <span>View All Work</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        {/* 3-Column Framed Project Cards */}
        <RevealBlock
          staggerChildren
          y={24}
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4"
        >
          {featuredProjects.map((project, idx) => (
            <article key={project.slug} data-stagger-item className="group h-full min-w-0">
              <Link
                href={`/projects#${project.slug}`}
                data-accent={project.tone}
                className="project-frame-card flex h-full flex-col rounded-[14px] p-2"
              >
                <ImageReveal
                  delay={idx * 0.08}
                  className="relative aspect-[16/10] w-full rounded-[10px] bg-paper"
                >
                  <ProjectThumbnail project={project} size="card" />
                </ImageReveal>

                <div className="flex flex-1 flex-col px-3 pt-4 pb-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span
                      className={`inline-block rounded-full px-2.5 py-0.5 text-[10.5px] font-medium tracking-[0.04em] ${
                        TONE_BADGE[project.tone]
                      }`}
                    >
                      {project.category}
                    </span>
                    <span className="font-mono text-[10.5px] text-ink-muted tabular-index">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="project-card-title truncate text-[15.5px] font-semibold leading-[1.35] tracking-[-0.015em] text-ink">
                    {project.homeTitle ?? project.title}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-[1.55] text-ink-secondary">
                    {project.shortDescription}
                  </p>
                </div>
              </Link>
            </article>
          ))}
        </RevealBlock>
      </div>
      <TornPaperEdge
        fill="var(--bg-navy-alt)"
        lipColor="var(--slate-navy)"
        variant={1}
        flipX
      />
    </section>
  );
}
