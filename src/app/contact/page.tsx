import type { Metadata } from "next";
import { ArrowUpRight, Mail } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { RevealBlock, SectionRule } from "@/components/motion/RevealBlock";
import { ContactForm } from "@/components/ui/ContactForm";
import { CopyEmailRow } from "@/components/ui/CopyEmailButton";
import { DiscordIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/EditorialMarks";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata(
  "Contact",
  "Get in touch with Mohd Saif Ansari for software engineering internships, collaborations, or open-source work."
);

export default function ContactPage() {
  return (
    <div className="w-full overflow-x-clip">
      <section data-surface="navy" className="hero-navy-band relative w-full">
        <div className="mx-auto max-w-[1240px] px-6 pt-12 pb-14 sm:px-10 md:pt-16 md:pb-18 lg:px-12 lg:pt-20 lg:pb-20">
          <div data-contact-hero="true" className="max-w-3xl">
            <div className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-ink-secondary">
              <span
                aria-hidden="true"
                className="inline-block h-[1.5px] w-8 bg-coral"
              />
              <span>CONTACT / INQUIRIES</span>
            </div>
            <HeadingReveal
              as="h1"
              text="Let's connect for something meaningful together"
              accentWord="together."
              accentClassName="italic font-normal text-coral"
              immediate
              scrubColor={false}
              className="font-display text-[clamp(2.8rem,5.6vw,4.6rem)] font-bold leading-[1.04] tracking-[-0.04em] text-warm-white"
            />
            <ParagraphReveal
              text="Open to new opportunities, conversation and connection. Feel free to leave a message or contact directly."
              immediate
              delay={0.08}
              className="mt-6 max-w-[48ch] text-[18px] leading-[1.56] text-ink-secondary sm:text-[19.5px]"
            />
          </div>
        </div>
        <TornPaperEdge fill="var(--bg-ivory)" variant={0} immediate />
      </section>

      <section className="w-full bg-ivory pt-10 pb-16 md:pt-14 md:pb-20">
        <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
          <div data-ssr-band="true">
            <SectionRule className="mb-10 md:mb-14" />

            <div className="grid grid-cols-1 items-start gap-10 md:gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Direct Contact Column */}
            <RevealBlock className="lg:col-span-4">
              <div
                data-surface="navy"
                className="space-y-6 rounded-[14px] border border-slate-navy bg-navy p-6 text-warm-white sm:p-8"
              >
                <div>
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-coral mb-3">
                    Direct Email
                  </p>
                  <CopyEmailRow email={siteConfig.email} />
                </div>

                <div className="border-t border-slate-navy pt-6">
                  <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-coral mb-4">
                    Elsewhere
                  </p>
                  <div className="flex flex-col text-[14.5px]">
                    <a
                      href={siteConfig.github}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-h-10 items-center justify-between gap-3 border-b border-slate-navy py-2 text-ink transition-colors hover:text-coral"
                    >
                      <span className="inline-flex items-center gap-3">
                        <GitHubIcon className="h-4 w-4 shrink-0" />
                        <span>GitHub</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-h-10 items-center justify-between gap-3 border-b border-slate-navy py-2 text-ink transition-colors hover:text-coral"
                    >
                      <span className="inline-flex items-center gap-3">
                        <LinkedInIcon className="h-4 w-4 shrink-0" />
                        <span>LinkedIn</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href={siteConfig.discord}
                      target="_blank"
                      rel="noreferrer"
                      className="group flex min-h-10 items-center justify-between gap-3 border-b border-slate-navy py-2 text-ink transition-colors hover:text-coral"
                    >
                      <span className="inline-flex items-center gap-3">
                        <DiscordIcon className="h-4 w-4 shrink-0" />
                        <span>Discord</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>

                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="group flex min-h-10 items-center justify-between gap-3 py-2 text-ink transition-colors hover:text-coral"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Mail size={16} strokeWidth={1.6} className="shrink-0" />
                        <span>Email</span>
                      </span>
                      <ArrowUpRight
                        size={16}
                        strokeWidth={1.5}
                        className="shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </RevealBlock>

            {/* Contact Form Column */}
            <div className="min-w-0 lg:col-span-8">
              <ContactForm />
            </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
