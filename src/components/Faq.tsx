"use client";
import { useId, useState } from "react";
import { useContent } from "./ContentProvider";

export function Faq() {
  const { faqs, home } = useContent();
  const L = home.faq;
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <div className="space-y-3">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.question} className={`rounded-2xl border transition-colors duration-300 ${isOpen ? "border-line bg-card" : "border-line bg-card/50"}`}>
            <h3>
              <button type="button" aria-expanded={isOpen} aria-controls={`${id}-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 p-5 text-left font-medium">
                {f.question}
                <span className={`shrink-0 rounded-full px-4 py-1.5 text-xs font-semibold transition-colors duration-300 ${isOpen ? "bg-accent text-black" : "bg-card2"}`}>{isOpen ? L.hideLabel : L.showLabel}</span>
              </button>
            </h3>
            <div id={`${id}-${i}`} role="region" data-open={isOpen} className="panel">
              <div><p className="max-w-2xl px-5 pb-5 text-sm leading-relaxed text-mute">{f.answer}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
