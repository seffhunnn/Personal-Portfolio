"use client";

import { useEffect, useRef } from "react";
import {
  EDITORIAL_EASE,
  getGsap,
  isClientNavigated,
  prefersReducedMotion,
  shouldSkipInitialScrollSetup,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const TEAR_VARIANTS = [
  {
    coral:
      "M0,44 L38,40 L62,43 L96,33 L134,37 L166,29 L204,35 L238,24 L272,27 L314,19 L348,25 L386,18 L428,26 L462,21 L504,28 L544,22 L582,31 L624,25 L666,34 L708,29 L742,35 L784,26 L822,31 L860,21 L898,27 L938,18 L978,24 L1018,16 L1056,22 L1098,17 L1138,25 L1182,19 L1218,28 L1258,23 L1296,32 L1338,27 L1378,35 L1412,31 L1440,36 L1440,72 L0,72 Z",
    lip: "M0,47 L28,43 L54,46 L86,38 L118,41 L154,32 L188,37 L224,28 L258,31 L296,24 L334,29 L374,22 L412,28 L448,24 L486,31 L526,26 L566,34 L608,29 L648,37 L688,32 L726,38 L764,30 L802,35 L842,26 L882,31 L922,22 L962,28 L1004,21 L1044,26 L1086,20 L1126,28 L1168,23 L1206,31 L1246,27 L1284,35 L1324,31 L1362,38 L1398,34 L1440,39 L1440,72 L0,72 Z",
    main: "M0,51 L24,47 L46,50 L74,42 L106,45 L140,37 L172,41 L208,33 L244,36 L282,29 L318,34 L358,27 L398,32 L434,28 L472,35 L510,30 L548,38 L588,33 L628,41 L668,36 L706,42 L746,34 L786,39 L826,30 L864,35 L904,26 L944,32 L984,25 L1026,30 L1068,24 L1110,32 L1150,27 L1190,35 L1232,31 L1272,39 L1312,35 L1350,42 L1388,38 L1420,43 L1440,41 L1440,72 L0,72 Z",
  },
  {
    coral:
      "M0,32 L44,28 L82,34 L122,24 L168,30 L214,22 L258,29 L298,21 L344,31 L392,26 L438,34 L486,24 L532,30 L578,19 L622,27 L670,21 L716,32 L764,25 L810,33 L854,22 L902,29 L948,18 L992,26 L1042,20 L1088,30 L1134,24 L1182,32 L1228,26 L1274,35 L1322,29 L1368,37 L1408,31 L1440,35 L1440,72 L0,72 Z",
    lip: "M0,36 L36,32 L74,38 L114,29 L158,34 L204,26 L248,33 L292,26 L336,35 L384,30 L430,38 L478,29 L524,34 L570,24 L616,31 L662,26 L708,36 L756,29 L802,37 L848,27 L894,33 L940,23 L986,30 L1034,25 L1080,34 L1128,28 L1176,36 L1222,30 L1268,39 L1316,33 L1360,41 L1402,35 L1440,39 L1440,72 L0,72 Z",
    main: "M0,40 L32,36 L68,42 L106,33 L150,38 L194,30 L238,37 L284,30 L328,39 L376,34 L422,42 L468,33 L514,38 L560,28 L606,35 L654,30 L700,40 L748,33 L794,41 L840,31 L886,37 L932,27 L978,34 L1026,29 L1072,38 L1118,32 L1166,40 L1212,34 L1258,43 L1306,37 L1352,45 L1394,39 L1440,43 L1440,72 L0,72 Z",
  },
  {
    coral:
      "M0,38 L42,31 L86,36 L132,25 L178,33 L222,26 L268,35 L316,28 L364,20 L408,29 L456,22 L502,32 L548,24 L596,33 L644,27 L692,37 L740,29 L786,21 L834,29 L880,22 L928,31 L974,25 L1022,35 L1070,28 L1118,37 L1166,26 L1214,32 L1262,21 L1310,29 L1358,24 L1404,33 L1440,29 L1440,72 L0,72 Z",
    lip: "M0,42 L34,35 L78,40 L124,30 L170,37 L214,30 L260,39 L308,32 L356,25 L402,33 L448,26 L494,36 L540,29 L588,37 L636,31 L684,41 L732,33 L778,26 L826,33 L872,27 L920,35 L966,29 L1014,39 L1062,32 L1110,41 L1158,30 L1206,36 L1254,26 L1302,33 L1350,28 L1396,37 L1440,33 L1440,72 L0,72 Z",
    main: "M0,46 L28,39 L70,44 L116,34 L162,41 L206,34 L252,43 L300,36 L348,29 L394,37 L440,30 L486,40 L532,33 L580,41 L628,35 L676,45 L724,37 L770,30 L818,37 L864,31 L912,39 L958,33 L1006,43 L1054,36 L1102,45 L1150,34 L1198,40 L1246,30 L1294,37 L1342,32 L1388,41 L1440,37 L1440,72 L0,72 Z",
  },
] as const;

interface TornPaperEdgeProps {
  /** CSS colour token matching the section BELOW the tear */
  fill?: string;
  /** Subtle deckle lip colour between the two sections */
  lipColor?: string;
  /** Variant index (0, 1, or 2) so consecutive tears look organic, not repeated */
  variant?: 0 | 1 | 2;
  /** Mirror horizontally for extra variety */
  flipX?: boolean;
  /** Animate immediately on load (hero) or on ScrollTrigger (lower bands) */
  immediate?: boolean;
}

/**
 * Handcrafted full-width torn-paper SVG transition bound to live CSS tokens
 * so it seamlessly adapts to both Light and Dark modes at 60 FPS.
 */
function setupTearEdge(el: HTMLElement, immediate: boolean) {
  const { gsap } = getGsap();
  const ctx = gsap.context(() => {
    const accentLayers = el.querySelectorAll<SVGPathElement>(
      "[data-tear-accent]"
    );
    if (!accentLayers.length) return;

    const anim: gsap.TweenVars = {
      y: 0,
      duration: 0.85,
      stagger: 0.05,
      ease: EDITORIAL_EASE,
      clearProps: "transform",
    };

    if (immediate) {
      anim.delay = 0.16;
    } else {
      anim.scrollTrigger = {
        trigger: el,
        start: "top 98%",
        once: true,
      };
    }

    gsap.fromTo(accentLayers, { y: 4 }, anim);
  }, el);

  return () => ctx.revert();
}

export function TornPaperEdge({
  fill = "var(--bg-ivory)",
  lipColor = "var(--rule-hairline)",
  variant = 0,
  flipX = false,
  immediate = false,
}: TornPaperEdgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const paths = TEAR_VARIANTS[variant];

  useIsomorphicLayoutEffect(() => {
    if (!isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    return setupTearEdge(el, immediate);
  }, [immediate]);

  useEffect(() => {
    if (immediate || isClientNavigated()) return;
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (shouldSkipInitialScrollSetup(el)) return;

    return setupTearEdge(el, false);
  }, [immediate]);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative z-[2] w-full overflow-x-clip leading-[0] -mb-[4px] select-none pointer-events-none"
    >
      <svg
        viewBox="0 0 1440 68"
        preserveAspectRatio="none"
        className={`block h-[28px] sm:h-[40px] md:h-[52px] w-[calc(100%+2px)] -ml-px ${
          flipX ? "-scale-x-100" : ""
        }`}
      >
        {/* Subtle coral under-peek edge along the torn ridge */}
        <path
          data-tear-accent
          fill="var(--coral)"
          fillOpacity="0.22"
          d={paths.coral}
        />

        {/* Thin raw paper-fiber deckle lip for subtle physical depth */}
        <path
          data-tear-accent
          fill={lipColor}
          fillOpacity="0.65"
          d={paths.lip}
        />

        {/* Main foreground torn sheet — always 100% opaque to blend seamlessly with the section below */}
        <path fill={fill} d={paths.main} />
      </svg>

      {/* Solid CSS seam bridge spanning the -2px..+2px boundary so DPR/zoom subpixel rounding can never expose the upper section behind SVG */}
      <div
        className="-mt-[2px] h-[4px] w-full"
        style={{ backgroundColor: fill }}
      />
    </div>
  );
}
