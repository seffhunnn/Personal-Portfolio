"use client";

import { useEffect, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

let registered = false;

export function getGsap() {
  if (typeof window !== "undefined" && !registered) {
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({
      ignoreMobileResize: true,
    });
    registered = true;
  }
  return { gsap, ScrollTrigger };
}

export const EDITORIAL_EASE = "power3.out";
export const EDITORIAL_SOFT_EASE = "power2.out";

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isClientNavigated(): boolean {
  if (typeof document === "undefined") return false;
  return document.documentElement.dataset.navigated === "true";
}

export function markClientNavigated(): void {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.navigated = "true";
}

/**
 * On initial document load (!isClientNavigated), elements handled via CSS initial-paint
 * animations or scrolled past above the viewport must not be reset to hidden by GSAP.
 */
export function shouldSkipInitialScrollSetup(el: HTMLElement): boolean {
  if (isClientNavigated()) return false;
  if (
    el.closest("[data-ssr-section='home-projects'] [data-ssr-header]") &&
    window.innerHeight >= 760
  ) {
    return true;
  }
  if (el.closest("[data-ssr-band]") && window.innerHeight >= 720) {
    return true;
  }
  const rect = el.getBoundingClientRect();
  return rect.bottom <= 0 || (window.scrollY > 40 && rect.top < window.innerHeight * 0.92);
}

interface HeadingSurfaceTokens {
  startInk: string;
  endInk: string;
  startAccent: string;
  endAccent: string;
}

const tokenCache: Partial<Record<"navy" | "ivory", HeadingSurfaceTokens>> = {};

/**
 * Cache resolved CSS variables per surface ("navy" | "ivory") so mounting
 * multiple HeadingReveal headings never triggers repeated getComputedStyle calls.
 */
export function readSurfaceHeadingTokens(el: HTMLElement): HeadingSurfaceTokens {
  const isNavy = Boolean(el.closest('[data-surface="navy"]'));
  const key = isNavy ? "navy" : "ivory";
  const cached = tokenCache[key];
  if (cached) return cached;

  const fallback: HeadingSurfaceTokens = isNavy
    ? {
        startInk: "#7082b0",
        endInk: "#f5f1e8",
        startAccent: "#f2a29b",
        endAccent: "#e85b50",
      }
    : {
        startInk: "#5a6a91",
        endInk: "#101a38",
        startAccent: "#f2a29b",
        endAccent: "#e85b50",
      };

  if (typeof window === "undefined") return fallback;

  const styles = getComputedStyle(el);
  const resolved: HeadingSurfaceTokens = {
    startInk: styles.getPropertyValue("--heading-start").trim() || fallback.startInk,
    endInk: styles.getPropertyValue("--ink-primary").trim() || fallback.endInk,
    startAccent:
      styles.getPropertyValue("--heading-accent-start").trim() || fallback.startAccent,
    endAccent:
      styles.getPropertyValue("--accent-terracotta").trim() || fallback.endAccent,
  };
  tokenCache[key] = resolved;
  return resolved;
}
