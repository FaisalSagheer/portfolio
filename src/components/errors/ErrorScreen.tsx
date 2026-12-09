import type { ReactNode } from "react";

const STAR = "M32 0C33.7398 16.9001 47.0999 30.2602 64 32C47.0999 33.7398 33.7398 47.0999 32 64C30.2602 47.0999 16.9001 33.7398 0 32C16.9001 30.2602 30.2602 16.9001 32 0Z";

/** The site's star, standing still and greyed out: the "something stopped" mark on error screens. */
export function StillStar({ className = "size-16" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden className={className}>
      <path d={STAR} fill="none" stroke="#5c5c5c" strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export const primaryBtn =
  "inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-bold text-black transition hover:brightness-110 active:scale-[0.98]";
export const secondaryBtn =
  "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold ring-1 ring-line transition hover:bg-card2 active:scale-[0.98]";

/**
 * Full-height error layout shared by the 404, site error and admin error screens.
 * `mark` is the one big visual (the 4★4, or the still star); everything else stays quiet.
 */
export function ErrorScreen({
  mark, title, children, actions, code,
}: { mark: ReactNode; title: string; children: ReactNode; actions: ReactNode; code?: string }) {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center px-6 py-16 text-center">
      <div className="flex max-w-xl flex-col items-center gap-6">
        {mark}
        <h1 className="display text-3xl sm:text-4xl">{title}</h1>
        <div className="max-w-md text-base leading-relaxed text-mute">{children}</div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">{actions}</div>
        {code && <p className="text-xs text-mute/70">Error code: <span className="tabular-nums select-all">{code}</span></p>}
      </div>
    </main>
  );
}
