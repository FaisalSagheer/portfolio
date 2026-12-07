"use client";
import { useEffect, useRef, type ReactNode } from "react";
import { gsap } from "gsap";

/**
 * Page title block. The display heading reveals word by word (decorative words are aria-hidden;
 * the full title stays as the accessible name), then the description and actions follow.
 */
export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: ReactNode; actions?: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-word]", { yPercent: 110, duration: 0.7, stagger: 0.05 })
        .from("[data-follow]", { y: 12, opacity: 0, duration: 0.5, stagger: 0.06 }, "-=0.4");
    }, ref);
    return () => ctx.revert();
  }, [title]);

  return (
    <div ref={ref} className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3">
        {eyebrow && <p data-follow className="text-[11px] uppercase tracking-[0.2em] text-primary">{eyebrow}</p>}
        <h1 aria-label={title} className="display text-4xl md:text-5xl">
          {title.split(" ").map((w, i) => (
            <span key={`${w}-${i}`} aria-hidden className="inline-block overflow-hidden pb-1 align-bottom">
              <span data-word className="inline-block">{w}&nbsp;</span>
            </span>
          ))}
        </h1>
        {description && <p data-follow className="max-w-xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {actions && <div data-follow className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}
