import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { certifications } from "@/data/certifications";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { RevealBlock } from "@/components/motion/RevealBlock";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Recognition",
  "Recognition, certifications, and learning milestones earned by Mohd Saif Ansari."
);

export default function CertificationsPage() {
  return (
    <div className="w-full overflow-x-clip">
      {/* Deep Navy Hero Band matching Home, About, Experience & Selected Work */}
      <section data-surface="navy" className="hero-navy-band relative w-full">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pt-12 pb-14 md:pt-16 md:pb-18 lg:pt-20 lg:pb-20">
          <div className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-8 bg-coral"
              />
              <span>CREDENTIALS / LEARNING</span>
            </div>

            <HeadingReveal
              as="h1"
              text="Recognition"
              immediate
              scrubColor={false}
              trailingDot
              className="font-display text-[clamp(2.8rem,5.6vw,4.6rem)] font-bold leading-[0.96] tracking-[-0.04em] text-warm-white"
            />

            <ParagraphReveal
              text="A collection of learning experiences, certifications, and milestones that have shaped my knowledge, strengthened my skills, and contributed to my growth over time."
              immediate
              delay={0.2}
              className="mt-6 max-w-[50ch] text-[18px] sm:text-[19.5px] leading-[1.56] text-ink-secondary"
            />
          </div>
        </div>

        <TornPaperEdge fill="var(--bg-ivory)" variant={0} immediate />
      </section>

      {/* Main Editorial Content (Warm Cream) */}
      <section className="w-full bg-ivory pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          {/* Editorial List of Certificates */}
          <div data-ssr-band="true">
            <RevealBlock staggerChildren className="divide-y divide-rule/75">
            {certifications.map((cert, idx) => (
              <article
                key={cert.id}
                id={cert.id}
                data-stagger-item
                className="group scroll-mt-24 grid grid-cols-1 gap-4 py-8 first:pt-2 md:py-10 lg:grid-cols-12 lg:gap-10 items-start"
              >
                {/* Left Metadata & Institution */}
                <div className="lg:col-span-4 min-w-0 space-y-2 lg:pt-1">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium tabular-index">
                    <span className="tracking-[0.06em] text-coral">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span aria-hidden="true" className="h-px w-3 bg-rule-strong" />
                    <span className="text-ink-muted">{cert.period}</span>
                  </div>

                  <p className="text-[17px] sm:text-[18px] font-semibold leading-[1.28] tracking-[-0.02em] text-ink">
                    {cert.issuer}
                  </p>

                  {cert.credentialId ? (
                    <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-ink-muted/85">
                      {cert.credentialId}
                    </p>
                  ) : null}
                </div>

                {/* Right Certificate Details & Action */}
                <div className="lg:col-span-8 min-w-0">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                    <h2 className="text-[clamp(1.45rem,2.2vw,1.9rem)] font-semibold leading-[1.18] tracking-[-0.025em] text-ink transition-colors duration-300 group-hover:text-coral">
                      {cert.title}
                    </h2>

                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="editorial-link group/link shrink-0 self-start sm:self-auto text-[13px] font-medium text-ink transition-colors duration-300 hover:text-coral whitespace-nowrap"
                    >
                      <span>View Certificate</span>
                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.6}
                        className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </div>

                  <p className="mt-3 text-[15px] leading-[1.6] text-ink/85 max-w-[58ch]">
                    {cert.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full border border-rule/85 bg-paper px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] text-ink/75 transition-colors duration-200 hover:border-rule-strong hover:text-ink"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
            </RevealBlock>
          </div>
        </div>
      </section>
    </div>
  );
}
