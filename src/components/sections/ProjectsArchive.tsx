"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projects";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { SectionRule } from "@/components/motion/RevealBlock";
import { GitHubIcon } from "@/components/ui/EditorialMarks";
import { ProjectThumbnail } from "@/components/ui/ProjectThumbnail";

const categories = ["All", "Web", "AI / ML", "Extension"] as const;

export function ProjectsArchive() {
  const [active, setActive] = useState<(typeof categories)[number]>("All");

  const filtered =
    active === "All"
      ? projects
      : projects.filter((project) => project.category === active);

  return (
    <div>
      {/* Minimal underline filter strip */}
      <div className="mb-10 md:mb-12 flex flex-wrap items-center gap-6 border-b border-rule/80 pb-4">
        {categories.map((cat) => {
          const isSelected = active === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActive(cat)}
              className={`relative text-[13px] tracking-[0.01em] transition-colors cursor-pointer ${
                isSelected
                  ? "font-medium text-coral"
                  : "text-ink-secondary hover:text-ink"
              }`}
            >
              {cat}
              {isSelected ? (
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[17px] left-0 right-0 h-[1.5px] bg-coral"
                />
              ) : null}
            </button>
          );
        })}
        <span className="ml-auto text-[11.5px] font-medium text-ink-muted tabular-index">
          {String(filtered.length).padStart(2, "0")} selected
        </span>
      </div>

      {/* Alternating Editorial Showcase (50 / 50 balanced grid) */}
      <div className="flex flex-col gap-12 md:gap-16">
        {filtered.map((project, index) => {
          const reversed = index % 2 === 1;
          return (
            <article
              key={project.slug}
              id={project.slug}
              data-ssr-band={index === 0 ? "true" : undefined}
              className="scroll-mt-24"
            >
              <div className="grid grid-cols-1 gap-7 md:gap-9 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12 xl:gap-16 lg:items-center">
                {/* Unboxed Dark Editorial Cover (~50% width) */}
                <div
                  className={`group min-w-0 ${reversed ? "lg:order-2" : "lg:order-1"}`}
                >
                  <ImageReveal
                    direction={reversed ? "right" : "left"}
                    className="relative aspect-[16/10] w-full rounded-[10px] border border-rule/80 bg-[#191a20]"
                  >
                    <ProjectThumbnail project={project} size="feature" />
                  </ImageReveal>
                </div>

                {/* Details Column (~50% width, vertically centered, readable measure) */}
                <div
                  className={`min-w-0 flex flex-col w-full lg:max-w-[54ch] ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.06em] tabular-index">
                      <span className="text-coral">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span aria-hidden="true" className="h-px w-4 bg-rule-strong" />
                      <span className="text-ink-muted">{project.year}</span>
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                      {project.category}
                    </span>
                  </div>

                  <h2 className="project-card-title text-[clamp(1.75rem,2.5vw,2.25rem)] font-semibold leading-[1.14] tracking-[-0.028em] text-ink">
                    {project.title}
                  </h2>

                  <p className="mt-3 text-[15px] sm:text-[15.5px] leading-[1.62] text-ink/85">
                    {project.description}
                  </p>

                  {/* Key highlights */}
                  <ul className="mt-4 space-y-1.5 border-t border-rule/70 pt-4">
                    {project.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-ink-secondary"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-[0.7em] h-px w-2.5 shrink-0 bg-rule-strong"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Restrained Tech Stack Pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-rule/85 bg-paper px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] text-ink/75 transition-colors duration-200 hover:border-rule-strong hover:text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Links */}
                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-2 bg-ink px-5 py-2.5 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-coral hover:text-pure-white"
                      >
                        <span>{project.liveLabel ?? "Live Demo"}</span>
                        <ArrowUpRight
                          size={14}
                          strokeWidth={1.8}
                          className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </a>
                    ) : null}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link group text-[13px] font-medium text-ink transition-colors duration-300 hover:text-coral"
                    >
                      <GitHubIcon className="h-[14px] w-[14px]" />
                      <span>Source Code</span>
                      <ArrowUpRight
                        size={13}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>

              {index < filtered.length - 1 ? (
                <SectionRule className="mt-12 md:mt-16" />
              ) : null}
            </article>
          );
        })}
      </div>
    </div>
  );
}
