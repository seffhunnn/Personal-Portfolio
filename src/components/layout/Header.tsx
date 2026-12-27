"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/data/site";
import { ThemeToggle } from "@/components/ui/ThemeToggle";

const PRIMARY_LINKS = siteConfig.nav.filter((item) => item.href !== "/contact");

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateScroll = () => setScrolled(window.scrollY > 16);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  const isContactActive = pathname.startsWith("/contact");

  return (
    <>
      <header
        data-surface="navy"
        className={`fixed top-0 left-0 right-0 z-50 ${
          scrolled ? "site-header-scrolled" : "site-header"
        }`}
      >
        <div className="mx-auto flex h-[68px] md:h-[72px] max-w-[1280px] items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr] px-6 sm:px-10 lg:px-12">
          {/* Left: Logo */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              className="text-[17.5px] font-semibold tracking-[-0.025em] text-warm-white transition-colors duration-300 hover:text-coral whitespace-nowrap"
            >
              {siteConfig.name}
              <span className="text-coral">.</span>
            </Link>
          </div>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center justify-center gap-7 lg:gap-9"
          >
            {PRIMARY_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-active={isActive ? "true" : "false"}
                  aria-current={isActive ? "page" : undefined}
                  className={`nav-link-item text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-300 whitespace-nowrap py-1 ${
                    isActive
                      ? "text-coral"
                      : "text-warm-white/80 hover:text-warm-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Cream Rounded CTA + Theme Toggle */}
          <div className="hidden md:flex items-center justify-end gap-3.5">
            <Link
              href="/contact"
              aria-current={isContactActive ? "page" : undefined}
              className={`inline-flex items-center justify-center rounded-full px-5 py-2 text-[13px] font-semibold tracking-[-0.01em] transition-colors duration-300 whitespace-nowrap ${
                isContactActive
                  ? "bg-coral text-pure-white"
                  : "bg-warm-white text-navy hover:bg-coral hover:text-pure-white"
              }`}
            >
              Get in touch
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="flex h-[34px] w-[34px] items-center justify-center rounded-full border border-slate-navy/80 text-warm-white transition-colors duration-300 hover:border-coral hover:text-coral focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-coral"
            >
              {menuOpen ? (
                <X size={17} strokeWidth={1.6} />
              ) : (
                <Menu size={17} strokeWidth={1.6} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Collapsible Navigation */}
      {menuOpen ? (
        <div
          id="mobile-navigation"
          data-surface="navy"
          className="fixed inset-x-0 top-[68px] z-40 bg-navy px-6 pb-8 pt-4 md:hidden shadow-[0_14px_32px_rgba(4,8,20,0.45)]"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {PRIMARY_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`py-3 text-[16px] font-medium transition-colors duration-300 ${
                    isActive ? "text-coral" : "text-warm-white/90 hover:text-coral"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <Link
            href="/contact"
            onClick={() => setMenuOpen(false)}
            aria-current={isContactActive ? "page" : undefined}
            className={`mt-5 inline-flex w-full items-center justify-center rounded-full px-5 py-3 text-[14px] font-semibold transition-colors duration-300 ${
              isContactActive
                ? "bg-coral text-pure-white"
                : "bg-warm-white text-navy hover:bg-coral hover:text-pure-white"
            }`}
          >
            Get in touch
          </Link>
        </div>
      ) : null}
    </>
  );
}
