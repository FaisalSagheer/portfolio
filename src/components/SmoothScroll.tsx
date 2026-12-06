"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { setLenis } from "@/lib/lenis";

/**
 * The page's single smooth-scroll engine (Lenis), driven by the GSAP ticker so ScrollTrigger stays in sync.
 * Always on, regardless of prefers-reduced-motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const onAnchor = (e: MouseEvent, lenis: Lenis) => {
      const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      const id = a?.getAttribute("href");
      if (!a || !id || id === "#") return;
      const el = document.querySelector<HTMLElement>(id === "#top" ? "body" : id);
      if (!el) return;
      e.preventDefault();
      // Land with the section's content just under the nav bar, skipping its empty top padding.
      // Lenis also honors the element's scroll-margin-top, so add it back.
      const cs = getComputedStyle(el);
      const pad = parseFloat(cs.paddingTop) || 0;
      const margin = parseFloat(cs.scrollMarginTop) || 0;
      lenis.scrollTo(id === "#top" ? 0 : el, { offset: pad - 64 + margin, duration: 1.3 });
    };

    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    addEventListener("load", refresh);
    const lenis = new Lenis({ respectReducedMotion: false, duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
    setLenis(lenis);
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
      setLenis(null);
      lenis.destroy();
    };
  }, []);
  return null;
}
