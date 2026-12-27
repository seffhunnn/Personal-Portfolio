import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { aboutData } from "@/data/about";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { RevealBlock, SectionRule } from "@/components/motion/RevealBlock";
import { SectionIndex } from "@/components/ui/EditorialMarks";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import { HomeGitHubActivity } from "@/components/sections/HomeGitHubActivity";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "About",
  "Background, education, technical skills, and creative engineering interests of Mohd Saif Ansari."
);

const ALL_TOOLBOX_ITEMS = aboutData.skillGroups.flatMap((group) => group.items);

export default function AboutPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* 00 — Deep Navy Editorial Hero */}
      <section
        data-surface="navy"
        className="hero-navy-band relative w-full"
      >
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pt-12 pb-14 md:pt-16 md:pb-18 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
            {/* Left Intro Column */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-8 bg-coral"
                />
                <span>{aboutData.eyebrow}</span>
              </div>

              <HeadingReveal
                as="h1"
                text="About Me"
                immediate
                scrubColor={false}
                trailingDot
                className="font-display text-[clamp(2.8rem,5.6vw,4.6rem)] font-bold leading-[0.96] tracking-[-0.04em] text-warm-white"
              />

              <ParagraphReveal
                text={aboutData.intro}
                immediate
                delay={0.2}
                className="mt-6 max-w-[46ch] text-[18px] sm:text-[19.5px] leading-[1.56] text-ink-secondary"
              />

              {/* Subtle restrained profile metadata strip */}
              <RevealBlock
                immediate
                delay={0.34}
                y={12}
                className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-navy pt-6 text-[12.5px] text-ink-muted"
              >
                <span className="inline-flex items-center gap-2 text-warm-white/90 font-medium">
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-coral" />
                  B.Tech CSE &apos;27
                </span>
                <span>Galgotias University</span>
                <span aria-hidden="true" className="hidden sm:inline text-slate-navy">
                  /
                </span>
                <span>Software Development &amp; Open-Source </span>
              </RevealBlock>
            </div>

            {/* Right Clean Editorial Portrait */}
            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <ImageReveal
                immediate
                delay={0.22}
                scale={1.04}
                className="relative aspect-[4/5] w-full max-w-[380px] sm:max-w-[400px] rounded-[6px] bg-navy-alt"
              >
                <Image
                  src="/images/saif-ai-sharp.jpg"
                  alt="Portrait of Mohd Saif Ansari"
                  fill
                  priority
                  draggable={false}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 400px, 400px"
                  className="object-cover object-[50%_68%] editorial-photo"
                />
              </ImageReveal>
            </div>
          </div>
        </div>

        <TornPaperEdge fill="var(--bg-ivory)" variant={0} immediate />
      </section>

      {/* 01 — Story Section (Warm Cream) */}
      <section className="w-full bg-ivory pt-14 md:pt-20">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pb-16 md:pb-20">
          <div data-ssr-band="true">
            {/* Story Heading Row */}
            <div className="mb-8 flex items-center gap-5">
              <SectionIndex index="01" accent />
              <HeadingReveal
                text="Story"
                className="font-display text-[clamp(2.1rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
              />
            </div>

            {/* 3-Column Aligned Narrative Row */}
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
              {/* Lead Statement Column aligned directly beneath "Story" */}
              <div className="lg:col-span-4">
                <p className="text-[clamp(1.25rem,2.1vw,1.6rem)] font-medium leading-[1.45] tracking-[-0.02em] text-ink max-w-[24ch] lg:pl-[72px]">
                  Building real software, questioning edge cases through{" "}
                  <span className="text-coral">Software Testing</span>, and
                  contributing to{" "}
                  <span className="underline decoration-coral/60 decoration-[1.5px] underline-offset-4">
                    Open Source
                  </span>{" "}
                  alongside other developers.
                </p>
              </div>

              {/* Right Narrative Columns aligned at the exact same baseline */}
              <RevealBlock className="lg:col-span-8">
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-10">
                  <p className="text-[15.5px] leading-[1.72] text-ink-secondary">
                    I am an undergrad in Computer Science, I have hands on experience in{" "}
                    <strong className="font-semibold text-ink">
                      Software Development
                    </strong>
                    , User Acceptance Testing, and Open Source programs. I worked as
                    a{" "}
                    <strong className="font-semibold text-ink">
                      User Acceptance Tester
                    </strong>{" "}
                    at{" "}
                    <strong className="font-semibold text-ink">
                      Nothing Technology
                    </strong>{" "}
                    and also contributed in{" "}
                    <strong className="font-semibold text-coral">
                      GirlScript Summer of Code (GSSoC) 2026
                    </strong>{" "}
                    where I worked along with other developers on real projects.
                  </p>

                  <p className="text-[15.5px] leading-[1.72] text-ink-secondary">
                    I am into software development,{" "}
                    <strong className="font-semibold text-ink">
                      machine learning
                    </strong>
                    , and{" "}
                    <strong className="font-semibold text-coral">
                      AI (LLMs)
                    </strong>
                    . I consider writing clean, efficient code and understanding
                    what&apos;s happening behind the scenes. I empathise with
                    users, contribute to open source, and look for better ways of
                    finding solutions.
                  </p>
                </div>
              </RevealBlock>
            </div>
          </div>

          {/* Framed Desk Setup Feature Image (full uncropped 4:3 frame) */}
          <div className="mt-16 md:mt-20">
            <div className="rounded-[12px] border border-rule bg-surface p-2 sm:p-2.5">
              <ImageReveal
                direction="up"
                scale={1.03}
                className="relative w-full rounded-[8px] bg-paper"
              >
                <Image
                  src={siteConfig.homeAbout.image}
                  alt={siteConfig.homeAbout.imageAlt}
                  width={4080}
                  height={3072}
                  draggable={false}
                  sizes="(max-width: 1240px) 100vw, 1240px"
                  className="block h-auto w-full editorial-photo"
                />
              </ImageReveal>
            </div>
            <p className="mt-3 text-[11.5px] text-ink-muted">
              Where most of the building happens
            </p>
          </div>
        </div>

        <TornPaperEdge
          fill="var(--bg-navy-alt)"
          lipColor="var(--slate-navy)"
          variant={1}
          flipX
        />
      </section>

      {/* 02 — Education Band (Deep Navy) */}
      <section data-surface="navy" className="w-full bg-navy-alt pt-14 md:pt-20">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pb-16 md:pb-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
            <div className="lg:col-span-4 flex items-center gap-5 self-start">
              <SectionIndex index="02" accent />
              <HeadingReveal
                text="Education"
                className="font-display text-[clamp(2.1rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
              />
            </div>

            <RevealBlock
              staggerChildren
              className="lg:col-span-8 divide-y divide-slate-navy"
            >
              {aboutData.education.map((edu) => (
                <div
                  key={edu.degree}
                  data-stagger-item
                  className="grid grid-cols-1 gap-2 py-7 first:pt-0 sm:grid-cols-[150px_1fr] sm:gap-8"
                >
                  <span className="text-[12px] font-medium text-ink-muted tabular-index pt-1">
                    {edu.period}
                  </span>
                  <div>
                    <h3 className="text-[21px] font-semibold tracking-[-0.02em] text-warm-white">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-[13.5px] font-medium text-coral">
                      {edu.institution}
                    </p>
                    <p className="mt-2.5 text-[14.5px] leading-[1.6] text-ink-secondary">
                      {edu.focus}
                    </p>
                  </div>
                </div>
              ))}
            </RevealBlock>
          </div>
        </div>

        <TornPaperEdge fill="var(--bg-ivory)" variant={2} />
      </section>

      {/* 03 — Technical Skills & 04 — Interests (Warm Cream) */}
      <section className="w-full bg-ivory pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          {/* Toolbox */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 pb-16">
            <div className="lg:col-span-4 flex items-center gap-5 self-start">
              <SectionIndex index="03" accent />
              <HeadingReveal
                text="Toolbox"
                className="font-display text-[clamp(2.1rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
              />
            </div>

            <RevealBlock className="lg:col-span-8">
              <ul className="flex flex-wrap gap-2.5">
                {ALL_TOOLBOX_ITEMS.map((item) => (
                  <li
                    key={item}
                    className="toolbox-pill rounded-full px-3.5 py-1.5 text-[13px] font-medium"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </RevealBlock>
          </div>

          <SectionRule className="mb-14" />

          {/* 04 — GitHub Activity (replaces Interests) */}
          <HomeGitHubActivity indexLabel="04" embedded />

          <div className="mt-12 flex flex-wrap items-center gap-6 border-t border-rule pt-8">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 bg-ink px-6 py-3 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-coral hover:text-pure-white"
            >
              <span>Explore Selected Work</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
            <Link
              href="/contact"
              className="editorial-link text-[13.5px] font-medium text-ink hover:text-coral transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
