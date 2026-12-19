"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { useContent } from "./ContentProvider";
import { Modal } from "./Modal";

const pad = (n: number) => String(n).padStart(2, "0");

/* Per distance from the center: horizontal shift (% of card width), scale, opacity. */
const SHIFT = [0, 100, 190];
const SCALE = [1, 0.88, 0.76];
const FADE = [1, 0.55, 0.25];

/** Centered card carousel: the active project is a white card in the middle, two dimmed cards on each side. */
export function Coverflow() {
  const { projects, home: { work: L } } = useContent();
  // Tabs: "All" plus each category in the order projects use it (categories are set per project in the CMS).
  const tabs = [L.allTabLabel, ...Array.from(new Set(projects.map((p) => p.category)))];
  const [tab, setTab] = useState(tabs[0]);
  const [i, setI] = useState(0);
  const list = projects.map((p, idx) => ({ ...p, idx })).filter((p) => tab === tabs[0] || p.category === tab);
  const n = list.length;
  useEffect(() => setI(0), [tab]);
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const cur = list[i] ?? list[0];
  // Index (into `projects`) of the project whose details dialog is open.
  const [detail, setDetail] = useState<number | null>(null);
  const dp = detail !== null ? projects[detail] : null;
  const detailRef = useRef<HTMLDivElement>(null);

  // Previous/next inside the dialog walk the current tab's list and keep the carousel in step.
  const pos = detail !== null ? list.findIndex((x) => x.idx === detail) : -1;
  const step = (d: number) => {
    if (pos < 0) return;
    const np = (pos + d + n) % n;
    setDetail(list[np].idx);
    setI(np);
  };
  const prevP = pos >= 0 && n > 1 ? list[(pos - 1 + n) % n] : null;
  const nextP = pos >= 0 && n > 1 ? list[(pos + 1) % n] : null;

  // Opening/switching choreography: the cover settles from a slight zoom, then rows stagger in.
  useEffect(() => {
    const root = detailRef.current;
    if (detail === null || !root) return;
    root.closest(".modal-scroll")?.scrollTo({ top: 0 });
    const ctx = gsap.context(() => {
      gsap.fromTo("[data-cover]", { scale: 1.08, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.9, ease: "power3.out" });
      gsap.fromTo("[data-anim]", { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: "power3.out", stagger: 0.05, delay: 0.12 });
    }, root);
    return () => ctx.revert();
  }, [detail]);

  return (
    <>
    <div onKeyDown={(e) => { if (e.key === "ArrowLeft") go(-1); if (e.key === "ArrowRight") go(1); }}>
      <div role="tablist" aria-label="Filter projects" className="mb-12 flex flex-wrap justify-center gap-2">
        {tabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
            className={`rounded-full px-6 py-3 text-sm transition ${tab === t ? "bg-accent font-semibold text-black" : "bg-card2 text-mute hover:text-white"}`}>{t}</button>
        ))}
      </div>

      <div className="relative mx-auto flex h-[510px] items-center justify-center" aria-roledescription="carousel" aria-label="Projects">
        {list.map((p, k) => {
          const off = ((k - i + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
          const d = Math.min(Math.abs(off), 2);
          const shown = Math.abs(off) <= 2;
          const center = off === 0;
          const chips = p.stack.slice(0, 3);
          return (
            <article
              key={p.slug}
              aria-hidden={!center}
              onClick={center ? undefined : () => go(off)}
              className={`absolute w-[290px] rounded-[28px] p-3 text-left transition-all duration-500 ease-out sm:w-[320px] ${center ? "bg-white text-black shadow-2xl shadow-black/50" : "cursor-pointer bg-card2 text-white"}`}
              style={{
                transform: `translateX(${Math.sign(off) * SHIFT[d]}%) scale(${SCALE[d]})`,
                opacity: shown ? FADE[d] : 0,
                zIndex: 10 - d,
                pointerEvents: shown ? "auto" : "none",
              }}
            >
              {center && (
                // Whole-card button for the details dialog; the action buttons below sit above it (z-10).
                <button type="button" aria-haspopup="dialog" aria-label={`${p.name}: view details`} onClick={() => setDetail(p.idx)}
                  className="absolute inset-0 z-[1] cursor-pointer rounded-[28px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent" />
              )}
              {p.cover
                ? <img src={p.cover} alt={`${p.name} cover`} loading="lazy" className="aspect-[4/3] w-full rounded-[20px] object-cover object-top" />
                : <div aria-hidden className="aspect-[4/3] w-full rounded-[20px] bg-black/10" />}
              <div className="px-2 pb-1 pt-4">
                <h3 className="line-clamp-2 text-lg font-bold leading-snug">{p.name}</h3>
                <p className={`mt-1 line-clamp-2 text-sm ${center ? "text-black/60" : "text-mute"}`}>{p.points[0]}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {chips.map((c, ci) => (
                    <li key={c} className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${center ? (ci === 0 ? "bg-accent text-black" : "bg-black/5 text-black/70") : "bg-white/10 text-white/70"}`}>{c}</li>
                  ))}
                </ul>
                <div className="relative z-10 mt-4 grid grid-cols-2 gap-2">
                  {center && p.href ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="rounded-full bg-accent py-2.5 text-center text-xs font-semibold text-black transition hover:brightness-110">{L.visitLabel}</a>
                  ) : (
                    <span className={`rounded-full py-2.5 text-center text-xs font-semibold ${p.href ? "bg-accent text-black" : center ? "bg-black/5 text-black/50" : "bg-white/10 text-white/50"}`}>{p.href ? L.visitLabel : L.privateLabel}</span>
                  )}
                  {center ? (
                    <button type="button" aria-haspopup="dialog" onClick={() => setDetail(p.idx)} className="rounded-full bg-[#121212] py-2.5 text-xs font-semibold text-white transition hover:bg-black">{L.viewLabel}</button>
                  ) : (
                    <span className="rounded-full bg-[#121212] py-2.5 text-center text-xs font-semibold text-white">{L.viewLabel}</span>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-8 flex items-center justify-center gap-4">
        <button onClick={() => go(-1)} aria-label="Previous project" className="grid size-11 place-items-center rounded-full bg-card2 transition hover:bg-accent hover:text-black">←</button>
        <p className="min-w-40 text-center text-sm text-mute" aria-live="polite">{cur?.name} · {i + 1}/{n}</p>
        <button onClick={() => go(1)} aria-label="Next project" className="grid size-11 place-items-center rounded-full bg-card2 transition hover:bg-accent hover:text-black">→</button>
      </div>
    </div>

    {/* Outside the carousel wrapper so arrow keys inside the dialog don't move the carousel. */}
    <Modal open={dp !== null} onClose={() => setDetail(null)} labelledBy="project-dialog-title" size="lg">
      {dp && detail !== null && (
        <div ref={detailRef}>
          {/* Cover: inset and rounded, with the project index and type over a bottom scrim. */}
          <div className="p-3">
            <div className="relative overflow-hidden rounded-[20px] bg-card2">
              {dp.cover
                ? <img data-cover src={dp.cover} alt={`${dp.name} cover`} className="aspect-[4/3] w-full object-cover object-top sm:aspect-[3/1] sm:object-[center_38%]" />
                : <div data-cover aria-hidden className="aspect-[4/3] w-full sm:aspect-[3/1]" />}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-4 left-5 flex items-center gap-3 text-xs">
                <span className="font-semibold tracking-wider text-accent">{pad(detail + 1)} / {pad(projects.length)}</span>
                {dp.tag && <span className="rounded-full bg-white/10 px-3 py-1 text-white/90 backdrop-blur-md">{dp.tag}</span>}
              </div>
            </div>
          </div>

          <div className="px-6 pb-8 pt-5 sm:px-10 sm:pb-10">
            <h3 id="project-dialog-title" data-anim className="display max-w-3xl text-2xl leading-[1.08] sm:pr-10 sm:text-4xl">{dp.name}</h3>

            <div className="mt-10 grid gap-10 md:grid-cols-[1.6fr_1fr] md:gap-14">
              <section aria-labelledby="project-highlights">
                <p id="project-highlights" data-anim className="text-[11px] uppercase tracking-[0.18em] text-mute">{L.highlightsLabel}</p>
                <ol className="mt-4 border-b border-white/10">
                  {dp.points.map((pt, k) => (
                    <li key={pt} data-anim className="grid grid-cols-[2.75rem_1fr] border-t border-white/10 py-4 text-[15px] leading-relaxed text-white/85">
                      <span className="pt-[3px] text-xs font-semibold tracking-wider text-accent">{pad(k + 1)}</span>
                      {pt}
                    </li>
                  ))}
                </ol>
              </section>

              <aside className="space-y-8">
                <div data-anim>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-mute">{L.builtWithLabel}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {dp.stack.map((c) => (
                      <li key={c} className="rounded-full border border-white/15 px-3 py-1.5 text-xs text-white/85">{c}</li>
                    ))}
                  </ul>
                </div>
                <div data-anim>
                  {dp.href ? (
                    <a href={dp.href} target="_blank" rel="noreferrer"
                      className="group flex items-center justify-between rounded-full bg-accent py-3.5 pl-6 pr-3 text-sm font-semibold text-black transition hover:brightness-110">
                      {L.visitLiveLabel}
                      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-black text-accent transition-transform group-hover:rotate-45">↗</span>
                    </a>
                  ) : (
                    <p className="rounded-2xl border border-white/10 px-5 py-4 text-sm text-mute">{L.privateNote}</p>
                  )}
                  {dp.extraHref && (
                    <a href={dp.extraHref} target="_blank" rel="noreferrer"
                      className="group mt-3 flex items-center justify-between rounded-full border border-white/15 py-3.5 pl-6 pr-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
                      {dp.extraLabel || "View source code"}
                      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-white/10 transition-transform group-hover:rotate-45">↗</span>
                    </a>
                  )}
                  {dp.caseStudy && (
                    <Link href={`/work/${dp.slug}`}
                      className="group mt-3 flex items-center justify-between rounded-full border border-white/15 py-3.5 pl-6 pr-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent">
                      {L.caseStudyLabel}
                      <span aria-hidden className="grid size-8 place-items-center rounded-full bg-white/10 transition-transform group-hover:translate-x-1">→</span>
                    </Link>
                  )}
                </div>
              </aside>
            </div>

            {prevP && nextP && (
              <nav aria-label="More projects" data-anim className="mt-10 grid grid-cols-2 gap-3">
                <button type="button" onClick={() => step(-1)} className="group rounded-2xl border border-white/10 p-4 text-left transition hover:border-accent/60">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-mute">{L.previousLabel}</span>
                  <span className="mt-1 block truncate text-sm font-semibold transition group-hover:text-accent">{prevP.name}</span>
                </button>
                <button type="button" onClick={() => step(1)} className="group rounded-2xl border border-white/10 p-4 text-right transition hover:border-accent/60">
                  <span className="text-[11px] uppercase tracking-[0.18em] text-mute">{L.nextLabel}</span>
                  <span className="mt-1 block truncate text-sm font-semibold transition group-hover:text-accent">{nextP.name}</span>
                </button>
              </nav>
            )}
          </div>
        </div>
      )}
    </Modal>
    </>
  );
}
