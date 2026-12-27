"use client";

import { useEffect } from "react";

const PROTECTED_IMAGE_SELECTOR =
  "img, picture, [data-protected-image], [role='img'], .fan-card, .about-tear-clip, .project-minimal-thumb";

function isProtectedImageTarget(
  target: EventTarget | null,
  clientX?: number,
  clientY?: number
): boolean {
  if (target instanceof HTMLImageElement) return true;

  if (target instanceof Element) {
    if (target.closest(PROTECTED_IMAGE_SELECTOR)) return true;
  }

  // Catch images with pointer-events: none layered underneath text/spotlights
  if (
    typeof clientX === "number" &&
    typeof clientY === "number" &&
    typeof document.elementsFromPoint === "function"
  ) {
    const stack = document.elementsFromPoint(clientX, clientY);
    for (const el of stack) {
      if (
        el instanceof HTMLImageElement ||
        el.matches("picture, [data-protected-image], .project-minimal-thumb")
      ) {
        return true;
      }
    }
  }

  return false;
}

/**
 * Global image interaction guard preventing right-click save menus and
 * drag-and-drop across all images without altering visuals, layout, or links.
 */
export function ImageProtection() {
  useEffect(() => {
    const handleContextMenu = (event: MouseEvent) => {
      if (isProtectedImageTarget(event.target, event.clientX, event.clientY)) {
        event.preventDefault();
      }
    };

    const handleDragStart = (event: DragEvent) => {
      if (isProtectedImageTarget(event.target, event.clientX, event.clientY)) {
        event.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleContextMenu, { capture: true });
    document.addEventListener("dragstart", handleDragStart, { capture: true });

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu, { capture: true });
      document.removeEventListener("dragstart", handleDragStart, { capture: true });
    };
  }, []);

  return null;
}
