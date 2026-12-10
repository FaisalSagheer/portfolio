"use client";
import { useId, useState } from "react";
import { useContent } from "./ContentProvider";
import BorderGlow from "./reactbits/BorderGlow";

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
          // Glow that follows the pointer around the card edge; it also paints the card's background.
          // `border-line!` keeps the site's border color (the glow's own CSS would otherwise win).
          <BorderGlow
            key={f.question}
            className="border-line! transition-colors duration-300"
            backgroundColor={isOpen ? "#1b1b1b" : "#171717"}
            borderRadius={25}
            glowColor="50 100 65"
            colors={["#ffe14a", "#ffb800", "#fff3a0"]}
            glowRadius={32}
            glowIntensity={1.2}
            edgeSensitivity={20}
          >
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
          </BorderGlow>
        );
      })}
    </div>
  );
}
