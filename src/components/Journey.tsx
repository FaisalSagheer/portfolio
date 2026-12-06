"use client";
import { useState } from "react";
import { years } from "@/lib/data";

export function Journey() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ol className="space-y-3">
      {years.map((y, i) => {
        const isOpen = open === i;
        return (
          <li key={y.year} className={`rounded-2xl border transition-colors ${isOpen ? "border-accent/70 bg-card" : "border-line bg-card/50"}`}>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-5 md:grid-cols-[60px_1.3fr_1fr_1fr_auto] md:gap-6">
              <span className="text-2xl font-extrabold text-mute">0{i + 1}</span>
              <div>
                <p className="font-semibold">{y.what}</p>
                <p className="text-sm text-mute">{y.where}{y.now ? " · Now" : ""}</p>
              </div>
              <span className="hidden text-sm text-mute md:block">{y.year}</span>
              <span className="hidden text-sm text-mute md:block">{y.tags[0]}</span>
              <button type="button" aria-expanded={isOpen} aria-controls={`j-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${isOpen ? "bg-accent text-black" : "bg-card2 text-white hover:bg-white/15"}`}>
                {isOpen ? "Hide" : "More"}
              </button>
            </div>
            <div id={`j-${i}`} role="region" data-open={isOpen} className="panel">
              <div>
                <p className="px-5 pb-5 text-sm leading-relaxed text-mute md:pl-[calc(60px+1.5rem+1.25rem)]">{y.note}. {y.tags.join(" · ")}.</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
