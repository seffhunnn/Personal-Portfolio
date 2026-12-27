"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { ParagraphReveal } from "@/components/motion/ParagraphReveal";
import { BlurTextCycle } from "@/components/motion/BlurTextCycle";
import { TornPaperEdge } from "@/components/ui/TornPaperEdge";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const HERO_EYEBROW_PHRASES = ["SOFTWARE DEVELOPER", "OPEN SOURCE ECOSYSTEM"];

const CARD_LAYOUT = [
  {
    // Outer Left
    left: "13%",
    top: "52%",
    rotation: "-2.5deg",
    zClass: "z-10",
    sizeClass: "w-[116px] sm:w-[160px] md:w-[182px] lg:w-[176px] xl:w-[200px]",
    from: { x: 220, y: -8, rotation: 4.5, scale: 0.86, opacity: 0 },
  },
  {
    // Inner Left
    left: "31.5%",
    top: "57%",
    rotation: "-3.5deg",
    zClass: "z-20",
    sizeClass: "w-[123px] sm:w-[168px] md:w-[192px] lg:w-[185px] xl:w-[210px]",
    from: { x: 125, y: -8, rotation: 3.5, scale: 0.92, opacity: 0 },
  },
  {
    // Center Hero (always opaque, settles first!)
    left: "50%",
    top: "44%",
    rotation: "2.5deg",
    zClass: "z-30",
    sizeClass: "w-[138px] sm:w-[190px] md:w-[216px] lg:w-[208px] xl:w-[236px]",
    from: { x: 0, y: -12, rotation: -1.5, scale: 1.03, opacity: 1 },
  },
  {
    // Inner Right
    left: "68.5%",
    top: "53%",
    rotation: "2deg",
    zClass: "z-20",
    sizeClass: "w-[123px] sm:w-[168px] md:w-[192px] lg:w-[185px] xl:w-[210px]",
    from: { x: -125, y: -8, rotation: -3.5, scale: 0.92, opacity: 0 },
  },
  {
    // Outer Right
    left: "87%",
    top: "58%",
    rotation: "-1.5deg",
    zClass: "z-10",
    sizeClass: "w-[116px] sm:w-[160px] md:w-[182px] lg:w-[176px] xl:w-[200px]",
    from: { x: -220, y: -8, rotation: -4.5, scale: 0.86, opacity: 0 },
  },
] as const;

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Subtle entrance for eyebrow, CTAs, and motto
      gsap.fromTo(
        el.querySelectorAll("[data-hero-fade]"),
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          delay: 0.08,
          ease: EDITORIAL_EASE,
          clearProps: "transform",
        }
      );

      // Fanned photo stack sequence:
      // 1) Center card is immediately solid & visible first
      // 2) After a brief beat, inner pair slides out left & right
      // 3) Outer pair fans out further left & right
      const cards = el.querySelectorAll<HTMLElement>("[data-fan-inner]");
      if (cards.length === 5) {
        const tl = gsap.timeline();

        // Center card stays 100% opaque (never transparent) and settles gently
        tl.fromTo(
          cards[2],
          CARD_LAYOUT[2].from,
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.48,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        // Inner left & right slide out smoothly from behind the solid center card
        tl.fromTo(
          [cards[1], cards[3]],
          {
            x: (i) => (i === 0 ? CARD_LAYOUT[1].from.x : CARD_LAYOUT[3].from.x),
            y: -8,
            rotation: (i) =>
              i === 0
                ? CARD_LAYOUT[1].from.rotation
                : CARD_LAYOUT[3].from.rotation,
            scale: 0.92,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 0.95,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.1"
        );

        // Outer left & right fan out further left & right
        tl.fromTo(
          [cards[0], cards[4]],
          {
            x: (i) => (i === 0 ? CARD_LAYOUT[0].from.x : CARD_LAYOUT[4].from.x),
            y: -8,
            rotation: (i) =>
              i === 0
                ? CARD_LAYOUT[0].from.rotation
                : CARD_LAYOUT[4].from.rotation,
            scale: 0.86,
            opacity: 0,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            ease: "power3.out",
            clearProps: "transform",
          },
          "-=0.74"
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || prefersReducedMotion()) return;

    const { gsap } = getGsap();
    const ctx = gsap.context(() => {
      // Very gentle scroll-linked lift for the deck wrapper
      const fanWrapper = el.querySelector<HTMLElement>("[data-fan-wrapper]");
      if (fanWrapper) {
        gsap.to(fanWrapper, {
          y: -16,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      data-section-index="01"
      className="hero-navy-band relative w-full"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12 pt-12 pb-12 md:pt-16 md:pb-16 lg:pt-20 lg:pb-20">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-6 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col items-start">
          {/* Coral dash + eyebrow */}
          <div
            data-hero-fade
            className="mb-6 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em]"
            style={{ color: "var(--hero-ink-soft)" }}
          >
            <span
              aria-hidden="true"
              className="inline-block h-[1.5px] w-8"
              style={{ backgroundColor: "var(--hero-rust)" }}
            />
            <BlurTextCycle phrases={HERO_EYEBROW_PHRASES} holdSeconds={1.9} />
          </div>

          {/* Display Title — Space Grotesk sculptural signature lockup */}
          <div className="hero-name-group mb-8">
            <HeadingReveal
              as="h1"
              text={siteConfig.hero.titleLine1}
              immediate
              scrubColor={false}
              className="hero-heading-warm font-hero-name text-[clamp(3.6rem,7.2vw,5.85rem)] font-bold leading-[0.88] tracking-[-0.04em]"
            />
            <div className="mt-1 flex items-center gap-3.5 pl-[0.04em]">
              <span
                aria-hidden="true"
                className="hidden sm:inline-block h-[4px] w-10 shrink-0"
              />
              <HeadingReveal
                as="h1"
                text={siteConfig.hero.titleLine2}
                accentWord={siteConfig.hero.titleLine2}
                accentClassName="hero-name-outline"
                immediate
                delay={0.14}
                scrubColor={false}
                trailingDot
                className="hero-heading-warm font-hero-name text-[clamp(3.6rem,7.2vw,5.85rem)] font-semibold leading-[0.94] tracking-[-0.025em]"
              />
            </div>
          </div>

              {/* Editorial Intro Copy */}
              <ParagraphReveal
                text={siteConfig.hero.description}
                immediate
                delay={0.28}
                className="hero-body-warm mb-9 max-w-[36ch] font-editorial text-[18px] sm:text-[19px] leading-[1.48] font-normal"
              />

              {/* Actions */}
              <div data-hero-fade className="flex flex-wrap items-center gap-7">
                <Link
                  href={siteConfig.hero.primaryCta.href}
                  className="hero-btn-warm group inline-flex items-center gap-2.5 px-6 py-3 text-[13px] font-medium"
                >
                  <span>{siteConfig.hero.primaryCta.label}</span>
                  <ArrowUpRight
                    size={14}
                    strokeWidth={1.8}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <Link
                  href={siteConfig.hero.secondaryCta.href}
                  className="editorial-link hero-link-warm text-[13.5px] font-medium"
                >
                  {siteConfig.hero.secondaryCta.label}
                </Link>
              </div>
            </div>

            {/* Right Fanned 5-Photo Pop & Slide Spread */}
            <div className="lg:col-span-7 flex flex-col items-center">
              <div
                data-fan-wrapper
                className="relative w-full max-w-[740px] h-[238px] sm:h-[302px] md:h-[336px] lg:h-[354px] xl:h-[388px] will-change-transform"
              >
                {siteConfig.hero.fanPhotos.map((photo, idx) => {
                  const slot = CARD_LAYOUT[idx];
                  const isCenter = idx === 2;
                  return (
                    <div
                      key={photo.src}
                      className={`fan-card absolute ${slot.zClass} ${slot.sizeClass}`}
                      style={
                        {
                          left: slot.left,
                          top: slot.top,
                          "--fan-rot": slot.rotation,
                        } as React.CSSProperties
                      }
                    >
                      <div
                        data-fan-inner
                        data-fan-slot={idx}
                        className={`fan-print relative aspect-[4/4.55] w-full overflow-hidden rounded-[10px] bg-paper will-change-transform ${isCenter ? "fan-print-center" : ""
                          }`}
                      >
                        <Image
                          src={photo.src}
                          alt={photo.alt}
                          fill
                          priority={idx >= 1 && idx <= 3}
                          draggable={false}
                          sizes="(max-width: 639px) 138px, (max-width: 767px) 190px, (max-width: 1023px) 216px, (max-width: 1279px) 208px, 236px"
                          style={{ objectPosition: photo.objectPosition }}
                          className={`object-cover ${isCenter ? "hero-photo-center" : "hero-photo-support"
                            }`}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>
          </div>
        </div>
        <TornPaperEdge
          fill="var(--bg-ivory)"
          lipColor="var(--slate-navy)"
          variant={0}
          immediate
        />
    </section>
  );
}
