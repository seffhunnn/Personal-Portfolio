import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { RevealBlock, SectionRule } from "@/components/motion/RevealBlock";
import { ContactForm } from "@/components/ui/ContactForm";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/EditorialMarks";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Mohd Saif Ansari for software engineering internships, collaborations, or open-source work.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pt-14 pb-20 md:pt-20 md:pb-24">
      <div className="pb-14 max-w-3xl">
        <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
          <span aria-hidden="true" className="inline-block h-[1.5px] w-7 bg-terracotta" />
          <span>CONTACT / INQUIRIES</span>
        </div>
        <HeadingReveal
          as="h1"
          text="Let's build something together."
          accentWord="together."
          accentClassName="italic font-normal text-terracotta"
          immediate
          scrubColor={false}
          className="font-display text-[clamp(2.8rem,5.5vw,4.5rem)] font-medium leading-[1.02] tracking-[-0.03em] text-ink"
        />
        <ParagraphReveal
          text="Have an idea, an internship opportunity, or just want to say hi? Drop a note below or reach me directly by email."
          immediate
          delay={0.2}
          className="mt-6 max-w-[48ch] font-editorial text-[19.5px] leading-[1.55] text-ink/88"
        />
      </div>

      <SectionRule className="mb-14" />

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-14 items-start">
        {/* Direct Contact Column */}
        <RevealBlock className="lg:col-span-4">
          <div
            data-surface="navy"
            className="space-y-10 rounded-[14px] border border-slate-navy bg-navy p-7 sm:p-8 text-warm-white"
          >
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-coral mb-3">
              Direct Email
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex items-center gap-2 font-editorial text-[22px] text-ink hover:text-coral transition-colors break-all"
            >
              <span>{siteConfig.email}</span>
              <ArrowUpRight
                size={16}
                strokeWidth={1.6}
                className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          <div className="border-t border-slate-navy pt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-coral mb-4">
              Elsewhere
            </p>
            <div className="flex flex-col gap-3.5 text-[14.5px]">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-between border-b border-slate-navy pb-3 text-ink hover:text-coral transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <GitHubIcon className="h-[16px] w-[16px]" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center justify-between border-b border-slate-navy pb-3 text-ink hover:text-coral transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <LinkedInIcon className="h-[16px] w-[16px]" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="group inline-flex items-center justify-between pb-1 text-ink hover:text-coral transition-colors"
              >
                <span className="inline-flex items-center gap-3">
                  <Mail size={16} strokeWidth={1.6} />
                  <span>Email</span>
                </span>
                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
            </div>
          </div>

          <div className="border-t border-slate-navy pt-8">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-coral mb-2">
              Availability
            </p>
            <p className="text-[14px] leading-[1.6] text-ink-secondary">
              {siteConfig.availability}
            </p>
          </div>
          </div>
        </RevealBlock>

        {/* Contact Form Column */}
        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
