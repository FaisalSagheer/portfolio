"use client";
import { useEffect, useState } from "react";
import { sections } from "./nav-data";

/** The id of the section crossing the middle of the viewport. */
export function useActiveSection() {
  const [active, setActive] = useState<string>("top");
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}
