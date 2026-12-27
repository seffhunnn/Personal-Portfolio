import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { SectionRule } from "@/components/motion/RevealBlock";
import { ExperienceTimelineFull } from "@/components/sections/ExperienceTimelineFull";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Experience",
  "Professional experience, internships, QA engineering, and open-source contributions by Mohd Saif Ansari."
);

export default function ExperiencePage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Deep Navy Hero Band matching Home & About */}
      <section data-surface="navy" className="hero-navy-band relative w-full">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pt-12 pb-14 md:pt-16 md:pb-18 lg:pt-20 lg:pb-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-7 flex flex-col items-start">
              <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
                <span
                  aria-hidden="true"
                  className="inline-block h-[1.5px] w-8 bg-coral"
                />
                <span>TIMELINE / ROLES &amp; OPEN SOURCE</span>
              </div>

              <HeadingReveal
                as="h1"
                text="Experience"
                immediate
                scrubColor={false}
                trailingDot
                className="font-display text-[clamp(2.8rem,5.6vw,4.6rem)] font-bold leading-[0.96] tracking-[-0.04em] text-warm-white"
              />

              <ParagraphReveal
                text="Roles, Internships and Open Source where I learnt to write good software, read real code bases and care about the product."
                immediate
                delay={0.2}
                className="mt-6 max-w-[50ch] text-[18px] sm:text-[19.5px] leading-[1.56] text-ink-secondary"
              />
            </div>

            <div className="lg:col-span-5 flex justify-start lg:justify-end">
              <ImageReveal
                immediate
                delay={0.22}
                scale={1.04}
                className="relative aspect-[4/5] w-full max-w-[380px] sm:max-w-[400px] rounded-[6px] bg-navy-alt"
              >
                <Image
                  src="/images/saif-profile.jpg"
                  alt="Portrait of Mohd Saif Ansari"
                  fill
                  priority
                  draggable={false}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 400px, 400px"
                  className="object-cover object-[50%_20%] editorial-photo"
                />
              </ImageReveal>
            </div>
          </div>
        </div>

        <TornPaperEdge fill="var(--bg-ivory)" variant={0} immediate />
      </section>

      {/* Main Timeline Section (Warm Cream) */}
      <section className="w-full bg-ivory pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          <ExperienceTimelineFull />

          <SectionRule className="mt-10 mb-8" />

          <div className="flex items-center justify-start">
            <Link
              href="/contact"
              className="group inline-flex w-fit items-center gap-2 bg-ink px-6 py-3 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-coral hover:text-pure-white"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight
                size={14}
                strokeWidth={1.8}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
