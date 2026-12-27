"use client";

import { useEffect, useRef } from "react";
import { experiences } from "@/data/experience";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  shouldSkipInitialScrollSetup,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

export function ExperienceTimelineFull() {
  const ref = useRef<HTMLDivElement>(null);

  const setupTimeline = (el: HTMLElement) => {
    const { gsap } = getGsap();

    const ctx = gsap.context(() => {
      const progressLine = el.querySelector<HTMLElement>("[data-full-progress]");
      if (progressLine) {
        gsap.fromTo(
          progressLine,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            transformOrigin: "top center",
            scrollTrigger: {
              trigger: el,
              start: "top 82%",
              end: "bottom 72%",
              scrub: 0.55,
            },
          }
        );
      }

      const entries = el.querySelectorAll<HTMLElement>("[data-exp-entry]");
      entries.forEach((entry) => {
        if (shouldSkipInitialScrollSetup(entry)) return;

        const dot = entry.querySelector<HTMLElement>("[data-exp-dot]");
        const content = entry.querySelector<HTMLElement>("[data-exp-body]");

        if (dot) {
          gsap.fromTo(
            dot,
            { scale: 0 },
            {
              scale: 1,
              duration: 0.42,
              ease: EDITORIAL_EASE,
              scrollTrigger: {
                trigger: entry,
                start: "top 95%",
                once: true,
              },
            }
          );
        }

        if (content) {
          gsap.fromTo(
            content,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.72,
              ease: EDITORIAL_EASE,
              clearProps: "transform",
              scrollTrigger: {
                trigger: entry,
                start: "top 95%",
                once: true,
              },
            }
          );
        }
      });
    }, el);

    return () => ctx.revert();
  };

  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    return setupTimeline(el);
  }, []);

  useEffect(() => {
    if (isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    return setupTimeline(el);
  }, []);

  return (
    <div ref={ref} className="relative pl-7 sm:pl-10">
      {/* Subtle base divider track */}
      <span
        aria-hidden="true"
        className="absolute left-[3px] top-[13px] bottom-2 w-px bg-rule/80"
      />
      {/* Thin scroll-scrubbed navy progression line */}
      <span
        data-full-progress
        aria-hidden="true"
        className="absolute left-[3px] top-[13px] bottom-2 w-px bg-ink/50 origin-top will-change-transform"
      />

      <div className="flex flex-col">
        {experiences.map((item, idx) => (
          <article
            key={item.id}
            id={item.id}
            data-exp-entry
            data-ssr-band={idx === 0 ? "true" : undefined}
            className={`relative scroll-mt-24 ${
              idx < experiences.length - 1 ? "border-b border-rule/70 pb-8 mb-8" : ""
            }`}
          >
            {/* Small restrained coral marker dot */}
            <span
              data-exp-dot
              aria-hidden="true"
              className="absolute -left-7 sm:-left-10 top-[9px] h-[7px] w-[7px] rounded-full bg-coral/90 ring-[4px] ring-ivory will-change-transform"
            />

            <div
              data-exp-body
              className="grid grid-cols-1 gap-3 lg:grid-cols-12 lg:gap-8"
            >
              {/* Date & Location */}
              <div className="lg:col-span-4 space-y-1 lg:pt-[4px]">
                <p className="text-[12px] font-medium tracking-[0.01em] text-ink-muted tabular-index">
                  {item.period}
                </p>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.13em] text-ink-muted/80">
                  {item.location}
                </p>
              </div>

              {/* Organization, Role, Summary, Bullets & Subtle Neutral Pills */}
              <div className="lg:col-span-8">
                <h2 className="text-[21px] sm:text-[23px] font-semibold leading-[1.2] tracking-[-0.025em] text-ink">
                  {item.organization}
                </h2>
                <p className="mt-0.5 text-[13.5px] font-medium tracking-[0.01em] text-coral/90">
                  {item.role}
                </p>
                <p className="mt-2.5 text-[14.5px] leading-[1.58] text-ink/85 max-w-[58ch]">
                  {item.shortSummary}
                </p>

                <ul className="mt-3 space-y-1.5">
                  {item.details.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-[13.5px] sm:text-[14px] leading-[1.58] text-ink-secondary max-w-[58ch]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.7em] h-px w-2.5 shrink-0 bg-rule-strong"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-rule/85 bg-paper px-2.5 py-0.5 text-[11px] font-medium tracking-[0.01em] text-ink/80 transition-colors duration-200 hover:border-rule-strong hover:text-ink"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
