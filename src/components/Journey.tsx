"use client";
import { useState } from "react";
import { useContent } from "./ContentProvider";

/** Roles as an accordion: the row shows role, company, year and first tag; "More" opens dates, bullets and tags. */
export function Journey() {
  const { experience, home } = useContent();
  const L = home.journey;
  const [open, setOpen] = useState<number | null>(0);
  return (
    <ol className="space-y-3">
      {experience.map((job, i) => {
        const isOpen = open === i;
        return (
          <li key={`${job.company}-${job.year}`} className={`rounded-2xl border transition-colors ${isOpen ? "border-accent/70 bg-card" : "border-line bg-card/50"}`}>
            <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 p-5 md:grid-cols-[60px_1.3fr_1fr_1fr_auto] md:gap-6">
              <span className="text-2xl font-extrabold text-mute">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <p className="font-semibold">{job.role}</p>
                <p className="text-sm text-mute">{job.company}{job.current ? " · Now" : ""}</p>
              </div>
              <span className="hidden text-sm text-mute md:block">{job.year}</span>
              <span className="hidden text-sm text-mute md:block">{job.tags[0]}</span>
              <button type="button" aria-expanded={isOpen} aria-controls={`j-${i}`} onClick={() => setOpen(isOpen ? null : i)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${isOpen ? "bg-accent text-black" : "bg-card2 text-white hover:bg-white/15"}`}>
                {isOpen ? L.hideLabel : L.moreLabel}
              </button>
            </div>
            <div id={`j-${i}`} role="region" data-open={isOpen} className="panel">
              <div>
                <div className="px-5 pb-6 md:pl-[calc(60px+1.5rem+1.25rem)] md:pr-8">
                  {job.period && <p className="text-xs uppercase tracking-wider text-accent">{job.period}</p>}
                  {job.points.length > 0 ? (
                    <ul className="mt-3 max-w-3xl space-y-2 text-sm leading-relaxed text-mute">
                      {job.points.map((pt) => (
                        <li key={pt} className="flex gap-3"><span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 rounded-full bg-accent" />{pt}</li>
                      ))}
                    </ul>
                  ) : (
                    job.note && <p className="mt-3 text-sm leading-relaxed text-mute">{job.note}.</p>
                  )}
                  {job.tags.length > 0 && (
                    <ul className="mt-4 flex flex-wrap gap-1.5">
                      {job.tags.map((t) => (
                        <li key={t} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80">{t}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
