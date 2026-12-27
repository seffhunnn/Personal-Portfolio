"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { AboutScribble, SectionIndex } from "@/components/ui/EditorialMarks";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";

export function HomeAbout() {
  return (
    <section
      data-section-index="03"
      data-surface="navy"
      className="relative w-full overflow-x-clip bg-navy-alt pt-10 md:pt-14 lg:pt-16"
    >
      <div className="relative mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pb-12 md:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 items-center">
          {/* Left Label */}
          <div className="lg:col-span-4 flex items-center gap-5">
            <SectionIndex index="03" accent />
            <HeadingReveal
              text="About"
              className="font-display text-[clamp(2.25rem,3.6vw,3.15rem)] font-medium leading-[1.05] tracking-[-0.025em] text-ink"
            />
          </div>

          {/* Middle Copy */}
          <div className="lg:col-span-4 flex flex-col items-start">
            <ParagraphReveal
              text={siteConfig.homeAbout.text}
              className="font-editorial text-[18px] leading-[1.52] text-ink-secondary max-w-[32ch]"
            />
            <Link
              href="/about"
              className="editorial-link group mt-6 text-[13.5px] font-medium text-ink transition-colors hover:text-coral"
            >
              <span>{siteConfig.homeAbout.ctaLabel}</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.6}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>

          {/* Right Torn-Edge Desk Photo bleeding gracefully toward viewport edge */}
          <div className="lg:col-span-4 relative">
            <div className="relative w-full lg:w-[calc(100%+max(2rem,((100vw-1240px)/2)+3rem))]">
              {/* Static outer torn mask prevents flicker when GSAP clears inner clipPath */}
              <div className="about-tear-clip overflow-hidden bg-navy-alt">
                <ImageReveal
                  direction="right"
                  scale={1.08}
                  className="relative aspect-[16/9.2] w-full bg-navy-alt"
                >
                  <Image
                    src={siteConfig.homeAbout.image}
                    alt={siteConfig.homeAbout.imageAlt}
                    fill
                    draggable={false}
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-[50%_72%] editorial-photo"
                  />
                </ImageReveal>
              </div>

              {/* Hand-drawn coral scribble beside bottom-left torn edge */}
              <AboutScribble className="pointer-events-none hidden sm:block absolute -left-8 -bottom-3 w-16 h-20 z-10 opacity-90" />
            </div>
          </div>
        </div>
      </div>
      <TornPaperEdge fill="var(--bg-ivory)" variant={2} />
    </section>
  );
}
