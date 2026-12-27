"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "portfolio-theme";
type Theme = "light" | "dark";

function getClientTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getServerTheme(): Theme {
  return "light";
}

function subscribeTheme(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  window.addEventListener("storage", callback);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", callback);
  };
}

let transitionTimer: number | undefined;

export function applyTheme(theme: Theme, persist = false) {
  const root = document.documentElement;
  root.classList.add("theme-transition");
  root.dataset.theme = theme;
  root.style.colorScheme = theme;

  if (persist) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors (private mode, disabled storage)
    }
  }

  window.dispatchEvent(new CustomEvent("portfolio-themechange", { detail: theme }));

  if (transitionTimer) window.clearTimeout(transitionTimer);
  transitionTimer = window.setTimeout(() => {
    root.classList.remove("theme-transition");
  }, 380);
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getClientTheme, getServerTheme);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  // Respect OS preference updates when the user has not explicitly saved a choice
  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent) => {
      try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored === "dark" || stored === "light") return;
      } catch {
        // Proceed with OS preference
      }
      applyTheme(e.matches ? "dark" : "light", false);
    };

    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const isDark = mounted && theme === "dark";

  const toggle = () => {
    const next: Theme = isDark ? "light" : "dark";
    applyTheme(next, true);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={isDark}
      title={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="group relative inline-flex h-[34px] w-[34px] items-center justify-center rounded-full border border-slate-navy/80 text-ink-secondary transition-all duration-300 hover:border-coral hover:text-coral focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-coral cursor-pointer"
    >
      <span className="sr-only">
        {isDark ? "Switch to light mode" : "Switch to dark mode"}
      </span>
      <Sun
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className={`absolute transition-all duration-300 ${
          isDark
            ? "scale-100 rotate-0 opacity-100"
            : "scale-75 -rotate-90 opacity-0"
        }`}
      />
      <Moon
        size={15}
        strokeWidth={1.6}
        aria-hidden="true"
        className={`absolute transition-all duration-300 ${
          isDark
            ? "scale-75 rotate-90 opacity-0"
            : "scale-100 rotate-0 opacity-100"
        }`}
      />
    </button>
  );
}
