"use client";
import { useEffect, useState } from "react";
import { SECTION_IDS } from "./nav-data";

/**
 * The id of the section whose top has passed the middle of the viewport.
 * "top" (Home) is the fallback above the first real section; it can't be measured
 * directly because #top wraps the whole page.
 */
export function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const els = SECTION_IDS
      .filter((id) => id !== "top")
      .map((id) => document.getElementById(id))
      .filter(Boolean) as HTMLElement[];
    let raf = 0;
    const update = () => {
      raf = 0;
      const mid = innerHeight * 0.45;
      let id = "top";
      for (const el of els) if (el.getBoundingClientRect().top <= mid) id = el.id;
      setActive(id);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return active;
}
