"use client";
import { useContent } from "@/components/ContentProvider";
import { Reveal } from "@/components/Reveal";

const viewLabel = "View certificate";

function ViewLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent px-5 py-2.5 text-sm text-accent transition hover:bg-accent hover:text-black"
    >
      {viewLabel}
      <span aria-hidden>↗</span>
    </a>
  );
}

/** One certification shows as a wide row, several show as a card grid. Hidden when there are none. */
export function Certifications() {
  const items = useContent().certifications ?? [];
  if (items.length === 0) return null;

  if (items.length === 1) {
    const c = items[0];
    return (
      <Reveal className="pb-12">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-card2 px-6 py-5">
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-accent">Certification</p>
              <p className="mt-1.5 text-lg">{c.title}</p>
            </div>
            <p className="text-sm text-mute">{c.issuer} · {c.year}</p>
          </div>
          {c.fileUrl && <ViewLink href={c.fileUrl} />}
        </div>
      </Reveal>
    );
  }

  return (
    <ul className="grid gap-3 pb-12 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((c, i) => (
        <li key={`${c.title}-${i}`}>
          <Reveal delay={i * 0.06} className="flex h-full min-h-40 flex-col gap-2.5 rounded-2xl bg-card2 p-5">
            <p className="text-[11px] uppercase tracking-wider text-accent">{c.issuer}</p>
            <p className="text-base leading-snug">{c.title}</p>
            <div className="mt-auto flex items-center justify-between gap-3 pt-3 text-xs text-mute">
              <span>{c.year}</span>
              {c.fileUrl && <a href={c.fileUrl} target="_blank" rel="noreferrer" className="text-accent hover:underline">{viewLabel} ↗</a>}
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}
