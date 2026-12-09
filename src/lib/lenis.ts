import type Lenis from "lenis";

/** The page's single Lenis instance, registered by <SmoothScroll /> so other components (e.g. modals) can pause it. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => { instance = l; };
export const getLenis = () => instance;

/**
 * Scrolls to a section the way every nav link does: the section's content lands just under the nav bar
 * (its empty top padding is skipped; Lenis also honors scroll-margin-top, so that's added back).
 * Used by the anchor-click handler in <SmoothScroll /> (desktop nav) and by the phone dock.
 * Returns false when the section or the engine isn't there, so the caller can fall back.
 */
export function scrollToSection(id: string, lenis: Lenis | null = instance): boolean {
  const el = document.querySelector<HTMLElement>(id === "top" ? "body" : `#${id}`);
  if (!el || !lenis) return false;
  const cs = getComputedStyle(el);
  const pad = parseFloat(cs.paddingTop) || 0;
  const margin = parseFloat(cs.scrollMarginTop) || 0;
  lenis.scrollTo(id === "top" ? 0 : el, { offset: pad - 64 + margin, duration: 1.3 });
  return true;
}
