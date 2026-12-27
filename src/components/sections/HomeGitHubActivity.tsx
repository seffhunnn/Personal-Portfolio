"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/data/site";
import { useIsomorphicLayoutEffect } from "@/lib/gsap";
import { HeadingReveal } from "@/components/motion/HeadingReveal";
import { RevealBlock, SectionRule } from "@/components/motion/RevealBlock";
import { SectionIndex } from "@/components/ui/EditorialMarks";
import type {
  ContributionDay,
  GitHubActivityPayload,
} from "@/app/api/github-activity/route";

type FetchState =
  | { status: "loading" }
  | { status: "ok"; data: GitHubActivityPayload }
  | { status: "unconfigured"; message: string }
  | { status: "error"; message: string };

const LEVEL_COLORS: Record<0 | 1 | 2 | 3 | 4, string> = {
  0: "var(--gh-level-0)",
  1: "var(--gh-level-1)",
  2: "var(--gh-level-2)",
  3: "var(--gh-level-3)",
  4: "var(--gh-level-4)",
};

function formatShortDay(dateStr: string): string {
  const parsed = new Date(`${dateStr}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function buildSmoothPath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;
  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return path;
}

function DailyActivityChart({ days }: { days: ContributionDay[] }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const pathRef = useRef<SVGPathElement>(null);

  const W = 460;
  const H = 152;
  const padL = 28;
  const padR = 12;
  const padT = 18;
  const padB = 26;
  const innerW = W - padL - padR;
  const innerH = H - padT - padB;

  const { points, maxVal, linePath, ticks } = useMemo(() => {
    const rawMax = days.reduce((m, d) => (d.count > m ? d.count : m), 0);
    const max = Math.max(4, Math.ceil(rawMax / 2) * 2);
    const step = days.length > 1 ? innerW / (days.length - 1) : innerW;
    const pts = days.map((d, i) => ({
      x: padL + i * step,
      y: padT + innerH - (d.count / max) * innerH,
      day: d,
    }));
    const yTicks = [0, Math.round(max / 2), max];
    return {
      points: pts,
      maxVal: max,
      linePath: buildSmoothPath(pts),
      ticks: yTicks,
    };
  }, [days, innerW, innerH]);

  useIsomorphicLayoutEffect(() => {
    const path = pathRef.current;
    if (!path || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const len = path.getTotalLength();
    path.style.transition = "none";
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    let innerFrame: number | undefined;
    const frame = window.requestAnimationFrame(() => {
      innerFrame = window.requestAnimationFrame(() => {
        path.style.transition =
          "stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)";
        path.style.strokeDashoffset = "0";
      });
    });
    return () => {
      window.cancelAnimationFrame(frame);
      if (innerFrame) window.cancelAnimationFrame(innerFrame);
    };
  }, [linePath]);

  const activePoint = hovered !== null ? points[hovered] : null;

  return (
    <div className="relative">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
          Last 28 Days
        </p>
        <p className="text-[12px] text-ink-muted tabular-index min-h-[18px]">
          {activePoint
            ? `${formatShortDay(activePoint.day.date)} · ${activePoint.day.count} ${
                activePoint.day.count === 1 ? "contribution" : "contributions"
              }`
            : "Hover a point for details"}
        </p>
      </div>

      <div className="relative w-full overflow-visible">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="h-auto w-full overflow-visible"
          role="img"
          aria-label="Daily GitHub contributions over the last 28 days"
        >
          {/* Minimal horizontal gridlines */}
          {ticks.map((val) => {
            const y = padT + innerH - (val / maxVal) * innerH;
            return (
              <g key={val}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke="var(--gh-grid)"
                  strokeWidth="1"
                  strokeDasharray={val === 0 ? undefined : "2 3"}
                />
                <text
                  x={padL - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="var(--ink-muted)"
                  fontSize="10"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Coral activity line */}
          {linePath ? (
            <path
              ref={pathRef}
              d={linePath}
              fill="none"
              stroke="var(--coral)"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ) : null}

          {/* Interactive points */}
          {points.map((pt, i) => {
            const isActive = hovered === i;
            const showLabel = i === 0 || i === 13 || i === points.length - 1;
            return (
              <g
                key={pt.day.date}
                className="cursor-pointer"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
              >
                {/* Invisible wider hit target */}
                <rect
                  x={pt.x - innerW / (days.length * 2)}
                  y={padT}
                  width={innerW / Math.max(days.length, 1)}
                  height={innerH}
                  fill="transparent"
                />
                {isActive ? (
                  <line
                    x1={pt.x}
                    y1={padT}
                    x2={pt.x}
                    y2={padT + innerH}
                    stroke="var(--coral)"
                    strokeOpacity="0.32"
                    strokeWidth="1"
                    strokeDasharray="2 2"
                  />
                ) : null}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={isActive ? 4.2 : 2.3}
                  fill={isActive ? "var(--coral)" : "var(--bg-ivory)"}
                  stroke="var(--coral)"
                  strokeWidth={isActive ? "2" : "1.5"}
                  style={{ transition: "r 180ms ease, fill 180ms ease" }}
                />
                {showLabel ? (
                  <text
                    x={pt.x}
                    y={H - 5}
                    textAnchor={
                      i === 0 ? "start" : i === points.length - 1 ? "end" : "middle"
                    }
                    fill="var(--ink-muted)"
                    fontSize="10"
                  >
                    {formatShortDay(pt.day.date)}
                  </text>
                ) : null}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}

function ContributionHeatmap({ weeks }: { weeks: ContributionDay[][] }) {
  const monthLabels = useMemo(() => {
    const labels: Array<{ name: string; col: number }> = [];
    let last = "";
    weeks.forEach((week, col) => {
      const firstDay = week[0];
      if (!firstDay) return;
      const parsed = new Date(`${firstDay.date}T00:00:00`);
      if (Number.isNaN(parsed.getTime())) return;
      const name = parsed.toLocaleDateString("en-US", { month: "short" });
      if (name !== last) {
        labels.push({ name, col });
        last = name;
      }
    });
    return labels;
  }, [weeks]);

  return (
    <div className="relative">
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <p className="text-[12px] font-semibold uppercase tracking-[0.14em] text-ink">
          Contribution History
        </p>
        <p className="text-[12px] text-ink-muted tabular-index">
          Last 6 months
        </p>
      </div>

      {/* Scrollable wrapper on narrow screens */}
      <div className="overflow-x-auto pb-1">
        <div className="inline-block min-w-full">
          {/* Month markers */}
          <div
            className="mb-2 grid gap-[3px] text-[10px] text-ink-muted"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`,
            }}
          >
            {weeks.map((_, colIdx) => {
              const label = monthLabels.find((m) => m.col === colIdx);
              return (
                <span key={colIdx} className="truncate leading-none">
                  {label ? label.name : ""}
                </span>
              );
            })}
          </div>

          {/* Static grid of daily contribution cells */}
          <div
            className="grid gap-[3px]"
            style={{
              gridTemplateColumns: `repeat(${weeks.length}, minmax(10px, 1fr))`,
            }}
            role="img"
            aria-label="GitHub contribution heatmap for the last 26 weeks"
          >
            {weeks.map((week, wIdx) => (
              <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                {week.map((day) => (
                  <span
                    key={day.date}
                    aria-hidden="true"
                    className="block aspect-square w-full rounded-[2px]"
                    style={{ backgroundColor: LEVEL_COLORS[day.level] }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Minimal intensity legend */}
      <div className="mt-3.5 flex items-center justify-end gap-1.5 text-[10.5px] text-ink-muted">
        <span>Less</span>
        {([0, 1, 2, 3, 4] as const).map((lvl) => (
          <span
            key={lvl}
            aria-hidden="true"
            className="inline-block h-[10px] w-[10px] rounded-[2px]"
            style={{ backgroundColor: LEVEL_COLORS[lvl] }}
          />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}

interface HomeGitHubActivityProps {
  indexLabel?: string;
  embedded?: boolean;
}

export function HomeGitHubActivity({
  indexLabel = "GH",
  embedded = false,
}: HomeGitHubActivityProps) {
  const [state, setState] = useState<FetchState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const res = await fetch("/api/github-activity", {
          signal: controller.signal,
        });
        const body = (await res.json()) as GitHubActivityPayload & {
          error?: string;
          code?: string;
        };

        if (!res.ok) {
          if (body.code === "NOT_CONFIGURED") {
            setState({
              status: "unconfigured",
              message:
                "Add GITHUB_TOKEN and GITHUB_USERNAME in .env.local to display live contribution activity.",
            });
            return;
          }
          setState({
            status: "error",
            message: body.error ?? "Unable to load GitHub activity right now.",
          });
          return;
        }

        setState({ status: "ok", data: body });
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        setState({
          status: "error",
          message: "Unable to load GitHub activity right now.",
        });
      }
    }

    load();
    return () => controller.abort();
  }, []);

  const content = (
    <>
        {/* Header Row */}
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="flex items-center gap-5">
            <SectionIndex index={indexLabel} accent />
            <HeadingReveal
              text="GitHub Activity"
              className={
                embedded
                  ? "font-display text-[clamp(2.1rem,3.2vw,2.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
                  : "font-display text-[clamp(2.1rem,3.4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-ink"
              }
            />
          </div>

          <a
            href={siteConfig.github}
            target="_blank"
            rel="noreferrer"
            className="editorial-link group self-start md:self-auto text-[13px] font-medium text-ink transition-colors hover:text-coral whitespace-nowrap"
          >
            <span>View GitHub Profile</span>
            <ArrowUpRight
              size={14}
              strokeWidth={1.6}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </div>

        {/* Loading skeleton */}
        {state.status === "loading" ? (
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 border-t border-rule pt-8">
            <div className="lg:col-span-5 h-[180px] rounded-[8px] bg-paper animate-pulse" />
            <div className="lg:col-span-7 h-[180px] rounded-[8px] bg-paper animate-pulse" />
          </div>
        ) : null}

        {/* Unconfigured or error state — no fake data */}
        {state.status === "unconfigured" || state.status === "error" ? (
          <div className="border-t border-b border-rule py-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14.5px] leading-[1.6] text-ink-secondary max-w-[60ch]">
              {state.message}
            </p>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="editorial-link self-start sm:self-auto text-[13px] font-medium text-coral whitespace-nowrap"
            >
              <span>@{siteConfig.github.split("/").filter(Boolean).pop()}</span>
              <ArrowUpRight size={13} strokeWidth={1.6} />
            </a>
          </div>
        ) : null}

        {/* Live Data State */}
        {state.status === "ok" ? (
          <RevealBlock className="space-y-9">
            {/* Compact Total Contributions strip */}
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-b border-rule py-5">
              <div className="flex items-baseline gap-3.5">
                <p className="text-[clamp(1.7rem,2.6vw,2.25rem)] font-semibold leading-none tracking-[-0.03em] text-ink tabular-index">
                  {state.data.totalContributions.toLocaleString()}
                </p>
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                  Total Contributions
                </p>
              </div>

              <p className="text-[12px] text-ink-muted tabular-index">
                Past 12 months · @{state.data.username}
              </p>
            </div>

            {/* Two-column responsive visualizations */}
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <DailyActivityChart days={state.data.last28Days} />
              </div>
              <div className="lg:col-span-7">
                <ContributionHeatmap weeks={state.data.weeks} />
              </div>
            </div>
          </RevealBlock>
        ) : null}

        {!embedded ? <SectionRule className="mt-14 md:mt-16" /> : null}
    </>
  );

  if (embedded) {
    return <div data-section-label="github-activity">{content}</div>;
  }

  return (
    <section
      data-section-label="github-activity"
      className="relative w-full bg-ivory pt-14 md:pt-20 pb-8 md:pb-12"
    >
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
        {content}
      </div>
    </section>
  );
}
