"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Heading revealed word by word on scroll. The heading keeps its full text as its accessible name,
 * the split words are aria-hidden, and everything is visible without JS or with reduced motion.
 */
export function SplitHeading({ children, className, as: Tag = "h2" }: { children: string; className?: string; as?: "h1" | "h2" | "h3" }) {
  const ref = useRef<HTMLElement>(null);
  const words = children.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(el.querySelectorAll("[data-word]"), {
        yPercent: 110, opacity: 0, duration: 0.8, ease: "power3.out", stagger: 0.07,
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <Tag ref={ref as never} aria-label={children} className={className}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden align-top">
          <span data-word className="inline-block">{w}{i < words.length - 1 ? "\u00a0" : ""}</span>
        </span>
      ))}
    </Tag>
  );
}
