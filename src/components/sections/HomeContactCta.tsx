import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { RevealBlock } from "@/components/motion/RevealBlock";
import {
  DiscordIcon,
  GitHubIcon,
  LinkedInIcon,
  SectionIndex,
} from "@/components/ui/EditorialMarks";

export function HomeContactCta() {
  return (
    <section
      data-section-index="06"
      className="relative w-full overflow-hidden bg-ivory pt-10 md:pt-14"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 relative z-10">

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8 items-start pb-12 md:pb-16">
          {/* Left Big Editorial CTA Heading */}
          <div className="lg:col-span-7 flex flex-col gap-3 sm:flex-row sm:items-start sm:gap-6">
            <div className="pt-2 sm:pt-3">
              <SectionIndex index="06" accent />
            </div>
            <div>
              <HeadingReveal
                text={siteConfig.homeContact.headingLine1}
                scrubColor={false}
                className="font-display text-[clamp(2.55rem,5vw,4.1rem)] font-medium leading-[1.01] tracking-[-0.03em] text-ink"
              />
              <HeadingReveal
                text={`${siteConfig.homeContact.headingLine2} ${siteConfig.homeContact.headingAccent}`}
                accentWord={siteConfig.homeContact.headingAccent}
                accentClassName="italic font-normal text-terracotta"
                scrubColor={false}
                className="font-display text-[clamp(2.55rem,5vw,4.1rem)] font-medium leading-[1.04] tracking-[-0.03em] text-ink"
              />
            </div>
          </div>

          {/* Right Description + Button + Socials + Terracotta Stamp */}
          <RevealBlock
            y={18}
            className="lg:col-span-5 relative flex flex-col items-start lg:pt-3"
          >
            <p className="max-w-[30ch] text-[14px] leading-[1.55] text-ink-secondary">
              {siteConfig.homeContact.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-6">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2.5 bg-ink px-5 py-2.5 text-[13px] font-medium text-ivory transition-colors duration-300 hover:bg-terracotta"
              >
                <span>{siteConfig.homeContact.ctaLabel}</span>
                <ArrowUpRight
                  size={14}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <div className="flex items-center gap-3.5 text-ink">
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="transition-colors hover:text-terracotta"
                >
                  <GitHubIcon className="h-[17px] w-[17px]" />
                </a>
                <span aria-hidden="true" className="h-3.5 w-px bg-rule-strong" />
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="transition-colors hover:text-terracotta"
                >
                  <LinkedInIcon className="h-[16px] w-[16px]" />
                </a>
                <span aria-hidden="true" className="h-3.5 w-px bg-rule-strong" />
                <a
                  href={siteConfig.discord}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Discord"
                  className="transition-colors hover:text-terracotta"
                >
                  <DiscordIcon className="h-[17px] w-[17px]" />
                </a>
                <span aria-hidden="true" className="h-3.5 w-px bg-rule-strong" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Email"
                  className="transition-colors hover:text-terracotta"
                >
                  <Mail size={17} strokeWidth={1.6} />
                </a>
              </div>
            </div>

            {/* Subtle flat coral seal dot */}
            <span
              aria-hidden="true"
              className="hidden xl:block absolute -right-4 top-10 h-8 w-8 rounded-full opacity-90"
              style={{
                backgroundColor: "var(--seal-bg)",
              }}
            />
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
