"use client";

import { useEffect, useRef, ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  getGsap,
  markClientNavigated,
  prefersReducedMotion,
} from "@/lib/gsap";

const ROUTE_LABELS: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/experience": "Experience",
  "/projects": "My Work",
  "/certifications": "Recognition",
  "/contact": "Contact",
};

function getRouteLabel(path: string): string {
  const clean = path.split("#")[0].split("?")[0] || "/";
  return ROUTE_LABELS[clean] ?? "Mohd Saif Ansari";
}

function isFileAsset(pathname: string): boolean {
  return /\.(pdf|png|jpe?g|webp|svg|gif|zip|json|xml|txt)$/i.test(pathname);
}

/**
 * Exact cubic-bezier(0.76, 0, 0.24, 1) easing solver (no extra GSAP plugins needed).
 */
function cubicBezier76(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;

  const p1x = 0.76;
  const p2x = 0.24;

  const sampleX = (u: number) =>
    3 * (1 - u) * (1 - u) * u * p1x + 3 * (1 - u) * u * u * p2x + u * u * u;
  const sampleDX = (u: number) =>
    3 * (1 - u) * (1 - u) * p1x +
    6 * (1 - u) * u * (p2x - p1x) +
    3 * u * u * (1 - p2x);
  const sampleY = (u: number) => 3 * (1 - u) * u * u + u * u * u;

  let u = t;
  for (let i = 0; i < 6; i++) {
    const err = sampleX(u) - t;
    const dx = sampleDX(u);
    if (Math.abs(err) < 1e-5 || Math.abs(dx) < 1e-6) break;
    u -= err / dx;
  }
  return sampleY(Math.min(1, Math.max(0, u)));
}

type TransitionPhase = "idle" | "covering" | "waiting" | "revealing";

/**
 * Persistent App Router transition provider.
 * State machine: idle -> covering -> waiting (route swap while fully opaque) -> revealing -> idle.
 * Uses capture-phase click interception so Next.js <Link> never starts navigating
 * before the exit wipe finishes.
 */
export function PageTransitionProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const overlayRef = useRef<HTMLDivElement>(null);
  const coralRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const mainRef = useRef<HTMLElement>(null);

  const phaseRef = useRef<TransitionPhase>("idle");
  const activeTlRef = useRef<gsap.core.Timeline | null>(null);
  const safetyTimerRef = useRef<number | undefined>(undefined);
  const revealRafRef = useRef<number | undefined>(undefined);
  const revealRaf2Ref = useRef<number | undefined>(undefined);
  const prevPathnameRef = useRef(pathname);
  const pendingHashRef = useRef<string>("");

  const clearTimers = () => {
    if (safetyTimerRef.current) {
      window.clearTimeout(safetyTimerRef.current);
      safetyTimerRef.current = undefined;
    }
    if (revealRafRef.current) {
      window.cancelAnimationFrame(revealRafRef.current);
      revealRafRef.current = undefined;
    }
    if (revealRaf2Ref.current) {
      window.cancelAnimationFrame(revealRaf2Ref.current);
      revealRaf2Ref.current = undefined;
    }
  };

  const resetOverlay = () => {
    const overlay = overlayRef.current;
    const coral = coralRef.current;
    const label = labelRef.current;
    const main = mainRef.current;

    const { gsap } = getGsap();
    activeTlRef.current?.kill();
    activeTlRef.current = null;
    clearTimers();

    if (overlay && coral) {
      gsap.set([overlay, coral], {
        yPercent: 100,
        force3D: true,
        visibility: "hidden",
      });
    }
    if (label) {
      gsap.set(label, { opacity: 0, y: 10 });
    }
    if (main) {
      gsap.set(main, { clearProps: "transform,opacity" });
    }

    phaseRef.current = "idle";
    pendingHashRef.current = "";
  };

  const startReveal = () => {
    if (phaseRef.current === "revealing" || phaseRef.current === "idle") return;

    const overlay = overlayRef.current;
    const coral = coralRef.current;
    const label = labelRef.current;
    const main = mainRef.current;

    clearTimers();

    if (!overlay || !coral || !label) {
      resetOverlay();
      return;
    }

    phaseRef.current = "revealing";
    const { gsap, ScrollTrigger } = getGsap();

    // Reset scroll position strictly while screen is completely covered
    const hash = pendingHashRef.current;
    if (hash) {
      const targetEl = document.getElementById(hash.slice(1));
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: "auto" });
      } else {
        window.scrollTo({ top: 0, behavior: "auto" });
      }
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    ScrollTrigger.refresh();

    // Reveal incoming page smoothly behind the retracting curtain without
    // subpixel-shifting or alpha-blending <main> across section boundaries
    if (main) {
      gsap.set(main, { clearProps: "transform,opacity" });
    }

    activeTlRef.current?.kill();
    const tl = gsap.timeline({
      onComplete: () => {
        resetOverlay();
      },
    });
    activeTlRef.current = tl;

    tl.to(label, {
      opacity: 0,
      y: -10,
      duration: 0.14,
      ease: "power2.in",
    })
      .to(
        overlay,
        {
          yPercent: -100,
          duration: 0.42,
          ease: cubicBezier76,
          force3D: true,
        },
        "-=0.06"
      )
      .to(
        coral,
        {
          yPercent: -100,
          duration: 0.42,
          ease: cubicBezier76,
          force3D: true,
        },
        "-=0.38"
      );
  };

  // Ensure initial hidden state is set by GSAP (no inline CSS transform conflict)
  useEffect(() => {
    const overlay = overlayRef.current;
    const coral = coralRef.current;
    const label = labelRef.current;
    if (!overlay || !coral || !label) return;

    const { gsap } = getGsap();
    gsap.set([overlay, coral], {
      yPercent: 100,
      force3D: true,
      visibility: "hidden",
    });
    gsap.set(label, { opacity: 0, y: 10 });

    return () => {
      activeTlRef.current?.kill();
      clearTimers();
    };
  }, []);

  // Coordinate reveal strictly after the new route mounts
  useEffect(() => {
    const prev = prevPathnameRef.current;
    prevPathnameRef.current = pathname;

    if (phaseRef.current === "waiting") {
      // Wait 2 animation frames so React paints the destination DOM before retracting
      revealRafRef.current = window.requestAnimationFrame(() => {
        revealRaf2Ref.current = window.requestAnimationFrame(() => {
          startReveal();
        });
      });
      return;
    }

    // Browser back / forward navigation: refresh ScrollTrigger cleanly without fading <main>
    if (prev !== pathname && phaseRef.current === "idle") {
      if (!prefersReducedMotion()) {
        const { ScrollTrigger } = getGsap();
        window.requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Capture-phase click interception: fires BEFORE Next.js <Link> triggers navigation
  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const anchor = target?.closest<HTMLAnchorElement>("a[href]");
      if (!anchor) return;

      if (anchor.target && anchor.target !== "" && anchor.target !== "_self") {
        return;
      }
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref) return;
      if (
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:") ||
        rawHref.startsWith("#")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(anchor.href, window.location.origin);
      } catch {
        return;
      }

      if (url.origin !== window.location.origin) return;
      if (isFileAsset(url.pathname)) return;

      const sameRoute =
        url.pathname === window.location.pathname &&
        url.search === window.location.search;
      if (sameRoute) return;

      if (prefersReducedMotion()) return;

      // Prevent duplicate/stacked transitions during active wipe
      if (phaseRef.current !== "idle") {
        event.preventDefault();
        event.stopPropagation();
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      const overlay = overlayRef.current;
      const coral = coralRef.current;
      const label = labelRef.current;
      const nextHref = `${url.pathname}${url.search}${url.hash}`;

      if (!overlay || !coral || !label) {
        router.push(nextHref);
        return;
      }

      phaseRef.current = "covering";
      markClientNavigated();
      pendingHashRef.current = url.hash;
      label.textContent = getRouteLabel(url.pathname);

      // Prefetch destination immediately so it's ready right as the wipe completes
      try {
        router.prefetch(nextHref);
      } catch {
        // Non-fatal
      }

      const { gsap } = getGsap();
      activeTlRef.current?.kill();
      clearTimers();

      gsap.set([overlay, coral], {
        visibility: "visible",
        yPercent: 100,
        force3D: true,
      });
      gsap.set(label, { opacity: 0, y: 12 });

      const coverTl = gsap.timeline({
        onComplete: () => {
          phaseRef.current = "waiting";

          // Reset scroll strictly while opaque curtain covers the viewport so incoming
          // ScrollTrigger layouts measure from scrollY = 0 on first mount.
          if (!pendingHashRef.current) {
            window.scrollTo({ top: 0, behavior: "auto" });
          }

          router.push(nextHref, { scroll: false });

          // Safety net: retract smoothly if route load stalls or fails (allow cold first-visit compile/load)
          safetyTimerRef.current = window.setTimeout(() => {
            if (phaseRef.current === "waiting") {
              startReveal();
            }
          }, 5000);
        },
      });
      activeTlRef.current = coverTl;

      // Keep <main> rock-solid beneath the coral + navy curtain wipe (no opacity bleed or GPU SVG seam)
      coverTl
        .to(
          coral,
          {
            yPercent: 0,
            duration: 0.38,
            ease: cubicBezier76,
            force3D: true,
          },
          0
        )
        .to(
          overlay,
          {
            yPercent: 0,
            duration: 0.4,
            ease: cubicBezier76,
            force3D: true,
          },
          0.04
        )
        .to(
          label,
          {
            opacity: 1,
            y: 0,
            duration: 0.18,
            ease: "power2.out",
          },
          0.22
        );
    };

    document.addEventListener("click", handleClick, { capture: true });
    return () => {
      document.removeEventListener("click", handleClick, { capture: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router]);

  return (
    <>
      <main ref={mainRef} className="flex-1 pt-[68px] md:pt-[72px]">
        {children}
      </main>

      {/* Persistent full-screen curtain wipe (positioned purely by GSAP, zero inline transforms) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9990] overflow-hidden"
      >
        <div
          ref={coralRef}
          className="absolute inset-0 invisible"
          style={{ backgroundColor: "var(--coral)" }}
        />

        <div
          ref={overlayRef}
          className="absolute inset-0 invisible flex items-center justify-center"
          style={{ backgroundColor: "var(--bg-navy-band)" }}
        >
          <span
            ref={labelRef}
            className="text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-[-0.03em] text-warm-white opacity-0 select-none"
          />
        </div>
      </div>
    </>
  );
}
