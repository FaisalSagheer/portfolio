"use client";
/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import { useContent } from "./ContentProvider";
import { Reveal } from "./Reveal";
import { Modal } from "./Modal";

const ease = "transition-all duration-300 ease-out";

/**
 * Services cards. A card turns yellow and animates only while hovered (or focused with the keyboard).
 * Clicking a card opens a dialog listing the projects where that service was used.
 */
export function ServicesGrid() {
  const { services, projects, home } = useContent();
  const L = home.services;
  const W = home.work;
  const [hot, setHot] = useState<number | null>(null);
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);

  const svc = open !== null ? services[open] : null;
  const used = svc ? svc.projects.map((slug) => projects.find((x) => x.slug === slug)).filter((p): p is NonNullable<typeof p> => !!p) : [];

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2" onPointerLeave={() => setHot(null)}>
        {services.map((s, i) => {
          const hi = hot === i;
          return (
            <Reveal key={s.title} delay={(i % 2) * 0.07}>
              <article
                // Mouse only: on a touch screen a tap would leave the card stuck highlighted.
                onPointerEnter={(e) => { if (e.pointerType === "mouse") setHot(i); }}
                onPointerLeave={() => setHot(null)}
                className={`relative flex h-full flex-col overflow-hidden rounded-2xl p-6 ${ease} ${i < 2 ? "min-h-[250px]" : "min-h-[290px]"} ${hi ? "bg-accent text-black" : "bg-card2 text-white"}`}
              >
                <span aria-hidden className={`pointer-events-none absolute inset-0 ${ease} ${hi ? "scale-100 opacity-100" : "scale-90 opacity-0"}`}>
                  <span className="absolute -right-24 -top-36 size-64 rounded-full border border-black/80" />
                  <span className="absolute -right-10 -top-12 size-52 rounded-full border border-black/80" />
                </span>
                <span aria-hidden className={`relative block w-[72px] ${ease} ${hi ? "h-[3px] bg-black" : "h-px bg-white/70"}`} />
                <h3 className={`relative mt-5 text-2xl leading-tight ${ease} ${hi ? "font-bold" : "font-medium"}`}>{s.title}</h3>
                <p className={`relative mt-5 max-w-[30ch] text-sm leading-relaxed ${ease} ${hi ? "text-black/75" : "text-mute"}`}>{s.description}</p>
                <svg aria-hidden viewBox="0 0 32 32" className={`relative mt-auto size-8 self-end ${ease} ${hi ? "-rotate-45 text-black" : "rotate-0 text-white"}`} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M4 16h23M19 8l8 8-8 8" /></svg>
                {/* Whole-card button: keeps the heading/paragraph semantics while making the card clickable and focusable. */}
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-label={`${s.title}: see projects`}
                  // Keyboard focus only, so closing the dialog after a click doesn't leave the card highlighted.
                  onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setHot(i); }}
                  onBlur={() => setHot(null)}
                  onClick={() => setOpen(i)}
                  className="absolute inset-0 z-10 cursor-pointer rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                />
              </article>
            </Reveal>
          );
        })}
      </div>

      <Modal open={svc !== null} onClose={close} labelledBy="svc-dialog-title">
        {svc && (
          <div className="p-6 sm:p-8">
            <div className="pr-14">
              <span aria-hidden className="block h-[3px] w-[72px] bg-accent" />
              <h3 id="svc-dialog-title" className="mt-5 text-3xl font-bold leading-tight">{svc.title}</h3>
              <p className="mt-2 max-w-md text-sm text-mute">{svc.description}</p>
            </div>

            <p className="mt-8 text-[11px] uppercase tracking-wider text-accent">{L.usedOnLabel} {used.length} {used.length === 1 ? "project" : "projects"}</p>
            <ul className="mt-4 space-y-4">
              {used.map((p) => (
                <li key={p.slug} className="flex gap-4 rounded-2xl bg-card2 p-4">
                  {p.cover
                    ? <img src={p.cover} alt="" loading="lazy" className="aspect-[4/5] w-20 shrink-0 self-start rounded-xl object-cover sm:w-24" />
                    : <div aria-hidden className="aspect-[4/5] w-20 shrink-0 self-start rounded-xl bg-white/5 sm:w-24" />}
                  <div className="min-w-0">
                    <p className="text-xs text-mute">{p.tag}</p>
                    <h4 className="mt-1 font-semibold leading-snug">{p.name}</h4>
                    <p className="mt-2 text-sm leading-relaxed text-mute">{p.points[0]}</p>
                    <ul className="mt-3 flex flex-wrap gap-1.5">
                      {p.stack.slice(0, 4).map((c) => (
                        <li key={c} className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] text-white/80">{c}</li>
                      ))}
                    </ul>
                    {p.href && (
                      <a href={p.href} target="_blank" rel="noreferrer" className="mt-3 inline-block rounded-full bg-accent px-4 py-2 text-xs font-semibold text-black transition hover:brightness-110">{W.visitLabel}</a>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </Modal>
    </>
  );
}
