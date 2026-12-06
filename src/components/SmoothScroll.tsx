"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

/**
 * The page's single smooth-scroll engine (Lenis), driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Skipped entirely for prefers-reduced-motion; in-page anchors then fall back to native jumps.
 */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const onAnchor = (e: MouseEvent, lenis?: Lenis) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!a || !id || id === "#") return;
      const el = document.querySelector<HTMLElement>(id === "#top" ? "body" : id);
      if (!el) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(id === "#top" ? 0 : el, { offset: -72, duration: 1.3 });
      else el.scrollIntoView();
    };

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const h = (e: MouseEvent) => onAnchor(e);
      document.addEventListener("click", h);
      return () => document.removeEventListener("click", h);
    }

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    const lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const click = (e: MouseEvent) => onAnchor(e, lenis);
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("click", click);
      gsap.ticker.remove(tick);
      removeEventListener("load", refresh);
      lenis.destroy();
    };
  }, []);
  return null;
}
