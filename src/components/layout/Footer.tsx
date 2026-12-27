"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, ArrowUpRight } from "lucide-react";
import { DiscordIcon, GitHubIcon, LinkedInIcon } from "@/components/ui/EditorialMarks";
import { siteConfig } from "@/data/site";

export function Footer() {
  const pathname = usePathname();

  return (
    <footer className="relative w-full bg-ivory">
      <div className="mx-auto max-w-[1240px] px-6 sm:px-10 lg:px-12">
        <div className="border-t border-rule/80 py-9 md:py-11">
          {/* Top Row: Brand Signature + Primary Navigation */}
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <Link
              href="/"
              className="w-fit text-[17px] font-semibold tracking-[-0.025em] text-ink transition-colors duration-300 hover:text-coral whitespace-nowrap"
            >
              {siteConfig.name}
              <span className="text-coral">.</span>
            </Link>

            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-medium"
            >
              {siteConfig.nav.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`transition-colors duration-300 whitespace-nowrap ${
                      isActive
                        ? "text-coral"
                        : "text-ink-secondary hover:text-ink"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Bottom Row: Copyright + Minimal Social & Direct Contact Links */}
          <div className="mt-7 flex flex-col gap-4 border-t border-rule/60 pt-6 sm:flex-row sm:items-center sm:justify-between text-[12px] text-ink-muted">
            <p className="tabular-index">© 2026 {siteConfig.name}.</p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="transition-colors duration-300 hover:text-coral"
              >
                <GitHubIcon className="h-[15px] w-[15px]" />
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-rule-strong/70" />
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="transition-colors duration-300 hover:text-coral"
              >
                <LinkedInIcon className="h-[15px] w-[15px]" />
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-rule-strong/70" />
              <a
                href={siteConfig.discord}
                target="_blank"
                rel="noreferrer"
                aria-label="Discord"
                className="transition-colors duration-300 hover:text-coral"
              >
                <DiscordIcon className="h-[15px] w-[15px]" />
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-rule-strong/70" />
              <a
                href={`mailto:${siteConfig.email}`}
                aria-label="Email"
                className="transition-colors duration-300 hover:text-coral"
              >
                <Mail size={15} strokeWidth={1.6} />
              </a>
              <span aria-hidden="true" className="h-3 w-px bg-rule-strong/70" />
              <Link
                href="/contact"
                className="group inline-flex items-center gap-1 font-medium text-ink transition-colors duration-300 hover:text-coral"
              >
                <span>Say hello</span>
                <ArrowUpRight
                  size={13}
                  strokeWidth={1.6}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
